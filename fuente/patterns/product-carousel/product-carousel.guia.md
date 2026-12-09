# ProductCarousel

## Definición

Una selección de productos que se desliza en horizontal, con su título: «Te puede interesar», «Lo más vendido en celulares», «Productos
recomendados». Es un pattern: el Carousel `multiple` con una ProductCard, que también es un pattern, en cada diapositiva. No tiene tokens
propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Para una selección corta de productos dentro de otra pantalla: recomendados, lo más vendido, lo visto recientemente.
- Debajo de un vacío o de una búsqueda sin resultados, para seguir comprando (la EmptyPage lo usa así).
- Cuando hay un listado completo detrás, con «Ver todo» para llegar a él.

## Cuándo no usarlo

- Para el listado principal de una búsqueda o una categoría: ahí los productos van en una cuadrícula, que se ve entera sin deslizar.
- Para pocos productos que se tienen que ver todos a la vez, sin deslizar: eso es el ProductGroup
  (`fuente/patterns/product-group/product-group.guia.md:5`), una cuadrícula con el mismo título y el mismo «Ver todo».
- Para banners de campaña: eso es el Carousel `single`.
- Con más de 12 productos: el resto va en el listado de «Ver todo».

## Anatomía

1. **Carrusel** (`carousel`): el Carousel `multiple`, sin avance automático. Lleva el título de la selección (`data.title`) y, si hay
   listado, «Ver todo» (`data.seeAllLabel`). Por debajo del punto de corte `md`, el principio de la siguiente tarjeta queda a la vista.
2. **Producto** (`product`): una ProductCard por diapositiva, con su enlace en el nombre y su botón de agregar.

La tabla de composición, con la configuración de cada pieza, sale del JSON.

## Accesibilidad

- El Carousel es una región con el nombre de su título, así que se puede saltar entera; sin título no hay nombre, y por eso nunca va sin él.
- Cada ProductCard es una parada para el enlace y otra para el botón. En web, Tab recorre «Ver todo», la flecha anterior, las tarjetas que
  se ven y la flecha siguiente, como dice el Carousel; las que no se ven no reciben el foco.
- En las apps se desplaza como una lista: VoiceOver y TalkBack recorren las tarjetas una a una sin flechas.

## Decisiones

- 29/11/2026 · **Pattern y no componente** (CDS-T84). Carousel y ProductCard ya existen; el carrusel de productos es cómo se combinan. Sale
  del ProductCarrusel de producción de Android e iOS (título, «ver todo» como flecha y la siguiente tarjeta asomando), que es inventario.
- 29/11/2026 · **«Ver todo» con texto**, no solo la flecha de producción: el Carousel ya lo pinta como enlace con su etiqueta, y una flecha
  sola no dice adónde lleva.
- 29/11/2026 · **En las apps, sin flechas.** Con la ProductCard de 180 de las apps, las flechas caen sobre la etiqueta y el enlace del
  nombre, y el documento del Carousel en Android e iOS no deja nada pulsable bajo ellas. Su contrato deja ir sin flechas a un `multiple` de
  las apps (`config.showArrows`). En web las conserva. La composición no lo fija porque `config` es la misma en las tres plataformas: lo
  dicen las reglas. Venía de la EmptyPage (`v6.30.1`), que ahora usa este pattern.
- 29/11/2026 · **Sin avance automático.** Se comparan productos: moverlos solos estorba la comparación, y el Carousel solo avanza solo en
  `single`.
- 29/11/2026 · El ProductGroup de producción, que se agrupó con este en la tabla priorizada, es una cuadrícula o una lista, no un carrusel:
  va aparte, como el pattern ProductGroup (CDS-T92).
