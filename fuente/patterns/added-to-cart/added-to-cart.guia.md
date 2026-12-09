# AddedToCart

## Definición

La confirmación de que un producto entró en el carrito. Es un pattern: un Modal `success` con el producto en su CartItem de pedido, una
Card con la oferta si el producto tiene un seguro o una garantía, y dos Button, «Seguir comprando» y «Ver carrito». No tiene tokens
propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Al terminar de añadir un producto al carrito desde su detalle o desde una lista, en las tres plataformas.
- Cuando lo que se añade es el seguro o la garantía de un producto que ya está en el carrito: dice a qué producto se aplica.

## Cuándo no usarlo

- Para confirmar en una línea algo que se hizo en el propio carrito (cambiar la cantidad, guardar para después): eso es un Toast
  (`fuente/patterns/feedback/feedback.guia.md:37`).
- Para elegir el plan del seguro, ver su cobertura o aceptar su texto legal: son composición de negocio de seguros
  (`fuente/patterns/cart-item/cart-item.guia.md:20`), en su propia pantalla.
- Para proponer otros productos que se usan con el que se agrega: eso es el BuyTogether, «Cómpralos juntos», en la ficha del producto y
  fuera de este Modal (`fuente/patterns/buy-together/buy-together.guia.md`).
- Si añadir falla: lo dice un Alert junto al botón «Agregar al carrito», no este Modal.

## Anatomía

De arriba abajo, dentro del Modal:

1. **El resultado**: el icono de éxito y el título del Modal, «Agregado al carrito», con su botón de cerrar.
2. **El producto**, en el CartItem de pedido: la foto, el nombre, el precio, quién lo vende y «Cantidad: 1», sin controles.
3. **La oferta**, solo si el producto tiene un seguro o una garantía: una Card con borde, con un ListItem (la imagen, qué es y qué
   cubre en una frase) y su acción secundaria, «Agregar seguro».
4. **Las salidas**: «Seguir comprando» (secundaria) y «Ver carrito» (principal), en las acciones del Modal. En Web van en fila, con la
   principal a la derecha; en las apps, apiladas a todo el ancho, con la principal arriba.

En Figma, el máster es un conjunto con tres variantes: `offer=none`, sin oferta; `offer=available`, con la Card de la oferta; y
`offer=added`, cuando lo que entró es el seguro o la garantía: en lugar de la oferta, un ListItem con «Aplica para» y el producto. La
tabla de composición, con la configuración de cada pieza, sale del JSON.

### Contenido

- El título dice el resultado, en participio: «Agregado al carrito». Con el seguro, «Seguro agregado al carrito».
- Botones en infinitivo y con lo que pasa: «Seguir comprando», «Ver carrito», «Agregar seguro».
- La oferta, en positivo y sin urgencia: «Agrega un seguro para tu moto» y qué cubre. Nunca «¿Seguro que no quieres protegerla?».

## Accesibilidad

- Es un Modal: su nombre es el título, así que al abrirse se anuncia el resultado, «Agregado al carrito». El foco va al primer
  elemento que se puede usar, el nombre del producto (`fuente/componentes/modal/modal.guia.md:100`), y lo de detrás deja de responder.
- Al cerrarse, por cualquier salida, el foco vuelve a «Agregar al carrito», que ya dice «Agregado» si la pantalla lo cambia.
- La foto del producto es decorativa: el nombre, al lado, ya dice qué es. La imagen de la oferta, también.
- La acción de la oferta dice de qué producto es en su nombre accesible: «Agregar seguro para Motocicleta Vento Nitrox».
- Nada se suma solo: la oferta no está marcada de antemano y se añade con su botón.

## Decisiones

- 07/12/2026 · **Un Modal `success`, en las tres plataformas.** La guía de Feedback ya lo fija: el resultado con su resumen y más de
  un camino, como «Agregado al carrito», va en un Modal `success` (`fuente/patterns/feedback/feedback.guia.md:37`), y el propio Modal
  lo pone de ejemplo (`fuente/componentes/modal/modal.guia.md:65`). Producción lo dibuja como contenido que «aparece como slot de un
  modal o de un drawer» (Web, AddToCartInsurance, `2076:35918`). El ítem del backlog decía «un BottomSheet o una página»: el BottomSheet
  no tiene icono de estado y repartiría el mismo aviso en dos componentes.
- 07/12/2026 · **Tamaño `lg`, el de un resumen con imagen** (`fuente/componentes/modal/modal.guia.md:69`). En las apps es el único que
  hay.
- 07/12/2026 · **El producto es el CartItem de pedido, no un dibujo nuevo.** Su guía ya lo nombra para «la confirmación de compra»
  (`fuente/patterns/cart-item/cart-item.guia.md:12`): la misma fila, sin cantidad editable ni acciones. Producción dibuja otra tarjeta
  con la foto encima y el precio quincenal aparte.
- 07/12/2026 · **Dos salidas y una sola principal.** Producción apila hasta tres botones de igual ancho («Cotizar seguro», «Continuar la
  compra sin seguro», «Ver detalles del producto») y alterna «Seguir viendo productos» y «Ver más productos». El Modal admite un solo
  Button `primary` en sus acciones (`fuente/componentes/modal/modal.guia.md:29`), y el Button, uno por sección
  (`fuente/componentes/button/button.guia.md:31`). La principal es «Ver carrito», el paso siguiente de la compra; «Seguir comprando»
  es la secundaria, y la acción que avanza va la última, como en el resto de Modal del DSDD.
- 07/12/2026 · **La oferta, aparte y secundaria.** Producción hace de «Cotizar seguros» la acción principal del Modal. Aquí va en una
  Card con su propio botón secundario: lo que se suma es opcional y no compite con terminar la compra.
- 07/12/2026 · **Sin «Continuar la compra sin seguro».** Es un *confirmshaming*: la salida que rechaza la oferta hace sentir mal a quien
  la elige (Deceptive Patterns, Harry Brignull). No aceptarla es seguir comprando o ver el carrito, las mismas salidas de siempre. La
  fuente ya pide no usar la vergüenza en el crédito (`fuente/paginas/contenido/lenguaje-inclusivo.md:48`).
- 07/12/2026 · **Qué se ofrece: un seguro o una garantía, si el producto lo tiene** (decisión del responsable del DSDD, 07/12/2026). La oferta es un
  bloque genérico (imagen, qué es, qué cubre y una acción) y el contenido lo escribe cada negocio. Los datos de la póliza siguen siendo
  composición de negocio de seguros (`fuente/patterns/cart-item/cart-item.guia.md:20`). Los productos que se usan con él son del
  BuyTogether, en la ficha.
- 07/12/2026 · **El seguro añadido, con «Aplica para».** Producción, al agregar el seguro, enseña de nuevo la confirmación con el
  seguro y «Tu seguro aplica para:» con la moto (Android Retail, `2833:7452`). Se conserva como la variante `offer=added`: dice a qué
  producto se aplica, que en el carrito podría no verse.
- 07/12/2026 · **Una sola versión para PDP y PLP.** Producción tiene variantes por página (Type=PDP, Type=PLP) que solo cambian el
  título («Agregaste este producto al carrito» en la lista) y un botón «Ver detalles del producto» en el detalle. La confirmación es la
  misma venga de donde venga, y desde el detalle ya se está viendo el producto.
