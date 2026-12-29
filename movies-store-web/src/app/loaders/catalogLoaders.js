// src/app/loaders/catalogLoaders.js
import { CONTENT_TYPE } from '@/constants/catalog';
import ContentsService from '@/features/catalog/services/ContentsService';
import GenresService from '@/features/catalog/services/GenresService';
import MoviesService from '@/features/catalog/services/MoviesService';
import SeriesService from '@/features/catalog/services/SeriesService';
import { CATALOG_FILTERS, CATALOG_PAGE_SIZE } from '@/features/catalog/utils/catalogFilters';
import { isAvailableFor } from '@/features/catalog/utils/contentRules';
import WatchProgressService from '@/features/playback/services/WatchProgressService';
import RatingsService from '@/features/ratings/services/RatingsService';
import WatchlistService from '@/features/watchlist/services/WatchlistService';
import { nullIfNotFound } from '@/utils/nullIfNotFound';
import { readRequestFilters } from '@/utils/queryFilters';
import { getOptionalSubscription } from './commerceLoaders';
import { optional } from './optional';
import { withCatalogAccess } from './withProfile';

const EMPTY_LIST = { list: [] };
const NO_REVIEWS = { items: [], totalCount: 0, totalPages: 0 };

const getHomeContents = async (contentType, profile, signal) => {
  const { items } = await ContentsService.getContents({ contentType }, signal);
  return items.filter((content) => isAvailableFor(content, profile));
};

export const homeLoader = withCatalogAccess(async ({ request: { signal }, profile }) => {
  const [movies, series, continueWatching, watchlist, subscription] = await Promise.all([
    getHomeContents(CONTENT_TYPE.MOVIE, profile, signal),
    getHomeContents(CONTENT_TYPE.SERIES, profile, signal),
    profile ? optional(WatchProgressService.getContinueWatching(profile.id, signal), EMPTY_LIST) : EMPTY_LIST,
    profile ? optional(WatchlistService.getWatchlist(profile.id, signal), EMPTY_LIST) : EMPTY_LIST,
    profile ? getOptionalSubscription(signal) : undefined,
  ]);

  return {
    movies,
    series,
    continueWatching: continueWatching.list,
    watchlist: watchlist.list,
    // undefined: no se pudo saber, o es el administrador. En ese caso no se avisa.
    needsSubscription: subscription !== undefined && !subscription?.isCurrent,
  };
});

export const catalogLoader = withCatalogAccess(async ({ request, profile }) => {
  const { filters, pageNumber } = readRequestFilters(request, CATALOG_FILTERS);
  const [page, genres] = await Promise.all([
    ContentsService.getContents(
      {
        search: filters.search,
        contentType: filters.type,
        genreId: filters.genreId,
        pageNumber,
        pageSize: CATALOG_PAGE_SIZE,
      },
      request.signal
    ),
    optional(GenresService.getGenres({ onlyActive: true }, request.signal), EMPTY_LIST),
  ]);
  const contents = page.items.filter((content) => isAvailableFor(content, profile));

  return {
    contents,
    hiddenCount: page.items.length - contents.length,
    totalCount: page.totalCount,
    totalPages: page.totalPages,
    genres: genres.list,
  };
});

// Lo propio del perfil. Un valor undefined es "no se pudo cargar": la pantalla no ofrece esa acción.
const getPersonal = async (profile, contentId, signal) => {
  const [watchlist, rating] = await Promise.all([
    optional(WatchlistService.getWatchlist(profile.id, signal)),
    optional(nullIfNotFound(RatingsService.getRating(profile.id, contentId, signal))),
  ]);

  return { inWatchlist: watchlist?.list.some(({ id }) => id === contentId), rating };
};

// Películas y series comparten el detalle: solo cambia de dónde sale el contenido.
const detailLoader = (paramName, getById) =>
  withCatalogAccess(async ({ request: { signal }, params, profile }) => {
    const contentId = params[paramName];
    const [content, summary, reviews, personal] = await Promise.all([
      getById(contentId, signal),
      optional(RatingsService.getRatingSummary(contentId, signal), null),
      optional(RatingsService.getContentRatings(contentId, {}, signal), NO_REVIEWS),
      profile ? getPersonal(profile, contentId, signal) : null,
    ]);
    const available = isAvailableFor(content, profile);

    return { content, summary, reviews, available, personal: available ? personal : null };
  });

export const movieLoader = detailLoader('movieId', MoviesService.getMovieById);
export const seriesLoader = detailLoader('seriesId', SeriesService.getSeriesById);
