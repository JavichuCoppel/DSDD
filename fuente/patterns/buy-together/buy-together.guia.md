# BuyTogether

## Definición

«Cómpralos juntos» en la ficha de un producto: el producto que se está viendo y los que lo complementan, cada uno en una fila con su
foto, su nombre, su precio y una casilla, el total de lo marcado y un botón que los agrega al carrito de una vez. Es un pattern: una
Card con borde que no se pulsa entera, con filas hechas de Image, Text, Price y Checkbox, una DescriptionList con el total y un Button
en las acciones. No tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de cada
plataforma.

## Cuándo usarlo

- En la ficha de un producto de las apps, debajo de su información y de su botón «Agregar al carrito», cuando hay productos que se
  usan con él: el sillón con su mesa de centro y su lámpara, el celular con su funda y su cargador.
- Para agregar varios productos al carrito con un solo botón, eligiendo cuáles con sus casillas y viendo el total antes de agregarlos.

## Cuándo no usarlo

- Para recomendar productos que se recorren uno a uno («Te puede interesar», «Lo más vendido»): eso es el ProductCarousel, con una
  ProductCard por producto (`fuente/patterns/product-carousel/product-carousel.guia.md:5`).
- Para un combo que se vende como un solo producto, con un solo precio: es un producto, y en el carrito lo dice la Badge «Combo» del
  CartItem (`fuente/patterns/cart-item/cart-item.pattern.json:38`).
- Para ofrecer un seguro o una garantía al producto que se acaba de agregar: eso va en el Modal AddedToCart
  (`fuente/patterns/added-to-cart/added-to-cart.guia.md:6`).
- En el carrito o en un pedido: ahí cada producto es un CartItem.
- En la web: Coppel.com no tiene esta pieza hoy (Web, `not-applicable`).

## Anatomía

De arriba abajo, dentro de la Card:

1. **El título**, en la cabecera, en un Heading `subheader-2`: «Cómpralos juntos». Es el nombre accesible de la tarjeta y el del grupo
   de casillas.
2. **Una fila por producto**, el que se está viendo primero:
   - la **foto** (Image `1-1`, `contain`, decorativa) al principio;
   - en el medio, «Este producto» (Text `sm`, `secondary`) solo en la primera fila, el **nombre** (Text `md`, dos líneas como mucho) y
     el **precio** (Price `sm`, `sale` si está rebajado y `regular` si no);
   - la **casilla** al final (Checkbox `lg` con la etiqueta oculta, `config.labelHidden`): al abrir la ficha, marcada solo la de
     «Este producto».
3. **El aviso**, solo si se pulsa el botón sin ningún producto marcado: un Alert `error` encima del total, «Marca al menos un producto
   para agregarlo al carrito».
4. **El total**, en una DescriptionList `sm` horizontal y sin título, con una fila «Total» destacada y su Price alineado al final, como
   el del PaymentSummary (`fuente/patterns/payment-summary/payment-summary.pattern.json:137`).
5. **El botón**, en las acciones de la Card: un Button `secondary` `md` que dice cuántos productos agrega, «Agregar 3 productos al
   carrito».

Las filas van en una columna dentro del cuerpo, con 16 entre una y otra, y la lista y el total, separados por la separación de la Card
(`card.gap.md`, 12, `fuente/tokens/componentes/card.tokens.json:133`): lo que va en el slot de una Card no hereda separación. La foto
mide 56, el lado de la imagen del ListItem `lg` (`fuente/tokens/componentes/list-item.tokens.json:195`), y la casilla queda centrada en
el alto de la fila.

En Figma, el máster es un conjunto con tres variantes de `selection`: `initial`, como se abre, con solo «Este producto» marcado; `all`,
con los tres marcados, el total y el botón recalculados; y `none`, ninguno marcado después de pulsar el botón, con el Alert. El total y el
número del botón salen de las filas marcadas. La tabla de composición, con la configuración de cada pieza, sale del JSON.

### Contenido

- El título, «Cómpralos juntos»: invita, en plural y de tú.
- «Este producto», sin dos puntos, encima del nombre del que se está viendo.
- El nombre del producto, el mismo que en su ficha, en dos líneas como mucho; si no cabe, acaba en puntos suspensivos.
- El botón dice cuántos productos agrega, con el número de marcados y siempre la misma forma: «Agregar 3 productos al carrito»,
  «Agregar 2 productos al carrito», «Agregar 1 producto al carrito» (`fuente/paginas/contenido/escritura.md:41`). Sin ninguno marcado,
  «Agregar productos al carrito».
- El total se llama «Total», sin dos puntos, y suma lo marcado.
- Los productos y precios de esta guía son de ejemplo. Qué productos se proponen con cada uno y con qué precio lo fija el negocio.

## Accesibilidad

- El título es un encabezado y nombra el grupo: en web sería un `fieldset` con su `legend`; en las apps, un contenedor con el título
  como etiqueta. El lector anuncia cuántos productos hay.
- Cada fila es una casilla que se pulsa entera (`fuente/componentes/checkbox/checkbox.guia.md:33`). Su nombre accesible es el nombre del
  producto, y el precio se lee después, con el nombre accesible del Price, que dice el de antes y el de ahora con palabras
  (`fuente/componentes/price/price.guia.md:111`): «Sillón Dylan contemporáneo, antes 12,499 pesos, ahora 9,499 pesos, casilla,
  marcada». En «Este producto», la etiqueta se lee antes del nombre.
- La foto es decorativa: el nombre, al lado, ya dice qué es.
- El área que se pulsa es la fila entera, que mide al menos 48 × 48 dp en Android y 44 × 44 pt en iOS, y las filas no se pisan.
- Al marcar o desmarcar, el foco se queda en la casilla. El total y el botón cambian, y el total se anuncia sin mover el foco, como un
  mensaje de estado (WCAG 4.1.3): «Total 11,698 pesos».
- El aviso de «Marca al menos un producto» aparece por algo que acaba de hacer la persona y se anuncia al aparecer
  (`fuente/componentes/alert/alert.guia.md:122`).
- El botón no se deshabilita: un botón deshabilitado no recibe el foco ni dice por qué.

## Decisiones

- 08/12/2026 · **Composición y no componente** (CDS-T91). Card, Image, Text, Price, Checkbox, DescriptionList, Alert y Button ya tienen
  contrato: el bloque es cómo se combinan. La tabla por plataforma clasifica BuyTogether entre las composiciones de negocio de Browse
  (responsable del DSDD, 15/11/2026).
- 08/12/2026 · **La fila es una composición, no un ListItem.** Producción la dibuja como una fila de lista con miniatura y casilla, y el
  ListItem del DSDD tiene esa forma («Productos para devolver», con la casilla al final y la imagen al inicio,
  `fuente/componentes/list-item/list-item.guia.md:20`). Pero la fila lleva un precio, y el ListItem no lo admite: «un precio dentro de
  la fila» es una composición de otros componentes (`fuente/componentes/list-item/list-item.guia.md:49`), y un importe con formato de
  moneda lo escribiría el Price (`fuente/componentes/list-item/list-item.guia.md:135`). Por eso cada fila es una Image, dos Text, un
  Price y un Checkbox. Con la etiqueta oculta, como el ListItem lleva su casilla (`fuente/componentes/list-item/list-item.guia.md:127`),
  el nombre del producto es el de la casilla y la fila entera la marca.
- 08/12/2026 · **El nombre no es un enlace.** La fila entera marca la casilla (`fuente/componentes/checkbox/checkbox.guia.md:33`), y un
  enlace dentro serían dos cosas que se pulsan una dentro de otra. Producción tampoco lleva a la ficha de los complementos.
- 08/12/2026 · **Solo «Este producto», marcado al abrir** (responsable del DSDD, 08/12/2026). Producción las marca todas; aquí los productos que lo
  complementan empiezan sin marcar y la persona elige cuáles suma, como en el AddedToCart, que no preselecciona su oferta
  (`fuente/patterns/added-to-cart/added-to-cart.pattern.json:125`). Aunque marcar no agrega nada, traerlos marcados de entrada se parece
  a sumar a la compra lo que nadie ha pedido.
- 08/12/2026 · **El botón cuenta los productos.** Producción alterna «Agregar ambos», «Agregar los 3» y «Agregar los 4». Una
  sola forma, con el número de marcados: «Agregar 3 productos al carrito», como pide el contenido para el botón que confirma una
  selección (`fuente/paginas/contenido/escritura.md:41`).
- 08/12/2026 · **Secundario.** Producción usa `secondary` en Android y `secondary neutral` en iOS. Va `secondary`: es la alternativa a la
  acción principal de la ficha, «Agregar al carrito» (`fuente/componentes/button/button.guia.md:64`); el neutro es para cuando el color
  de marca compite con el contenido, como en barras de herramientas y filtros (`fuente/componentes/button/button.guia.md:65`).
- 08/12/2026 · **El botón no se deshabilita.** Sin ningún producto marcado se pulsa, y un Alert `error` encima del total dice qué falta,
  como el formulario (`fuente/patterns/form/form.guia.md:50`) y como un aviso de algo que impide seguir, donde ocurrió
  (`fuente/patterns/feedback/feedback.guia.md:34`).
- 08/12/2026 · **El total, en una DescriptionList.** Producción pone «Precio total:» centrado encima del botón. Aquí es la fila
  «Total» destacada de una DescriptionList, con el Price alineado al final, como el total del PaymentSummary
  (`fuente/patterns/payment-summary/payment-summary.pattern.json:137`). Producción no lo calcula: Android dice $9,499 con uno, dos, tres o
  cuatro productos, e iOS dice $37,996 con «Agregar al carrito». El total es la suma de lo marcado.
- 08/12/2026 · **El total, sin precio de antes.** Producción lo pinta como un Price con descuento y el de antes oculto. Un `sale` solo va
  con un precio de antes real (`fuente/componentes/price/price.guia.md:39`): la suma no lo tiene, y si comprarlos juntos tiene descuento,
  lo fija el negocio.
- 08/12/2026 · **Una Card con borde, con el botón en sus acciones.** Producción es un bloque blanco con una raya arriba y otra abajo.
  La Card agrupa lo que trata de una sola cosa y, si no se pulsa entera, lleva sus botones en las acciones
  (`fuente/componentes/card/card.guia.md:36`), como una tarea que se resuelve en la tarjeta (`fuente/componentes/card/card.guia.md:24`).
  `outline`, como la HelpCard y el PaymentSummary.
- 08/12/2026 · **Una fila para todos los casos.** Producción tiene cuatro variantes de fila (producto principal o complementario, con
  precio rebajado o de lista). La primera fila solo añade «Este producto», y el precio cambia con la variante del Price: es contenido,
  no otra fila.
- 08/12/2026 · **La casilla `lg`.** Es la que lleva el ListItem de las apps, el único tamaño de su librería, y la de una casilla que
  tiene que destacar en el móvil (`fuente/componentes/checkbox/checkbox.guia.md:66`): aquí es lo único que se pulsa en cada fila.
- 08/12/2026 · **Solo en las apps.** Producción web no tiene la pieza y la fuente no la da por hecha en Coppel.com. Si la ficha de
  producto web la necesita, es la misma composición: el constructor de Figma ya prevé su ancho.
