# ImageGallery

## Definición

Las imágenes de un producto en su ficha (PDP): las fotos y, si el producto las trae, la vista 360 y el vídeo, en un Carousel `single`
con una diapositiva cuadrada por cada una. Desde cualquiera se abre el visor, una pantalla propia con la imagen grande, donde se amplía
la foto y se gira la vista 360. Es un pattern: lo hacen el Carousel, el Image, el IconButton y el Button, y no tiene tokens propios.
Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En la ficha de un producto, arriba, para enseñar cómo es lo que se compra: la foto principal primero y, detrás, los detalles, el
  producto en uso, la vista 360 y el vídeo.
- Con hasta 6 diapositivas en total, la vista 360 y el vídeo incluidos, como cualquier Carousel `single`
  (`fuente/componentes/carousel/carousel.guia.md:51`).
- Con el visor siempre disponible desde cada diapositiva, en las tres plataformas: en la ficha la foto no cabe a su tamaño y no se puede
  ampliar.

## Cuándo no usarlo

- Para una selección de productos o de marcas: eso es un Carousel `multiple` o el ProductCarousel.
- Para los banners de una campaña: eso es un Carousel `single` con avance automático, sin visor.
- Para elegir el color o la talla: eso es el VariantSelector. Si cambiar de color cambia las fotos, la galería vuelve a la primera foto
  del color elegido, pero no es ella quien lo elige.
- Para una sola imagen sin más: es un Image, y si se amplía, el visor con una sola diapositiva y sin flechas no aporta nada.
- Con más de 6 imágenes: las del final casi no se ven (`fuente/componentes/carousel/carousel.guia.md:51`). Se eligen las 6 que mejor
  enseñan el producto.

## Anatomía

En la ficha, de arriba abajo, el Carousel `single` (`gallery`), sin título y con su nombre accesible («Imágenes de Sofá de tres plazas
gris»). Cada diapositiva es un marco cuadrado del ancho del Carousel con:

1. **La foto** (`photo`): un Image `1-1` `contain`, entera sobre el fondo del marco, con su texto alternativo.
2. **Ampliar** (`enlarge`): un IconButton `elevated` `md` con el icono `loupe-zoom-in` y el nombre «Ampliar imagen», arriba a la
   derecha de la foto, a `spacing.12` de sus bordes. Abre el visor en esa foto.
3. **La vista 360** (`spin`), si el producto la trae: el primer fotograma como póster, en otro Image `1-1` `contain`, y en el sitio de
   «Ampliar», un IconButton `elevated` `md` con el icono `rotate` y el nombre «Ver en 360 grados» (`spin-open`). Abre el visor en la
   vista 360.
4. **El vídeo** (`video`), si el producto lo trae: un fotograma como póster, en un Image `1-1` `contain`, y en el centro un IconButton
   `elevated` `lg` con el icono `play` y el nombre «Reproducir vídeo» (`play`).

Debajo de las diapositivas, el indicador de página y, encima de sus bordes, las flechas: los del Carousel. Orden de las diapositivas: la
foto principal, las demás fotos, la vista 360 y el vídeo.

El **visor** es una pantalla propia, a pantalla completa, con el fondo de la pantalla (`surface.background.primary`):

5. **Cerrar** (`viewer-close`): un IconButton `tertiary-neutral` `md`, arriba a la derecha.
6. **La galería del visor** (`viewer-gallery`): otro Carousel `single` con las mismas diapositivas, a todo el ancho y en la que se
   abrió, con sus flechas y su indicador. Cada foto (`viewer-photo`) es un Image `1-1` `contain`, del ancho del visor en las apps y del
   alto que quede libre en web.
7. **Zoom** (`zoom-out` y `zoom-in`): dos IconButton `tertiary-neutral` `md`, «Alejar» y «Acercar», centrados debajo del Carousel, con
   los iconos `loupe-zoom-out` y `loupe-zoom-in`.
8. **Giro** (`rotate-left` y `rotate-right`): en la vista 360, en lugar del zoom, dos Button `secondary` `sm`, «Girar a la izquierda» y
   «Girar a la derecha».

En Figma, el máster es un conjunto con cuatro variantes: `context=page` (la galería en la ficha, en una foto), `context=page-video` (en
la ficha, en el vídeo), `context=viewer` (el visor en una foto) y `context=viewer-spin` (el visor en la vista 360). Foto, vista 360 y
vídeo son diapositivas, no variantes del pattern: las variantes enseñan qué se ve en cada momento. La tabla de composición, con la
configuración de cada pieza, sale del JSON.

### Comportamiento

| Gesto o control | En la ficha | En el visor |
|---|---|---|
| Deslizar en horizontal | Cambia de diapositiva (el Carousel) | Cambia de diapositiva; con la foto ampliada, mueve la foto; en la vista 360, gira el producto |
| Flechas del Carousel | Cambian de diapositiva | Cambian de diapositiva y quitan el zoom de la anterior |
| Pulsar la foto | Abre el visor en esa foto (atajo de «Ampliar») | Nada |
| Doble toque (apps) o doble clic (web) | Nada | Amplía la foto hacia ese punto o la devuelve a su tamaño |
| Pellizco (apps) | Nada: la ficha no se amplía | Amplía y reduce la foto |
| «Acercar» y «Alejar» | — | Amplían o reducen la foto un paso hacia su centro, del tamaño entero al máximo |
| Arrastrar en la vista 360 | Nada: deslizar cambia de diapositiva | Gira el producto |
| «Girar a la izquierda» y «a la derecha» | — | Giran el producto un paso |
| «Reproducir vídeo» | Abre el vídeo en el reproductor de la plataforma | Lo mismo |
| Cerrar, Escape o volver | — | Vuelve a la ficha, en la diapositiva que se veía en el visor, con el foco en el botón que lo abrió |

- **El zoom va de entero al máximo que da la foto**, en pasos iguales, y el máximo lo fija la resolución de la imagen: más allá se ve
  borrosa. «Alejar» se deshabilita con la foto entera y «Acercar», en el máximo.
- **El giro de la vista 360 no arranca solo.** Si la plataforma o el proveedor de la vista lo traen encendido, se apaga.
- **El vídeo no arranca solo ni con sonido.** Se abre en el reproductor de cada plataforma: el elemento `video` con sus controles en
  web, AVKit (`VideoPlayer`) en iOS y el reproductor de Media3 en Android, con su pausa, su volumen, su pantalla completa y sus
  subtítulos. Al cerrarlo se vuelve a la diapositiva del vídeo.
- **Con «reducir movimiento»,** el paso de una diapositiva a otra, el zoom y el giro cambian sin animar.
- **Cambiar de color o de modelo** en el VariantSelector cambia las diapositivas y vuelve a la primera.
- **En web, el visor es una página** con su propia dirección: volver con el navegador lo cierra igual que «Cerrar».

### Contenido

- El texto alternativo de cada foto dice lo que enseña esa foto y no el nombre del producto repetido: «Respaldo reclinado», «Detalle
  de la tela». El nombre del producto va una vez, en el nombre accesible del Carousel.
- El del vídeo dice de qué trata, empezando por «Vídeo:»; el de la vista 360, «Vista 360 de» y el producto.
- Las fotos son del producto que se vende: un modelo de otro color va en su variante, no en esta galería.

## Accesibilidad

- **Rol y nombre.** El Carousel es una región con el nombre «Imágenes de <producto>» (`accessibility.label`), y cada diapositiva se
  anuncia con su posición, «2 de 5» (`fuente/componentes/carousel/carousel.guia.md:103-104`). El visor es una pantalla con el mismo nombre.
- **Teclado en web (WCAG 2.1.1).** Tab recorre, en el orden en que se ven, la flecha anterior, «Ampliar imagen» o el botón de la
  diapositiva, la flecha siguiente y, en el visor, «Cerrar», las flechas y los botones de zoom o de giro. Las flechas del teclado cambian
  de diapositiva con el foco en el Carousel; con la foto ampliada, la mueven. `+` y `-` amplían y reducen. Escape cierra el visor, y el
  foco vuelve al botón que lo abrió en la ficha.
- **Gestos con alternativa de un solo toque (WCAG 2.5.7 y 2.5.1).** Deslizar tiene las flechas; el pellizco y el doble toque, «Acercar»
  y «Alejar»; arrastrar para girar la vista 360, «Girar a la izquierda» y «Girar a la derecha»; mover la foto ampliada, las flechas del
  teclado en web y, en las apps, las acciones de desplazamiento del lector.
- **Lector de pantalla.** Con TalkBack y VoiceOver, la foto del visor ofrece las acciones «Acercar» y «Alejar» además de los botones.
  Al ampliar se anuncia el nivel («Ampliada al 200%»), y al girar, el paso («Vista 360, 90 grados»).
- **Nada se mueve solo (WCAG 2.2.2 y 1.4.2).** Sin avance automático, sin giro automático y sin vídeo que arranque solo, con sonido o sin él.
- **Subtítulos (WCAG 1.2.2).** Un vídeo con voz lleva subtítulos, en el reproductor de la plataforma. Si el vídeo solo enseña el producto
  sin voz ni texto que haga falta oír, no los necesita; lo que diga con palabras va también en la ficha.
- **Texto alternativo (WCAG 1.1.1)** en cada foto, en el póster de la vista 360 y en el del vídeo. Lo pone quien usa el pattern
  (`fuente/componentes/image/image.guia.md:29`).
- **Contraste de los controles sobre la foto (WCAG 1.4.11).** Los IconButton `elevated` llevan su propia superficie, así que el icono
  se mide contra ella y no contra la foto. Medido desde los semánticos, con el control `text.heading.default` sobre `surface.raised` (16,65:1
  y 10,58:1, las cifras de `fuente/componentes/modal/modal.guia.md:111`):

| Pareja | Coppel Light | Coppel Dark | Mínimo |
|---|---|---|---|
| Icono `icon.default` sobre la superficie del IconButton `elevated`, reposo | 16,65:1 | 10,58:1 | 3:1 |
| El mismo, con el cursor encima (`surface.states.hover-subtle`) | 11,12:1 | 13,63:1 | 3:1 |
| El mismo, pulsado (`surface.states.active-subtle`) | 7,85:1 | 10,77:1 | 3:1 |
| Anillo de foco sobre la superficie del IconButton | 7,01:1 | 4,31:1 | 3:1 |
| Icono de los IconButton `tertiary-neutral` del visor sobre `surface.background.primary` | 10,06:1 | 10,58:1 | 3:1 |
| Anillo de foco sobre `surface.background.primary` | 4,24:1 | 4,31:1 | 3:1 |

- La superficie del IconButton contra el marco del Image da 1,66:1 en Light y 1,53:1 en Dark, las cifras de
  `fuente/componentes/image/image.guia.md:92-93`: el botón se separa de la foto por su sombra, y lo que se identifica es el icono, que
  pasa sobre su superficie.
- **Área táctil.** La de cada IconButton, Button y flecha, en su documento de plataforma; «Ampliar» y las flechas no se pisan.

Esta guía no certifica cómo lo anuncia cada lector de pantalla: no se ha probado con NVDA, JAWS, TalkBack ni VoiceOver.

## Decisiones

- 12/12/2026 · **Un pattern sobre el Carousel `single`, no un componente** (responsable del DSDD, 12/12/2026, confirmando su decisión del 22/11 y del
  28/11, `fuente/componentes/carousel/carousel.guia.md:180`). El zoom, la vista 360 y el vídeo van por encima, como composición. La página
  pendiente aprobada el 07/12 era de un componente solo de Android: pasa a pattern en las tres plataformas (responsable del DSDD, 12/12/2026).
- 12/12/2026 · **Foto, vista 360 y vídeo en el mismo Carousel, todas como una Image cuadrada.** El Carousel no admite diapositivas de
  tipos distintos (`fuente/componentes/carousel/carousel.guia.md:47`) y pide el mismo alto en todas (`:36`). Aquí son del mismo tipo: medios del mismo
  producto, cada uno en un Image `1-1` `contain` con su póster, y lo que cambia es el botón que llevan encima. Es como lo hace la
  producción web, que pone la vista 360 detrás de las fotos (librería «Components.Retail Web», PhotosGallery).
- 12/12/2026 · **Como mucho 6 diapositivas, con la vista 360 y el vídeo dentro.** Es el máximo de un Carousel `single` (responsable del DSDD,
  28/11/2026, `fuente/componentes/carousel/carousel.guia.md:177-178`). La producción web enseña hasta 10 fotos («1/10»), y el responsable del DSDD mantuvo
  el tope el 12/12/2026 («6 en total»): se eligen las 6 que mejor enseñan el producto.
- 12/12/2026 · **Cuadrada y entera (`1-1` y `contain`).** Es la proporción de la foto de un producto (`fuente/componentes/image/image.guia.md:48`)
  y el ajuste que no recorta lo que se vende (`:55`). La producción web también es cuadrada.
- 12/12/2026 · **El visor es una pantalla propia, no un Modal.** El Modal no ocupa la pantalla entera: «Sin pantalla completa: un contenido
  que la necesita es una página» (`fuente/componentes/modal/modal.guia.md:130`), y su caja va como mucho a 640 de ancho. La producción web
  abría el zoom a pantalla completa, en escritorio y en móvil (librería «Components.Retail Web», Zoom). En las apps es una pantalla que
  se presenta a pantalla completa; en web, una página con su dirección. Si el equipo prefiere un Modal a pantalla completa, es un cambio
  del Modal: está en el informe.
- 12/12/2026 · **El zoom solo en el visor.** En la ficha, deslizar cambia de diapositiva y un pellizco ampliaría la página. Sin lupa al
  pasar el cursor en web: solo sirve con ratón, tapa lo que hay al lado y no se usa con el teclado ni con el dedo. La producción web lo
  pedía con «Haz clic para hacer zoom»; aquí lo dicen los botones, que son la alternativa de un solo toque (WCAG 2.5.7).
- 12/12/2026 · **Los controles sobre la foto son IconButton `elevated`.** El IconButton lo reserva para lo que va sobre una imagen o un
  carrusel (`fuente/componentes/icon-button/icon-button.guia.md:31`), con su superficie, que separa el icono de cualquier foto. Los
  del visor van debajo del Carousel, sobre el fondo, y son `tertiary-neutral`, la variante de las barras de herramientas
  (`fuente/componentes/icon-button/icon-button.guia.md:30`).
- 12/12/2026 · **«Ampliar imagen» es un botón, y pulsar la foto es un atajo.** El Image no se pulsa por sí solo
  (`fuente/componentes/image/image.guia.md:40`): el nombre y el foco son del botón. La foto responde al dedo porque es lo que se espera.
- 12/12/2026 · **Sin contador «1/10» sobre la foto.** La posición la dan el indicador del Carousel, que va debajo y nunca encima
  (`fuente/componentes/carousel/carousel.guia.md:49`), y el anuncio de cada diapositiva.
- 12/12/2026 · **Sin tira de miniaturas.** La producción web las tenía. Una miniatura que se pulsa para ir a una diapositiva es un control
  que elige, y en el DSDD no hay ninguno para eso: el indicador del Carousel no se pulsa (`fuente/componentes/carousel/carousel.guia.md:139-142`) y el
  VariantSelector elige una variante del producto, no una imagen. Hacerlo con él lo anunciaría como lo que no es. Si se quieren,
  hace falta un componente, y está en el informe.
- 12/12/2026 · **La vista 360 gira con botones con texto.** «Girar a la izquierda» y «Girar a la derecha» son Button `secondary` `sm`:
  la librería de iconos no tiene un giro hacia cada lado, y las flechas `chevron` ya son las del Carousel en la misma pantalla. Sin giro
  automático (WCAG 2.2.2). El arrastre de la producción web («Arrastra la imagen para girar») se queda, con su alternativa.
- 12/12/2026 · **El vídeo, en el reproductor de cada plataforma.** El DSDD no tiene vídeo (`fuente/componentes/list-item/list-item.guia.md:134`),
  y sus controles (pausa, volumen, subtítulos, pantalla completa) ya los dan el navegador y los sistemas, accesibles. El pattern pone el
  póster y el botón de reproducir.
- 12/12/2026 · **Sin realidad aumentada.** La producción web tenía «Prueba tu espacio» en el visor, y el responsable del DSDD pidió fotos, vista 360 y vídeo.
  El responsable del DSDD lo dejó fuera del DSDD el 12/12/2026: es una función de un
  producto, y la mantiene su equipo como receta propia.
- 12/12/2026 · **La vista 360 y el vídeo, al final.** Primero lo que se ve sin hacer nada; el vídeo pide un paso más, y lo que haya en
  las primeras diapositivas es lo que casi todo el mundo ve.
