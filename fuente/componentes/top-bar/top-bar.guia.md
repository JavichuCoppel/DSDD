# TopBar

## Definición

> **Borrador.** Propuesta de /dsdd (25/11/2026, CDS-T59) sobre la TopBar de producción de Android y de iOS. No la reproduce: es la mejor versión que se puede construir con los semánticos actuales. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El TopBar dice en qué pantalla de la app se está y da sus salidas: volver, buscar y el carrito. Es una barra fija arriba de la
pantalla, con el título o el logo de Coppel, de una a tres acciones y, si la pantalla lo pide, el buscador en una segunda fila con la
ciudad de entrega debajo.

```ejemplo
home search location: Inicio
```

Es **un solo componente en Android y en iOS**, con las mismas partes, los mismos tokens y la misma API. Lo que cambia por sistema son
sus convenciones de navegación (dónde va el título, cómo se vuelve, el título grande y el menú de acciones), que declara el documento
de cada plataforma. Es **exclusivo de las apps**: en web, la cabecera del sitio es el pattern Header (`notApplicable`).

Dónde acaba y empieza su vecino:

- El BottomNav cambia de **sección** de la app desde abajo; el TopBar dice en qué **pantalla** se está y cómo salir de ella. El título de la pantalla es del TopBar.
- El buscador es un SearchField: el TopBar solo le da sitio, en la segunda fila o en la propia barra.
- Las acciones son IconButton, y el contador del carrito, un CounterBadge: el TopBar no las pinta, las coloca.
- El cintillo «Coppel en Tienda» de Experiencia en tienda va **encima** del TopBar y no es parte de él.

## Casos de uso

La barra de arriba de la app de Coppel, en todas sus pantallas:

- **El inicio** (`config.variant` `home`): el logo de Coppel, el carrito y el buscador en la segunda fila, con la ciudad de entrega
  debajo («Entrega en: Culiacán, Sinaloa»).
- **Las pantallas interiores** (`default`): volver, el título de la pantalla («Hogar y muebles») y, como acciones, Buscar y el carrito
  con su contador. En las categorías y los listados, el buscador va en la segunda fila en lugar de Buscar, con la ciudad de
  entrega debajo.
- **Las categorías y los listados** (`large`): el título grande debajo de la barra, que se pliega al título de la barra al hacer
  scroll, y debajo el buscador con la ciudad de entrega.
- **El modo búsqueda** (`search`): al tocar Buscar o el buscador, el SearchField ocupa la barra, enfocado y con el teclado abierto,
  con volver y el carrito. En iOS lleva además «Cancelar», el `showsCancelButton` del SearchField.

Producción documenta estos usos: es el centro de la navegación de la app, lleva el título de la pantalla o la marca, permite volver,
aloja el buscador principal para buscar en cualquier momento y da acceso rápido a acciones como el carrito.

**Contenido** (con la página de Contenido › Escritura):

- El título nombra la pantalla con las palabras de la persona («Mis pedidos», «Hogar y muebles»): de una a cuatro palabras
  (`data.title` lleva `maxWords: 4`), sin punto final y con solo la primera letra en mayúscula salvo los nombres propios.
- El nombre de cada acción (`data.label` de su IconButton) dice lo que hace: «Buscar», «Carrito». El del carrito se completa con la
  cantidad, en el `accessibility.label` de su CounterBadge («Carrito, 3 productos»).
- La ciudad de entrega, como la tiene guardada la persona: ciudad y estado, separados por una coma («Culiacán, Sinaloa»).

## Cuándo usarlo

- En todas las pantallas de la app, arriba y siempre a la vista: dice dónde se está y cómo salir.
- En el inicio, config.variant home: el logo de Coppel, el carrito y el buscador en la segunda fila.
- En las pantallas interiores, config.variant default: volver, el título de la pantalla, y Buscar y el carrito como acciones; en las categorías y los listados, el buscador en la segunda fila en lugar de Buscar.
- config.variant large en las categorías y los listados, donde el título necesita más peso; se pliega a default al hacer scroll.
- config.variant search mientras la persona escribe una búsqueda: volver, el SearchField enfocado y el carrito.
- De una a tres acciones, cada una un IconButton tertiary-neutral lg con su data.label; el carrito, con su CounterBadge y, vacío, con data.label «Carrito vacío». Hoy ninguna pantalla lleva una tercera acción: Buscar y el carrito.
- La ciudad de entrega, en el inicio y en las interiores, siempre debajo del buscador de la segunda fila, también sin sesión iniciada; al pulsarla, un BottomSheet con la lista de ciudades.
- Un título de una a cuatro palabras, sin punto final, que nombra la pantalla.

## Cuándo no usarlo

- Más de tres acciones, ni un menú de tres puntos o «…»: lo que no cabe va en la pantalla.
- Buscar en las acciones y el buscador en la segunda fila a la vez: un buscador por pantalla.
- El micrófono ni otros botones junto al buscador: lo que lleva el buscador lo decide el SearchField.
- La ciudad de entrega sin el buscador en la segunda fila.
- Estirar la barra en vertical dejando huecos entre sus filas: crece solo con su contenido.
- Para cambiar entre las secciones principales de la app: eso es el BottomNav.
- El cintillo «Coppel en Tienda» dentro de la barra: va encima de ella, aparte.
- En web: allí la cabecera del sitio es el pattern Header.

## Variantes y jerarquías

```ejemplo
default: Hogar y muebles
default three-actions: Mi cuenta
large: Hogar y muebles
home search location: Inicio
home search filled location: Inicio
search: Busca tus productos
```

`config.variant` elige qué lleva la fila de la barra. No son jerarquías: cada una es para un tipo de pantalla.

| Variante | Fila de la barra | Debajo | Cuándo |
|---|---|---|---|
| `default` | Volver, el título y las acciones | La segunda fila, si `config.showSearch` | Las pantallas interiores |
| `large` | Volver y las acciones | El título grande y, si la lleva, la segunda fila | Las categorías y los listados |
| `home` | El logo y las acciones (el carrito) | El buscador y la ciudad de entrega | El inicio |
| `search` | Volver, el SearchField enfocado y el carrito | Nada | Mientras se escribe una búsqueda |

Además, `config.showBack` enseña volver (apagado en home y en la primera pantalla de una sección) y `config.showSearch` pone el
buscador en la segunda fila. La ciudad de entrega aparece cuando quien usa el componente da `data.location`, y solo con la segunda fila.

## Anatomía

```ejemplo
default search location: Hogar y muebles
```

1. **Contenedor** (`container`): la barra, de todo el ancho de la pantalla, en `top-bar.bg.default`, con la línea divisoria de abajo en `top-bar.border.default` y `top-bar.border-width`. La fila de la barra lleva el relleno `top-bar.padding-horizontal` y `top-bar.padding-vertical`, y mide lo que el IconButton `lg` más ese relleno. Su fondo sube por detrás de la barra de estado, que pinta el sistema y no es parte del componente.
2. **Volver** (`back`): en Android es un IconButton `tertiary-neutral` `lg` con el icono `arrow-left` y sus tokens (`icon-button.*`); en iOS, el botón de volver del sistema. Con `config.showBack`.
3. **Título** (`title`): en una línea, en `top-bar.title.text.default` con `top-bar.title.typography` y `top-bar.title.padding-horizontal` a los lados. En `large`, debajo de la barra con `top-bar.large-title.typography` y los rellenos `top-bar.large-title.*`. Es el encabezado de la pantalla.
4. **Logo** (`logo`): la marca de Coppel, solo en `home`, del alto `top-bar.logo.height`. Es una instancia del logo de `[DSDD] Icons, Spots & Assets`: no se dibuja ni se colorea. En Coppel Dark va su versión blanca.
5. **Acciones** (`actions`): de una a tres, cada una un IconButton `tertiary-neutral` `lg` con sus tokens; el carrito lleva su CounterBadge `number` anclado al icono, con los tokens `counter-badge.*`.
6. **Buscador** (`search`): es un SearchField `lg` con la etiqueta oculta y sus tokens (`search-field.*`), en la segunda fila con `top-bar.search.padding-horizontal` y `top-bar.search.padding-bottom`, o en la fila de la barra en `search`. Ahí, cuando volver es texto (iOS), lleva `top-bar.title.padding-horizontal` delante, para no quedar pegado a él.
7. **Ciudad de entrega** (`location`): una fila a todo el ancho, de alto mínimo `top-bar.location.min-height`, con el icono `location`, «Entrega en:» en `top-bar.location.label.text.*`, la ciudad en `top-bar.location.value.text.*` y seminegrita, y la flecha `chevron-down` al final, con `top-bar.location.typography`. Se pulsa entera: su fondo es `top-bar.location.bg.*`.

## Estados

```ejemplo
home search location: Inicio
home search location hover: Con el cursor en la ciudad
home search location press: Pulsando la ciudad
home search location focus: Con el foco de teclado en la ciudad
```

| Estado | Qué pasa |
|---|---|
| Reposo | La barra no tiene estados propios: cada parte que se pulsa tiene los suyos. |
| Volver, acciones y buscador | Son IconButton y SearchField, con su cursor, su pulsado y su foco (`icon-button.tertiary-neutral.*`, `search-field.*`). |
| Ciudad de entrega, cursor y pulsado | El fondo se sombrea (`top-bar.location.bg.hover` y `.active`), la ciudad se oscurece y, al pulsar, «Entrega en:» pasa a `text.body.default`. Emite `onLocationPress`. |
| Ciudad de entrega, foco de teclado | El anillo `top-bar.location.focus-ring`, por dentro de la fila. |
| Al hacer scroll | La línea divisoria separa la barra del contenido que pasa por debajo. En `large`, el título grande se pliega al título de la barra y vuelve al subir del todo. |
| Modo búsqueda | Al tocar Buscar o el buscador, quien usa el componente pasa a `search`; volver, o «Cancelar» en iOS, vuelve a la variante anterior. |

La barra no tiene estado deshabilitado: una acción que no se puede usar no se pone.

## Accesibilidad

- La barra es la cabecera de la pantalla (rol `banner`). El **título**, o el **logo** en home, es su encabezado: el lector de pantalla lo anuncia como tal y se llega a él con la navegación por encabezados. El logo se anuncia «Coppel».
- **Orden de lectura:** volver, el título o el logo, Buscar (la acción o el buscador de la segunda fila), las demás acciones y, al final, la ciudad de entrega. Con el buscador en la segunda fila no coincide con el orden visual, y cada plataforma lo fija a mano: lo dice su documento.
- **Volver** se anuncia «Atrás» (`accessibility.backLabel`) en Android; en iOS lo anuncia el sistema, con el título de la pantalla anterior o «Atrás».
- **El carrito** dice siempre cuántos productos tiene, con las tres frases de producción adaptadas a Contenido (México, de tú, cortas): «Carrito vacío», «Carrito, 1 producto» y «Carrito, 3 productos». Con productos, es el `data.label` del IconButton («Carrito») más el `accessibility.label` del CounterBadge («3 productos»), que no se repite aparte. Vacío no hay CounterBadge (con 0 no se enseña), y quien usa el componente cambia el `data.label` del IconButton a «Carrito vacío». La pista de producción («Toca dos veces para ver tu carrito de compras») no se escribe: la añaden TalkBack y VoiceOver.
- **La ciudad de entrega** es un botón cuyo nombre es el texto que se ve, «Entrega en: Culiacán, Sinaloa» (WCAG 2.5.3), con la pista `accessibility.locationHint`, «Cambia la ciudad de entrega».
- **El área táctil** de cada parte que se pulsa es la mínima de cada plataforma, con el valor en su documento. La fila de la ciudad mide lo que su área, para no pisar la del buscador.
- **Con el texto grande del sistema**, el título y la ciudad crecen: el título se corta con puntos suspensivos en una línea y su texto completo sigue siendo su nombre accesible; la ciudad pasa a dos líneas y la fila crece.
- Contraste, con la fórmula de WCAG 2.2 (control: #767676 sobre blanco da 4,54:1), sobre `top-bar.bg.default`:

| Texto o gráfico | Coppel Light | Coppel Dark |
|---|---|---|
| Título y título grande (`text.heading.default`) | 16,65 | 10,58 |
| «Entrega en:» en reposo · con el cursor · al pulsar | 8,86 · 5,92 · 7,85 | 6,62 · 8,53 · 10,77 |
| La ciudad en reposo · con el cursor · al pulsar | 7,01 · 6,92 · 6,51 | 6,40 · 11,69 · 11,93 |
| Iconos de la ciudad en reposo · con el cursor · al pulsar | 16,65 · 11,12 · 7,85 | 10,58 · 13,63 · 10,77 |
| Anillo de foco de la ciudad (`focus.color.default`) | 7,01 | 4,31 |
| Línea divisoria (decorativa) | 1,66 | 1,53 |

- La línea divisoria es decorativa: la barra no es un control y no necesita 3:1 contra el contenido. Volver, las acciones y el buscador cumplen con sus propios tokens, que miden sus guías.
- Comprobado: los contrastes de la tabla, medidos sobre los tokens de la fuente con `sonda-contraste.py`. No se ha probado con TalkBack ni con VoiceOver, ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 25/11/2026 · **Exclusivo de las apps** (caso 2 de la norma), decisión del responsable del DSDD del 15/11/2026: en web, la cabecera del sitio es el pattern Header. Web en `not-applicable`, sin documento.
- 25/11/2026 · **Un solo TopBar en Android y en iOS** (norma 1.3.0, decisión del responsable del DSDD del 16/11/2026, CDS-T33). Solo cambian las cuatro convenciones de navegación: volver con texto en iOS y con flecha en Android, el título centrado en iOS y al principio en Android, el título grande que se pliega en los dos y sin menú de acciones. Toda otra diferencia de producción se unifica.
- 25/11/2026 · **Cuatro variantes: `default`, `large`, `home` y `search`.** Fuera `search_old` (el modo búsqueda viejo, con iconos a los lados del campo) y `home v2` (buscador y carrito en la misma fila, con la ciudad debajo): sus casos caben en `home` y en `default` con la segunda fila.
- 25/11/2026 · **Qué lleva cada pantalla** (responsable del DSDD, 22/11/2026): en las interiores, Buscar y el carrito con contador; en el inicio, el logo y el buscador en una segunda fila. El icono de Inicio que producción ponía en la barra no entra: el inicio está en el BottomNav.
- 25/11/2026 · **La ciudad de entrega, solo con la segunda fila** (responsable del DSDD, 25/11/2026), en el inicio y en las interiores. Es una restricción del contrato (`constraints`): sin `config.showSearch`, `data.location` no se enseña.
- 25/11/2026 · **La ciudad de entrega es una parte propia, no otro componente** (regla 31). No es un Link: no lleva a otra página, abre la elección de la ciudad, y el Link no admite un texto fijo y un valor con dos pesos. No es un ListItem: su flecha es `chevron-right` y lleva a otra pantalla. Tampoco un Button: su texto va centrado y no puede tener dos colores. Lleva sus tokens, `top-bar.location.*`, con el texto fijo en gris y la ciudad en el azul de acción, que dice que se pulsa.
- 25/11/2026 · **Su sombreado repite el de la cabecera del AccordionItem y el del IconButton `tertiary-neutral`** (`dsdd-composicion-fuente.mjs`, 7 de 7 tokens): transparente en reposo, `surface.states.hover-subtle` con el cursor y `active-subtle` al pulsar, con el icono en `icon.default` y el anillo en `focus.color.default`. Es el sombreado común de una parte que se pulsa sin fondo propio, no ese componente: la fila no es una cabecera que despliega ni un botón de icono.
- 25/11/2026 · **La fila de la ciudad mide lo que su área táctil** (`size.control.lg`). En producción medía 20 de alto y su área pisaba la del buscador; las áreas de dos partes vecinas no se pisan.
- 25/11/2026 · **«Entrega en:» al pulsar, en `text.body.default`.** `text.body.secondary` sobre el sombreado pulsado (`surface.states.active-subtle`) da 4,18:1 en Coppel Light, por debajo de 4,5:1.
- 25/11/2026 · **Volver y las acciones son IconButton `tertiary-neutral` `lg`** (regla 31; el responsable del DSDD, 16/11/2026: «lg en apps»). Es la talla del ancla del CounterBadge en las apps, así que el carrito no se descuadra, y cumple los 48 dp y los 44 pt. Sin tokens propios: se pintan con los del IconButton. Aunque Buscar y el carrito abren otra pantalla: la regla del enlace del IconButton vale para el contenido, y las acciones de una barra son IconButton (IconButton 0.3.1, que viaja con esta propuesta).
- 25/11/2026 · **Como mucho tres acciones y sin menú** (CDS-T33). La documentación de iOS ya pedía «evitar más de 3 iconos para no saturar la barra superior».
- 25/11/2026 · **El buscador es un SearchField `lg`**, sin micrófono: la búsqueda por voz es una pregunta abierta del SearchField (Android la aplazaba por una nota de producto), y no se repite aquí. El «Cancelar» del modo búsqueda en iOS es el `showsCancelButton` del SearchField.
- 25/11/2026 · **El logo es una instancia** del logo de `[DSDD] Icons, Spots & Assets` (regla 14), del alto de un icono grande. Es el encabezado de home y se anuncia «Coppel», como pedía la documentación de VoiceOver.
- 25/11/2026 · **Los altos salen del contenido, iguales en Android y en iOS**, como en el BottomNav. La fila de la barra mide el IconButton `lg` (`size.control.lg`) más `top-bar.padding-vertical` arriba y abajo: 64, el alto de la barra de Material 3, y cabe el SearchField `lg` en el modo búsqueda. El título grande mide su tipografía y sus rellenos. Se descartan los altos fijos de cada sistema (64 y 152 en Material 3, 44 y 96 en iOS): la norma pide el mismo aspecto desde los tokens, y una convención de navegación dice cómo se comporta la barra, no cuánto mide.
- 25/11/2026 · **El título, en `typography.subheader.2`, y el grande, en `typography.header.2`.** Son los dos niveles de la escala más cercanos al título de la barra y al título grande de los dos sistemas.
- 25/11/2026 · **Una línea divisoria abajo (`border.subtle`) y sin sombra**, como el BottomNav arriba. Producción tenía sombra en Android y línea en iOS; una sombra no se ve en Coppel Dark.
- 25/11/2026 · **La barra de estado no es del componente.** La pinta el sistema; producción la dibujaba dentro (`showStatusBar`). El fondo de la barra sube por detrás de ella.
- 25/11/2026 · **El cintillo «Coppel en Tienda» no entra** (responsable del DSDD, 25/11/2026): va encima de la barra, como otro componente o una composición.
- 25/11/2026 · **El carrito vacío se anuncia «Carrito vacío»**, en el `data.label` de su IconButton, porque el CounterBadge no se enseña con 0. Producción lo pedía explícito («Tu carrito de compras está vacío»); se acorta como las otras dos frases, que salen del CounterBadge. Lo decide quien usa el componente con el número de productos, como el `data.count` del CounterBadge.
- 25/11/2026 · **Orden de lectura: volver, título, Buscar, las demás acciones y la ciudad**, como pedía la documentación de VoiceOver de producción («Back → Título → Search → Iconos»).
- 25/11/2026 · **En Coppel Dark, el logo blanco** (decisión del responsable del DSDD, 25/11/2026). El azul de la marca daba 1,94:1 sobre el fondo de la barra en oscuro (medido en Figma) y apenas se veía; la librería ya tiene su versión blanca, y el logo es la marca, así que se cambia de versión, no de color.
- 25/11/2026 · **En `search`, el buscador se separa de volver con `top-bar.title.padding-horizontal` en iOS** (0.1.2; el responsable del DSDD pidió arreglarlo el 25/11/2026). Medido en Figma: en Android, de la flecha a la caja quedaban 12, el área de 48 del IconButton menos su icono de 24, y en iOS, de «Atrás» a la caja, 0. Con el relleno del título delante, iOS deja los mismos 12, sin token nuevo: es el mismo relleno que ya separa de volver el título y el logo. La diferencia entre plataformas es la de la convención «Volver» de la norma 1.3.0 (texto en iOS, flecha en Android), no una nueva.
- 25/11/2026 · **Las cuatro preguntas de negocio, respondidas** (responsable del DSDD, 25/11/2026; 0.1.3, sin `openQuestions`): (1) ninguna pantalla lleva hoy una tercera acción, que sigue apagada en Figma y deja sitio al título centrado de iOS; (2) el buscador va en la segunda fila en el inicio, las categorías y los listados, y en el resto de las interiores, Buscar como acción; (3) el título grande, en las categorías y los listados, con el buscador debajo; (4) la ciudad abre un BottomSheet con la lista de ciudades y se enseña también sin sesión, con la ciudad guardada en el dispositivo.
- 25/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Ejemplos con tres acciones y con el buscador relleno** (CDS-T76): el componente ya los admitía, pero la documentación no los enseñaba. La tercera
  acción sigue apagada en el máster, como decidió el responsable del DSDD el 25/11/2026. La hora y la batería no son parte de la barra: las pinta el sistema; y el cintillo
  va encima, aparte.
