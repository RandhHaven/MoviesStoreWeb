// src/features/catalog/components/EpisodesSection.jsx
import { ButtonLink } from '@/components/ButtonLink';
import { Select } from '@/components/Input';
import { Poster } from '@/components/Poster';
import { watchEpisodePath } from '@/utils/watchPath';
import { useSeasons } from '../hooks/useSeasons';
import { seasonLabel } from '../utils/contentRules';
import './EpisodesSection.css';

/**
 * Episodios de la temporada elegida. Con una sola temporada no hay selector.
 * @param {{ seasons?: object[], canWatch?: boolean }} props canWatch: muestra ▶ en cada episodio
 */
export const EpisodesSection = ({ seasons = [], canWatch = false }) => {
  const { season, seasonOptions, handleSeasonChange } = useSeasons(seasons);
  const episodes = season?.episodes ?? [];

  return (
    <section>
      <header className="episodes-header">
        <h2 className="episodes-title">Episodios</h2>
        {seasons.length > 1 && (
          <Select aria-label="Temporada" options={seasonOptions} value={season.id} onChange={handleSeasonChange} />
        )}
        {seasons.length === 1 && <span className="episodes-season">{seasonLabel(season)}</span>}
      </header>

      {episodes.length === 0 ? (
        <p className="episodes-empty">Todavía no hay episodios disponibles.</p>
      ) : (
        <ol className="episodes-list">
          {episodes.map(({ id, number, title, synopsis, durationMinutes, thumbnailUrl }) => (
            <li key={id} className="episodes-item">
              <div className="episodes-thumbnail">
                <Poster url={thumbnailUrl} shape="landscape" />
              </div>
              <div className="episodes-text">
                <h3 className="episodes-name">
                  {number}. {title}
                </h3>
                {synopsis && <p className="episodes-synopsis">{synopsis}</p>}
              </div>
              <span className="episodes-duration">{durationMinutes} min</span>
              {canWatch && (
                <ButtonLink to={watchEpisodePath(id)} size="small" label={`Ver ${number}. ${title}`}>
                  ▶
                </ButtonLink>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
};
