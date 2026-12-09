# ProductGroup

## Definición

Una selección corta de productos que se ve entera, sin deslizar, con su título: «Productos recomendados», «Lo más vendido en
pantallas». Es un pattern: el título, una ProductCard por producto, que también es un pattern, en una cuadrícula de filas completas y,
si hay listado detrás, «Ver todo». No tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con
desarrollo de cada plataforma.

## Cuándo usarlo

- Para pocos productos que la persona tiene que ver todos a la vez, sin deslizar: una o dos filas de tarjetas al final de una pantalla,
  donde no compiten con otras selecciones.
- Cuando importa comparar los productos de la selección: en un carrusel, lo que no está en la primera diapositiva casi no se ve
  (`fuente/componentes/carousel/carousel.guia.md:45`).
- Cuando hay un listado completo detrás, con «Ver todo» para llegar a él.

## Cuándo no usarlo

- Para una selección que comparte la pantalla con otras o que pasa de dos filas: eso es el ProductCarousel, que se desliza y ocupa una
  sola fila (`fuente/patterns/product-carousel/product-carousel.guia.md:5`).
- Para el listado de una búsqueda o una categoría, con filtros, orden y paginación: es una pantalla entera, y la resuelven Filters y
  Pagination (`fuente/patterns/filters/filters.guia.md:13`).
- Para productos que ya se eligieron, en el carrito o en un pedido: eso es el CartItem.
- Para un producto y sus complementos, con casillas y un total: eso es el BuyTogether.

## Anatomía

1. **Título** (`title`): un Heading `subheader-1`, arriba a la izquierda. Es el estilo del título del ProductCarousel
   (`fuente/tokens/componentes/carousel.tokens.json:15`), así que una selección se ve igual en cuadrícula o en carrusel.
2. **Ver todo** (`see-all`): un Link `md` con `chevron-right` al final y el texto «Ver todo», a la derecha del título, en la misma fila y
   centrado con él. Solo si hay listado detrás.
3. **Productos** (`product`): una ProductCard por producto, en una cuadrícula de dos columnas en las apps, con el canalón de la rejilla
   entre columnas y entre filas (`grid.base.gutter`, 12, `fuente/tokens/primitivos.tokens.json:2272`). En la web, cuatro columnas en la
   web ancha, con el canalón de `xl` (`grid.xl.gutter`, 24, `fuente/tokens/primitivos.tokens.json:2160`), y dos por debajo de `md`.

Entre la fila del título y la cuadrícula van 16, como entre el título y las diapositivas del Carousel. En las apps, el grupo ocupa el
ancho de la pantalla con el margen de la rejilla a cada lado (`grid.base.margin`, 12). Las tarjetas de una fila miden lo mismo de alto, y
sus botones quedan a la misma altura aunque un nombre ocupe una línea y otro dos.

Los productos van en filas completas, y como mucho dos: con dos columnas, dos o cuatro productos; con cuatro, en la web
ancha, cuatro u ocho. Más filas ya no se ven a la vez, y
entonces es un ProductCarousel o un listado. Cuántos productos lleva el grupo dentro de ese tope y en qué orden van lo fija el negocio;
los de esta guía y los de Figma son de ejemplo. La tabla de composición, con la configuración de cada pieza, sale del JSON.

### Contenido

- El título dice qué tienen en común los productos, en pocas palabras y sin dos puntos: «Productos recomendados», «Lo más vendido en
  pantallas», «Vistos recientemente».
- «Ver todo», siempre con esas palabras, como en el ProductCarousel.

## Accesibilidad

- El grupo es una lista de productos con un encabezado: en web, una sección con su título como encabezado y una lista (`ul`) con un
  elemento por tarjeta, que el lector anuncia con su número de productos; en las apps, el título marcado como encabezado y las tarjetas
  como elementos de una colección.
- El nivel del encabezado lo elige la pantalla, aparte del estilo `subheader-1`
  (`fuente/componentes/heading/heading.guia.md:67`): no se saltan niveles del documento.
- El orden de lectura y de foco es el de lectura: el título, «Ver todo» y después las tarjetas fila a fila, de izquierda a derecha. Así
  «Ver todo» se alcanza antes que las dos paradas de cada tarjeta, su nombre y su botón.
- «Ver todo» lleva en su nombre accesible el de la selección, «Ver todo: Productos recomendados»: con varias selecciones en la pantalla,
  un lector que lista los enlaces los distingue. El texto visible va al principio del nombre (WCAG 2.5.3).
- Cada ProductCard conserva su accesibilidad: el nombre es su único enlace y el botón dice qué producto agrega
  (`fuente/patterns/product-card/product-card.guia.md`, «Accesibilidad»).
- Mientras cargan los productos, el grupo es un Skeleton con la forma del título y de las tarjetas, como el listado de Coppel.com
  (`fuente/componentes/skeleton/skeleton.guia.md:17`).

## Decisiones

- 08/12/2026 · **Composición y no componente** (CDS-T92). Heading, Link y la ProductCard ya existen: el grupo es cómo se combinan. La
  tabla por plataforma clasifica el ProductGroup entre las composiciones de Browse (responsable del DSDD, 15/11/2026), y la guía del ProductCarousel
  ya lo separaba como cuadrícula, no carrusel (`fuente/patterns/product-carousel/product-carousel.guia.md:50`).
- 08/12/2026 · **Cada producto es la ProductCard, como pieza `pattern`**, no una Card que la imite: el grupo hereda lo que se decida en
  ella (CDS-T93) sin tocarse.
- 08/12/2026 · **Sin vista de lista.** Producción tiene `view=Mosaic|List`, y la fila de List es su ProductCard en horizontal. No entra:
  - la ProductCard del DSDD solo tiene una forma, en vertical, y una pieza `pattern` no lleva `config`
    (`fuente/patterns/_norma-pattern.md:58`), así que el grupo no puede pedir otra;
  - el CartItem no sirve de fila: es para un producto ya elegido, y un producto que aún no se ha elegido es la ProductCard
    (`fuente/patterns/cart-item/cart-item.guia.md:17`);
  - una fila hecha aquí con Image, Link, Price y Button sería una segunda tarjeta de producto, que se separaría de la ProductCard con el
    primer cambio;
  - y cambiar de cuadrícula a lista es una elección de quien mira un listado, que se hace con pestañas
    (`fuente/componentes/selection-card/selection-card.guia.md:134`), no de un grupo de cuatro productos.
  Si la ProductCard gana una forma en fila, el grupo puede tener sus dos vistas. En producción, además, la vista List de Android está a
  medio construir: tres de sus cuatro tarjetas están ocultas.
- 08/12/2026 · **«Ver todo» a la derecha del título**, no al final como el «Seguir explorando» de producción. Es el sitio del «Ver todo»
  del Carousel (`fuente/componentes/carousel/carousel.guia.md:70`): una selección cambia de cuadrícula a carrusel sin que su enlace
  cambie de sitio, y con el teclado se alcanza antes que las tarjetas.
- 08/12/2026 · **Un Link con texto, no un ListItem.** Producción usa una fila de lista de Material con fondo gris. Lleva a otra
  pantalla, así que es un enlace, con `chevron-right` para seguir hacia más contenido
  (`fuente/componentes/link/link.contrato.json:144`); y «Seguir explorando» no dice adónde lleva
  (`fuente/componentes/link/link.contrato.json:150`).
- 08/12/2026 · **El título en `subheader-1`**, el del Carousel. Producción usa SubHeader 1, de 20; el `header-2` de una sección
  (`fuente/componentes/heading/heading.guia.md:66`) pesaría más que el título de un ProductCarousel en la misma pantalla.
- 08/12/2026 · **La separación sale de la rejilla.** Producción pone 10 entre tarjetas y 8 entre filas. Aquí, el canalón de la rejilla
  en las dos direcciones, para que las tarjetas caigan en sus columnas.
- 08/12/2026 · **Filas completas, como mucho dos, y del mismo alto.** Una fila a medias deja un hueco que parece un producto que no
  cargó; con más de dos filas el grupo deja de verse a la vez, que es lo que lo separa del ProductCarousel; y unas tarjetas que se
  comparan llevan la misma estructura (`fuente/componentes/card/card.guia.md:21`).
- 08/12/2026 · **Sin compartir.** Producción tiene un botón de compartir junto al título, oculto en todas sus variantes. Se comparte un
  producto, desde su ficha; no una selección.
- 08/12/2026 · **También en Web** (responsable del DSDD, 08/12/2026). Producción web no tenía un grupo con título: su cuadrícula es la del listado de
  búsqueda, que es de Filters, y sus recomendados son un ProductCarousel. Es la misma composición, con las columnas de la rejilla web:
  cuatro en la web ancha y dos por debajo de `md`.
