# MoviesStoreWeb, Fase 3: documento técnico

| Dato | Valor |
|---|---|
| Versión | 1.8 (implementado: pasos W1 a W7) |
| Fecha | 28/12/2026 |
| API de referencia | MoviesStoreApi `2f880ab`, Fase 3 completa |
| Base de la web | MoviesStoreWeb `20784c1` más la reestructuración por features del 28/12/2026 |
| Documento relacionado | [fase3-documento-funcional.md](fase3-documento-funcional.md) (pantallas, reglas y layouts) |

## 1. Qué cambió en la API

La Fase 3 de la API agrega dos áreas, consumo y comercio, más un endpoint de configuración. Al empezar esta fase la web no usaba ninguno de estos endpoints, ni los del catálogo; el avance está en la sección 10.

| Recurso | Endpoints | Acceso |
|---|---|---|
| Perfiles | `GET`, `POST api/profiles`; `PUT`, `DELETE api/profiles/{id}` | Consumidor |
| Mi lista | `GET api/profiles/{profileId}/watchlist`; `PUT`, `DELETE .../watchlist/{contentId}` | Consumidor |
| Progreso | `PUT api/profiles/{profileId}/progress`; `GET .../continue-watching`; `GET .../history` | Consumidor |
| Valoración propia | `GET`, `PUT`, `DELETE api/profiles/{profileId}/ratings/{contentId}` | Consumidor |
| Valoraciones públicas | `GET api/catalog/contents/{contentId}/ratings`; `GET .../rating-summary` | Anónimo |
| Reproducción | `GET api/profiles/{profileId}/playback?contentId=` o `?episodeId=` | Consumidor con suscripción vigente |
| Planes | `GET api/commerce/plans`; `GET .../{id}` | Anónimo |
| Cotización | `GET api/commerce/plans/{id}/quote` | Consumidor |
| Planes, gestión | `POST`, `PUT {id}`, `DELETE {id}` en `api/commerce/plans` | Administrador |
| Suscripción propia | `GET .../subscriptions/me`; `POST .../subscriptions`; `POST .../me/renew`; `POST .../me/cancel` | Consumidor |
| Suscripciones | `GET api/commerce/subscriptions` | Administrador |
| Pagos | `GET api/commerce/payments/me` (consumidor); `GET api/commerce/payments` (administrador) | Según ruta |
| Medios de pago | `GET api/configuration/payment-methods` | Autenticado |

**Cambio que afecta a endpoints existentes:** para quien no es administrador, `GET api/catalog/movies/{id}` y `GET api/catalog/media-assets` solo devuelven tráileres. Los videos, subtítulos y audios llegan únicamente por `playback`.

**Rol del administrador:** la cuenta sembrada tiene solo el rol `Administrator`, no `Consumer`. Todos los endpoints de consumidor le responden 403, así que la web no debe llamarlos con esa sesión.

## 2. Decisiones de arquitectura

### 2.1 Se mantiene el flujo de capas

```
Lectura:    ruta → loader  →  Service  →  httpClient  →  API
                     ↓ datos
            Componente → hook (lee los datos del loader y expone reload)

Escritura:  Componente → hook (useApi, immediate: false) → Service → httpClient → API
```

- Los loaders llaman a los services: nunca usan `fetch` ni arman URLs.
- El componente no usa `useLoaderData` directamente. Lo hace un hook del dominio, con la misma forma que `useUsers` (`{ datos, error, reload }`).
- Los componentes de presentación (tarjetas, filas, diálogos) reciben todo por `props`.
- El estado local (diálogos abiertos, avisos, formularios) va en `useState` y `useForm`.

### 2.2 Cargar los datos antes de renderizar

Los loaders necesitan un *data router*. `src/app/router.jsx` ya usa `createBrowserRouter` con `react-router-dom` 6.30.6: **no hay dependencias nuevas**.

| Necesidad | Solución |
|---|---|
| Datos listos al pintar la pantalla | `loader` por ruta, con `Promise.all` para las peticiones en paralelo |
| Primera carga de la SPA | `fallbackElement` del `RouterProvider` con `PageLoader` |
| Aviso de carga al navegar | `useNavigation()` en `MainLayout`: barra de progreso superior |
| Error de carga | `errorElement` con `RouteError` (ya existe): mensaje según el estado HTTP y botón Reintentar |
| Cancelar al navegar | `request.signal` se pasa al service; `httpClient` ya lo acepta |
| Refrescar después de guardar | `useRevalidator()` dentro del hook, expuesto como `reload` |
| Filtros y página | En la URL (`useSearchParams`): el loader los lee de `request.url` y el botón Atrás funciona |

Los datos secundarios no deben tumbar la pantalla. Si falla el resumen de valoraciones, el detalle se muestra igual. Lo resuelve `optional(promesa, valorAlternativo)` en [optional.js](../movies-store-web/src/app/loaders/optional.js), que deja pasar la sesión vencida, la navegación cancelada y el perfil borrado. Si no se pudo saber si el título está en *Mi lista* o si ya fue valorado, la pantalla no ofrece esa acción.

### 2.3 Los loaders se ejecutan antes que `PrivateRoute`

React Router ejecuta los loaders de todas las rutas que coinciden **antes** de renderizar. `PrivateRoute` y `AdminRoute` son componentes, así que no evitan la petición. Sin una guarda en el loader, una visita sin sesión llamaría igual a la API.

La solución es envolver los loaders y conservar los guardas actuales:

- `withSession(loader)`: sin sesión devuelve `null` sin llamar a la API, y `PrivateRoute` redirige a `/login` recordando el destino. Si el token venció con la aplicación abierta, avisa a `AuthProvider` para que cierre la sesión.
- `withRole(role, loader)`: además exige el rol; si falta, vuelve al inicio.
- `withOptionalSession(loader)`: para `/plans`, que es pública. El loader recibe `user: null` si no hay sesión o si dejó de servir.

Están en [withSession.js](../movies-store-web/src/app/loaders/withSession.js). [withProfile.js](../movies-store-web/src/app/loaders/withProfile.js) agrega la guarda del perfil:

- `withProfile(loader)`: solo consumidores y con perfil elegido; sin él se va a `/profiles`. El loader recibe `profile`.

Inicio, catálogo y detalle también los ve el administrador. Usan `withCatalogAccess`: exige perfil solo si el usuario es consumidor y pasa `profile: null` al administrador, con lo que el loader omite las peticiones de consumo.

### 2.4 Perfil activo

- `api/profileStorage.js` guarda en `sessionStorage` el perfil elegido junto al id de la cuenta. Si el id no coincide con el del token, lo ignora.
- `useProfile` lo expone (`profile`, `selectProfile`). Lee del almacenamiento con `useSyncExternalStore`: loaders y componentes comparten una sola fuente y no hace falta un contexto propio.
- Se borra al cerrar sesión. `profilesLoader` ajusta la copia guardada cada vez que trae los perfiles: la actualiza si se editó y la borra si ya no existe.
- Si una petición con el perfil responde 404 con `Profile` en el detalle (otra pestaña lo borró), se limpia y se vuelve a `/profiles`.

El loader lee del almacenamiento y no del contexto porque se ejecuta fuera de React, igual que hace hoy `httpClient` con el token.

### 2.5 Rutas y loaders por área

`src/app/router.jsx` solo ensambla. Existen `authRoutes`, `catalogRoutes` (con `/`), `consumptionRoutes` (con `/profiles`), `adminRoutes` (con `/admin/users`), `withSession.js`, `withProfile.js`, `catalogLoaders.js` y `consumptionLoaders.js`; el resto se crea con sus pantallas:

```
src/app/
├── App.jsx                    sesión y rutas
├── router.jsx                 ensambla las rutas
├── routes/
│   ├── authRoutes.jsx         /login, /register
│   ├── catalogRoutes.jsx      /, /catalog, /movies/:movieId, /series/:seriesId
│   ├── consumptionRoutes.jsx  /profiles, /my-list, /history, /watch/*
│   ├── commerceRoutes.jsx     /plans, /subscribe/:planId, /account/*
│   └── adminRoutes.jsx        /admin/*
└── loaders/
    ├── withSession.js
    ├── withProfile.js
    ├── catalogLoaders.js
    ├── consumptionLoaders.js
    ├── commerceLoaders.js
    └── adminLoaders.js
```

```jsx
// src/app/routes/consumptionRoutes.jsx
const MyListPage = lazy(() => import('@/pages/MyListPage'));

export const consumptionRoutes = [{ path: '/my-list', element: <MyListPage />, loader: myListLoader }];
```

Los loaders se importan de forma normal, no con `React.lazy`: así los datos y el código de la página se descargan a la vez.

| Grupo | Guardas y layout |
|---|---|
| Catálogo | `PrivateRoute` → `MainLayout` |
| Mi lista, historial y cuenta | `PrivateRoute` → `MainLayout` → `ConsumerRoute` |
| Perfiles y reproductor | `PrivateRoute` → `ConsumerRoute` → `FullScreenLayout`, sin barra superior |
| Administración | `PrivateRoute` → `MainLayout` → `AdminRoute` → `AdminLayout` (pestañas). `/admin` lleva a `/admin/users` |
| Planes | `MainLayout`, con o sin sesión |

## 3. Mapa de rutas

Los códigos `P-xx` son los del documento funcional.

| Pantalla | Ruta | Página (`src/pages`) | Loader: peticiones |
|---|---|---|---|
| P-01 | `/profiles` | `ProfilesPage` | Perfiles, suscripción propia (para el límite) |
| P-02 | `/` | `HomePage` (se reescribe) | Películas, series; con perfil: *Seguir viendo* y *Mi lista* |
| P-03 | `/catalog?type=&genreId=&search=&page=` | `CatalogPage` | Contenidos filtrados, géneros activos |
| P-04 | `/movies/:movieId` | `MoviePage` | Película, resumen y reseñas; con perfil: valoración propia y *Mi lista* |
| P-05 | `/series/:seriesId` | `SeriesPage` | Serie, resumen y reseñas; con perfil: valoración propia y *Mi lista* |
| P-06 | `/watch/movies/:movieId`, `/watch/episodes/:episodeId` | `WatchPage` | Reproducción |
| P-07 | `/my-list` | `MyListPage` | *Mi lista* |
| P-08 | `/history?page=` | `HistoryPage` | Historial paginado |
| P-09 | `/plans` | `PlansPage` | Planes activos; si es consumidor, suscripción propia |
| P-10 | `/subscribe/:planId`, `/account/subscription/renew` | `CheckoutPage` | Plan (o suscripción propia), medios de pago, bancos |
| P-11 | `/account/subscription` | `SubscriptionPage` | Suscripción propia |
| P-12 | `/account/payments?page=` | `MyPaymentsPage` | Pagos propios |
| P-13 | `/admin/plans` | `PlansAdminPage` | Todos los planes |
| P-14 | `/admin/subscriptions?search=&planId=&onlyCurrent=&page=` | `SubscriptionsAdminPage` | Suscripciones, planes |
| P-15 | `/admin/payments?status=&from=&to=&accountId=&page=` | `PaymentsAdminPage` | Pagos; con `accountId`, la cuenta |

`/admin/users` conserva `UsersPage` y sus hooks: solo se mueve su definición a `adminRoutes.jsx`.

## 4. Servicios

Clases con métodos `static`, como `UsersService`, dentro de cada feature:

| Feature | Services |
|---|---|
| `catalog` | Contents, Movies, Series, Genres |
| `profiles` | Profiles |
| `watchlist` | Watchlist |
| `playback` | Playback, WatchProgress |
| `ratings` | Ratings |
| `commerce` | Plans, Subscriptions, Payments, PaymentMethods, Banks |

 Todos los listados simples llegan como `{ list: [...] }` y los paginados como `{ items, totalCount, totalPages, ... }`.

| Service (nuevo) | Métodos |
|---|---|
| `ContentsService` | `getContents(filters)`, `getContentRatings(id, page)`, `getRatingSummary(id)` |
| `MoviesService` | `getMovieById(id)` |
| `SeriesService` | `getSeriesById(id)` |
| `GenresService` | `getGenres({ onlyActive })` |
| `ProfilesService` | `getProfiles()`, `createProfile(profile)`, `updateProfile(id, profile)`, `deleteProfile(id)` |
| `WatchlistService` | `getWatchlist(profileId)`, `addContent(profileId, contentId)`, `deleteContent(profileId, contentId)` |
| `WatchProgressService` | `getContinueWatching(profileId)`, `getHistory(profileId, page)`, `updateProgress(profileId, progress, options)` |
| `RatingsService` | `getRating(profileId, contentId)`, `updateRating(...)`, `deleteRating(...)` |
| `PlaybackService` | `getPlayback(profileId, { contentId, episodeId })` |
| `PlansService` | `getPlans({ onlyActive })`, `getPlanById(id)`, `getPlanQuote(id, payment)`, `createPlan(plan)`, `updatePlan(id, plan)`, `deletePlan(id)` |
| `SubscriptionsService` | `getSubscriptions(filters)`, `getCurrentSubscription()`, `createSubscription(data)`, `renewSubscription(payment)`, `cancelSubscription()` |
| `PaymentsService` | `getPayments(filters)`, `getMyPayments(page)` |
| `PaymentMethodsService` | `getPaymentMethods()` |
| `BanksService` | `getBanks()` |

```js
// src/features/watchlist/services/WatchlistService.js
import { del, get, put } from '@/api/httpClient';

const resource = (profileId) => `/api/profiles/${encodeURIComponent(profileId)}/watchlist`;

export default class WatchlistService {
  // GET api/profiles/{profileId}/watchlist -> GenericObjectDto<ContentSummaryDto>
  static getWatchlist(profileId, signal) {
    return get(resource(profileId), { signal });
  }

  // PUT api/profiles/{profileId}/watchlist/{contentId} -> 204, también si ya estaba
  static addContent(profileId, contentId) {
    return put(`${resource(profileId)}/${encodeURIComponent(contentId)}`);
  }

  // DELETE api/profiles/{profileId}/watchlist/{contentId} -> 204, aunque no estuviera
  static deleteContent(profileId, contentId) {
    return del(`${resource(profileId)}/${encodeURIComponent(contentId)}`);
  }
}
```

**404 que no son errores.** `subscriptions/me` responde 404 si la cuenta nunca se suscribió, y `ratings/{contentId}` si el perfil no valoró. El service propaga el error, según la convención, y el loader lo convierte en `null` con un helper `nullIfNotFound(promise)`.

## 5. Hooks

| Tipo | Hooks |
|---|---|
| Base | `useLoaderResource`: une `useLoaderData` y `useRevalidator` |
| Lectura | `useProfiles`, `useHome`, `useCatalog`, `useContentDetail` (películas y series), `useReviews`, `useWatchlist`, `useWatchHistory`, `usePlans`, `useCheckout`, `useSubscription`, `useMyPayments`, `usePlansAdmin`, `useSubscriptionsAdmin`, `usePaymentsAdmin` |
| Lectura por evento | `usePlanQuote` (cotiza al cambiar medio, banco o cuotas), `usePlayback` (también recibe los datos del loader) |
| Escritura | `useSaveProfile`, `useDeleteProfile`, `useToggleWatchlist`, `useSaveRating`, `useDeleteRating`, `useSubscribe`, `useRenewSubscription`, `useCancelSubscription`, `useSavePlan`, `useDeletePlan`, `useWatchProgress` |
| Contexto y URL | `useProfile`, `useQueryFilters` (filtros y página en la URL), `useSearchText` (buscador que se aplica al dejar de escribir) |

```js
// src/hooks/useLoaderResource.js
import { useLoaderData, useRevalidator } from 'react-router-dom';

// Lecturas que carga el loader de la ruta antes de renderizar.
export const useLoaderResource = () => {
  const data = useLoaderData();
  const { revalidate, state } = useRevalidator();
  return { data, reloading: state === 'loading', reload: revalidate };
};
```

```js
// src/features/watchlist/hooks/useToggleWatchlist.js
export const useToggleWatchlist = (contentId, initialInList) => {
  const { profile } = useProfile();
  const [inList, setInList] = useState(initialInList);
  const { loading, error, execute } = useApi(
    (add) =>
      add
        ? WatchlistService.addContent(profile.id, contentId)
        : WatchlistService.deleteContent(profile.id, contentId),
    [profile.id, contentId],
    { immediate: false }
  );

  // El error lo expone useApi: el botón conserva el estado anterior.
  const toggle = async () => {
    try {
      await execute(!inList);
      setInList(!inList);
    } catch {
      // Sin cambios en pantalla.
    }
  };

  return { inList, toggle, loading, error };
};
```

`useLoaderData` conserva el estado local al pasar de una película a otra, porque la ruta es la misma. Las pantallas de detalle deben llevar `key={contentId}` en el contenido para reiniciarlo.

## 6. Componentes compartidos y archivos modificados

**Ya disponibles en `src/components`:** `Button`, `Input`, `Select`, `Textarea`, `FormField`, `Modal`, `Alert`, `Pagination`, `PageLoader`, `RouteError`, `EmptyState`, `ConfirmDialog`, `NavigationProgress`, `Checkbox`, `ButtonLink` (enlace interno o externo), `Poster`, `Badge`, `Table`, `PageSection`.

**Componentes nuevos sin ruta**

| Componente | Uso |
|---|---|
| `features/catalog/components/` (**implementado**): `ContentCard`, `ContentRow`, `ContentGrid`, `CatalogFilters`, `ContentDetail`, `CreditsList`, `EpisodesSection` | Tarjeta de póster, fila horizontal, cuadrícula, filtros, y detalle con reparto y episodios |
| `features/watchlist/components/WatchlistButton` (**implementado**) | Agregar o quitar de *Mi lista* |
| `features/watchlist/components/RemoveFromListButton` (**implementado**) | Quitar un título desde la pantalla *Mi lista* |
| `features/playback/components/HistoryList` (**implementado**) | Filas del historial |
| `features/playback/components/`: `VideoPlayer`, `PlayerHeader`, `PlayerControls` (**implementado**) | Reproductor. `usePlayerScreen` une sus hooks: `useVideoPlayer`, `useSaveProgress`, `useSubtitles`, `useFullscreen` y `useIdle` |
| `features/ratings/components/` (**implementado**): `ReviewsSection`, `ReviewsList`, `RatingDialog`, `DeleteRatingDialog`, `RatingInput`, `RatingStars`, `RatingSummary` | Valorar y leer reseñas |
| `features/profiles/components/` (**implementado**): `ProfileCard`, `AddProfileCard`, `ProfileAvatar`, `ProfileFormDialog`, `DeleteProfileDialog`, `ProfileMenu` | Selector, alta, edición y borrado de perfiles, y menú de la barra |
| `features/commerce/components/` (**implementado**): `PlanCard`, `PaymentFields`, `QuoteSummary`, `UncertainPaymentAlert`, `SubscriptionCard`, `CancelSubscriptionDialog`, `SubscriptionNotice`, `PaymentsTable` | Planes, pago, suscripción propia, aviso de Inicio y pagos |
| `features/commerce/components/` (**implementado**, W7): `PlansTable`, `PlanFormDialog`, `PlanStatusDialog`, `DeletePlanDialog`, `SubscriptionsTable`, `SubscriptionsFilters`, `SubscriptionBadge`, `PaymentsFilters` | Administración de planes, suscripciones y pagos. `PaymentsTable` se comparte con *Mis pagos* (`showAccount`) |
| `layouts/AdminLayout`, `layouts/AdminNav` (**implementado**) | Pestañas de administración |

**Archivos existentes que cambian**

| Archivo | Cambio |
|---|---|
| `app/router.jsx` | Áreas de consumo y comercio (2.5) |
| `api/httpClient.js` | Acepta `keepalive` para guardar el progreso al salir del reproductor |
| `layouts/MainLayout.jsx` y `.css` | Navegación nueva, enlaces de historial, suscripción y pagos en el menú de perfil, y versión sin sesión para `/plans` |
| `pages/HomePage.jsx` y `.css` | Reemplaza el texto provisorio por las filas de contenido |
| `INSTRUCCIONES-SPA.md` y `CLAUDE.md` | Loaders, rutas por área y services nuevos |

**Constantes (ya creadas en W1).** Los enums viajan como números, igual que los de cuentas.

| Archivo | Valores |
|---|---|
| `constants/catalog.js` | `CONTENT_TYPE` (1 película, 2 serie), `AGE_RATING` (0, 7, 13, 16, 18), `CREDIT_ROLE` (1 a 4), `MEDIA_ASSET_TYPE` (1 video, 2 tráiler, 3 subtítulo, 4 audio), `MEDIA_QUALITY` (1 SD, 2 HD, 3 Full HD, 4 4K) |
| `constants/commerce.js` | `SUBSCRIPTION_STATUS` (1 activa, 2 cancelada), `PAYMENT_STATUS` (1 aprobado, 2 rechazado), `BILLING_PERIOD_LABELS` (1, 3, 6, 12) |
| `constants/apiMessages.js` | Traducción de los mensajes de la API |

## 7. Errores

La API responde los mensajes en inglés, así que se traducen en un solo lugar. Un mensaje desconocido se reemplaza por uno genérico.

| HTTP | Situación | Comportamiento |
|---|---|---|
| 400 | `errors` por campo | Mensaje junto al campo o en la alerta del formulario |
| 401 | Token vencido o cuenta inactiva | Lo resuelve `AuthProvider`, como hoy |
| 403 | En `playback` | Pantalla "Necesitas una suscripción" con acceso a `/plans` |
| 403 | En el resto | "No tienes permisos para ver esta pantalla" |
| 404 | Contenido, plan o perfil | `RouteError` con enlace al inicio |
| 502 o sin red | API apagada | "No hay conexión con el servidor de MoviesStore" y Reintentar |

| Mensaje de la API | Texto en la web |
|---|---|
| `The account has reached the maximum number of profiles.` | Llegaste al máximo de perfiles de tu plan. |
| `A profile with the same name already exists in the account.` | Ya tienes un perfil con ese nombre. |
| `A kids profile cannot have an age rating above Plus7.` | Un perfil infantil admite hasta +7. |
| `The content is not available for the profile's age rating.` | Este título no está disponible para tu perfil. |
| `The number of dues is not allowed for this payment method.` | Ese medio de pago no permite esa cantidad de cuotas. |
| `The payment was rejected.` | El pago fue rechazado. Prueba con otro medio. |
| `The account already has a current subscription.` | Ya tienes una suscripción vigente. |
| `The plan is not active.` | Este plan ya no está disponible. |
| `The plan has subscriptions or payments. Deactivate it instead.` | El plan está en uso. Desactívalo en lugar de borrarlo. |
| `A plan with the same code already exists.` | Ya existe un plan con ese código. |

## 8. Puntos delicados

**Reproductor**

- Usa `<video>` nativo. El orden de respuesta de `playback` es 404 y 400 (contenido) antes que 403 (suscripción).
- `durationSeconds` sale de `video.duration`, redondeado y mayor que 0. `positionSeconds` nunca puede superarlo: la API lo rechaza con 400.
- Antes de reproducir no se guarda nada: abrir y cerrar un título ya visto no lo marca como empezado.
- Al cambiar de calidad se retoma en el mismo segundo, y en pausa si estaba en pausa.
- El progreso se guarda cada 15 segundos de reproducción, al pausar, al terminar y al salir. Al salir se usa `keepalive`; `sendBeacon` no sirve porque no permite enviar el token.
- Un fallo al guardar el progreso no interrumpe el video.
- Si `assets` no trae ningún video, se avisa que el plan no incluye las calidades disponibles o que el título no tiene video.
- Los subtítulos solo funcionan en formato WebVTT y con CORS habilitado en el servidor de archivos. Se descargan aparte y se entregan al `<track>` como dirección local, así el video no necesita CORS. Las pistas de audio separadas no se pueden combinar con `<video>` nativo: quedan fuera.

**Pagos**

- El botón se deshabilita mientras se procesa. En la API, dos renovaciones simultáneas cobran y suman dos períodos, y dos altas simultáneas pueden dejar un pago aprobado sin suscripción.
- No se reintenta un pago de forma automática. Si no hay respuesta o el servidor falla, `usePayPlan` bloquea el formulario hasta que el usuario pulse Comprobar: si la suscripción cambió, el pago se hizo; si no, permite otro intento. Una guarda con `useRef` frena además dos envíos en el mismo instante.
- `usePlanQuote` solo entrega una cotización de los datos elegidos en ese momento, así que el importe del botón nunca es el de la elección anterior.
- La web no pide ni guarda datos de tarjetas. La pasarela actual es simulada y aprueba todos los cobros.

**Datos**

- `GET banks` devuelve también los inactivos: se filtran por `active`.
- `PUT plans/{id}` reemplaza todos los campos. El formulario debe reenviar `productCategoryId` tal como llegó, o se perdería la categoría del plan. Activar y desactivar parte del plan recién consultado, para no deshacer el cambio de otro administrador.
- La API ignora los filtros con valores que no existen, en lugar de responder 400. Un rango de fechas al revés sí lo rechaza: la web lo avisa sin consultarla.
- `getUserFromToken` trata como vencida una sesión de más de 24 horas (`expires_in` = 86400 segundos).

## 9. Carencias de la API

Ninguna impide empezar. Se indica cómo se resuelve hoy en el front.

| # | Carencia | Efecto y solución provisoria |
|---|---|---|
| 1 | El catálogo no filtra por clasificación | Se filtra en el cliente: una página puede mostrar menos títulos que los pedidos y el total no coincide. **Conviene agregar `MaxAgeRating` a `GetContentWithPagination`** |
| 2 | `PaymentDto` no trae el nombre de usuario | La lista de pagos muestra el id abreviado, que filtra por esa cuenta; al filtrar se consulta `api/users/{id}` para mostrar el correo |
| 3 | No hay endpoint de categorías de producto | El formulario de planes no permite elegirla |
| 4 | No informa qué cuotas admite cada medio | Se ofrecen 1, 3, 6 y 12, y la cotización avisa si no se permite |
| 5 | No indica si un contenido está en *Mi lista* | Se carga la lista completa y se busca en ella |
| 6 | El pago no recibe el total cotizado ni una clave de idempotencia | Si el precio o la promoción cambian entre la cotización y el pago, se cobra el valor nuevo. **Conviene que la API rechace un total distinto del mostrado y un cobro repetido** |
| 7 | `playback` no trae el nombre de la serie | El reproductor muestra solo el título del episodio |
| 8 | No hay endpoint para corregir un pago aprobado sin suscripción | La web lo resalta; se resuelve por fuera |

## 10. Plan de implementación

| Paso | Contenido | Depende de |
|---|---|---|
| W1 (**implementado**) | Rutas por área, guardas de loaders, constantes, filtros en la URL y componentes compartidos | — |
| W2 (**implementado**) | Perfiles (P-01) y perfil activo | W1 |
| W3 (**implementado**) | Inicio, catálogo y detalles (P-02 a P-05), con *Mi lista* y valoraciones | W2 |
| W4 (**implementado**) | *Mi lista* e historial (P-07, P-08) | W3 |
| W5 (**implementado**) | Planes, pago, suscripción y pagos (P-09 a P-12) | W1 |
| W6 (**implementado**) | Reproductor (P-06) | W3, W5 |
| W7 (**implementado**) | Administración (P-13 a P-15) | W1 |

Cada paso termina con `npm run build` sin errores y una prueba manual contra la API local. El proyecto no tiene tests automáticos. No se hace commit ni push.

**Requisito para probar:** la base StoreDB tiene planes y medios de pago, pero **el catálogo está vacío**. Para ver W3 con datos reales hay que cargar por la API géneros, al menos una película y una serie publicadas, y un video activo para W6. La web no tiene pantallas para cargarlo.
