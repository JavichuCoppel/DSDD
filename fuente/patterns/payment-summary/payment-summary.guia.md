# PaymentSummary

## Definición

El desglose de lo que se paga, en el carrito, en el checkout y en el detalle de un pedido de Mi cuenta. Es un pattern: una Card con
un ListItem por forma de pago y varias DescriptionList, con sus filas, dentro de sus slots. No tiene tokens propios: cada pieza se pinta
con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En el resumen del carrito y del checkout, antes de pagar: subtotal, descuentos, envío y total.
- En el detalle de un pedido ya pagado: con qué se pagó, cuánto y, a crédito, el pago inicial, lo financiado y los abonos.
- Cuando la persona tiene que comprobar de dónde sale el total antes de confirmar o para reclamar.

## Cuándo no usarlo

- Para la barra fija con el total y el botón «Pagar» al pie del carrito: es otra pieza (CDS-T89), que abre este resumen.
- Para la ficha con la que se paga en un banco o una tienda (código de barras, referencia, convenio): no resume lo que se paga, sirve
  para pagarlo en otro sitio.
- Para cotizar u ofrecer un seguro: es una composición de negocio de su producto, no un resumen de compra.
- Para comparar planes o formas de pago entre sí: eso es una Table.

## Anatomía

La Card (`container`) no se pulsa: es un resumen que se lee. En el `header`, el título si la pantalla no lo lleva ya. En el `body`, de
arriba abajo:

1. Las formas de pago, un ListItem por cada una, con su icono, «Forma de pago» o «Pago inicial» en la línea de contexto, el nombre y el
   importe al final.
2. El resumen de compra, una DescriptionList `sm` con las cifras alineadas al final: subtotal, descuento, envío, dinero electrónico y el
   total de contado destacado.
3. A crédito, tres listas más: «Detalle del crédito», que acaba en «Total de pago inicial» destacado; «Total a crédito», sola y
   destacada; y «Abonos», una fila por grupo de productos con el Price seguido del periodo.

Las listas no llevan raya entre filas (`config.divider` false): el total se distingue por ir en negrita y al final. La tabla de
composición, con la configuración de cada pieza, sale del JSON.

## Accesibilidad

- Cada DescriptionList se anuncia como lista y la nombra su título («Resumen de compra», «Detalle del crédito», «Abonos»). La de «Total a
  crédito» no lleva título: su única fila ya dice qué es.
- Cada fila se lee como un solo dato, término y valor: «Descuento, menos 9,220 pesos». El total destacado no depende del color: va en
  negrita.
- Lo que resta lo dicen el signo y el nombre accesible del Price, no el color. «Gratis» es texto: se lee igual que se ve.
- El icono de cada forma de pago es decorativo: el nombre, en la misma fila, ya dice cuál es.
- Nada se pulsa dentro del resumen: el foco pasa de largo y Tab sigue con lo que haya después.

## Decisiones

- 07/12/2026 · **Composición y no componente** (CDS-T85). DescriptionList, Price, ListItem y Card ya tienen contrato: el desglose de pago
  es cómo se combinan. Lo fija la receta «Resumen de compra» de la DescriptionList
  (`fuente/componentes/description-list/description-list.guia.md:25-27`).
- 07/12/2026 · **Cubre 2 de las 5 piezas de producción** (decisión del responsable del DSDD, 07/12/2026). Entran el resumen del carrito
  (PaymentFloatDetail, sin su barra fija, que es CDS-T89) y el detalle del pago de Mi cuenta (PaymentDetail). Quedan fuera la ficha de
  pago en banco (CashPaymentDetail / CardPayment), que va a su propio ítem, y las dos de seguros (PaymentBreakdown Card e
  InsurancePriceDetail), que son composición de negocio del producto, como dice la norma de patterns.
- 07/12/2026 · **El crédito, en dos listas** (decisión del responsable del DSDD, 07/12/2026). Producción destaca en el mismo bloque «Total de pago
  inicial» y «Total a crédito», y la DescriptionList admite una fila destacada por lista
  (`fuente/componentes/description-list/description-list.guia.md:65`). «Detalle del crédito» acaba en el pago inicial, y «Total a
  crédito» va en su propia lista, también destacado.
- 07/12/2026 · **Sin color para «Gratis» ni para el descuento.** Producción pinta el envío gratis en verde y el descuento en rojo. Aquí
  el descuento lleva el menos del Price en el mismo color que las demás cifras
  (`fuente/componentes/price/price.guia.md:71-72`, `:113`), y «Gratis» es el valor en texto de su fila: la DescriptionList no resalta
  una fila solo con el color (`fuente/componentes/description-list/description-list.guia.md:49`).
- 07/12/2026 · **Los abonos van sin total** (0.1.1, decisión del responsable del DSDD, 07/12/2026). Cada abono es lo que se paga por un grupo de
  productos en cada periodo, y no se suman entre sí: producción los enseña sin total. La regla dice que cada lista lleva como mucho
  una fila destacada, su total, al final; en 0.1.0 decía que toda lista acaba en su total, y la de Abonos lo contradecía.
- 07/12/2026 · **Sin raya entre filas ni antes del total.** Producción pone una raya solo antes del total. El `config.divider` de la
  DescriptionList la pone entre todas las filas, y un Divider suelto dentro de la lista no es una fila (en web, un `<dl>` solo admite
  términos y valores). El total ya se distingue por la negrita y por ir el último.
- 07/12/2026 · **Sin fondo propio para el detalle del crédito.** Producción lo mete en una caja gris dentro del resumen. Aquí es una
  lista más del `body`, con su título: una superficie dentro de otra no añade información y obliga a medir el contraste dos veces.
- 07/12/2026 · **Las formas de pago, con ListItem.** Llevan icono, una línea de contexto y el nombre, que la fila de la DescriptionList
  no tiene. El importe va como texto al final de la fila (`data.trailingText`), con el mismo formato que el Price.
- 07/12/2026 · **Sin «Ver detalles de pago» plegable.** Lo que se pliega en el carrito es la barra fija de CDS-T89, que abre este
  resumen; dentro del resumen todo se ve.
