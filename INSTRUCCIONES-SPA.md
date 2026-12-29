# Instrucciones para construir la SPA MoviesStoreWeb

Guía obligatoria para cualquier desarrollo en `movies-store-web/`. Las convenciones se tomaron del código actual; si hay varias alternativas, se elige la más usada en el proyecto.

## 1. Stack

- **React 18** con componentes funcionales y hooks. No usar componentes de clase.
- **Vite** como bundler y servidor de desarrollo (`npm run dev`, `npm run build`).
- **JavaScript (`.jsx` / `.js`)**, sin TypeScript, igual que el código existente.
- Backend: **MoviesStoreApi** (`../MoviesStoreApi`, .NET 6), expuesto en `https://localhost:44312`.

## 2. Estructura de carpetas

```
movies-store-web/src/
├── main.jsx                   # Punto de entrada
├── app/
│   ├── App.jsx                # AuthProvider + RouterProvider
│   ├── router.jsx             # Ensambla guardas, layouts y rutas (createBrowserRouter, errorElement)
│   ├── routes/                # <área>Routes.jsx: rutas y páginas (React.lazy) de cada área
│   └── loaders/               # withSession, withRole, withOptionalSession y <área>Loaders.js: datos de cada pantalla
├── api/
│   ├── httpClient.js          # Único punto que llama a fetch (URL base, headers, token, errores)
│   ├── tokenStorage.js        # Guarda el JWT en sessionStorage y lee sus claims
│   └── profileStorage.js      # Perfil activo; en componentes se usa useProfile
├── assets/                    # styles/index.css (tema), imágenes y SVG
├── components/                # UI genérica, sin dominio: Button, Input, FormField, Modal, Alert, Pagination…
├── constants/                 # Valores compartidos entre features (mismos valores que los enums de la API)
├── features/
│   └── <dominio>/             # auth, users…
│       ├── components/        # Componentes exclusivos del dominio (.jsx + .css)
│       ├── context/           # Solo si el dominio comparte estado (auth/AuthProvider)
│       ├── hooks/             # use<Algo>.js
│       ├── services/          # <Recurso>Service.js, una clase por recurso de la API
│       └── utils/             # Reglas y textos puros del dominio
├── hooks/                     # Hooks globales: useApi, useLoaderResource, useQueryFilters, useForm…
├── layouts/                   # MainLayout (con sesión), AuthLayout (login, registro) y FullScreenLayout (sin barra)
├── pages/                     # Una página por ruta: conecta hooks y componentes
└── utils/                     # Funciones puras globales
```

Reglas de dependencias:

- `app` → `pages` y `layouts` → `features` → `components`, `hooks`, `api`, `constants`, `utils`. Nunca al revés.
- `components/` no importa de `features/`. Una feature solo usa de otra `auth/hooks/useAuth` y `profiles/hooks/useProfile`; lo que compartan más de dos va a la carpeta global.
- Entre carpetas se importa con `@/` (alias de `src/`); dentro de la misma feature, con ruta relativa.
- `api/` y `constants/` son infraestructura compartida: no pertenecen a una sola feature ni son funciones puras.

## 3. Flujo de capas

```
Componente  →  Custom Hook  →  Service  →  httpClient  →  MoviesStoreApi
 (pinta)       (estado)       (endpoint)   (fetch)
```

Reglas:

- **Un componente nunca llama a `fetch` ni a un service directamente.** Siempre pasa por un custom hook.
- **Un hook nunca arma URLs.** Llama a métodos del service.
- **Un service nunca usa `fetch` directamente.** Usa `httpClient`.
- Ninguna capa importa de una capa superior (un service no importa hooks ni componentes).

## 4. Capa HTTP (`src/api/httpClient.js`)

- La URL base sale de la variable de entorno `VITE_API_BASE_URL` (archivos `.env.development` / `.env.production`). Prohibido escribir `https://localhost:44312` a mano en services o componentes.
- En desarrollo `VITE_API_BASE_URL` va vacía y Vite reenvía `/api/*` a `VITE_API_PROXY_TARGET` (ver `vite.config.js`). Así se evita CORS, porque la API no lo tiene configurado. Si la API está apagada, el proxy responde 502.
- Expone funciones `get`, `post`, `put`, `del` que:
  - Agregan `Content-Type: application/json` y, si hay sesión, `Authorization: Bearer <token>`.
  - Comprueban `response.ok`; si falla, lanzan un `ApiError` con `status` y el cuerpo de la respuesta. Los 400 de validación (FluentValidation / ProblemDetails) traen `errors` por campo.
  - Si la respuesta es `401` con token, avisan a `AuthProvider`, que cierra la sesión. Si el cuerpo trae `accountStatus` (la cuenta se bloqueó o inhabilitó), el login muestra el motivo.
  - Devuelven `null` en respuestas sin contenido (`204`) y el JSON parseado en las demás.
  - Aceptan un `AbortSignal` para que los hooks cancelen peticiones.

## 5. Capa de servicios (`src/features/<dominio>/services`)

Se mantiene el patrón actual: **clase exportada por defecto con métodos `static async`**.

```js
// src/features/catalog/services/MoviesService.js
import { get, post, put } from '@/api/httpClient';

const RESOURCE = '/api/catalog/movies';

export default class MoviesService {
  static getMovies({ pageNumber = 1, pageSize = 10, ...filters } = {}, signal) {
    return get(RESOURCE, { params: { pageNumber, pageSize, ...filters }, signal });
  }

  static getMovieById(id, signal) {
    return get(`${RESOURCE}/${id}`, { signal });
  }

  static createMovie(movie) {
    return post(RESOURCE, movie);
  }

  static updateMovie(id, movie) {
    return put(`${RESOURCE}/${id}`, movie);
  }
}
```

- Un service por recurso de la API: el nombre del archivo es el recurso en plural + `Service`.
- Los métodos se nombran con el verbo de la acción: `getX`, `getXById`, `createX`, `updateX`, `deleteX`.
- Los services no capturan errores para hacer `console.error`: los propagan para que el hook los gestione.
- Usar las **rutas REST nuevas** de la API. Las rutas `api/UsersUI/*` son alias heredados: no usarlas en código nuevo.

### Endpoints disponibles en MoviesStoreApi

| Service | Ruta base | Operaciones |
|---|---|---|
| `AuthService` | `api/users` | `POST signin` (login), `POST` (registro) |
| `UsersService` | `api/users` | `GET` (listado paginado, filtros `search`, `status`, `role`; solo admin), `GET me`, `GET {id}` (solo admin), `PUT {id}/status` (bloquear, inhabilitar o reactivar; solo admin) |
| `ContentsService` | `api/catalog/contents` | `GET` paginado, `PUT {id}/published`, `DELETE {id}`, `POST {id}/credits`, `DELETE {id}/credits/{creditId}` |
| `MoviesService` | `api/catalog/movies` | `GET` paginado, `GET {id}`, `POST`, `PUT {id}` |
| `SeriesService` | `api/catalog/series` | `GET` paginado, `GET {id}`, `POST`, `PUT {id}`, `POST {seriesId}/seasons` |
| `SeasonsService` | `api/catalog/seasons` | `PUT {id}`, `DELETE {id}`, `POST {seasonId}/episodes` |
| `EpisodesService` | `api/catalog/episodes` | `PUT {id}`, `DELETE {id}` |
| `GenresService` | `api/catalog/genres` | `GET`, `POST`, `PUT {id}`, `DELETE {id}` |
| `PeopleService` | `api/catalog/people` | `GET` paginado, `GET {id}`, `POST`, `PUT {id}`, `DELETE {id}` |
| `MediaAssetsService` | `api/catalog/media-assets` | `GET` (por propietario), `POST`, `DELETE {id}` |
| `PromotionsService` | `api/promotions` | `GET` paginado, `GET {id}`, `GET valid`, `GET valid/by-sale`, `POST`, `PUT {id}`, `PUT {id}/validity`, `DELETE {id}` |
| `BanksService` | `api/configuration/banks` | `GET`, `POST`, `PUT {id}` |
| `PlaybackService` | `api/profiles/{id}/playback` | `GET ?contentId=` o `?episodeId=`; también descarga el archivo de subtítulos |
| `PlansService` | `api/commerce/plans` | `GET`, `GET {id}` (públicos), `GET {id}/quote`; `POST`, `PUT {id}`, `DELETE {id}` (solo admin) |
| `SubscriptionsService` | `api/commerce/subscriptions` | `GET me`, `POST`, `POST me/renew`, `POST me/cancel`; `GET` (listado paginado; solo admin) |
| `PaymentsService` | `api/commerce/payments` | `GET me` paginado; `GET` (filtros `status`, `from`, `to`, `accountId`; solo admin) |
| `PaymentMethodsService` | `api/configuration/payment-methods` | `GET` |
| `CountriesService` | `api/configuration/countries` | `GET`, `POST` |

Notas de la API:

- Las escrituras del catálogo (POST/PUT/DELETE) requieren el rol **Administrator**; un usuario sin ese rol solo ve contenido publicado.
- Los listados paginados devuelven `PaginatedList` (`items`, `pageNumber`, `totalPages`, `totalCount`, `hasPreviousPage`, `hasNextPage`).
- Los listados simples devuelven `GenericObjectDto` (colección dentro de un objeto contenedor).
- Si se necesita un endpoint que no existe, se pide en la API. No se inventan rutas en el front.

## 6. Custom Hooks (`src/features/<dominio>/hooks` y `src/hooks`)

- Nombre en camelCase con prefijo `use`: `useMovies`, `useMovie`, `useLogin`, `useGenres`.
- Un archivo por hook, con `export const useX = (...) => { ... }`.
- Hook genérico base para no repetir lógica:

```js
// src/hooks/useApi.js
import { useCallback, useEffect, useState } from 'react';

export const useApi = (request, deps = [], { immediate = true } = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await request(...args);
      setData(result);
      return result;
    } catch (err) {
      if (err.name !== 'AbortError') setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    if (!immediate) return;
    const controller = new AbortController();
    execute(controller.signal).catch(() => {});
    return () => controller.abort();
  }, [execute, immediate]);

  return { data, loading, error, execute };
};
```

- Hooks de dominio construidos sobre el genérico, con una API clara para el componente:

```js
// src/features/catalog/hooks/useMovies.js
import { useApi } from '@/hooks/useApi';
import MoviesService from '../services/MoviesService';

export const useMovies = (pageNumber = 1, pageSize = 10) => {
  const { data, loading, error, execute } = useApi(
    (signal) => MoviesService.getMovies({ pageNumber, pageSize }, signal),
    [pageNumber, pageSize]
  );

  return { movies: data?.items ?? [], page: data, loading, error, reload: execute };
};
```

- Los hooks de **lectura** cargan al montar (`immediate: true`) y cancelan la petición al desmontar.
- Los hooks de **escritura** (`useCreateMovie`, `useLogin`) usan `immediate: false` y exponen una función (`create`, `login`) que el componente llama desde el evento.
- Estado de formularios: un hook `useForm(initialValues)` que devuelva `values`, `handleChange` y `reset`.
- Sesión: un hook `useAuth` (con un Context `AuthProvider`) que guarde el token, el usuario y el rol, y exponga `login`, `logout` e `isAdmin`.

## 7. Rutas

- `react-router-dom` 6 (la 7 exige Node 20; el entorno usa Node 16).
- Las rutas se declaran en `src/app/routes/<área>Routes.jsx` y `src/app/router.jsx` las ensambla con `createBrowserRouter`. Las pantallas que requieren sesión van dentro de `<PrivateRoute />` y `<MainLayout />`; las de administración, además, dentro de `<AdminRoute />` (bajo `/admin/*`), y las que son solo de consumidores, dentro de `<ConsumerRoute />`. Las de acceso van dentro de `<PublicRoute />` y `<AuthLayout />`.
- Cada página se importa con `React.lazy`. El `<Suspense>` lo ponen los layouts alrededor de `<Outlet />`.
- Los errores al renderizar o descargar una página los muestra `RouteError` (`errorElement`).
- Tras iniciar sesión navega `PublicRoute`: vuelve a la ruta que pidió `PrivateRoute`, con sus filtros, o al inicio. El formulario no navega.
- `AdminRoute` solo oculta pantallas: la API vuelve a comprobar el rol y responde 403.
- Para navegar se usan `<Link>` y `useNavigate`, nunca `<a href>` ni `window.location`.

### Cargar datos antes de renderizar

Las pantallas nuevas cargan sus datos en el `loader` de la ruta, no en un `useEffect`:

```
Lectura:    ruta → loader → Service → httpClient → API;  componente → hook (useLoaderResource)
Escritura:  componente → hook (useApi, immediate: false) → Service → httpClient → API
```

```js
// src/app/loaders/adminLoaders.js
export const plansAdminLoader = withRole(ROLES.ADMINISTRATOR, ({ request }) =>
  PlansService.getPlans({}, request.signal)
);
```

- Los loaders corren **antes** que `PrivateRoute`: los que necesitan sesión se envuelven siempre con `withSession` o `withRole`. Si trabajan sobre un perfil, con `withProfile`; inicio, catálogo y detalle, con `withCatalogAccess`. Una pantalla pública que muestra algo más con sesión usa `withOptionalSession`.
- Se pasa `request.signal` al service, y las peticiones independientes van en `Promise.all`.
- El componente no usa `useLoaderData`: lo hace el hook del dominio con `useLoaderResource`, que también da `reload`.
- Los filtros y la página de un listado van en la URL: `useQueryFilters` en el componente y `readRequestFilters` en el loader, con los mismos valores por defecto.
- Un dato secundario se pide con `optional(promesa, valorAlternativo)` (`app/loaders/optional.js`): si falla, el resto de la pantalla se muestra igual.
- Un 404 esperado (sin suscripción, sin valoración) se convierte en `null` con `nullIfNotFound`.
- Los errores 400 se muestran traducidos con `apiFieldErrors`; los textos están en `constants/apiMessages.js`.
- `UsersPage` es anterior a esta regla y carga con `useUsers`.

## 8. Estilos

- El tema está en `src/assets/styles/index.css` como variables CSS (`--ms-bg`, `--ms-primary`, `--ms-accent`, `--ms-surface`…): estética oscura de cine, rojo para la acción principal y dorado como acento. Se usan las variables, no colores escritos a mano.
- Los selectores de cada componente llevan su prefijo de clase. No se declaran estilos globales por etiqueta (`h1`, `button`, `input`, `a`) en el CSS de un componente.

## 9. Componentes

- Componentes funcionales con **export con nombre**: `export const MoviesList = () => { ... }`. Las páginas son la excepción: usan `export default`, que es lo que necesita `React.lazy`.
- Los `.jsx` solo pintan. Estado, efectos y envíos van en un hook (`useLoginForm`, `useUsersAdmin`).
- Props desestructuradas y con valor por defecto cuando son opcionales. Máximo orientativo: 150 líneas por componente.
- Nombre del archivo y del componente en PascalCase.
- CSS junto al componente, con clases en kebab-case y el prefijo del componente (`users-table-email`). Los de `src/components` usan el prefijo `ui-`.
- Antes de crear un botón, campo, diálogo, aviso o paginación, se usan los de `src/components`.
- La primera línea de cada `.js` y `.jsx` es un comentario con su ruta (`// src/...`).
- Cada pantalla que carga datos pinta tres estados: carga, error y datos (y vacío cuando aplique).
- Las rutas de import respetan mayúsculas y minúsculas del nombre del archivo.

## 10. Calidad

- No dejar `console.log` de depuración.
- No guardar credenciales en el código. El login actual escrito a mano (`admin` / `password`) se sustituye por `POST api/users/signin`.
- Antes de dar algo por terminado: `npm run build` sin errores y prueba manual contra la API local.
