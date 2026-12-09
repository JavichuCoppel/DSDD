# CartItem

## Definición

La fila de un producto en el carrito o en el detalle de un pedido. Es un pattern: una Image, un Link, un Price y textos, y en el carrito
un NumberField, botones terciarios y un ListItem por servicio añadido. No tiene tokens propios: cada pieza se pinta con los suyos.
Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En el carrito: una fila por producto, con la cantidad, «Guardar para después», «Eliminar» y sus servicios.
- En el detalle de un pedido de Mi cuenta y en la confirmación de compra: la misma fila, sin cantidad editable ni acciones.
- En «Guardados»: la misma fila, con «Mover al carrito» en lugar de «Guardar para después».

## Cuándo no usarlo

- Para enseñar un producto que aún no se ha elegido, en una lista o un carrusel: eso es la ProductCard.
- Para la cabecera de un grupo de entrega («Domicilio (3) · Cambiar envío») o el selector de domicilio o tienda: son de la pantalla
  del carrito, encima de sus filas.
- Para los datos de la moto y de la póliza en un pedido de seguros (uso, VIN, texto legal) o para ofrecer un seguro: son composición de
  negocio de seguros. El resumen de una póliza en la lista de pedidos (su nombre, su estado y su vigencia) es la OrderCard
  (`fuente/patterns/order-card/order-card.guia.md`).
- Para el resumen de lo que se paga: eso es el PaymentSummary.

## Anatomía

De arriba abajo:

1. **El producto**, en una fila: la Image cuadrada al principio y, a su lado, la etiqueta si la hay, el nombre como enlace, el Price y
   tres líneas de texto pequeño: quién lo vende, las características y la entrega.
2. **Si ya no se puede comprar**, un Alert `warning` que lo dice («Agotado. Guárdalo para después o elimínalo.»). Entonces no hay
   NumberField.
3. **Los controles**: el NumberField de la cantidad al principio y, al final, «Guardar para después» y «Eliminar».
4. **Los servicios añadidos**, un ListItem cada uno, con «Cambiar» y «Quitar» debajo, al final.
5. **Los servicios que se pueden añadir**, un botón terciario cada uno, con el icono de más («Agregar instalación»).
6. **La raya** que la separa de la fila siguiente.

En Figma, el máster es un conjunto con tres variantes: `context=cart`, con todo; `context=cart-unavailable`, con el Alert de agotado y
sin NumberField ni servicios; y `context=order`, sin NumberField ni botones, con la cantidad entre las características. La tabla de
composición, con la configuración de cada pieza, sale del JSON.

### Reglas de negocio que la fila refleja

Vienen de la documentación de producción del CartItem (Android Retail, «Casos de uso», leída el 07/12/2026) y del responsable del DSDD.

- **Máximo por compra:** 20 piezas de un producto de Coppel y 5 de uno de externos. El máximo va en el texto de ayuda del NumberField.
- **Motos:** una por compra y solo con entrega en tienda. Sin NumberField: la cantidad, «Cantidad: 1», va con las características.
- **Moto y seguro** (responsable del DSDD, 07/12/2026): eliminar la moto quita también su seguro, y antes se avisa en un Modal `warning` con las dos
  miniaturas. El seguro se quita o se cambia sin tocar la moto. Si en el carrito hay una moto y otros productos, la compra se separa:
  «Elige qué quieres comprar», con un Alert `info` y un RadioGroup con las dos opciones y sus miniaturas.
- **Cambiar la cantidad de algo que arrastra a otro producto** (la moto con su seguro) se hace en un BottomSheet con las miniaturas de
  lo que va junto, el NumberField y la regla de facturación, dicha en positivo: «Puedes llevar 1 moto del mismo modelo por compra».
- **Si la foto no carga**, la Image enseña su `placeholder-icon`. Si no llegan los datos del producto, la fila no se pinta a medias: la
  pantalla del carrito lo avisa y la fila sale sin precio ni controles, con «Eliminar».
- **Entrega:** los productos de externos y los internacionales llegan solo a domicilio; las motos, solo a tienda. Lo dice la línea de
  entrega.

### Contenido

- «Elegir» y no «seleccionar»; «producto» y no «artículo»; botones en infinitivo: «Guardar para después», «Eliminar», «Agregar
  instalación».
- La entrega, en una línea: «Llega el 28 de mayo», «Entrega en tienda el 15 de marzo».
- El aviso de piezas sin tono alarmista: «Quedan 2 piezas», no «¡Últimas piezas! Compra antes de que se agoten».

## Accesibilidad

- La fila es un elemento de lista: en web, un `<li>` dentro de la lista del carrito, que se anuncia con su número de productos.
- La foto es decorativa: el nombre, justo al lado, ya dice qué es. El nombre es el único enlace al detalle.
- Los botones dicen de qué producto son en su nombre accesible: «Eliminar Cómoda Mobi Mónaco», no solo «Eliminar». Con varias filas,
  un lector de pantalla que lista los botones los distingue.
- El NumberField lleva su etiqueta visible, «Cantidad», y su máximo en el texto de ayuda: el botón de más deshabilitado tiene
  explicación.
- Lo que hace la persona se confirma con un Toast que se anuncia sin mover el foco. Al eliminar, el foco pasa a la fila siguiente, o
  al título del carrito si era la última.
- Ninguna acción depende de un gesto: deslizar para eliminar puede ser un atajo en las apps, pero «Eliminar» está siempre a la vista
  (WCAG 2.5.1).

## Decisiones

- 07/12/2026 · **Composición y no componente** (CDS-T86). Image, Link, Price, NumberField, Button, ListItem y Alert ya tienen contrato:
  la fila del carrito es cómo se combinan. La tabla por plataforma clasifica las piezas del carrito como composiciones (responsable del DSDD,
  15/11/2026).
- 07/12/2026 · **Una fila en una lista, sin Card.** Producción mete cada grupo de entrega en una caja con borde y cabecera gris. Aquí la
  fila va suelta y la separa una raya: el grupo es de la pantalla, y una Card por producto apila bordes cuando hay varios.
- 07/12/2026 · **La cantidad, en la fila.** Producción v3.0 la cambia en un BottomSheet que se abre con «Editar», junto con la talla.
  Aquí va en el NumberField de la fila, que es para esto: «las piezas de un producto en el carrito»
  (`fuente/componentes/number-field/number-field.guia.md:17`). Cambiar la talla es elegir otro producto: se hace desde el detalle, al
  que lleva el nombre. El BottomSheet queda para cuando la cantidad arrastra a otro producto (la moto con su seguro).
- 07/12/2026 · **Eliminar, siempre con su botón.** El NumberField puede pasar a papelera en el mínimo (`config.removable`,
  `fuente/componentes/number-field/number-field.guia.md:33`), pero con dos piezas habría que bajar a una para poder eliminar, y una moto
  no tiene NumberField. Un solo camino para eliminar, igual en todas las filas: el botón «Eliminar».
- 07/12/2026 · **Acciones a la vista, no en un menú «…» ni en un gesto.** Producción esconde eliminar y guardar en un menú, y en iOS
  probó deslizar la fila. Guardar y eliminar son las dos acciones de cada producto en el carrito: van como botones terciarios.
- 07/12/2026 · **Los servicios, con ListItem** (responsable del DSDD, 07/12/2026: «Añadidos y por añadir»). Llevan icono, nombre, quién los da y
  precio, que es lo que tiene un ListItem. Los que se pueden añadir son un botón terciario con el icono de más; el precio «Desde» va en
  el BottomSheet que abre, porque en el botón alargaba la fila.
- 07/12/2026 · **El aviso de pocas piezas, en el NumberField.** Producción pone «¡Últimas piezas!» en rojo encima del precio. El
  NumberField ya tiene su aviso para esto (`state.warning` y `data.warningText`,
  `fuente/componentes/number-field/number-field.guia.md:19`). El Alert queda para cuando ya no se puede comprar.
- 07/12/2026 · **Quién lo vende, sin icono propio.** Producción distingue a los externos con un icono de bolsa. «Vendido por
  [Vendedor]» ya lo dice, y un icono que solo distingue no añade información.
- 07/12/2026 · **El precio rebajado, con el Price `sale`.** Producción pinta en rojo el precio de oferta. El Price pone el de antes
  tachado con sus tokens (`fuente/componentes/price/price.guia.md:67`); la fila no le cambia el color.
- 07/12/2026 · **El agotado, variante propia en Figma.** Cambia la fila: entra el Alert y salen el NumberField y los servicios, y
  quedan «Guardar para después» y «Eliminar», que son lo que se puede hacer. Como variante, el equipo lo ve sin encender y apagar piezas.
- 07/12/2026 · **OrderItem PISyS, fuera** (responsable del DSDD, 07/12/2026). Los datos de la moto y de la póliza son composición de negocio de
  seguros, como PaymentBreakdown e InsurancePriceDetail en el PaymentSummary. La fila de la moto en el pedido sí es un CartItem.
