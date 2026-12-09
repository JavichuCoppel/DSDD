# EmptyState

## Definición

> **Borrador.** Propuesta del 20/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El EmptyState explica a quien usa la pantalla por qué no hay nada que enseñar y le ofrece la salida. Ocupa el sitio del contenido que falta: el carrito o los favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez en Mis pedidos o en el historial de Crédito Coppel, o lo que no se pudo cargar por la conexión o por el servidor. Dice qué está vacío, por qué o qué se puede hacer, y, si hay algo que hacer, lo ofrece con un botón.

Dónde acaba y empieza su vecino más parecido. Mientras el contenido se carga, lo que se ve es un Skeleton o un Spinner, no un EmptyState. Un error que no quita el contenido de la pantalla es un Alert, y el de una acción que se puede repetir, un Toast. Una Table sin filas lleva su propio mensaje (`data.emptyMessage` de la Table). El EmptyState es para cuando el contenido no está y en su lugar hay que explicar algo.

```ejemplo
default lg icon description action: Tu carrito está vacío
```

## Casos de uso

Los vacíos de Coppel hoy, con los textos de la Guía de escritura y de Mensajes de error:

| Caso | Talla | Spot o icono | Título | Texto | Acciones |
|---|---|---|---|---|---|
| Carrito vacío | lg | `spot / cart` · `cart` | «Tu carrito está vacío» | «Agrega productos y aquí los verás antes de pagar» | «Ver productos» |
| Favoritos vacíos | lg | `heart-favorites-outline` en las dos tallas (spot por crear) | «Aún no tienes favoritos» | «Toca el corazón de un producto para guardarlo aquí» | «Ver productos» |
| Sin resultados | lg | `spot / loupe` · `loupe-search` | «No encontramos resultados para “tenis rojos”» | «Prueba con otras palabras o con algo más general» | «Ver categorías» y, si hay filtros, «Limpiar filtros» |
| Primera vez sin pedidos | lg | `spot / boxes` · `package` | «Aún no tienes pedidos» | «Cuando compres algo, aquí verás dónde va» | «Ver productos» |
| Historial de Crédito Coppel sin movimientos | lg | `credit-coppel-logo` en las dos tallas (spot por crear) | «Aún no tienes movimientos en tu Crédito Coppel» | «Cuando compres con tu crédito, aquí verás tus compras y tus pagos» | «Ver productos» |
| Sin conexión | lg o sm | `spot / error` · `disconnect` | «No tienes conexión a internet» | «Revisa tu red e inténtalo de nuevo» | «Reintentar» |
| No se pudo cargar | lg o sm | `spot / error` · `alert-info` | «No pudimos cargar tus pedidos» | «Inténtalo de nuevo en unos minutos» | «Reintentar» |
| Sin notificaciones | sm | `spot / notification` · `notifications` | «Aún no tienes notificaciones» | «Aquí verás el estado de tus pedidos y tus pagos» | Ninguna |

En una pantalla hay un EmptyState por vacío. Si una pantalla tiene varias secciones vacías, cada una lleva el suyo en `sm`, y la pantalla entera, ninguno.

## Cuándo usarlo

```ejemplo
default lg icon description actions: No encontramos resultados para “tenis rojos”
default sm icon description: Aún no tienes notificaciones
```

- Para el sitio de un contenido que no hay: un carrito o unos favoritos vacíos, una búsqueda o unos filtros sin resultados, la primera vez sin pedidos, o lo que no se pudo cargar.
- `data.title` dice qué está vacío o qué falló, y `data.description`, por qué o qué hacer, con las palabras de la Guía de escritura.
- `lg` con su spot cuando ocupa la pantalla; `sm` con su icono dentro de una sección o una tarjeta.
- Una acción principal que saca de ahí, con el verbo de lo que hace: «Ver productos», «Reintentar».
- Sin acciones cuando no hay nada que hacer, como en «Aún no tienes notificaciones».
- En lo que no se pudo cargar, «Reintentar» como acción principal.

## Cuándo no usarlo

```ejemplo
default lg: Ocurrió un error
```

- Mientras se carga: eso es un Skeleton o un Spinner.
- Para un error de una acción que se puede repetir: eso es un Toast; y para uno que impide seguir sin quitar el contenido, un Alert.
- Dentro de una Table sin filas: la tabla ya tiene su `data.emptyMessage`.
- Una acción secundaria sin principal, o más de dos acciones.
- Dos EmptyState en la misma pantalla para el mismo vacío.
- Un título que no dice qué pasó, como «Ocurrió un error»: el texto de la Guía de escritura dice qué falta y qué hacer.
- Un spot que no sea de la biblioteca del DSDD, o uno de otra marca: los de BanCoppel y Coppel Max se reservan a sus productos.

## Variantes y jerarquías

No tiene variantes de tono: lo que distingue un error de un vacío es el spot y lo que dicen los textos, no un color. Tiene dos tallas, `config.size`:

```ejemplo
default lg icon description action: Tu carrito está vacío
default sm icon description: Aún no tienes notificaciones
```

| Talla | Dónde | Dibujo | Título y texto | Acciones |
|---|---|---|---|---|
| `lg` | Una pantalla o una página entera | Spot, `empty-state.size.lg.illustration-size` | `typography.header.3` y `typography.body.lg` | Button `md` |
| `sm` | Una sección o una tarjeta | Icono, `empty-state.size.sm.illustration-size` | `typography.subheader.2` y `typography.body.md` | Button `sm` |

Las acciones tienen jerarquía: la principal es un Button primary y la segunda, un Button secondary. Si solo hay una, es la principal.

## Anatomía

```ejemplo
default lg icon description actions: No encontramos resultados para “tenis rojos”
```

1. **Contenedor** (`container`): el bloque centrado, sin superficie propia: toma la de lo que lo contiene. Relleno `empty-state.size.<talla>.padding-vertical` y `padding-horizontal`, y ancho hasta `empty-state.size.<talla>.max-width`.
2. **Ilustración** (`illustration`): opcional, con `data.illustration`. Un spot en `lg` y un icono en `sm`, de la biblioteca del DSDD (un caso sin spot lleva su icono también en `lg`), a `empty-state.size.<talla>.illustration-size`. La línea va en `empty-state.illustration.icon.default` y el círculo de color del spot, en `empty-state.illustration.accent`. Es decorativa.
3. **Título** (`title`): `data.title`, con `empty-state.title.text.default` y `empty-state.size.<talla>.title-typography`. Es un encabezado del nivel de `accessibility.headingLevel`.
4. **Descripción** (`description`): opcional, con `data.description`, en `empty-state.description.text.default` y `empty-state.size.<talla>.description-typography`.
5. **Acción principal** (`primary-action`): opcional, con `data.primaryActionLabel`. Es un Button primary, `md` en `lg` y `sm` en `sm`, con sus tokens (`button.primary.*`). Al pulsarlo se emite `onPrimaryActionPress`.
6. **Acción secundaria** (`secondary-action`): opcional, con `data.secondaryActionLabel`, solo si hay principal. Es un Button secondary de la misma talla (`button.secondary.*`), a la derecha de la principal; si no caben en una fila, se apilan a todo el ancho con la principal arriba. Al pulsarlo se emite `onSecondaryActionPress`.

Todo va centrado. Del dibujo al título hay `empty-state.size.<talla>.illustration-gap`; del título al texto, `text-gap`; de los textos a las acciones, `actions-gap`, y entre las dos acciones, `action-gap`.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El bloque no cambia: no se pulsa, ni se selecciona, ni se desactiva. |
| Hover, pulsado y foco | Solo en las acciones, con los de su componente: el Button primary (`button.primary.*`) y el Button secondary (`button.secondary.*`), cada uno con su anillo de foco. |
| Al aparecer | Se anuncia como mensaje de estado, sin mover el foco (ver Accesibilidad). |

No hay `state`: un vacío que se está resolviendo («Reintentar» pulsado) vuelve a cargar, y mientras tanto se ve el Skeleton o el Spinner de la pantalla, no un EmptyState en carga.

## Accesibilidad

- El título es un encabezado (`accessibility.headingLevel`, 2 por defecto), para que quien navega por encabezados encuentre el vacío.
- Rol `status`: cuando el EmptyState aparece porque cambió algo —una búsqueda o un filtro que dejan la lista vacía, un «Reintentar» que vuelve a fallar—, el lector de pantalla lo anuncia sin interrumpir y sin mover el foco (WCAG 4.1.3, mensajes de estado).
- La ilustración es decorativa: no tiene nombre accesible ni se anuncia, porque el título ya dice lo que dibuja. Nada depende de ella.
- Las acciones son Button: se llega a ellas con el tabulador, en el orden de lectura (la principal antes), y se activan con Intro o Espacio. Su texto dice lo que hacen.
- Si la persona pulsó algo que deja la pantalla vacía (quitar el último producto del carrito), el foco va al título o a la acción principal: el botón que tenía ya no existe.
- Cumple el contraste en Coppel Light y en Coppel Dark, medido sobre las tres superficies (`surface.raised`, `surface.background.default` y `surface.background.primary`): el título, al menos 10,06:1 en Light y 10,58:1 en Dark; el texto, al menos 5,35:1 y 6,62:1; la línea del dibujo, al menos 10,06:1 y 10,58:1. Las acciones, las del Button. El tema lo ponen los tokens: el componente no tiene propiedad de tema.

Comprobado: el contraste de cada pareja, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos resueltos en los dos temas, con un control de cifra conocida (el texto del Toast, 16,65:1 y 10,58:1). No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el anuncio de cada plataforma.

## Decisiones

- 20/11/2026 · Sale del Empty State de Web de producción (`2616:380`), que solo era inventario; Android e iOS no tienen uno en sus archivos. Un componente en las tres plataformas, con un nombre (caso 1 de la norma): EmptyState, como Atlassian, Polaris y Chakra UI v3 (por confirmar en su documentación). En iOS se construye sobre `ContentUnavailableView`, y lo dice su documento.
- 20/11/2026 · **Spot en pantalla completa e icono en una sección** (decisión del responsable del DSDD). Es `config.size`: `lg` y `sm`. El dispositivo (escritorio o móvil), que producción tenía como variante, no lo es: el bloque se adapta al ancho de su contenedor.
- 20/11/2026 · **El spot va a su tamaño de construcción, 48.** Fundamentos › Spots fija el contenedor en 48 × 48 con una línea de 2 y entrega los de iOS en PNG @2x y @3x: escalarlo engordaría la línea, y en iOS un PNG hecho para ese tamaño se vería borroso más grande. El peso de la pantalla lo da el título en `typography.header.3`.
- 20/11/2026 · **Hasta un Button primary y uno secondary, y puede ir sin acciones** (decisión del responsable del DSDD). Componen el Button (regla 31): se pintan con sus tokens y el EmptyState no tiene tokens de acción. `md` en `lg`, no `lg`: es la talla por defecto del Button y la de las acciones de una página; en las apps su área táctil crece sola hasta el mínimo. Que la secundaria exija la principal no lo puede comprobar una máquina (la norma no tiene «cuando esté presente»): va en `rules.never`.
- 20/11/2026 · **Sin superficie propia.** El fondo blanco con radio de producción se descarta: el EmptyState ocupa el sitio del contenido y toma la superficie de lo que lo contiene, como Spectrum, Material y `ContentUnavailableView` (por confirmar en su documentación). Dentro de una Card, es la Card la que pone la superficie.
- 20/11/2026 · **Sin título de página ni aviso dentro.** El «Header» y el «Subheader» de producción son el título de la pantalla («Mi carrito»), que pone la pantalla y no el vacío. El aviso opcional era un Alert dentro del bloque: si hace falta uno («Quitamos un producto que se agotó»), va encima, fuera del EmptyState, porque es otro mensaje con su propio rol.
- 20/11/2026 · **Sin variantes de tono.** El error y el vacío se distinguen por el spot (`spot / error`) y por el texto, no por un color: el texto en rojo bajaría el contraste y no diría más. Como Spectrum (IllustratedMessage) y Polaris (por confirmar en su documentación).
- 20/11/2026 · Texto en `text.body.secondary`, un paso por debajo del título, como el texto de apoyo de Material (`onSurfaceVariant`, por confirmar en su documentación). Medido: 5,35:1 en su peor superficie de Light y 6,62:1 en la de Dark.
- 20/11/2026 · Rol `status`, como el Alert: el vacío que aparece tras una búsqueda o un filtro tiene que anunciarse (WCAG 4.1.3); el que está desde que se abre la pantalla se lee en su orden.
- 20/11/2026 · **Los spots de cada caso** (decisiones del responsable del DSDD):
  - **Carrito:** `spot / cart` (clave `2f386779f8f1d3d9754a0553b04e629823990321`), renombrado en la biblioteca el 21/11/2026 desde `spot / component`, con la misma clave.
  - **Favoritos:** el icono `heart-favorites-outline`, también en `lg`, hasta que diseño cree el spot de favoritos.
  - **Sin conexión:** `spot / error`, como el error del servidor: el texto dice cuál de los dos es. En `sm`, el icono `disconnect`.
  - **Historial de Crédito Coppel:** el icono `credit-coppel-logo`, también en `lg`, hasta que diseño cree el spot.
- 20/11/2026 · Ancho máximo `size.message.max-width`, el de un mensaje: líneas que se leen bien en escritorio.
