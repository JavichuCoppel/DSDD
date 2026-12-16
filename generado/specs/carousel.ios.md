# Carousel · iOS

**Versión del contrato:** 0.2.1 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Enseña en el espacio de una sola pieza varias del mismo tipo (los banners de una campaña, las tarjetas de una selección de productos, las marcas de una categoría) y deja pasar de unas a otras con las flechas, con el gesto de deslizar o con el teclado.

> **Borrador (28/11/2026, CDS-T60).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sale de los carruseles de
> producción de Web (banners y tarjetas), del ProductCarousel, el ComercialBets y el «Slider» de Android, y del «Slider» y el ComercialBets de iOS.

Enseña en el espacio de una sola pieza varias del mismo tipo y deja pasar de unas a otras: los banners de una campaña, las tarjetas de una selección de productos o las marcas de una categoría. Se avanza con las flechas, con el gesto de deslizar o con el teclado, y en los banners también solo, si se pide. Lo que va dentro es contenido que pone quien lo usa (una Image con su enlace, una ProductCard, una marca): el Carousel no sabe qué enseña, solo cómo se pasa de una pieza a otra.

Dónde acaba y empieza su vecino: una **lista o una cuadrícula** enseña todo a la vez, y es lo que se usa cuando hay que comparar o leerlo todo; el Carousel esconde lo que no cabe y solo se usa cuando lo de la primera diapositiva basta y el resto es un extra. Las **Tabs** cambian de vista y el **VariantSelector** elige una opción: el Carousel no elige nada. El **Pagination** reparte una lista larga en páginas que se cargan; el Carousel tiene sus diapositivas ya cargadas.

Esta spec se genera desde `componentes/carousel/carousel.contrato.json`, `componentes/carousel/carousel.guia.md`, `componentes/carousel/carousel.ios.md`, `tokens/componentes/carousel.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Los carruseles de Coppel, en la portada, la landing de una marca, la ficha de producto (PDP) y el carrito:

- **Banners de campaña** (Buen Fin, Hot Sale, ofertas de temporada) en la portada: `single`, a todo el ancho, con el indicador de página.
  En la portada avanzan solos, cada 6 s, con la pausa a la vista (`config.autoplay`).
- **Las imágenes de un producto** en su ficha (PDP): `single`, con el indicador de página y sin avance automático. Las fotos, la vista
  360 y el vídeo, con su visor, el zoom y el giro, son el pattern ImageGallery, por encima del Carousel.
- **Selección de productos** con una lógica que la agrupa: «Te puede interesar», recomendaciones personalizadas, lo más vendido de una
  categoría, ofertas destacadas. Es `multiple` con ProductCard, el título de la selección y, si existe, «Ver todo».
- **Marcas o categorías** en círculo con su nombre (el ComercialBets de las apps): `multiple` con esas piezas, con o sin título.
- **Las características de un producto o servicio**, una por diapositiva: `single`.

En una pantalla, como mucho un carrusel `single`, arriba; los `multiple`, uno debajo de otro y cada uno con su título, para que se sepa qué agrupa cada fila.

### Cuándo usarlo

- Diapositivas del mismo tipo y del mismo alto: todas banners, todas ProductCard o todas marcas.
- `single` para banners de campaña, de 2 a 6 diapositivas, con flechas y el indicador de página debajo.
- `multiple` para tarjetas que se comparan, hasta 12, con el título de la selección y, si existe, el enlace al listado completo.
- Nombre accesible siempre: `data.title` o, sin título, `accessibility.label`.
- Con avance automático, el botón de pausa a la vista, una pausa mientras el cursor o el foco están dentro y nada si se pidió reducir el movimiento.
- Por debajo del punto de corte md, el principio de la siguiente diapositiva a la vista.

### Cuándo no usarlo

- Para contenido que hay que leer o comparar entero: lo que no está en la primera diapositiva casi no se ve. Eso es una lista o una cuadrícula.
- Para elegir una opción o cambiar de vista: eso son las Tabs o un VariantSelector.
- Diapositivas de tipos distintos en un mismo carrusel.
- `single` sin flechas: el gesto de deslizar necesita una alternativa con un solo toque.
- El indicador de página encima de la imagen de la diapositiva.
- Avance automático en `multiple`, o sin botón de pausa.
- Más de 6 diapositivas en `single` o más de 12 en `multiple`: las del final casi no se ven. Eso es un listado.

## Anatomía

```ejemplo
single title seeAll arrows autoplay: Ofertas de la semana
```

1. **Contenedor** (`container`): la región del carrusel, con su nombre accesible. No tiene fondo propio: toma el de la sección donde va.
2. **Título** (`title`): de qué trata la selección, arriba a la izquierda y fuera de las diapositivas. Es un encabezado y da nombre a la región.
3. **Ver todo** (`see-all`): un Link `md` con chevron-right al final, a la derecha de la fila del título. Lleva al listado completo.
4. **Diapositivas** (`slides`): lo que pone quien usa el componente. En `single`, una a todo el ancho; en `multiple`, varias que miden lo
   que su contenido. Por debajo del punto de corte md asoma el principio de la siguiente. En la última página, la última diapositiva acaba en
   el final del carrusel, sin hueco de más: en web, su borde derecho; en las apps, el margen derecho de la pantalla
   (`carousel.screen-margin`), alineada con «Ver todo».
5. **Anterior** (`previous`): un IconButton `elevated` `md` con chevron-left, encima del borde izquierdo de las diapositivas y centrado en alto.
6. **Siguiente** (`next`): el mismo IconButton con chevron-right, encima del borde derecho.
7. **Pausa** (`pause`): un IconButton `tertiary-neutral` `sm`, sin `toggleable`, al principio de la fila del indicador; solo con
   `config.autoplay`. Es el control de rotación del patrón de carrusel del APG: mientras avanza lleva pause y se llama «Pausar»; detenido,
   play y «Reanudar».
8. **Indicador de página** (`page-indicator`): solo en `single`, un punto por diapositiva, centrados debajo de ellas. La que se ve es una
   píldora más ancha y del color de acción. No se pulsa.

El título usa `carousel.title.*`; los puntos, `carousel.page-indicator.*`. Entre el título y «Ver todo», en la misma fila, va `carousel.title-gap`, y entre esa fila y las diapositivas, `carousel.header-gap`. Las flechas, la pausa y «Ver todo» se pintan con los tokens del IconButton y del Link: el Carousel no repite los suyos.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La región del carrusel, con su nombre accesible (data.title o accessibility.label). Lleva de arriba abajo la fila del título, las diapositivas con sus flechas encima y, en single, la fila del indicador. Ocupa el ancho de su contenedor y su alto es el de las diapositivas: se adapta en ancho, nunca se deforma en alto. No tiene fondo propio: toma el de la sección donde va. |
| `title` | text | Con `data.title` | No | El título de la selección («Te puede interesar»), arriba a la izquierda y fuera de las diapositivas. Es un encabezado y da nombre a la región. |
| `see-all` | control | Con `data.seeAllLabel` | Sí | Es un Link md con el texto de data.seeAllLabel y el icono chevron-right al final, a la derecha de la fila del título: lleva al listado completo de lo que el carrusel resume. Sale con o sin título. |
| `slides` | slot | Siempre | No | Las diapositivas, que pone quien usa el componente: un banner, una ProductCard, una marca. Todas del mismo tipo y del mismo alto. En single cada una ocupa el ancho del carrusel; en multiple cada una mide lo que su contenido y caben varias. Por debajo del punto de corte md asoma el principio de la siguiente, para que se vea que hay más. |
| `previous` | control | Con `config.showArrows` | Sí | Es un IconButton elevated md con chevron-left, encima del borde izquierdo de las diapositivas y centrado en alto. Lleva a la página anterior. En single, desde la primera va a la última; en multiple, en la primera página va deshabilitado y en su sitio. |
| `next` | control | Con `config.showArrows` | Sí | Es un IconButton elevated md con chevron-right, encima del borde derecho de las diapositivas y centrado en alto. Lleva a la página siguiente. En single, desde la última vuelve a la primera; en multiple, en la última página va deshabilitado y en su sitio. |
| `pause` | control | Con `config.autoplay` | Sí | Es un IconButton tertiary-neutral sm, sin config.toggleable, al principio de la fila del indicador: el control de rotación del patrón de carrusel del ARIA APG. Detiene y reanuda el avance automático (bindings.paused) y cambia de icono y de nombre con él: pause y accessibility.pauseLabel mientras avanza; play y accessibility.resumeLabel cuando está detenido. No es un botón de alternar: no tiene estado activado. Solo en single con config.autoplay. |
| `page-indicator` | indicator | Opcional | No | Solo en single: un punto por diapositiva, centrados debajo de ellas, nunca encima de la imagen. La diapositiva que se ve es una píldora más ancha y del color de acción; las demás, puntos grises que se ven sobre cualquier superficie. Dice cuántas hay y en cuál se está, y no se pulsa. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, home-hero-carousel).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título de la selección: de qué trata lo que se enseña («Te puede interesar», «Lo más vendido en celulares»). Es el nombre accesible del carrusel. Opcional: un carrusel de banners de la portada suele ir sin él. Como mucho, 6 palabras. |
| `seeAllLabel` | string | — | — | No | `see-all` | — | Texto del enlace al listado completo («Ver todo»). Si se da, se pinta see-all y su pulsación emite onSeeAll. Sin él, no hay enlace. Como mucho, 3 palabras. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `page` | number | `1` | `onPageChange` | `slides` | La página que se ve, un entero de 1 en adelante. En single, una página es una diapositiva; en multiple, el grupo de diapositivas que caben a la vez, y cuántas páginas hay depende del ancho. Cambia con las flechas, con el gesto o con el avance automático: se emite onPageChange con la página nueva. |
| `paused` | boolean | `false` | `onPausedChange` | `pause` | Si el avance automático está detenido por la persona. Solo cuenta con config.autoplay: lo cambia el botón de pausa y se emite onPausedChange. Detenerse mientras el cursor o el foco están dentro del carrusel no lo cambia: es una pausa de la plataforma. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `single` · `multiple` | `single` | No | `container` | — | single, por defecto: una diapositiva cada vez, a todo el ancho, con el indicador de página debajo; es el carrusel de banners. multiple: varias diapositivas a la vez, que se desplazan por páginas, sin indicador; es el de tarjetas de producto o de marcas. |
| `autoplay` | boolean | — | `false` | No | — | — | Solo en single: la página avanza sola cada config.interval milisegundos y pinta el botón de pausa. Se detiene mientras el cursor o el foco están dentro del carrusel y no arranca si la persona pidió reducir el movimiento. Apagado por defecto. |
| `interval` | number | — | `6000` | No | — | — | Milisegundos que se ve cada diapositiva con config.autoplay, un entero de 5000 en adelante. Sin config.autoplay no hace nada. |
| `showArrows` | boolean | — | `true` | No | `previous` | — | Pinta las flechas anterior y siguiente. En single van siempre: son la alternativa al gesto de deslizar (WCAG 2.5.7). Solo un carrusel multiple de las apps puede ir sin ellas, porque se desplaza como una lista. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `see-all` | `hover` · `press` · `keyboard-focus` |
| `previous` | `hover` · `press` · `keyboard-focus` |
| `next` | `hover` · `press` · `keyboard-focus` |
| `pause` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `region` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | `container` | — | Nombre accesible del carrusel cuando no tiene data.title («Promociones de la semana»). Con título, el nombre es el título. |
| `previousLabel` | string | — | `Anterior` | No | `previous` | — | Nombre accesible de la flecha anterior, que solo lleva icono. |
| `nextLabel` | string | — | `Siguiente` | No | `next` | — | Nombre accesible de la flecha siguiente, que solo lleva icono. |
| `pauseLabel` | string | — | `Pausar` | No | `pause` | — | Nombre accesible de la pausa mientras el carrusel avanza solo (bindings.paused en false), cuando lleva el icono pause. |
| `resumeLabel` | string | — | `Reanudar` | No | `pause` | — | Nombre accesible de la pausa cuando el avance está detenido (bindings.paused en true), cuando lleva el icono play. La pausa cambia de nombre y de icono, no de estado: no se anuncia como activada. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPageChange` | event · lleva `number` | — | — | No | — | — | Se emite cuando cambia la página que se ve, con la página nueva: por una flecha, por el gesto o por el avance automático. Es el aviso de cambio de bindings.page. No se emite al pulsar una flecha deshabilitada. |
| `onPausedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar el botón de pausa, con true si el avance queda detenido y false si se reanuda. Es el aviso de cambio de bindings.paused. |
| `onSeeAll` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el enlace see-all. Quien usa el componente lleva al listado completo. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `single` | al menos una de `data.title`, `accessibility.label` | error | Un carrusel necesita nombre accesible: data.title o, sin título, accessibility.label. |
| `config.variant` = `multiple` | al menos una de `data.title`, `accessibility.label` | error | Un carrusel necesita nombre accesible: data.title o, sin título, accessibility.label. |
| `config.variant` = `multiple` | que no esté `config.autoplay` | warning | multiple no avanza solo: config.autoplay solo funciona en single. |

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `single` | Principal: una pieza cada vez, a todo el ancho | Banners de campaña y características de un producto. Lleva el indicador de página y puede avanzar solo (`config.autoplay`). Desde la última diapositiva, la flecha siguiente vuelve a la primera. |
| `multiple` | De apoyo: una fila de piezas que se recorre | Tarjetas de producto y marcas. Caben varias a la vez y se desplaza de página en página; no lleva indicador, porque cuántas páginas hay depende del ancho. No da la vuelta: en la primera y en la última página la flecha de ese lado se deshabilita. |

Las dos tienen las mismas partes y los mismos tokens; cambia cuántas diapositivas se ven y qué hace al llegar al final.

**Piezas redondas.** No son una variante: son el contenido. Las marcas en círculo con su nombre van en `multiple`, y el texto de cada pieza (el nombre de la marca, la descripción del producto) es de la pieza, no del Carousel.

**Cuántas.** Las que enseñan los ejemplos no son el límite: de 2 a 6 en `single` y hasta 12 en `multiple`. Con más, «Ver todo» lleva al listado completo.

## Estados

El Carousel no tiene `state`. Lo que cambia es la página que se ve (`bindings.page`) y, con avance automático, si está detenido (`bindings.paused`). Cada parte que se pulsa tiene los estados de su componente.

| Estado | Qué pasa |
|---|---|
| Página que se ve (`bindings.page`) | Su punto es la píldora ancha del color de acción; los demás, puntos grises. Al cambiar, las diapositivas se desplazan con `carousel.transition-duration` y la píldora cambia de sitio. Con movimiento reducido, cambian sin desplazarse. |
| Primera y última página | En `single`, nada: las flechas dan la vuelta. En `multiple`, la flecha de ese lado se deshabilita y se queda en su sitio; si tenía el foco, el foco pasa a la otra flecha. |
| Avanzando solo (`config.autoplay`) | La página cambia cada `config.interval` milisegundos. La pausa lleva el icono pause y se llama «Pausar» (`accessibility.pauseLabel`). |
| Detenido por la persona (`bindings.paused`) | No avanza hasta que se vuelve a pulsar la pausa, que lleva el icono play y se llama «Reanudar» (`accessibility.resumeLabel`). No se queda pulsada: cambia de icono y de nombre, no de estado. |
| Cursor o foco dentro | Con avance automático, se detiene mientras duran, sin cambiar `bindings.paused`, y sigue al salir. |
| `hover`, `press`, `keyboard-focus` de las flechas, la pausa y «Ver todo» | Los de su componente: el IconButton y el Link. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `carousel.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Color del título. |
| `carousel.title.typography` | typography | `typography.subheader.1` | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Estilo del título: subheader 1, el del Drawer, el Modal y el BottomSheet. |
| `carousel.page-indicator.selected.bg.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | Relleno de la página actual: el azul de acción que da 3:1 o más contra las tres superficies en los dos temas (WCAG 1.4.11). action.primary.bg.default daría 2,82:1 en Coppel Dark. |
| `carousel.page-indicator.unselected.bg.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Relleno de las demás páginas: el gris del contorno de lo que solo se reconoce por su forma, el de la casilla sin marcar del Checkbox, 3:1 o más contra las tres superficies en los dos temas. border.default da 2,03:1 en Coppel Light sobre surface.background.primary. |
| `carousel.page-indicator.dot-size` | dimension | `spacing.8` | 8px | 8px | Alto de todos los puntos y ancho de los que no son la página actual. |
| `carousel.page-indicator.selected-width` | dimension | `spacing.24` | 24px | 24px | Ancho de la píldora de la página actual: la distingue por la forma, no solo por el color (WCAG 1.4.1). |
| `carousel.page-indicator.gap` | dimension | `spacing.8` | 8px | 8px | Entre dos puntos. |
| `carousel.page-indicator.radius` | dimension | `rounded.full` | 999px | 999px | Radio de los puntos y de la píldora. |
| `carousel.gap` | dimension | `spacing.16` | 16px | 16px | Entre dos diapositivas. |
| `carousel.header-gap` | dimension | `spacing.16` | 16px | 16px | Entre la fila del título y las diapositivas. |
| `carousel.title-gap` | dimension | `spacing.16` | 16px | 16px | Entre el título y «Ver todo», en la misma fila. |
| `carousel.indicator-gap` | dimension | `spacing.12` | 12px | 12px | Entre las diapositivas y la fila del indicador. |
| `carousel.arrow-inset` | dimension | `spacing.8` | 8px | 8px | Del borde de las diapositivas a cada flecha, que va encima de ellas y centrada en alto. |
| `carousel.peek` | dimension | `spacing.32` | 32px | 32px | Lo que asoma la siguiente diapositiva por debajo del punto de corte md, para que se vea que hay más. La primera no se corta. |
| `carousel.screen-margin` | dimension | `spacing.12` | 12px | 12px | En las apps, el margen de la rejilla a cada lado: el título, «Ver todo», la primera diapositiva, la pausa y el final del desplazamiento quedan a esta distancia del borde de la pantalla, y las diapositivas lo atraviesan al desplazarse. En web el carrusel vive dentro del contenedor de la página y no lo usa. Vale lo que el margen de la rejilla en teléfono (grid.base.margin), por el semántico de espaciado, como el margen del Modal. |
| `carousel.transition-duration` | duration | `motion.duration.slow` | 300ms | 300ms | Lo que tardan las diapositivas en desplazarse de una página a otra, y la píldora del indicador en cambiar de sitio. Con movimiento reducido, nada. |
| `carousel.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del desplazamiento. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras; `seeAllLabel`, como mucho 3 palabras.

## Accesibilidad

- **Rol y nombre.** Una región (`region`) que se anuncia como «carrusel», con el nombre de `data.title` o de `accessibility.label`. Cada
  diapositiva es un grupo que se anuncia como «diapositiva» con su posición: «2 de 5».
- **Teclado.** Tab recorre, en el orden en que se ven, «Ver todo», la flecha anterior, lo que se pulsa dentro de la diapositiva que se ve, la
  flecha siguiente y la pausa. Enter o Espacio activan la que tiene el foco. Lo que está en las diapositivas que no se ven no recibe el foco.
- **Lector de pantalla.** Al pulsar una flecha se anuncia la diapositiva nueva («3 de 5»); con avance automático, el cambio no se anuncia
  mientras avanza solo, para no interrumpir. Los puntos del indicador no se anuncian uno por uno: la posición ya la dice cada diapositiva.
- **Movimiento (WCAG 2.2.2).** El avance automático sale apagado. Si se enciende, se puede detener con la pausa, se detiene con el cursor o el
  foco dentro y no arranca si la persona pidió reducir el movimiento.
- **Pausa.** Es el control de rotación del APG: un botón que dice lo que va a hacer, «Pausar» mientras avanza y «Reanudar» cuando está
  detenido, y cambia de icono con su nombre. No es un botón de alternar: no se anuncia como activado ni lleva `aria-pressed`.
- **Gestos (WCAG 2.5.7).** Deslizar no es la única forma de avanzar: en `single` las flechas siempre están. Un `multiple` de las apps sin
  flechas se desplaza como una lista, con las acciones de desplazamiento del lector de pantalla.
- **Área táctil.** Las flechas y la pausa tienen el área de su IconButton; cada plataforma la escribe en su documento.
- **Contraste.** El punto de la página actual, en `action.secondary.border.default`, da 4,24:1 o más sobre las tres superficies en Coppel
  Light y en Coppel Dark; los demás, en `field.border.strong`, 3,22:1 o más (WCAG 1.4.11). La página actual se distingue también por la forma, no solo
  por el color (WCAG 1.4.1). El título, en `text.heading.default`, pasa 4,5:1 en las tres superficies de los dos temas.

Comprobado con `validar.mjs` (los roles y los textos) y con la sonda de contraste de la propuesta (los puntos, con un control positivo). Esta guía no certifica el contenido de las diapositivas: el contraste de un banner y el texto alternativo de su imagen son de quien lo pone.

### En iOS

- **Nivel WCAG:** AA · **Rol:** contenedor con nombre (`accessibilityContainerType = .semanticGroup`), por confirmar el anuncio de «carrusel».

**VoiceOver**

- El título lleva el rasgo de encabezado: se llega a él con el rotor.
- Cada diapositiva se anuncia con su posición, «2 de 5», en su `accessibilityValue`.
- Al cambiar de página con una flecha, se anuncia la diapositiva nueva (`UIAccessibility.post(notification: .pageScrolled, …)`). Mientras avanza solo, no.
- Los puntos del indicador no se anuncian (`accessibilityElementsHidden`, `.accessibilityHidden(true)`).
- El gesto de desplazar con tres dedos cambia de página.

**Orden del foco**

- En el orden en que se ven: «Ver todo», la flecha anterior, lo que se pulsa en la diapositiva que se ve, la flecha siguiente y la pausa. El avance automático ya se ha detenido al entrar el foco.
- En `multiple` sin flechas, con teclado externo (Acceso total con el teclado) o Control por botón, el foco pasa de una diapositiva a la
  siguiente y la colección se desplaza hasta la que lo tiene: no hace falta ninguna flecha.

## Reglas: siempre y nunca

### Siempre

- Diapositivas del mismo tipo y del mismo alto: todas banners, todas ProductCard o todas marcas.
- single para banners de campaña, de 2 a 6 diapositivas, con flechas y el indicador de página debajo.
- multiple para tarjetas que se comparan, hasta 12, con el título de la selección y, si existe, el enlace al listado completo.
- Nombre accesible siempre: data.title o, sin título, accessibility.label.
- Con avance automático, el botón de pausa a la vista, una pausa mientras el cursor o el foco están dentro y nada si se pidió reducir el movimiento.
- Por debajo del punto de corte md, el principio de la siguiente diapositiva a la vista.

### Nunca

- Para contenido que hay que leer o comparar entero: lo que no está en la primera diapositiva casi no se ve. Eso es una lista o una cuadrícula.
- Para elegir una opción o cambiar de vista: eso son las Tabs o un VariantSelector.
- Diapositivas de tipos distintos en un mismo carrusel.
- single sin flechas: el gesto de deslizar necesita una alternativa con un solo toque.
- El indicador de página encima de la imagen de la diapositiva.
- Avance automático en multiple, o sin botón de pausa.
- Más de 6 diapositivas en single o más de 12 en multiple: las del final casi no se ven. Eso es un listado.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.1 | 28/11/2026 | UICollectionView con UICollectionViewCompositionalLayout (orthogonalScrollingBehavior) en las dos variantes, con el indicador y las flechas del DS; UIPageViewController en single, por confirmar con desarrollo |
| SwiftUI | beta | 0.1.1 | 28/11/2026 | ScrollView horizontal con scrollTargetBehavior (.paging en single, .viewAligned en multiple) y scrollPosition, con el indicador y las flechas del DS; TabView con .tabViewStyle(.page) en single, por confirmar con desarrollo |

#### Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de `DsCarouselView` | `.accessibilityIdentifier` de `DsCarousel` |
| `data.title` | `UILabel` del título, con el rasgo `.header` | Parámetro `title`, un `Text` con `.accessibilityAddTraits(.isHeader)` |
| `data.seeAllLabel` | Título del `DsLink` de la fila del título | Parámetro `seeAllLabel` |
| `bindings.page` | Página visible de la sección ortogonal (`visibleItemsInvalidationHandler`); `DsCarouselView` cuenta desde 1 | `Binding<Int>` `page`, ligado a `.scrollPosition(id:)` |
| `bindings.paused` | Propiedad `isPaused` de `DsCarouselView` | `Binding<Bool>` `paused` |
| `config.variant` | Grupo de una diapositiva con `.groupPagingCentered` en `single`; grupo de ancho estimado con `.groupPaging` en `multiple` | `.scrollTargetBehavior(.paging)` en `single`; `.scrollTargetBehavior(.viewAligned)` en `multiple` |
| `config.autoplay` | `autoplay` de `DsCarouselView`: un `Timer` que desplaza a la página siguiente | `autoplay`: una `Task` con `Task.sleep` |
| `config.interval` | `interval`, en milisegundos | `interval`, en milisegundos |
| `config.showArrows` | `showsArrows` de `DsCarouselView` | `showArrows` |
| `accessibility.label` | `accessibilityLabel` del contenedor cuando no hay título | `.accessibilityLabel` cuando no hay título |
| `accessibility.previousLabel` | `accessibilityLabel` del IconButton anterior | `label` del `DsIconButton` anterior |
| `accessibility.nextLabel` | `accessibilityLabel` del IconButton siguiente | `label` del `DsIconButton` siguiente |
| `accessibility.pauseLabel` | `accessibilityLabel` del IconButton de pausa mientras avanza | `label` del `DsIconButton` de pausa mientras avanza |
| `accessibility.resumeLabel` | `accessibilityLabel` del mismo IconButton cuando está detenido, sin el rasgo `.selected` | `label` del mismo `DsIconButton` cuando está detenido |
| `events.onPageChange` | Cierre `onPageChange` con la página nueva | `.onChange(of: page)` |
| `events.onPausedChange` | Cierre `onPausedChange` | `.onChange(of: paused)` |
| `events.onSeeAll` | Cierre `onSeeAll` | Cierre `onSeeAll` |

#### Solo en esta plataforma

- **El margen de la pantalla.** La primera diapositiva empieza en el margen de lectura (`readableContentGuide` o el margen de la rejilla) y
  las demás llegan hasta el borde (al final, la última acaba en el margen derecho, alineada con «Ver todo»; el margen es
  `carousel.screen-margin`): `contentInsets` de la sección en UIKit; `.contentMargins(.horizontal, …, for: .scrollContent)` en SwiftUI.
- **El indicador no es `UIPageControl`.** El de iOS no hace la píldora ancha de la página actual sin imágenes propias, ni la mide con los
  tokens: el DS lo dibuja con `carousel.page-indicator.*`. Si desarrollo prefiere `UIPageControl`, con `preferredCurrentPageIndicatorImage`
  (iOS 16), por confirmar.
- **`multiple` sin flechas.** Con `showArrows` en `false`, la fila se desplaza como una lista, y VoiceOver la recorre con el gesto de tres
  dedos. En `single` no se apagan.

#### Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `single` | Un grupo del ancho de la sección menos `carousel.peek` por debajo de `breakpoint.md`, `.groupPagingCentered` e `interGroupSpacing` de `carousel.gap`; da la vuelta, por confirmar cómo | `LazyHStack` con `.containerRelativeFrame(.horizontal)` y `.scrollTargetBehavior(.paging)`; da la vuelta al llegar al final, por confirmar cómo |
| `multiple` | Grupo de ancho estimado, `.groupPaging` | `LazyHStack(spacing:)` de `carousel.gap`, `.scrollTargetLayout()` y `.scrollTargetBehavior(.viewAligned)` |

#### Área táctil y texto

- Las flechas son IconButton `md`: su área táctil, 44 × 44 pt, la amplía sin crecer.
- La pausa es un IconButton `sm`: su área táctil, 44 × 44 pt.
- «Ver todo» es un Link: su área táctil, 44 pt de alto como mínimo.
- Las flechas van encima de las diapositivas, separadas de su borde por `carousel.arrow-inset`; el contenido de la diapositiva no pone nada pulsable en esa franja, para que las áreas no se pisen.
- Los puntos del indicador no se pulsan y no tienen área.
- El título escala con Tipo dinámico y pasa a la línea siguiente si no cabe.

#### Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `carousel.*` exportados al tema del DS; nunca un valor suelto.
- Las flechas son `DsIconButton` `elevated` `md` con chevron-left y chevron-right, y la pausa, `DsIconButton` `tertiary-neutral` `sm` sin `toggleable`: cambia de icono (pause o play) y de nombre con `paused`, sin el rasgo `.selected`.
- El indicador: una fila de cápsulas de `carousel.page-indicator.dot-size` de alto, separadas por `carousel.page-indicator.gap`; la actual, de `carousel.page-indicator.selected-width`.
- El desplazamiento y el cambio de la píldora usan `carousel.transition-duration` y `carousel.transition-easing`. Con «Reducir movimiento» (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion` en SwiftUI), cambia sin desplazarse y el avance automático no arranca.
- El avance automático se detiene mientras la persona toca el carrusel, mientras VoiceOver tiene el foco dentro y cuando la vista desaparece.
- En `multiple`, las flechas del límite se deshabilitan; si tenían el foco de VoiceOver, pasa a la otra.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.**

#### UIKit · Uso

```
let carrusel = DsCarouselView(variant: .single, title: "Ofertas de la semana")
carrusel.accessibilityIdentifier = "home-hero-carousel"
carrusel.setSlides(banners.map { DsBannerView(banner: $0) })
carrusel.onPageChange = { pagina in analitica.registrar(pagina) }
```

#### UIKit · Componente

```
final class DsCarouselView: UIView {
    var onPageChange: ((Int) -> Void)?
    var isPaused = false
    private lazy var lista = UICollectionView(frame: .zero, collectionViewLayout: makeLayout())

    private func makeLayout() -> UICollectionViewCompositionalLayout {
        let item = NSCollectionLayoutItem(layoutSize: .init(widthDimension: .fractionalWidth(1), heightDimension: .fractionalHeight(1)))
        let grupo = NSCollectionLayoutGroup.horizontal(layoutSize: .init(widthDimension: .fractionalWidth(1), heightDimension: .estimated(200)), subitems: [item])
        let seccion = NSCollectionLayoutSection(group: grupo)
        seccion.orthogonalScrollingBehavior = .groupPagingCentered
        seccion.interGroupSpacing = DsTokens.carouselGap
        seccion.visibleItemsInvalidationHandler = { [weak self] _, desplazamiento, entorno in
            let pagina = Int((desplazamiento.x / entorno.container.contentSize.width).rounded()) + 1
            self?.indicador.marcar(pagina); self?.onPageChange?(pagina)
        }
        return UICollectionViewCompositionalLayout(section: seccion)
    }
    // Flechas: DsIconButton elevated md, centradas en alto con DsTokens.carouselArrowInset
    // Indicador: DsPageIndicator, dibujado con los tokens carousel.page-indicator.*
}
```

#### SwiftUI · Uso

```
DsCarousel(variant: .multiple, title: "Te puede interesar", seeAllLabel: "Ver todo", page: $pagina, onSeeAll: abrirListado) {
    ForEach(productos) { ProductCard(producto: $0) }
}
.accessibilityIdentifier("pdp-recommendations-carousel")
```

#### SwiftUI · Componente

```
struct DsCarousel<Contenido: View>: View {
    var variant: CarouselVariant = .single
    var title: String?
    var seeAllLabel: String?
    @Binding var page: Int
    var autoplay = false
    var interval = 6000
    @Binding var paused: Bool
    var showArrows = true
    var onSeeAll: () -> Void = {}
    @ViewBuilder var content: () -> Contenido
    @Environment(\.accessibilityReduceMotion) private var reducir
    @State private var posicion: Int?

    var body: some View {
        VStack(alignment: .leading, spacing: DsTokens.carouselHeaderGap) {
            // Fila del título: Text(title) con .isHeader y DsLink de «Ver todo»
            ZStack {
                ScrollView(.horizontal, showsIndicators: false) {
                    LazyHStack(spacing: DsTokens.carouselGap) { content() }.scrollTargetLayout()
                }
                .scrollTargetBehavior(.viewAligned)
                .scrollPosition(id: $posicion)
                // Flechas: DsIconButton elevated md en cada borde, con DsTokens.carouselArrowInset; con .accessibilitySortPriority,
                // la anterior antes de las diapositivas y la siguiente después
            }
            // Fila del indicador (single): la pausa, un DsIconButton tertiary-neutral sm sin toggleable, con
            //   icon: paused ? .play : .pause y label: paused ? "Reanudar" : "Pausar"; y DsPageIndicator
        }
        .task(id: posicion) {
            guard variant == .single, autoplay, !paused, !reducir else { return }
            try? await Task.sleep(for: .milliseconds(interval)); page += 1
        }
    }
}
```

## Traducción a Figma

Component set `Carousel`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `single` · `multiple` | `config.variant` |
| `page` | variante | valores de ejemplo | `bindings.page` |
| `paused` | variante | `false` · `true` | `bindings.paused` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `showSeeAll` | booleano | — | `data.seeAllLabel`: enseña `see-all`; el texto va en la instancia de la parte |
| `showArrows` | booleano | — | `config.showArrows`: enseña `previous` |
| `autoplay` | booleano | — | `config.autoplay`: enseña `pause` |

**Sin propiedad propia en Figma:**

- `config.interval`: es un dato de configuración, no cambia el máster

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `carousel`: 16 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 28/11/2026 · **Un componente en las tres plataformas, con el indicador de página y las flechas como partes** (decisión del responsable del DSDD,
  15/11/2026, `_por-plataforma.md`). El «Slider» de las apps no es un componente: es el indicador de página. El ComercialBets y el
  ProductCarousel son composiciones de negocio que van dentro, en `slides`.
- 28/11/2026 · **Dos variantes, `single` y `multiple`**, los nombres de la primera versión de Web («single» y «multiple»). Material 3 separa
  más formas (*hero*, *multi-browse*, *uncontained*); aquí bastan dos, porque lo que cambia es cuántas piezas se ven y qué pasa al final.
- 28/11/2026 · **Las flechas son IconButton `elevated` `md`** (regla 31), sin tokens propios: el IconButton ya reserva `elevated` para «las
  flechas de un carrusel de Coppel.com sobre la imagen del producto» (`icon-button.guia.md:19`, `:31`, `:71` y `:134`). Encima de las
  diapositivas, no fuera: así no restan ancho, y la superficie elevada y su borde las separan de cualquier imagen. La flecha de producción
  de Web era más grande; `md` basta, y cada plataforma escribe su área táctil.
- 28/11/2026 · **En `single` las flechas van siempre, también en las apps.** Producción no las tenía en el teléfono, pero el gesto de
  deslizar sin alternativa de un solo toque incumple WCAG 2.5.7. `config.showArrows` solo puede apagarse en un `multiple` de las apps, que
  se desplaza como una lista nativa.
- 28/11/2026 · **`single` da la vuelta y `multiple` no**, como el ejemplo de carrusel de WAI (APG) para los banners y como una fila de
  productos, que tiene un final. En `multiple`, la flecha del límite se deshabilita y se queda en su sitio, igual que en el Pagination.
- 28/11/2026 · **El indicador de página es una parte que no se pulsa, no un hijo con contrato.** El PaginationItem y el BottomNavItem son
  hijos porque cada uno tiene dato, rol y estados; un punto no tiene nada de eso. Que no se pulse sigue a Material 3, que no lo lleva, y al
  APG, donde el selector de diapositiva es opcional: unos puntos tan pequeños, con el área táctil de Android, pisarían el área del vecino (regla
  28), y la navegación ya la dan las flechas, el gesto y el teclado.
- 28/11/2026 · **La página actual se rellena con `action.secondary.border.*`**, no con `action.primary.bg.*`: el relleno primario da
  2,82:1 en Coppel Dark contra la superficie y no llega al 3:1 de WCAG 1.4.11. Es la solución del BottomNavItem (16/11/2026) y del
  Pagination (18/11/2026). La actual es además una píldora de `carousel.page-indicator.selected-width`.
- 28/11/2026 · **Los demás puntos van en `field.border.strong`, no en `border.default`**: medido, `border.default` da 2,62:1 y 2,03:1 en Coppel
  Light sobre `surface.background.subtle` y `surface.background.primary`. `field.border.strong` es el contorno de lo que solo se reconoce por
  su forma (la casilla sin marcar del Checkbox) y da 3,22:1 o más en las tres superficies y los dos temas. Si el equipo prefiere un rol propio
  de los indicadores (`indicator.inactive`), es un semántico nuevo con el mismo valor: está en el informe.
- 28/11/2026 · **El indicador va debajo de las diapositivas, nunca encima**: sobre una foto su contraste depende de la foto. Producción
  ya lo ponía debajo en las tres plataformas.
- 28/11/2026 · **Avance automático apagado por defecto, solo en `single` y siempre con pausa** (WCAG 2.2.2 y APG): se detiene con el cursor o
  el foco dentro y no arranca con movimiento reducido. El intervalo, 6000 ms, por encima de los 5 s de WCAG. El responsable del DSDD lo confirmó el
  28/11/2026: apagado por defecto y, si se usa, cada 6 s. En los banners de la portada se usa: avanzan solos (responsable del DSDD, 22/11/2026,
  confirmado el 28/11/2026). El «automática o manual» del Slider de iOS se cubre así.
- 28/11/2026 · **La pausa deja de ser un botón de alternar (contrato 0.1.3).** Es un IconButton `tertiary-neutral` `sm` sin `config.toggleable`,
  sin `selected` ni `aria-pressed`, que cambia de icono y de nombre con `bindings.paused`: pause y «Pausar» mientras avanza, play y
  «Reanudar» detenido (`accessibility.pauseLabel` y `accessibility.resumeLabel`). Es el control de rotación del patrón de carrusel del ARIA
  APG (https://www.w3.org/WAI/ARIA/apg/patterns/carousel/), un botón cuyo nombre dice si detiene o arranca la rotación. Con `toggleable`
  enseñaba play al detenerse, la acción siguiente, y eso choca con el IconButton: «`data.selectedIcon` enseña el estado activado, nunca la
  acción siguiente» (`icon-button.contrato.json:210`) y «El nombre no cambia al activarlo: cambia el estado» (`icon-button.guia.md:111`).
  Quita también la intención de teclado `toggle`: la pausa se activa como cualquier botón.
- 28/11/2026 · **La pausa es un IconButton `tertiary-neutral` `sm` ~~con `toggleable`~~** (sin él desde la 0.1.3) al principio de la fila del indicador, fuera de la
  imagen. Es la última en el orden del foco, el de la pantalla, y no la primera como en el APG: allí el botón va encima del carrusel y
  aquí debajo, y el avance se detiene en cuanto el foco entra en el carrusel, así que nada se mueve mientras se llega a ella (WCAG 2.4.3 y
  2.2.2). Su estado es `bindings.paused`, porque lo cambia la persona.
- 28/11/2026 · **Título y «Ver todo» son partes opcionales.** Están en el ProductCarousel de Android («Productos recomendados» y la flecha
  al listado), en el de tarjetas de Web («Te puede interesar») y en el ComercialBets. «Ver todo» es un Link con texto y no la flecha sola de
  producción: una flecha sin texto no dice adónde lleva (WCAG 2.4.4). Opcionales también en las apps (responsable del DSDD, 28/11/2026).
- 28/11/2026 · **Por debajo del punto de corte md asoma la siguiente diapositiva** (`carousel.peek`), como pedían el Slider de iOS («puede
  mostrar una parte del item siguiente») y el ProductCarousel («una de las card debe mostrarse entrecortada»). La primera nunca se corta.
- 28/11/2026 · **La página es `bindings.page`, con `onPageChange` y su número como carga**, la misma API que el Pagination. Cuántas páginas
  hay no es un dato: sale de las diapositivas y, en `multiple`, del ancho.
- 28/11/2026 · **Fuera, como contenido o composición:** el círculo con imagen o icono, los textos de dos líneas con elipsis y el tamaño de
  sus piezas (ComercialBets); la ProductCard con sus *ribbons* y su precio (ProductCarousel); el margen izquierdo de 12 y el derecho hasta el
  borde, que es la rejilla de la pantalla. Las guías de contenido del ProductCarousel van a la ProductCard.
- 28/11/2026 · **Como mucho 6 diapositivas en `single` y 12 en `multiple`**, como en producción (indicador de iOS y Android, de 2 a 6;
  ProductCarousel de Android, de 6 a 12). Lo decidió el responsable del DSDD el 28/11/2026. Es una regla: no hay una propiedad que lo cuente, porque las
  diapositivas son contenido.
- 28/11/2026 · **La galería de imágenes de la ficha de producto es un Carousel `single`** (responsable del DSDD, 22/11/2026, confirmado el 28/11/2026).
  La tabla por plataforma la dejaba como composición de negocio («Gallery / Zoom / 360», 15/11/2026): lo son el zoom y la vista 360, que
  van por encima.
- 29/11/2026 · **La última diapositiva, al final del carrusel** (responsable del DSDD, CDS-T84). Al llegar al final no queda hueco de más: el
  desplazamiento termina donde termina la última diapositiva, igual que una lista. En las apps, eso es el margen derecho de la pantalla.
- 29/11/2026 · **En las apps, las diapositivas atraviesan el margen** (responsable del DSDD, CDS-T84). El carrusel ocupa el ancho de la pantalla; el
  título, la primera diapositiva y la pausa van al margen de la rejilla (`carousel.screen-margin`, 12 como `grid.base.margin`) y, al desplazarse,
  las diapositivas llegan hasta el borde de la pantalla, sin una franja vacía. No hay rol semántico de margen: el token va al espaciado
  `spacing.12`, que vale lo que la rejilla en teléfono, como el margen del Modal va a `spacing.16`.
- 29/11/2026 · **Sin flechas en un `multiple` de las apps también con teclado externo y control por botón**: el foco recorre las
  diapositivas y la fila se desplaza hasta la que lo tiene, como en cualquier lista del sistema (CDS-T84).
- 28/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 16/12/2026 · **Las flechas y la pausa se quedan, también en las apps** (CDS-T76, evaluación de Iván). Deslizar necesita una alternativa con un solo toque (WCAG 2.5.7), y lo que avanza solo tiene que poder pararse (WCAG 2.2.2). La pausa solo sale con `config.autoplay`.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde el «Slider» (con su PageControl) y el ComercialBets de iOS |
| 0.1.1 | 28/11/2026 | Beta | La pausa deja de ser un botón de alternar: sin `toggleable`, cambia de icono y de nombre («Pausar», «Reanudar») con `bindings.paused` (contrato 0.1.3) |
| 0.1.2 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |

## Contrato completo · JSON

Contenido íntegro de `componentes/carousel/carousel.contrato.json`, con SHA-1 `b836282a5c11d13f291693caaf4253e55739368e`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.3.0",
  "id": "carousel",
  "name": "Carousel",
  "version": "0.2.1",
  "category": "containers",
  "description": "Enseña en el espacio de una sola pieza varias del mismo tipo (los banners de una campaña, las tarjetas de una selección de productos, las marcas de una categoría) y deja pasar de unas a otras con las flechas, con el gesto de deslizar o con el teclado.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La región del carrusel, con su nombre accesible (data.title o accessibility.label). Lleva de arriba abajo la fila del título, las diapositivas con sus flechas encima y, en single, la fila del indicador. Ocupa el ancho de su contenedor y su alto es el de las diapositivas: se adapta en ancho, nunca se deforma en alto. No tiene fondo propio: toma el de la sección donde va."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título de la selección («Te puede interesar»), arriba a la izquierda y fuera de las diapositivas. Es un encabezado y da nombre a la región."
    },
    {
      "name": "see-all",
      "kind": "control",
      "interactive": true,
      "presentWhen": "data.seeAllLabel",
      "description": "Es un Link md con el texto de data.seeAllLabel y el icono chevron-right al final, a la derecha de la fila del título: lleva al listado completo de lo que el carrusel resume. Sale con o sin título."
    },
    {
      "name": "slides",
      "kind": "slot",
      "required": true,
      "description": "Las diapositivas, que pone quien usa el componente: un banner, una ProductCard, una marca. Todas del mismo tipo y del mismo alto. En single cada una ocupa el ancho del carrusel; en multiple cada una mide lo que su contenido y caben varias. Por debajo del punto de corte md asoma el principio de la siguiente, para que se vea que hay más."
    },
    {
      "name": "previous",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.showArrows",
      "description": "Es un IconButton elevated md con chevron-left, encima del borde izquierdo de las diapositivas y centrado en alto. Lleva a la página anterior. En single, desde la primera va a la última; en multiple, en la primera página va deshabilitado y en su sitio."
    },
    {
      "name": "next",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.showArrows",
      "description": "Es un IconButton elevated md con chevron-right, encima del borde derecho de las diapositivas y centrado en alto. Lleva a la página siguiente. En single, desde la última vuelve a la primera; en multiple, en la última página va deshabilitado y en su sitio."
    },
    {
      "name": "pause",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.autoplay",
      "description": "Es un IconButton tertiary-neutral sm, sin config.toggleable, al principio de la fila del indicador: el control de rotación del patrón de carrusel del ARIA APG. Detiene y reanuda el avance automático (bindings.paused) y cambia de icono y de nombre con él: pause y accessibility.pauseLabel mientras avanza; play y accessibility.resumeLabel cuando está detenido. No es un botón de alternar: no tiene estado activado. Solo en single con config.autoplay."
    },
    {
      "name": "page-indicator",
      "kind": "indicator",
      "description": "Solo en single: un punto por diapositiva, centrados debajo de ellas, nunca encima de la imagen. La diapositiva que se ve es una píldora más ancha y del color de acción; las demás, puntos grises que se ven sobre cualquier superficie. Dice cuántas hay y en cuál se está, y no se pulsa."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, home-hero-carousel)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "part": "title",
      "maxWords": 6,
      "description": "Título de la selección: de qué trata lo que se enseña («Te puede interesar», «Lo más vendido en celulares»). Es el nombre accesible del carrusel. Opcional: un carrusel de banners de la portada suele ir sin él."
    },
    {
      "name": "seeAllLabel",
      "type": "string",
      "part": "see-all",
      "maxWords": 3,
      "description": "Texto del enlace al listado completo («Ver todo»). Si se da, se pinta see-all y su pulsación emite onSeeAll. Sin él, no hay enlace."
    }
  ],
  "bindings": [
    {
      "name": "page",
      "type": "number",
      "default": 1,
      "changeEvent": "onPageChange",
      "part": "slides",
      "description": "La página que se ve, un entero de 1 en adelante. En single, una página es una diapositiva; en multiple, el grupo de diapositivas que caben a la vez, y cuántas páginas hay depende del ancho. Cambia con las flechas, con el gesto o con el avance automático: se emite onPageChange con la página nueva."
    },
    {
      "name": "paused",
      "type": "boolean",
      "default": false,
      "changeEvent": "onPausedChange",
      "part": "pause",
      "description": "Si el avance automático está detenido por la persona. Solo cuenta con config.autoplay: lo cambia el botón de pausa y se emite onPausedChange. Detenerse mientras el cursor o el foco están dentro del carrusel no lo cambia: es una pausa de la plataforma."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "single",
        "multiple"
      ],
      "default": "single",
      "part": "container",
      "description": "single, por defecto: una diapositiva cada vez, a todo el ancho, con el indicador de página debajo; es el carrusel de banners. multiple: varias diapositivas a la vez, que se desplazan por páginas, sin indicador; es el de tarjetas de producto o de marcas."
    },
    {
      "name": "autoplay",
      "type": "boolean",
      "default": false,
      "description": "Solo en single: la página avanza sola cada config.interval milisegundos y pinta el botón de pausa. Se detiene mientras el cursor o el foco están dentro del carrusel y no arranca si la persona pidió reducir el movimiento. Apagado por defecto."
    },
    {
      "name": "interval",
      "type": "number",
      "default": 6000,
      "description": "Milisegundos que se ve cada diapositiva con config.autoplay, un entero de 5000 en adelante. Sin config.autoplay no hace nada."
    },
    {
      "name": "showArrows",
      "type": "boolean",
      "default": true,
      "part": "previous",
      "description": "Pinta las flechas anterior y siguiente. En single van siempre: son la alternativa al gesto de deslizar (WCAG 2.5.7). Solo un carrusel multiple de las apps puede ir sin ellas, porque se desplaza como una lista."
    }
  ],
  "state": [],
  "interactions": {
    "see-all": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "previous": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "next": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "pause": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "region",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "part": "container",
        "description": "Nombre accesible del carrusel cuando no tiene data.title («Promociones de la semana»). Con título, el nombre es el título."
      },
      {
        "name": "previousLabel",
        "type": "string",
        "default": "Anterior",
        "part": "previous",
        "description": "Nombre accesible de la flecha anterior, que solo lleva icono."
      },
      {
        "name": "nextLabel",
        "type": "string",
        "default": "Siguiente",
        "part": "next",
        "description": "Nombre accesible de la flecha siguiente, que solo lleva icono."
      },
      {
        "name": "pauseLabel",
        "type": "string",
        "default": "Pausar",
        "part": "pause",
        "description": "Nombre accesible de la pausa mientras el carrusel avanza solo (bindings.paused en false), cuando lleva el icono pause."
      },
      {
        "name": "resumeLabel",
        "type": "string",
        "default": "Reanudar",
        "part": "pause",
        "description": "Nombre accesible de la pausa cuando el avance está detenido (bindings.paused en true), cuando lleva el icono play. La pausa cambia de nombre y de icono, no de estado: no se anuncia como activada."
      }
    ]
  },
  "events": [
    {
      "name": "onPageChange",
      "type": "event",
      "payload": "number",
      "description": "Se emite cuando cambia la página que se ve, con la página nueva: por una flecha, por el gesto o por el avance automático. Es el aviso de cambio de bindings.page. No se emite al pulsar una flecha deshabilitada."
    },
    {
      "name": "onPausedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar el botón de pausa, con true si el avance queda detenido y false si se reanuda. Es el aviso de cambio de bindings.paused."
    },
    {
      "name": "onSeeAll",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar el enlace see-all. Quien usa el componente lleva al listado completo."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "single"
      },
      "require": {
        "anyOf": [
          "data.title",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un carrusel necesita nombre accesible: data.title o, sin título, accessibility.label."
    },
    {
      "when": {
        "config.variant": "multiple"
      },
      "require": {
        "anyOf": [
          "data.title",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un carrusel necesita nombre accesible: data.title o, sin título, accessibility.label."
    },
    {
      "when": {
        "config.variant": "multiple"
      },
      "require": {
        "absent": "config.autoplay"
      },
      "severity": "warning",
      "message": "multiple no avanza solo: config.autoplay solo funciona en single."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Diapositivas del mismo tipo y del mismo alto: todas banners, todas ProductCard o todas marcas.",
      "single para banners de campaña, de 2 a 6 diapositivas, con flechas y el indicador de página debajo.",
      "multiple para tarjetas que se comparan, hasta 12, con el título de la selección y, si existe, el enlace al listado completo.",
      "Nombre accesible siempre: data.title o, sin título, accessibility.label.",
      "Con avance automático, el botón de pausa a la vista, una pausa mientras el cursor o el foco están dentro y nada si se pidió reducir el movimiento.",
      "Por debajo del punto de corte md, el principio de la siguiente diapositiva a la vista."
    ],
    "never": [
      "Para contenido que hay que leer o comparar entero: lo que no está en la primera diapositiva casi no se ve. Eso es una lista o una cuadrícula.",
      "Para elegir una opción o cambiar de vista: eso son las Tabs o un VariantSelector.",
      "Diapositivas de tipos distintos en un mismo carrusel.",
      "single sin flechas: el gesto de deslizar necesita una alternativa con un solo toque.",
      "El indicador de página encima de la imagen de la diapositiva.",
      "Avance automático en multiple, o sin botón de pausa.",
      "Más de 6 diapositivas en single o más de 12 en multiple: las del final casi no se ven. Eso es un listado."
    ]
  },
  "openQuestions": []
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/carousel/carousel.contrato.json` | `b836282a5c11d13f291693caaf4253e55739368e` |
| `componentes/carousel/carousel.guia.md` | `12cbf1570d061343cbcfcf238a1ea923e5be246a` |
| `componentes/carousel/carousel.ios.md` | `8d44a2779ee5209afbdd3ec73f4e079058fc27a7` |
| `tokens/componentes/carousel.tokens.json` | `864055a67cdc6e3d269cff3567be64ee3c445b19` |
