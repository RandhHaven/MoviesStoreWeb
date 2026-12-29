# MoviesStoreWeb, Fase 3: documento funcional

| Dato | Valor |
|---|---|
| Versión | 1.1 (implementado en la web) |
| Fecha | 28/12/2026 |
| Documento relacionado | [fase3-documento-tecnico.md](fase3-documento-tecnico.md) |
| Reglas de la API | `MoviesStoreApi/docs/documento-tecnico-funcional.md`, sección 4 (códigos `CU` y `RN`) |

## 1. Objetivo

Antes de esta fase la web permitía registrarse, iniciar sesión y administrar cuentas. Con estos cambios pasa a ser un servicio de streaming por suscripción: el consumidor elige un perfil, explora el catálogo, se suscribe, mira, retoma y valora. El administrador gestiona los planes y consulta suscripciones y pagos.

## 2. Quién puede hacer qué

| Actor | Pantallas |
|---|---|
| Visitante (sin sesión) | Planes, inicio de sesión y registro |
| Consumidor | Todas, salvo administración |
| Administrador | Administración, y el catálogo en modo consulta: sin perfil, lista, valoraciones ni reproducción |

## 3. Pantallas

Son 14 pantallas nuevas y una existente que se rehace (Inicio).

| Código | Pantalla | Ruta | Actor | Caso de uso |
|---|---|---|---|---|
| P-01 | Selector y gestión de perfiles | `/profiles` | Consumidor | CU-01 |
| P-02 | Inicio (se rehace) | `/` | Consumidor, administrador | CU-02, CU-04 |
| P-03 | Catálogo | `/catalog` | Consumidor, administrador | — |
| P-04 | Detalle de película | `/movies/:movieId` | Consumidor, administrador | CU-02, CU-05, CU-06 |
| P-05 | Detalle de serie | `/series/:seriesId` | Consumidor, administrador | CU-02, CU-05, CU-06 |
| P-06 | Reproductor | `/watch/...` | Consumidor suscripto | CU-03, CU-07 |
| P-07 | Mi lista | `/my-list` | Consumidor | CU-02 |
| P-08 | Historial | `/history` | Consumidor | CU-04 |
| P-09 | Planes | `/plans` | Todos | CU-08 |
| P-10 | Pago (alta y renovación) | `/subscribe/:planId`, `/account/subscription/renew` | Consumidor | CU-09, CU-10, CU-11, CU-16 |
| P-11 | Mi suscripción | `/account/subscription` | Consumidor | CU-12, CU-13 |
| P-12 | Mis pagos | `/account/payments` | Consumidor | CU-13 |
| P-13 | Administración de planes | `/admin/plans` | Administrador | CU-14 |
| P-14 | Administración de suscripciones | `/admin/subscriptions` | Administrador | CU-15 |
| P-15 | Administración de pagos | `/admin/payments` | Administrador | CU-15 |

## 4. Navegación

```
Registro / Login ──► P-01 Perfiles ──► P-02 Inicio ──► P-03 Catálogo ──► P-04 / P-05 Detalle
                                          │                                   │
                                          ├──► P-07 Mi lista ─────────────────┤
                                          └──► P-08 Historial                 ▼
                                                                        P-06 Reproductor
                                                                              │ sin suscripción
                     P-11 Mi suscripción ◄── P-10 Pago ◄── P-09 Planes ◄──────┘
```

Barra superior del consumidor:

```
┌──────────────────────────────────────────────────────────────────────────┐
│ MOVIESSTORE   Inicio  Catálogo  Mi lista  Planes              (A) Ana  ▾ │
└──────────────────────────────────────────────────────────────────────────┘
                                                    ┌──────────────────────┐
                                                    │ Cambiar de perfil    │
                                                    │ Historial            │
                                                    │ Mi suscripción       │
                                                    │ Mis pagos            │
                                                    │ Cerrar sesión        │
                                                    └──────────────────────┘
```

El administrador ve Inicio, Catálogo y Administración. Esta última tiene cuatro pestañas: Cuentas, Planes, Suscripciones y Pagos. El visitante, en Planes, ve Iniciar sesión y Crear cuenta.

## 5. Detalle y layout de cada pantalla

Los layouts son estimativos: muestran la disposición, no el diseño final. Se mantiene el tema actual, oscuro con rojo para la acción principal y dorado como acento. En celular, las grillas pasan a dos columnas y las tablas se desplazan en horizontal.

### P-01. Perfiles

```
┌──────────────────────────────────────────────┐
│              ¿Quién está viendo?             │
│                                              │
│     ┌─────┐    ┌─────┐    ┌─────┐            │
│     │  A  │    │  L  │    │  +  │            │
│     └─────┘    └─────┘    └─────┘            │
│       Ana      Leo        Agregar            │
│                Infantil                      │
│                                              │
│            [ Administrar perfiles ]          │
└──────────────────────────────────────────────┘

Diálogo de alta y edición
┌──────────────────────────────────┐
│ Nuevo perfil                     │
│ Nombre            [____________] │
│ Imagen (URL)      [____________] │
│ [ ] Perfil infantil              │
│ Clasificación máx. [ +18     ▾ ] │
│ Idioma preferido   [ Español ▾ ] │
│            [Cancelar] [Guardar]  │
└──────────────────────────────────┘
```

- Aparece al iniciar sesión, si no hay un perfil elegido, y al usar Cambiar de perfil.
- Una cuenta nueva no tiene perfiles: la pantalla invita a crear el primero.
- Al marcar Perfil infantil, la clasificación queda limitada a +7 (RN-03).
- Sin suscripción vigente se permite un perfil; con ella, los que indique el plan (RN-01). Al llegar al límite, Agregar se deshabilita y explica el motivo.
- Borrar pide confirmación: también se borran la lista, el progreso y las valoraciones del perfil (RN-05).

### P-02. Inicio

```
┌──────────────────────────────────────────────────────────┐
│ Barra superior                                           │
├──────────────────────────────────────────────────────────┤
│ ⚠ No tienes una suscripción vigente.       [Ver planes]  │
│                                                          │
│ Seguir viendo                                            │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                      │
│ │póster│ │póster│ │póster│ │póster│  ►                   │
│ │▓▓▓░░░│ │▓░░░░░│ │▓▓▓▓░░│ │▓▓░░░░│                      │
│ └──────┘ └──────┘ └──────┘ └──────┘                      │
│   Título   T1:E3    Título   T2:E1                       │
│                                                          │
│ Mi lista                                       Ver todo  │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  ►                   │
│                                                          │
│ Películas                                      Ver todo  │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  ►                   │
│                                                          │
│ Series                                         Ver todo  │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  ►                   │
└──────────────────────────────────────────────────────────┘
```

- Las filas vacías no se muestran.
- *Seguir viendo* abre el reproductor donde se dejó. Muestra hasta 20 títulos y, de cada serie, el último episodio sin terminar (RN-09).
- El administrador ve solo Películas y Series.

### P-03. Catálogo

```
┌──────────────────────────────────────────────────────────┐
│ Catálogo                                                 │
│ [Buscar título...]  [Todos | Películas | Series]         │
│ [Género ▾]                                               │
│                                                          │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│ │      │ │      │ │      │ │      │ │      │             │
│ │póster│ │póster│ │póster│ │póster│ │póster│             │
│ │   +13│ │   +16│ │   ATP│ │   +13│ │    +7│             │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘             │
│  Título   Título   Título   Título   Título              │
│  2026     2025     2025     2024     2024                │
│                                                          │
│                [Anterior]  2 de 8  [Siguiente]           │
└──────────────────────────────────────────────────────────┘
```

- Los filtros y la página quedan en la dirección: se pueden compartir y el botón Atrás los respeta.
- Se ocultan los títulos que superan la clasificación del perfil.
- El orden es por año, del más reciente al más antiguo.

### P-04. Detalle de película

```
┌──────────────────────────────────────────────────────────┐
│░░░░░░░░░░░░░░░░░░ imagen de fondo ░░░░░░░░░░░░░░░░░░░░░░░│
│ ┌──────┐  TÍTULO                                         │
│ │      │  2026 · 118 min · +13 · Drama, Suspenso         │
│ │póster│  ★ 4,3 (27 valoraciones)                        │
│ │      │                                                 │
│ └──────┘  [▶ Ver]  [+ Mi lista]  [Tráiler]               │
│                                                          │
│ Sinopsis ...............................................│
│                                                          │
│ Reparto y equipo                                         │
│ (foto) Actriz   (foto) Actor   (foto) Directora          │
│                                                          │
│ Reseñas                               [★ Valorar]        │
│ Ana   ★★★★★   20/12/2026                                 │
│ Muy buena.                                               │
│                              [Ver más reseñas]           │
└──────────────────────────────────────────────────────────┘
```

- Valorar abre un diálogo con 1 a 5 estrellas y una reseña opcional de hasta 2000 caracteres. Si el perfil ya valoró, permite cambiarla o borrarla (RN-10).
- La reseña es pública y muestra el nombre del perfil: el diálogo lo avisa.
- Si la clasificación supera la del perfil, se informa y se ocultan Ver, Mi lista, Tráiler y Valorar.

### P-05. Detalle de serie

```
┌──────────────────────────────────────────────────────────┐
│ (misma cabecera que P-04, sin duración)                  │
│ 2024 – En emisión · +16                                  │
│ [+ Mi lista]  [Tráiler]                                  │
│                                                          │
│ Episodios                          [ Temporada 1     ▾ ] │
│ ┌────────┐ 1. Título del episodio            48 min  [▶] │
│ │miniatura│   Sinopsis...                                │
│ └────────┘                                               │
│ ┌────────┐ 2. Título del episodio            51 min  [▶] │
│ └────────┘                                               │
│                                                          │
│ Reparto y equipo · Reseñas (igual que P-04)              │
└──────────────────────────────────────────────────────────┘
```

- Se reproduce por episodio: la cabecera no tiene botón Ver.
- La valoración es de la serie completa, no de cada episodio.

### P-06. Reproductor

```
┌──────────────────────────────────────────────────────────┐
│ ← Volver            Título del contenido                 │
│                                                          │
│                                                          │
│                         ▶                                │
│                                                          │
│                                                          │
│ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░░░░░░░░░░░░░░░░░░  42:10 / 1:58:00 │
│ ⏸  🔊                 Subtítulos ▾   Calidad ▾    ⛶      │
└──────────────────────────────────────────────────────────┘

Sin suscripción vigente
┌──────────────────────────────────────┐
│ Necesitas una suscripción para ver   │
│ este título.                         │
│        [Ver planes]  [Volver]        │
└──────────────────────────────────────┘
```

- Retoma donde se dejó. Si el título ya estaba visto, empieza desde el principio (RN-11).
- El progreso se guarda solo. Al llegar al 90 % queda como visto (RN-08).
- Ofrece las calidades que incluye el plan.
- Al terminar un episodio vuelve a la serie, y una película, a su detalle. No pasa solo al siguiente.
- La barra se oculta a los 3 segundos sin actividad. Un clic en el video o la barra espaciadora pausan y reanudan.
- Si el título no tiene video, o el plan no incluye sus calidades, se avisa.

### P-07. Mi lista

```
┌──────────────────────────────────────────────────────────┐
│ Mi lista                                      12 títulos │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐             │
│ │póster│ │póster│ │póster│ │póster│ │póster│             │
│ │    ✕ │ │    ✕ │ │    ✕ │ │    ✕ │ │    ✕ │             │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘             │
└──────────────────────────────────────────────────────────┘
```

- Muestra primero lo último agregado. Vacía, invita a explorar el catálogo.
- Un título que se despublica o supera la clasificación del perfil deja de verse, pero no se borra (RN-06).

### P-08. Historial

```
┌──────────────────────────────────────────────────────────┐
│ Historial                                                │
│ [póster] Título película        Visto          27/12  ▶  │
│ [póster] Serie · T1:E3 Título   ▓▓▓▓░░ 62 %    26/12  ▶  │
│ [póster] Serie · T1:E2 Título   Visto          25/12  ▶  │
│                [Anterior]  1 de 4  [Siguiente]           │
└──────────────────────────────────────────────────────────┘
```

- Es de consulta: la API no permite borrar entradas.
- Cada fila abre el detalle del título y ▶ lo reproduce (P-06).

### P-09. Planes

```
┌──────────────────────────────────────────────────────────┐
│                      Elige tu plan                       │
│ ┌────────────────┐ ┌────────────────┐ ┌────────────────┐ │
│ │ Básico         │ │ Estándar       │ │ Premium        │ │
│ │ $ 4.999 /mes   │ │ $ 7.999 /mes   │ │ $ 10.999 /mes  │ │
│ │ Calidad HD     │ │ Full HD        │ │ 4K             │ │
│ │ 1 perfil       │ │ 3 perfiles     │ │ 5 perfiles     │ │
│ │ [Suscribirme]  │ │ [ Tu plan ]    │ │                │ │
│ └────────────────┘ └────────────────┘ └────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

- Al visitante, Suscribirme lo lleva al inicio de sesión.
- Con una suscripción vigente no se puede contratar otro plan: hay que esperar a que venza (RN-14). La pantalla marca el plan actual y lo explica.

### P-10. Pago

```
┌──────────────────────────────────┬───────────────────────┐
│ Suscribirte a Estándar           │ Resumen               │
│                                  │ Precio     $ 7.999,00 │
│ Medio de pago                    │ Promo Verano          │
│ [ Tarjeta de crédito Visa    ▾ ] │  -20 %   -$ 1.599,80  │
│ Banco (opcional)                 │ Interés        $ 0,00 │
│ [ Sin banco                  ▾ ] │ ───────────────────── │
│ Cuotas                           │ Total      $ 6.399,20 │
│ [ 1                          ▾ ] │ 1 cuota de $ 6.399,20 │
│                                  │                       │
│ [Cancelar]                       │ [ Pagar $ 6.399,20 ]  │
└──────────────────────────────────┴───────────────────────┘
```

- La misma pantalla sirve para el alta y la renovación; en la renovación indica hasta qué fecha se extiende.
- El resumen se actualiza al cambiar medio, banco o cuotas, y aplica solo la mejor promoción vigente (RN-15).
- Pagar se habilita cuando hay una cotización válida y se bloquea mientras procesa.
- Si el pago se rechaza, se informa y se puede probar otro medio. El intento queda en Mis pagos (RN-18).
- No se piden datos de tarjeta: la pasarela actual es simulada y aprueba todos los cobros.
- El selector de banco se oculta si no hay bancos activos.

### P-11. Mi suscripción

```
┌──────────────────────────────────────────────────────────┐
│ Mi suscripción                                           │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ Estándar                                  [Vigente]  │ │
│ │ $ 7.999,00 por mes · Full HD · 3 perfiles            │ │
│ │ Desde 28/12/2026 · Acceso hasta 28/01/2027           │ │
│ │                                                      │ │
│ │ [Renovar]  [Cancelar renovación]        Mis pagos →  │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

| Estado | Qué se muestra | Acciones |
|---|---|---|
| Nunca se suscribió | Invitación a ver los planes | Ver planes |
| Vigente | Fecha de fin del acceso | Renovar, Cancelar renovación |
| Vigente y cancelada | "Tu acceso sigue hasta..." | Renovar |
| Vencida | "Tu suscripción venció el..." | Renovar, Ver planes |

- No hay cobro automático: renovar es siempre una acción del usuario.
- Cancelar pide confirmación. El acceso sigue hasta el fin del período pagado y no hay reintegro (RN-20).
- Si el plan ya no está activo, no se puede renovar: se ofrecen los planes disponibles (RN-13).

### P-12. Mis pagos

```
┌──────────────────────────────────────────────────────────┐
│ Mis pagos                                                │
│ Fecha   Plan      Medio  Cuotas  Total       Estado      │
│ 28/12   STANDARD  VISA   1       $ 6.399,20  [Aprobado]  │
│ 28/12   STANDARD  DEBIT  1       $ 7.999,00  [Rechazado] │
│ Período, promoción y referencia al desplegar la fila     │
│                [Anterior]  1 de 2  [Siguiente]           │
└──────────────────────────────────────────────────────────┘
```

### P-13. Administración de planes

```
┌──────────────────────────────────────────────────────────┐
│ Cuentas | [Planes] | Suscripciones | Pagos               │
│ Planes                                     [Nuevo plan]  │
│ Código    Nombre    Precio     Período Calidad  Estado   │
│ BASIC     Básico    $ 4.999    1 mes   HD       Activo   │
│                              [Editar] [Desactivar] [✕]   │
│ PREMIUM   Premium   $ 10.999   1 mes   4K       Inactivo │
│                              [Editar] [Activar]    [✕]   │
└──────────────────────────────────────────────────────────┘

Diálogo: Código, Nombre, Descripción, Precio, Moneda,
Período (1, 3, 6 o 12 meses), Calidad máxima,
Perfiles (1 a 5), Activo.        [Cancelar] [Guardar]
```

- Un plan en uso no se puede borrar: se ofrece desactivarlo (RN-13).
- Cambiar el precio afecta a las próximas altas y renovaciones, no a los pagos hechos. El diálogo lo avisa.

### P-14. Administración de suscripciones

```
┌──────────────────────────────────────────────────────────┐
│ Cuentas | Planes | [Suscripciones] | Pagos               │
│ [Buscar cuenta]  [Plan ▾]  [x] Solo vigentes             │
│ Cuenta        Plan      Desde     Hasta     Estado       │
│ ana@mail.com  Estándar  28/12/26  28/01/27  Vigente      │
│                                            [Ver pagos]   │
│                [Anterior]  1 de 3  [Siguiente]           │
└──────────────────────────────────────────────────────────┘
```

- Al entrar muestra solo las vigentes.
- Es de consulta: la API no permite que el administrador modifique una suscripción.

### P-15. Administración de pagos

```
┌──────────────────────────────────────────────────────────┐
│ Cuentas | Planes | Suscripciones | [Pagos]               │
│ [Estado ▾]  Desde [__/__/____]  Hasta [__/__/____]       │
│ Cuenta: ana@mail.com ✕                                   │
│ Fecha  Cuenta  Plan      Medio  Total       Estado  Ref. │
│ 28/12  a1b2…   STANDARD  VISA   $ 6.399,20  Aprob.  SIM… │
│                [Anterior]  1 de 9  [Siguiente]           │
└──────────────────────────────────────────────────────────┘
```

- El filtro por cuenta se aplica desde Ver pagos, en Suscripciones, o al pulsar la cuenta de un pago.
- Un pago aprobado sin suscripción se resalta: puede requerir revisión manual (RN-18).

## 6. Comportamiento común

- **Carga:** los datos se piden antes de mostrar la pantalla. Mientras tanto se ve una barra de progreso y sigue visible la pantalla anterior.
- **Error:** mensaje en español y botón Reintentar.
- **Vacío:** texto que explica por qué no hay datos y qué hacer.
- **Acciones irreversibles o con cobro:** piden confirmación o muestran el importe en el botón.
- **Sesión:** si vence o se bloquea la cuenta, se vuelve al inicio de sesión con el motivo, como hoy.

## 7. Fuera de alcance

- Carga y edición del catálogo (películas, series, géneros, personas y archivos). La API lo permite, pero la web no tiene esas pantallas. **Hoy el catálogo está vacío**: hasta que se cargue contenido, Inicio y Catálogo no tendrán títulos.
- Administración de promociones, bancos, países y medios de pago.
- Pasarela de pago real, cambio de plan, reintegros y renovación automática: la API no los ofrece.
- Reproducción automática del siguiente episodio y elección de pistas de audio.
- Aplicación móvil.

## 8. Decisiones por confirmar

| # | Tema | Propuesta | Alternativa |
|---|---|---|---|
| 1 | Catálogo para visitantes | Exigir sesión, como hoy. Solo Planes es pública | Abrir catálogo y detalles, que la API ya sirve sin sesión |
| 2 | Clasificación en el catálogo | Pedir a la API un filtro por clasificación | Filtrar en la web: habrá páginas con menos títulos |
| 3 | Carga del catálogo | Cargar datos de prueba por la API para esta fase y hacer las pantallas después | Sumar ahora las pantallas de administración del catálogo |
