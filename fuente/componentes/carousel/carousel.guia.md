# Carousel

## Definición

> **Borrador (28/11/2026, CDS-T60).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sale de los carruseles de
> producción de Web (banners y tarjetas), del ProductCarousel, el ComercialBets y el «Slider» de Android, y del «Slider» y el ComercialBets de iOS.

Enseña en el espacio de una sola pieza varias del mismo tipo y deja pasar de unas a otras: los banners de una campaña, las tarjetas de una
selección de productos o las marcas de una categoría. Se avanza con las flechas, con el gesto de deslizar o con el teclado, y en los banners
también solo, si se pide. Lo que va dentro es contenido que pone quien lo usa (una Image con su enlace, una ProductCard, una marca): el
Carousel no sabe qué enseña, solo cómo se pasa de una pieza a otra.

Dónde acaba y empieza su vecino: una **lista o una cuadrícula** enseña todo a la vez, y es lo que se usa cuando hay que comparar o leerlo
todo; el Carousel esconde lo que no cabe y solo se usa cuando lo de la primera diapositiva basta y el resto es un extra. Las **Tabs** cambian
de vista y el **VariantSelector** elige una opción: el Carousel no elige nada. El **Pagination** reparte una lista larga en páginas que se
cargan; el Carousel tiene sus diapositivas ya cargadas.

## Casos de uso

Los carruseles de Coppel, en la portada, la landing de una marca, la ficha de producto (PDP) y el carrito:

- **Banners de campaña** (Buen Fin, Hot Sale, ofertas de temporada) en la portada: `single`, a todo el ancho, con el indicador de página.
  En la portada avanzan solos, cada 6 s, con la pausa a la vista (`config.autoplay`).
- **Las imágenes de un producto** en su ficha (PDP): `single`, con el indicador de página y sin avance automático. Las fotos, la vista
  360 y el vídeo, con su visor, el zoom y el giro, son el pattern ImageGallery, por encima del Carousel.
- **Selección de productos** con una lógica que la agrupa: «Te puede interesar», recomendaciones personalizadas, lo más vendido de una
  categoría, ofertas destacadas. Es `multiple` con ProductCard, el título de la selección y, si existe, «Ver todo».
- **Marcas o categorías** en círculo con su nombre (el ComercialBets de las apps): `multiple` con esas piezas, con o sin título.
- **Las características de un producto o servicio**, una por diapositiva: `single`.

En una pantalla, como mucho un carrusel `single`, arriba; los `multiple`, uno debajo de otro y cada uno con su título, para que se sepa
qué agrupa cada fila.

## Cuándo usarlo

- Diapositivas del mismo tipo y del mismo alto: todas banners, todas ProductCard o todas marcas.
- `single` para banners de campaña, de 2 a 6 diapositivas, con flechas y el indicador de página debajo.
- `multiple` para tarjetas que se comparan, hasta 12, con el título de la selección y, si existe, el enlace al listado completo.
- Nombre accesible siempre: `data.title` o, sin título, `accessibility.label`.
- Con avance automático, el botón de pausa a la vista, una pausa mientras el cursor o el foco están dentro y nada si se pidió reducir el movimiento.
- Por debajo del punto de corte md, el principio de la siguiente diapositiva a la vista.

## Cuándo no usarlo

- Para contenido que hay que leer o comparar entero: lo que no está en la primera diapositiva casi no se ve. Eso es una lista o una cuadrícula.
- Para elegir una opción o cambiar de vista: eso son las Tabs o un VariantSelector.
- Diapositivas de tipos distintos en un mismo carrusel.
- `single` sin flechas: el gesto de deslizar necesita una alternativa con un solo toque.
- El indicador de página encima de la imagen de la diapositiva.
- Avance automático en `multiple`, o sin botón de pausa.
- Más de 6 diapositivas en `single` o más de 12 en `multiple`: las del final casi no se ven. Eso es un listado.

## Variantes y jerarquías

| Variante | Jerarquía | Cuándo |
|---|---|---|
| `single` | Principal: una pieza cada vez, a todo el ancho | Banners de campaña y características de un producto. Lleva el indicador de página y puede avanzar solo (`config.autoplay`). Desde la última diapositiva, la flecha siguiente vuelve a la primera. |
| `multiple` | De apoyo: una fila de piezas que se recorre | Tarjetas de producto y marcas. Caben varias a la vez y se desplaza de página en página; no lleva indicador, porque cuántas páginas hay depende del ancho. No da la vuelta: en la primera y en la última página la flecha de ese lado se deshabilita. |

Las dos tienen las mismas partes y los mismos tokens; cambia cuántas diapositivas se ven y qué hace al llegar al final.

**Piezas redondas.** No son una variante: son el contenido. Las marcas en círculo con su nombre van en `multiple`, y el texto de cada pieza
(el nombre de la marca, la descripción del producto) es de la pieza, no del Carousel.

**Cuántas.** Las que enseñan los ejemplos no son el límite: de 2 a 6 en `single` y hasta 12 en `multiple`. Con más, «Ver todo» lleva al
listado completo.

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

El título usa `carousel.title.*`; los puntos, `carousel.page-indicator.*`. Entre el título y «Ver todo», en la misma fila, va
`carousel.title-gap`, y entre esa fila y las diapositivas, `carousel.header-gap`. Las flechas, la pausa y «Ver todo» se pintan con los tokens del
IconButton y del Link: el Carousel no repite los suyos.

## Estados

El Carousel no tiene `state`. Lo que cambia es la página que se ve (`bindings.page`) y, con avance automático, si está detenido
(`bindings.paused`). Cada parte que se pulsa tiene los estados de su componente.

| Estado | Qué pasa |
|---|---|
| Página que se ve (`bindings.page`) | Su punto es la píldora ancha del color de acción; los demás, puntos grises. Al cambiar, las diapositivas se desplazan con `carousel.transition-duration` y la píldora cambia de sitio. Con movimiento reducido, cambian sin desplazarse. |
| Primera y última página | En `single`, nada: las flechas dan la vuelta. En `multiple`, la flecha de ese lado se deshabilita y se queda en su sitio; si tenía el foco, el foco pasa a la otra flecha. |
| Avanzando solo (`config.autoplay`) | La página cambia cada `config.interval` milisegundos. La pausa lleva el icono pause y se llama «Pausar» (`accessibility.pauseLabel`). |
| Detenido por la persona (`bindings.paused`) | No avanza hasta que se vuelve a pulsar la pausa, que lleva el icono play y se llama «Reanudar» (`accessibility.resumeLabel`). No se queda pulsada: cambia de icono y de nombre, no de estado. |
| Cursor o foco dentro | Con avance automático, se detiene mientras duran, sin cambiar `bindings.paused`, y sigue al salir. |
| `hover`, `press`, `keyboard-focus` de las flechas, la pausa y «Ver todo» | Los de su componente: el IconButton y el Link. |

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

Comprobado con `validar.mjs` (los roles y los textos) y con la sonda de contraste de la propuesta (los puntos, con un control positivo). Esta
guía no certifica el contenido de las diapositivas: el contraste de un banner y el texto alternativo de su imagen son de quien lo pone.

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
