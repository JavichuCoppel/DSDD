# OrderCard

## Definición

El resumen de un pedido o de una póliza en la lista de «Mis pedidos». Es un pattern: una Card con borde que se pulsa entera y lleva al
detalle, con un título, el estado en un Badge y lo que significa con su fecha, lo que se compró o lo que se asegura en un ListItem y los
datos que la distinguen en una DescriptionList. No tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta
revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En la lista de pedidos de la cuenta, una tarjeta por pedido, en las tres plataformas.
- En la lista de pólizas, o mezcladas con los pedidos: una póliza es la misma tarjeta, con su nombre, su estado y su vigencia.
- Donde haya que recordar un pedido en curso fuera de la lista, como el inicio de la cuenta: la misma tarjeta, sola.

## Cuándo no usarlo

- Para el detalle del pedido: allí van la DescriptionList entera, los productos en su CartItem de pedido
  (`fuente/patterns/cart-item/cart-item.guia.md:12`), lo que se pagó en el PaymentSummary y las acciones («Rastrear», «Cancelar»,
  «Reportar siniestro»).
- Para elegir una póliza entre varias: eso es una SelectionCard, con su opción por póliza.
- Para un aviso que pide algo a la persona en toda la pantalla, como un pago rechazado: eso es un Alert encima de la lista; la tarjeta
  solo dice el estado del pedido.
- Para la cuenta atrás del plazo de recogida: es un Countdown `inline`, en el detalle del pedido
  (`fuente/componentes/countdown/countdown.guia.md:24`).

## Anatomía

De arriba abajo, dentro de la Card:

1. **El título**, en la cabecera: «Pedido 4521», o el nombre del seguro. Es el nombre accesible de la tarjeta.
2. **El estado**, en un Badge con su icono, y **lo que significa**, en una línea con su fecha: «En camino» y «Llega a tu domicilio el
   21 de julio».
3. **Lo que se compró**, en un ListItem: la foto y el nombre del primer producto, y «y 2 productos más» si hay más. En una póliza, el
   producto asegurado.
4. **Un aviso**, solo si cambia lo que la persona puede hacer: un Alert `info` («La póliza digital estará disponible 48 horas después
   de la entrega»).
5. **Los datos**, en una DescriptionList: en un pedido, la fecha de compra y el total, destacado y el último; en una póliza, la
   aseguradora, el inicio de la cobertura y la vigencia.

En Figma, el máster es un conjunto con tres variantes: `context=order`, un pedido en camino; `context=pickup`, un pedido listo para
recoger, con el Badge con caja y la fecha límite; y `context=policy`, una póliza en trámite, con su aviso y sin total. La tabla de
composición, con la configuración de cada pieza, sale del JSON.

### Estados

Los estados son estos y no otros. El Badge lleva el texto y el icono; con caja (`subtle`) solo los que piden algo a la persona
(`fuente/componentes/badge/badge.guia.md:47`).

| Estado | Badge | Tono y caja | Icono | La línea de debajo |
|---|---|---|---|---|
| En camino, a domicilio | En camino | `info`, sin caja | `calendar` | «Llega a tu domicilio el 21 de julio» |
| En camino, a la tienda | En camino | `info`, sin caja | `calendar` | «Llega a la tienda el 21 de julio» |
| Listo para recoger | Listo para recoger | `info`, con caja | `store` | «Recógelo antes del 28 de julio» |
| Pendiente | Pendiente | `warning`, con caja | `alert-warning` | «Confirma tu pago antes del 23 de julio» |
| Entregado | Entregado | `success`, sin caja | `check-mark` | «Lo entregamos en tu domicilio el 18 de julio» |
| Recogido | Recogido | `success`, sin caja | `check-mark` | «Lo recogiste en tienda el 18 de julio» |
| Cancelado | Cancelado | `neutral`, sin caja | `cancel` | «Cancelado el 3 de julio» |
| Devuelto | Devuelto | `neutral`, sin caja | `package-canceled` | «Recibimos tu devolución el 3 de julio» |
| Póliza en trámite | En trámite | `neutral`, sin caja | `schedule` | Cuándo empieza la cobertura |
| Póliza vigente | Vigente | `success`, sin caja | `check-mark` | «Vigente hasta el 22 de marzo de 2027» |

### Reglas de negocio que la tarjeta refleja

Contestadas por el responsable del DSDD el 07/12/2026:

- **El plazo para recoger en tienda es de 7 días naturales** desde que el pedido está listo. La tarjeta enseña el último día
  («Recógelo antes del 28 de julio»), no los días que quedan.
- **«Pendiente» es un pago por confirmar.** La línea de debajo dice qué hay que hacer y hasta cuándo: «Confirma tu pago antes del 23 de
  julio».
- **«Reportar siniestro» basta en el detalle de la póliza**: no hace falta en la lista, a un toque.

### Contenido

- El estado, en pocas palabras y sin punto final (hasta cinco, `fuente/componentes/badge/badge.contrato.json`, `data.label`): «En
  camino», no «Tu pedido está en camino».
- La línea de debajo dice lo que pasa para la persona, de tú y con la fecha escrita: «Llega a tu domicilio el 21 de julio».
- Los productos que no caben se cuentan: «y 2 productos más», nunca «+2».
- Los ejemplos llevan datos inventados. Ni números de pedido ni de póliza reales, ni el nombre de una aseguradora.

## Accesibilidad

- La tarjeta se pulsa entera: es un enlace, y su nombre accesible empieza por el título, «Pedido 4521». En web lo que se pulsa es el
  título, con el área extendida a toda la tarjeta; en las apps, TalkBack y VoiceOver la leen como un solo elemento, el título primero
  (`fuente/componentes/card/card.guia.md:102`).
- Nada se pulsa dentro: ni «Ver detalle» ni «Reportar siniestro», que están en el detalle
  (`fuente/componentes/card/card.guia.md:104`).
- El estado no depende del color: lo dice el texto del Badge, y el icono lo acompaña.
- La foto del producto es decorativa: el nombre, al lado, ya dice qué es.
- Las fechas van escritas («21 de julio»), no en cifras: se leen igual con lector de pantalla y sin él.
- La tarjeta no cambia sola mientras se mira: el estado y las fechas son los de cuando se cargó la lista.

## Decisiones

- 07/12/2026 · **Una tarjeta que se pulsa entera, para el pedido y para la póliza.** La Card ya lo fija para el resumen de algo con
  detalle, «como un pedido, un domicilio o una póliza» (`fuente/componentes/card/card.guia.md:20`), y prohíbe enlaces dentro de una
  tarjeta que se pulsa (`fuente/componentes/card/card.guia.md:45`). Producción pone «Ver detalle» como enlace en la esquina
  (OrderCard, Android Retail `273:11148`, iOS Retail `2155:5396`), y la póliza, «Reportar siniestro» y «Ver detalles»
  (InsurancePolicyCard, Android Retail `2830:5414`, iOS Retail `4509:4622`, Web `2895:21485`): las dos acciones pasan al detalle. El responsable del DSDD
  confirmó el 07/12/2026 que «Reportar siniestro» no tiene que estar en la lista.
- 07/12/2026 · **La póliza es un caso de esta tarjeta** (decisión del responsable del DSDD, 07/12/2026). Tiene la misma estructura que un pedido:
  título, estado, lo que asegura y sus datos. Las tarjetas de una lista llevan la misma estructura
  (`fuente/componentes/card/card.contrato.json`, `rules.always`).
- 07/12/2026 · **El estado es un Badge, y su fecha, un texto aparte.** Producción dibuja la línea de estado (CardHeader, Android
  Retail `120:1308`, iOS Retail `2094:3857`) como un icono de color y una frase con la fecha en negrita, en 8 estados. El Badge admite
  hasta cinco palabras en una línea y sin tramos en negrita, así que dice el estado («En camino») y la frase con la fecha va debajo. La
  regla del listado ya decide la caja: solo el estado que pide una acción la lleva (`fuente/componentes/badge/badge.guia.md:47`).
- 07/12/2026 · **El plazo de recogida es una fecha, no una cuenta atrás.** Producción lo dibuja aparte (CounterTracking, Android
  Retail `2202:19`, iOS Retail `4150:7878`): «Tienes 07 días naturales para ir por él». Un Countdown se actualiza solo y pide su pausa
  (`fuente/componentes/countdown/countdown.guia.md:38`), que sería un control dentro de una tarjeta que se pulsa; y su sitio para el
  apartado es la ficha del pedido (`fuente/componentes/countdown/countdown.guia.md:24`). En la tarjeta, «Recógelo antes del 28 de
  julio».
- 07/12/2026 · **El número de pedido es el título.** Producción lo pone como un dato más («Número de pedido»), y la tarjeta no tiene
  título. La Card pide un título que diga de qué trata, que es su nombre accesible (`fuente/componentes/card/card.guia.md:35`): «Pedido
  4521» distingue una tarjeta de otra al recorrerlas con un lector de pantalla.
- 07/12/2026 · **«y 2 productos más», en la descripción del ListItem.** Producción escribe «+ 2 productos» en negrita bajo el nombre. Un
  signo suelto se lee mal con lector de pantalla, y la descripción del ListItem ya es la línea de debajo del título.
- 07/12/2026 · **Una sola tarjeta para pedidos de seguros.** Producción tiene una OrderCard-PISyS (Android Retail `2899:3261`, iOS
  Retail `4572:4183`) que solo añade un icono de escudo junto a «+ 2 productos». Un pedido con seguro es un pedido: el seguro se ve en
  su detalle, y la póliza tiene su propia tarjeta.
- 07/12/2026 · **Sin el emisor como subtítulo.** Producción pone «Emitido por» bajo el nombre del seguro. Es un dato de la póliza y va
  con los demás, en la DescriptionList («Aseguradora»).
