# TopBar · Android

**Versión del contrato:** 0.1.4 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Dice en qué pantalla de la app se está y da las salidas de esa pantalla: volver, buscar y el carrito, desde una barra fija arriba.

> **Borrador.** Propuesta de /dsdd (25/11/2026, CDS-T59) sobre la TopBar de producción de Android y de iOS. No la reproduce: es la mejor versión que se puede construir con los semánticos actuales. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El TopBar dice en qué pantalla de la app se está y da sus salidas: volver, buscar y el carrito. Es una barra fija arriba de la pantalla, con el título o el logo de Coppel, de una a tres acciones y, si la pantalla lo pide, el buscador en una segunda fila con la ciudad de entrega debajo.

```ejemplo
home search location: Inicio
```

Es **un solo componente en Android y en iOS**, con las mismas partes, los mismos tokens y la misma API. Lo que cambia por sistema son sus convenciones de navegación (dónde va el título, cómo se vuelve, el título grande y el menú de acciones), que declara el documento de cada plataforma. Es **exclusivo de las apps**: en web, la cabecera del sitio es el pattern Header (`notApplicable`).

Dónde acaba y empieza su vecino:

- El BottomNav cambia de **sección** de la app desde abajo; el TopBar dice en qué **pantalla** se está y cómo salir de ella. El título de la pantalla es del TopBar.
- El buscador es un SearchField: el TopBar solo le da sitio, en la segunda fila o en la propia barra.
- Las acciones son IconButton, y el contador del carrito, un CounterBadge: el TopBar no las pinta, las coloca.
- El cintillo «Coppel en Tienda» de Experiencia en tienda va **encima** del TopBar y no es parte de él.

Esta spec se genera desde `componentes/top-bar/top-bar.contrato.json`, `componentes/top-bar/top-bar.guia.md`, `componentes/top-bar/top-bar.android.md`, `tokens/componentes/top-bar.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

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

Producción documenta estos usos: es el centro de la navegación de la app, lleva el título de la pantalla o la marca, permite volver, aloja el buscador principal para buscar en cualquier momento y da acceso rápido a acciones como el carrito.

**Contenido** (con la página de Contenido › Escritura):

- El título nombra la pantalla con las palabras de la persona («Mis pedidos», «Hogar y muebles»): de una a cuatro palabras
  (`data.title` lleva `maxWords: 4`), sin punto final y con solo la primera letra en mayúscula salvo los nombres propios.
- El nombre de cada acción (`data.label` de su IconButton) dice lo que hace: «Buscar», «Carrito». El del carrito se completa con la
  cantidad, en el `accessibility.label` de su CounterBadge («Carrito, 3 productos»).
- La ciudad de entrega, como la tiene guardada la persona: ciudad y estado, separados por una coma («Culiacán, Sinaloa»).

### Cuándo usarlo

- En todas las pantallas de la app, arriba y siempre a la vista: dice dónde se está y cómo salir.
- En el inicio, config.variant home: el logo de Coppel, el carrito y el buscador en la segunda fila.
- En las pantallas interiores, config.variant default: volver, el título de la pantalla, y Buscar y el carrito como acciones; en las categorías y los listados, el buscador en la segunda fila en lugar de Buscar.
- config.variant large en las categorías y los listados, donde el título necesita más peso; se pliega a default al hacer scroll.
- config.variant search mientras la persona escribe una búsqueda: volver, el SearchField enfocado y el carrito.
- De una a tres acciones, cada una un IconButton tertiary-neutral lg con su data.label; el carrito, con su CounterBadge y, vacío, con data.label «Carrito vacío». Hoy ninguna pantalla lleva una tercera acción: Buscar y el carrito.
- La ciudad de entrega, en el inicio y en las interiores, siempre debajo del buscador de la segunda fila, también sin sesión iniciada; al pulsarla, un BottomSheet con la lista de ciudades.
- Un título de una a cuatro palabras, sin punto final, que nombra la pantalla.

### Cuándo no usarlo

- Más de tres acciones, ni un menú de tres puntos o «…»: lo que no cabe va en la pantalla.
- Buscar en las acciones y el buscador en la segunda fila a la vez: un buscador por pantalla.
- El micrófono ni otros botones junto al buscador: lo que lleva el buscador lo decide el SearchField.
- La ciudad de entrega sin el buscador en la segunda fila.
- Estirar la barra en vertical dejando huecos entre sus filas: crece solo con su contenido.
- Para cambiar entre las secciones principales de la app: eso es el BottomNav.
- El cintillo «Coppel en Tienda» dentro de la barra: va encima de ella, aparte.
- En web: allí la cabecera del sitio es el pattern Header.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La barra, fija arriba de la pantalla y de todo su ancho, con el fondo de superficie y una línea divisoria abajo. Su fondo sube por detrás de la barra de estado, que pinta el sistema. Crece solo con su contenido: la fila de la barra, el título grande y la segunda fila, si los lleva. |
| `back` | control | Con `config.showBack` | Sí | Vuelve a la pantalla anterior, al principio de la fila de la barra. En Android es un IconButton tertiary-neutral lg con el icono arrow-left; en iOS, el botón de volver del sistema, con su chevrón y su texto. |
| `title` | text | Con `data.title` | No | El nombre de la pantalla, en una línea. En config.variant default, en la fila de la barra; en large, grande y debajo de ella. Es el encabezado de la pantalla para los lectores de pantalla. |
| `logo` | icon | Con `config.variant` | No | La marca de Coppel, solo en config.variant home y en lugar del título: una instancia del logo de [DSDD] Icons, Spots & Assets, nunca dibujada; en Coppel Dark, su versión blanca. Es el encabezado de la pantalla y se anuncia «Coppel». |
| `actions` | slot | Opcional | Sí | De una a tres acciones al final de la fila de la barra, que pone quien usa el componente: cada una es un IconButton tertiary-neutral lg, y el carrito lleva además su CounterBadge sobre el icono. Sin menú de tres puntos. |
| `search` | slot | Con `config.showSearch` | Sí | Es un SearchField lg con la etiqueta oculta, que pone quien usa el componente: en una segunda fila, debajo de la barra, con config.showSearch; o en la propia fila de la barra, enfocado, en config.variant search. |
| `location` | control | Con `data.location` | Sí | La ciudad de entrega, en una fila debajo del buscador y a todo el ancho: el icono location, el texto fijo data.locationLabel, la ciudad y el estado (data.location) y la flecha chevron-down al final. Se pulsa entera y abre la elección de la ciudad (onLocationPress). |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la barra para los tests (por ejemplo, topbar-home). Las partes que son otro componente llevan el suyo: topbar-home-search en el SearchField, topbar-home-cart en el carrito.

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | El nombre de la pantalla, corto y sin punto final («Hogar y muebles», «Mis pedidos»). Obligatorio en config.variant default y large; en home lo sustituye el logo, y en search no hay título. Como mucho, 4 palabras. |
| `locationLabel` | string | — | `Entrega en:` | No | `location` | — | El texto fijo que va delante de la ciudad. |
| `location` | string | — | — | No | `location` | — | La ciudad y el estado de entrega que tiene elegidos la persona («Culiacán, Sinaloa»). Solo con el buscador en la segunda fila (config.showSearch). |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `default` · `large` · `home` · `search` | `default` | No | `container` | `top-bar.*` | Qué lleva la fila de la barra. default: volver, el título y las acciones, en las pantallas interiores. large: lo mismo con el título grande debajo de la barra, que se pliega a default al hacer scroll. home: el logo de Coppel en lugar del título y sin volver, en el inicio. search: el modo búsqueda, con volver, el SearchField enfocado en la barra y solo el carrito. |
| `showBack` | boolean | — | `true` | No | `back` | — | Enseña volver. Quien usa el componente lo apaga en la primera pantalla de una sección, donde no hay a qué volver, y en home. |
| `showSearch` | boolean | — | `false` | No | `search` | — | Pone el SearchField en una segunda fila, debajo de la barra: siempre en home y, si la pantalla lo pide, en las interiores en lugar de la acción Buscar. Con él puede ir la ciudad de entrega. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `back` | `hover` · `press` · `keyboard-focus` |
| `location` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `banner` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `backLabel` | string | — | `Atrás` | No | `back` | — | Nombre accesible de volver en Android. En iOS lo pone el sistema: el título de la pantalla anterior o «Atrás». |
| `locationHint` | string | — | `Cambia la ciudad de entrega` | No | `location` | — | Qué hace pulsar la ciudad de entrega, detrás de su nombre, que es el texto que se ve («Entrega en: Culiacán, Sinaloa»). |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onBack` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar volver: quien usa el componente vuelve a la pantalla anterior. El volver del sistema (el gesto o el botón de Android, deslizar desde el borde en iOS) lo gestiona la navegación de la app. |
| `onLocationPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar la ciudad de entrega: quien usa el componente abre un BottomSheet con la lista de ciudades y, al elegir una, cambia data.location. También sin sesión iniciada: la ciudad elegida se guarda en el dispositivo. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `default` | que esté `data.title` | error | Una pantalla interior dice dónde se está: config.variant default necesita data.title. |
| `config.variant` = `large` | que esté `data.title` | error | El título grande necesita data.title. |
| `config.variant` = `home` | que no esté `data.title` | warning | En home, el logo de Coppel ocupa el sitio del título: data.title no se ve. |
| `config.variant` = `search` | que no esté `data.title` | warning | En el modo búsqueda, el SearchField ocupa el sitio del título: data.title no se ve. |
| `config.variant` = `home` | que esté `config.showSearch` | error | En el inicio, el buscador va en la segunda fila (config.showSearch), debajo del logo. |
| `config.showSearch` = `false` | que no esté `data.location` | error | La ciudad de entrega solo va con el buscador en la segunda fila (config.showSearch). |
| `config.variant` = `search` | que no esté `data.location` | error | En el modo búsqueda no hay segunda fila: la ciudad de entrega no se enseña. |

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

Además, `config.showBack` enseña volver (apagado en home y en la primera pantalla de una sección) y `config.showSearch` pone el buscador en la segunda fila. La ciudad de entrega aparece cuando quien usa el componente da `data.location`, y solo con la segunda fila.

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `top-bar.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla. Sube por detrás de la barra de estado. |
| `top-bar.border.default` | color | `border.subtle` | #C9C9C9 | #4A4A4A | La línea divisoria de abajo, que separa la barra del contenido que pasa por debajo al hacer scroll. Decorativa. |
| `top-bar.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor de la línea divisoria. |
| `top-bar.padding-horizontal` | dimension | `spacing.4` | 4px | 4px | Relleno a los lados de la fila de la barra. Con el IconButton lg, su icono queda a 16 del borde. |
| `top-bar.padding-vertical` | dimension | `spacing.8` | 8px | 8px | Relleno arriba y abajo de la fila de la barra. Con el IconButton lg (size.control.lg) dentro, la fila mide 64 en Android y en iOS. |
| `top-bar.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título, sobre top-bar.bg. |
| `top-bar.title.typography` | typography | `typography.subheader.2` | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Estilo del título en la barra. |
| `top-bar.title.padding-horizontal` | dimension | `spacing.12` | 12px | 12px | Relleno a los lados del título, o del logo en home: lo separa de volver y de las acciones, y sin volver lo deja a 16 del borde. En search, en iOS, va delante del buscador y lo separa del texto de volver; en Android ese hueco ya lo deja el área del IconButton de volver. |
| `top-bar.large-title.typography` | typography | `typography.header.2` | Sharp Sans Disp No2 · 28px / 1.3 · 600 | Sharp Sans Disp No2 · 28px / 1.3 · 600 | Estilo del título grande. Su color es top-bar.title.text. |
| `top-bar.large-title.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a los lados del título grande. |
| `top-bar.large-title.padding-top` | dimension | `spacing.8` | 8px | 8px | De la fila de la barra al título grande. |
| `top-bar.large-title.padding-bottom` | dimension | `spacing.16` | 16px | 16px | Del título grande al borde de abajo, o a la segunda fila. |
| `top-bar.logo.height` | dimension | `size.icon.lg` | 24px | 24px | Alto del logo: el ancho sale de sus proporciones. |
| `top-bar.search.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a los lados del buscador. |
| `top-bar.search.padding-bottom` | dimension | `spacing.8` | 8px | 8px | Del buscador al borde de abajo, o a la fila de la ciudad de entrega. |
| `top-bar.location.bg.default` | color | `action.tertiary.bg.default` | #000000 · 0 % | #000000 · 0 % | — |
| `top-bar.location.bg.hover` | color | `surface.states.hover-subtle` | #CAD2F3 | #0B1542 | — |
| `top-bar.location.bg.active` | color | `surface.states.active-subtle` | #A1AFEF | #102375 | — |
| `top-bar.location.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `top-bar.location.icon.hover` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `top-bar.location.icon.active` | color | `icon.default` | #081754 | #E3E3E3 | — |
| `top-bar.location.label.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `top-bar.location.label.text.hover` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `top-bar.location.label.text.active` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `top-bar.location.value.text.default` | color | `action.tertiary.text.default` | #1C42E8 | #A1AFEF | — |
| `top-bar.location.value.text.hover` | color | `action.tertiary.text.hover` | #1430A9 | #CAD2F3 | — |
| `top-bar.location.value.text.active` | color | `action.tertiary.text.active` | #102375 | #EBEEF9 | — |
| `top-bar.location.value.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | La ciudad, en seminegrita. |
| `top-bar.location.typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Estilo del texto de la fila. |
| `top-bar.location.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño del icono location y de la flecha. |
| `top-bar.location.min-height` | dimension | `size.control.lg` | 48px | 48px | Alto mínimo de la fila: el de su área táctil, para que no pise la del buscador. |
| `top-bar.location.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a los lados de la fila, alineado con el buscador. |
| `top-bar.location.gap` | dimension | `spacing.4` | 4px | 4px | Entre el icono, los textos y la flecha. |
| `top-bar.location.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por dentro de la fila. |
| `top-bar.layer` | number | `layer.sticky` | 1100 | 1100 | Capa de la barra: por encima del contenido que pasa por debajo al hacer scroll. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 4 palabras.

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

### En Android

- **Nivel WCAG:** AA · **Rol:** `banner`. Android no tiene ese rol: la barra es un contenedor con `Modifier.semantics { isTraversalGroup = true }` para que se lea entera antes que la pantalla, y el título o el logo lleva `heading()`.

**TalkBack**

- Lee volver («Atrás, botón»), el título o «Coppel» como encabezado, Buscar, las demás acciones y, al final, la ciudad («Entrega en: Culiacán, Sinaloa, botón») con su acción «Cambia la ciudad de entrega».
- El orden se fija con `traversalIndex` cuando el buscador va en la segunda fila: Buscar se lee antes que el carrito aunque esté debajo.
- El carrito lee su nombre y la cantidad juntos («Carrito, 3 productos»), con la frase del CounterBadge; vacío, «Carrito vacío», el `data.label` de su IconButton.
- Doble toque activa. Con teclado externo, Tab pasa entre volver, las acciones, el buscador y la ciudad, e Intro activa.

## Reglas: siempre y nunca

### Siempre

- En todas las pantallas de la app, arriba y siempre a la vista: dice dónde se está y cómo salir.
- En el inicio, config.variant home: el logo de Coppel, el carrito y el buscador en la segunda fila.
- En las pantallas interiores, config.variant default: volver, el título de la pantalla, y Buscar y el carrito como acciones; en las categorías y los listados, el buscador en la segunda fila en lugar de Buscar.
- config.variant large en las categorías y los listados, donde el título necesita más peso; se pliega a default al hacer scroll.
- config.variant search mientras la persona escribe una búsqueda: volver, el SearchField enfocado y el carrito.
- De una a tres acciones, cada una un IconButton tertiary-neutral lg con su data.label; el carrito, con su CounterBadge y, vacío, con data.label «Carrito vacío». Hoy ninguna pantalla lleva una tercera acción: Buscar y el carrito.
- La ciudad de entrega, en el inicio y en las interiores, siempre debajo del buscador de la segunda fila, también sin sesión iniciada; al pulsarla, un BottomSheet con la lista de ciudades.
- Un título de una a cuatro palabras, sin punto final, que nombra la pantalla.

### Nunca

- Más de tres acciones, ni un menú de tres puntos o «…»: lo que no cabe va en la pantalla.
- Buscar en las acciones y el buscador en la segunda fila a la vez: un buscador por pantalla.
- El micrófono ni otros botones junto al buscador: lo que lleva el buscador lo decide el SearchField.
- La ciudad de entrega sin el buscador en la segunda fila.
- Estirar la barra en vertical dejando huecos entre sus filas: crece solo con su contenido.
- Para cambiar entre las secciones principales de la app: eso es el BottomNav.
- El cintillo «Coppel en Tienda» dentro de la barra: va encima de ella, aparte.
- En web: allí la cabecera del sitio es el pattern Header.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.1.0 | 25/11/2026 | MaterialToolbar dentro de un AppBarLayout, con la segunda fila como vista propia y colores por token |
| Jetpack Compose | beta | 0.1.0 | 25/11/2026 | TopAppBar y LargeTopAppBar de Material 3, con la segunda fila como Composable propio y colores por token |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.title` | `app:title` de la `MaterialToolbar`; en `large`, el título de la `CollapsingToolbarLayout` | Parámetro `title: String` |
| `data.locationLabel` | Texto de la fila `DsTopBarLocation` (por confirmar) | Parámetro `locationLabel: String = "Entrega en:"` |
| `data.location` | Texto de la fila `DsTopBarLocation` (por confirmar) | Parámetro `location: String?`; con `null` no hay fila |
| `config.variant` | `app:dsVariant` del `DsTopBar` (por confirmar) | Parámetro `variant: DsTopBarVariant` (`Default`, `Large`, `Home`, `Search`) |
| `config.showBack` | `navigationIcon` de la `MaterialToolbar`, o ninguno | Parámetro `showBack: Boolean = true`, que pinta el `navigationIcon` |
| `config.showSearch` | `app:dsShowSearch`: añade la fila del `DsSearchField` (por confirmar) | Parámetro `search: (@Composable () -> Unit)?`: el `DsSearchField` de la segunda fila |
| `accessibility.backLabel` | `navigationContentDescription` | `contentDescription` del `DsIconButton` de volver |
| `accessibility.locationHint` | `AccessibilityDelegate` con la acción de clic «Cambia la ciudad de entrega» | `Modifier.semantics { onClick(label = locationHint) { … } }` |
| `events.onBack` | `setNavigationOnClickListener` | Parámetro `onBack: () -> Unit` |
| `events.onLocationPress` | `setOnClickListener` de la fila de la ciudad | Parámetro `onLocationPress: () -> Unit` |

Las acciones son el `actions: @Composable RowScope.() -> Unit` de Compose y los `MenuItem` con `actionLayout` (un `DsIconButton`) de XML: cada una lleva su propio `data.label`, y el carrito su `DsCounterBadge`.

#### Solo en esta plataforma

- **Pantalla de borde a borde:** el fondo de la barra sube por detrás de la barra de estado, y su contenido queda debajo de ella: en Compose, `windowInsets = TopAppBarDefaults.windowInsets`; en XML, `android:fitsSystemWindows` en el `AppBarLayout`.
- **La segunda fila** (el buscador y la ciudad) no la tiene `TopAppBar`: va en una columna debajo, dentro del mismo contenedor y con el mismo fondo, para que la barra y la segunda fila se lean como una sola pieza.

#### Convenciones de navegación

- **Alineación del título:** al principio de la barra, detrás de volver: el título de la barra superior de Material 3 (`TopAppBar`, no `CenterAlignedTopAppBar`).
- **Volver:** solo la flecha, un IconButton `tertiary-neutral` `lg` con `arrow-left`, al principio de la barra, que emite `onBack`. El gesto de volver y el botón del sistema hacen lo mismo y los gestiona la navegación de la app (`BackHandler`, `OnBackPressedDispatcher`).
- **Título grande:** en `large`, el `LargeTopAppBar` de Material 3: el título grande debajo de la barra, que se pliega al título de la barra al hacer scroll (`TopAppBarDefaults.exitUntilCollapsedScrollBehavior`) y vuelve al subir del todo.
- **Menú de acciones:** no tiene: de una a tres acciones a la vista y sin el menú de tres puntos (`overflow`). Lo que no cabe va en la pantalla.

#### Variantes

- **`default`:** `TopAppBar` con volver, el título y las acciones.
- **`large`:** `LargeTopAppBar`, o en XML una `CollapsingToolbarLayout` con `style="?attr/collapsingToolbarLayoutLargeStyle"`.
- **`home`:** `TopAppBar` con el logo (`DsLogo.Coppel`, del alto `top-bar.logo.height`) en el sitio del título y sin volver. Con el tema oscuro, su versión blanca.
- **`search`:** `TopAppBar` con volver, el `DsSearchField` enfocado como título (`Modifier.weight(1f)`) y el carrito; el teclado se abre al entrar.

#### Área táctil y texto

- **Volver:** su área táctil, 48 × 48 dp, la del IconButton `lg`.
- **Cada acción:** su área táctil, 48 × 48 dp, la del IconButton `lg`; el CounterBadge no la cambia.
- **Ciudad de entrega:** su área táctil es la fila entera, de todo el ancho y de alto `top-bar.location.min-height`, con 48 × 48 dp como mínimo.
- **El buscador:** el área de su caja, la del SearchField `lg`.
- **Texto escalable:** el título y la ciudad, en sp, crecen con el tamaño de fuente del sistema. El título se queda en una línea y se corta con puntos suspensivos; la ciudad pasa a dos líneas y su fila crece.

#### Reglas de la plataforma

- Los colores salen de los tokens `top-bar.*`: en Compose, `TopAppBarDefaults.topAppBarColors(containerColor = top-bar.bg.default, scrolledContainerColor = top-bar.bg.default, titleContentColor = top-bar.title.text.default)`, sin cambio de color al hacer scroll y con la línea divisoria dibujada abajo; en XML, `app:liftOnScroll="false"`, `elevation` a cero y la línea como `MaterialDivider`.
- La fila de la barra mide el IconButton `lg` más `top-bar.padding-vertical` arriba y abajo: en Compose, `expandedHeight` sale de esos tokens y no del valor de Material.
- Volver y las acciones son `DsIconButton` `tertiary-neutral` `lg`, y el carrito, un `DsCounterBadge` sobre su `DsIconButton`: no se usan los `IconButton` de Material sin tokens.
- La barra no se oculta al hacer scroll: siempre a la vista.

## Ejemplos de uso

#### XML · Pantalla interior

```
<com.google.android.material.appbar.AppBarLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:fitsSystemWindows="true"
    app:liftOnScroll="false">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/topBar"
        android:tag="topbar-department"
        app:title="Hogar y muebles"
        app:navigationIcon="@drawable/ds_arrow_left"
        app:navigationContentDescription="Atrás"
        app:menu="@menu/top_bar_interior" />
</com.google.android.material.appbar.AppBarLayout>
```

```
topBar.setNavigationOnClickListener { findNavController().navigateUp() }
```

#### Jetpack Compose · Inicio

```
DsTopBar(
    variant = DsTopBarVariant.Home,
    showBack = false,
    search = {
        DsSearchField(
            value = consulta,
            onValueChange = { consulta = it },
            onSubmit = { buscar(it) },
            label = "Buscar productos",
            placeholder = "Busca tus productos",
            size = DsSearchFieldSize.Lg,
            modifier = Modifier.testTag("topbar-home-search"),
        )
    },
    location = "Culiacán, Sinaloa",
    onLocationPress = { abrirCiudades() },
    actions = {
        DsCounterBadge(count = carrito.size, label = cantidadCarrito(carrito.size)) {
            DsIconButton(icon = DsIcons.Cart, label = "Carrito", size = DsIconButtonSize.Lg, onPress = { abrirCarrito() })
        }
    },
    modifier = Modifier.testTag("topbar-home"),
)
```

#### Jetpack Compose · Pantalla interior con título grande

```
DsTopBar(
    variant = DsTopBarVariant.Large,
    title = "Hogar y muebles",
    onBack = { navController.navigateUp() },
    scrollBehavior = TopAppBarDefaults.exitUntilCollapsedScrollBehavior(),
    actions = {
        DsIconButton(icon = DsIcons.LoupeSearch, label = "Buscar", size = DsIconButtonSize.Lg, onPress = { abrirBusqueda() })
        DsCounterBadge(count = 3, label = "3 productos") {
            DsIconButton(icon = DsIcons.Cart, label = "Carrito", size = DsIconButtonSize.Lg, onPress = { abrirCarrito() })
        }
    },
    modifier = Modifier.testTag("topbar-department"),
)
```

## Traducción a Figma

Component set `TopBar`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `default` · `large` · `home` · `search` | `config.variant` |
| `showBack` | booleano | — | `config.showBack`: enseña `back` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `showSearch` | booleano | — | `config.showSearch`: enseña `search` |
| `showLocation` | booleano | — | `data.location`: enseña `location`; el texto va en la instancia de la parte |

**Sin propiedad propia en Figma:**

- `data.locationLabel`: lo enseña `data.location`

**No se deduce del contrato** (lo dice el máster):

- la ranura `actions`: propiedad de slot `actions`, con su interruptor `showActions`, o hueco fijo del máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `top-bar`: 32 variables, una por token de «Tokens autorizados» salvo los 3 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, propuesta de /dsdd. Sustituye a la TopBar de producción (`156:2216`) |

## Contrato completo · JSON

Contenido íntegro de `componentes/top-bar/top-bar.contrato.json`, con SHA-1 `15c9f21bf537c696486eb20002a9ee881c82d05c`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "top-bar",
  "name": "TopBar",
  "version": "0.1.4",
  "category": "navigation",
  "description": "Dice en qué pantalla de la app se está y da las salidas de esa pantalla: volver, buscar y el carrito, desde una barra fija arriba.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "not-applicable",
    "android": "beta",
    "ios": "beta"
  },
  "notApplicable": {
    "web": "En web, la cabecera del sitio es el pattern Header."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La barra, fija arriba de la pantalla y de todo su ancho, con el fondo de superficie y una línea divisoria abajo. Su fondo sube por detrás de la barra de estado, que pinta el sistema. Crece solo con su contenido: la fila de la barra, el título grande y la segunda fila, si los lleva."
    },
    {
      "name": "back",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.showBack",
      "description": "Vuelve a la pantalla anterior, al principio de la fila de la barra. En Android es un IconButton tertiary-neutral lg con el icono arrow-left; en iOS, el botón de volver del sistema, con su chevrón y su texto."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El nombre de la pantalla, en una línea. En config.variant default, en la fila de la barra; en large, grande y debajo de ella. Es el encabezado de la pantalla para los lectores de pantalla."
    },
    {
      "name": "logo",
      "kind": "icon",
      "presentWhen": "config.variant",
      "description": "La marca de Coppel, solo en config.variant home y en lugar del título: una instancia del logo de [DSDD] Icons, Spots & Assets, nunca dibujada; en Coppel Dark, su versión blanca. Es el encabezado de la pantalla y se anuncia «Coppel»."
    },
    {
      "name": "actions",
      "kind": "slot",
      "interactive": true,
      "description": "De una a tres acciones al final de la fila de la barra, que pone quien usa el componente: cada una es un IconButton tertiary-neutral lg, y el carrito lleva además su CounterBadge sobre el icono. Sin menú de tres puntos."
    },
    {
      "name": "search",
      "kind": "slot",
      "interactive": true,
      "presentWhen": "config.showSearch",
      "description": "Es un SearchField lg con la etiqueta oculta, que pone quien usa el componente: en una segunda fila, debajo de la barra, con config.showSearch; o en la propia fila de la barra, enfocado, en config.variant search."
    },
    {
      "name": "location",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.location",
      "description": "La ciudad de entrega, en una fila debajo del buscador y a todo el ancho: el icono location, el texto fijo data.locationLabel, la ciudad y el estado (data.location) y la flecha chevron-down al final. Se pulsa entera y abre la elección de la ciudad (onLocationPress)."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la barra para los tests (por ejemplo, topbar-home). Las partes que son otro componente llevan el suyo: topbar-home-search en el SearchField, topbar-home-cart en el carrito."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "part": "title",
      "maxWords": 4,
      "description": "El nombre de la pantalla, corto y sin punto final («Hogar y muebles», «Mis pedidos»). Obligatorio en config.variant default y large; en home lo sustituye el logo, y en search no hay título."
    },
    {
      "name": "locationLabel",
      "type": "string",
      "default": "Entrega en:",
      "part": "location",
      "description": "El texto fijo que va delante de la ciudad."
    },
    {
      "name": "location",
      "type": "string",
      "part": "location",
      "description": "La ciudad y el estado de entrega que tiene elegidos la persona («Culiacán, Sinaloa»). Solo con el buscador en la segunda fila (config.showSearch)."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "default",
        "large",
        "home",
        "search"
      ],
      "default": "default",
      "part": "container",
      "tokens": [
        "top-bar.*"
      ],
      "tokenGroups": {
        "default": "top-bar",
        "large": "top-bar",
        "home": "top-bar",
        "search": "top-bar"
      },
      "description": "Qué lleva la fila de la barra. default: volver, el título y las acciones, en las pantallas interiores. large: lo mismo con el título grande debajo de la barra, que se pliega a default al hacer scroll. home: el logo de Coppel en lugar del título y sin volver, en el inicio. search: el modo búsqueda, con volver, el SearchField enfocado en la barra y solo el carrito."
    },
    {
      "name": "showBack",
      "type": "boolean",
      "default": true,
      "part": "back",
      "description": "Enseña volver. Quien usa el componente lo apaga en la primera pantalla de una sección, donde no hay a qué volver, y en home."
    },
    {
      "name": "showSearch",
      "type": "boolean",
      "default": false,
      "part": "search",
      "description": "Pone el SearchField en una segunda fila, debajo de la barra: siempre en home y, si la pantalla lo pide, en las interiores en lugar de la acción Buscar. Con él puede ir la ciudad de entrega."
    }
  ],
  "state": [],
  "interactions": {
    "back": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "location": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "banner",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "backLabel",
        "type": "string",
        "default": "Atrás",
        "part": "back",
        "description": "Nombre accesible de volver en Android. En iOS lo pone el sistema: el título de la pantalla anterior o «Atrás»."
      },
      {
        "name": "locationHint",
        "type": "string",
        "default": "Cambia la ciudad de entrega",
        "part": "location",
        "description": "Qué hace pulsar la ciudad de entrega, detrás de su nombre, que es el texto que se ve («Entrega en: Culiacán, Sinaloa»)."
      }
    ]
  },
  "events": [
    {
      "name": "onBack",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar volver: quien usa el componente vuelve a la pantalla anterior. El volver del sistema (el gesto o el botón de Android, deslizar desde el borde en iOS) lo gestiona la navegación de la app."
    },
    {
      "name": "onLocationPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar la ciudad de entrega: quien usa el componente abre un BottomSheet con la lista de ciudades y, al elegir una, cambia data.location. También sin sesión iniciada: la ciudad elegida se guarda en el dispositivo."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "default"
      },
      "require": {
        "present": "data.title"
      },
      "severity": "error",
      "message": "Una pantalla interior dice dónde se está: config.variant default necesita data.title."
    },
    {
      "when": {
        "config.variant": "large"
      },
      "require": {
        "present": "data.title"
      },
      "severity": "error",
      "message": "El título grande necesita data.title."
    },
    {
      "when": {
        "config.variant": "home"
      },
      "require": {
        "absent": "data.title"
      },
      "severity": "warning",
      "message": "En home, el logo de Coppel ocupa el sitio del título: data.title no se ve."
    },
    {
      "when": {
        "config.variant": "search"
      },
      "require": {
        "absent": "data.title"
      },
      "severity": "warning",
      "message": "En el modo búsqueda, el SearchField ocupa el sitio del título: data.title no se ve."
    },
    {
      "when": {
        "config.variant": "home"
      },
      "require": {
        "present": "config.showSearch"
      },
      "severity": "error",
      "message": "En el inicio, el buscador va en la segunda fila (config.showSearch), debajo del logo."
    },
    {
      "when": {
        "config.showSearch": false
      },
      "require": {
        "absent": "data.location"
      },
      "severity": "error",
      "message": "La ciudad de entrega solo va con el buscador en la segunda fila (config.showSearch)."
    },
    {
      "when": {
        "config.variant": "search"
      },
      "require": {
        "absent": "data.location"
      },
      "severity": "error",
      "message": "En el modo búsqueda no hay segunda fila: la ciudad de entrega no se enseña."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "En todas las pantallas de la app, arriba y siempre a la vista: dice dónde se está y cómo salir.",
      "En el inicio, config.variant home: el logo de Coppel, el carrito y el buscador en la segunda fila.",
      "En las pantallas interiores, config.variant default: volver, el título de la pantalla, y Buscar y el carrito como acciones; en las categorías y los listados, el buscador en la segunda fila en lugar de Buscar.",
      "config.variant large en las categorías y los listados, donde el título necesita más peso; se pliega a default al hacer scroll.",
      "config.variant search mientras la persona escribe una búsqueda: volver, el SearchField enfocado y el carrito.",
      "De una a tres acciones, cada una un IconButton tertiary-neutral lg con su data.label; el carrito, con su CounterBadge y, vacío, con data.label «Carrito vacío». Hoy ninguna pantalla lleva una tercera acción: Buscar y el carrito.",
      "La ciudad de entrega, en el inicio y en las interiores, siempre debajo del buscador de la segunda fila, también sin sesión iniciada; al pulsarla, un BottomSheet con la lista de ciudades.",
      "Un título de una a cuatro palabras, sin punto final, que nombra la pantalla."
    ],
    "never": [
      "Más de tres acciones, ni un menú de tres puntos o «…»: lo que no cabe va en la pantalla.",
      "Buscar en las acciones y el buscador en la segunda fila a la vez: un buscador por pantalla.",
      "El micrófono ni otros botones junto al buscador: lo que lleva el buscador lo decide el SearchField.",
      "La ciudad de entrega sin el buscador en la segunda fila.",
      "Estirar la barra en vertical dejando huecos entre sus filas: crece solo con su contenido.",
      "Para cambiar entre las secciones principales de la app: eso es el BottomNav.",
      "El cintillo «Coppel en Tienda» dentro de la barra: va encima de ella, aparte.",
      "En web: allí la cabecera del sitio es el pattern Header."
    ]
  },
  "openQuestions": []
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/top-bar/top-bar.contrato.json` | `15c9f21bf537c696486eb20002a9ee881c82d05c` |
| `componentes/top-bar/top-bar.guia.md` | `99f20ced94ac5a00aa37cb0d54ccbd33c439e28a` |
| `componentes/top-bar/top-bar.android.md` | `3577e61334556fd4f0a26a842e3704f820ce2f7d` |
| `tokens/componentes/top-bar.tokens.json` | `c7cf8c4efe5a5c94f0370e12219f742375d082e2` |
