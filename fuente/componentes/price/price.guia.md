# Price

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Price de Web y el `.Price` de las tarjetas de Android e iOS de producción, que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Price enseña lo que cuesta un producto: el precio normal, la oferta con el precio de antes, un rango o un precio que aún no está
disponible. Siempre en pesos, sin centavos y con el formato de México («$10,000»), el mismo en todas las pantallas: quien lo usa le da la
cifra y el componente la escribe.

```ejemplo
sale discount: 5000 10000 50
```

El Price es solo la cifra. Los abonos («$199 semanales»), el precio a crédito o «Precio de contado» los compone la tarjeta o la ficha de
producto junto a él. Si dice un estado del producto («Oferta», «Nuevo»), es un Badge, que va aparte.

## Casos de uso

- **Tarjeta de producto** (ProductCard), en el listado y en el carrusel: el precio normal o la oferta, en `md`.
- **Ficha de producto**: el precio grande, en `lg`, con el precio de antes y el porcentaje si hay oferta.
- **Productos con tallas, colores o modelos** que no cuestan lo mismo: el rango, desde el más barato hasta el más caro, hasta que se elige uno.
- **Producto sin precio todavía**, como una preventa o un producto que se enseña antes de publicarse: «Precio por confirmar».
- **Carrito y resumen de compra**: el precio de cada producto, en `sm`.

Un Price por producto. Si hay varios en la pantalla, cada uno va junto al nombre de su producto, en el mismo orden de lectura.

## Cuándo usarlo

```ejemplo
regular: 10000
sale discount: 5000 10000 50
range: 1299 2499
pending: Precio por confirmar
```

- Para decir lo que cuesta un producto o un servicio, en pesos, junto a su nombre: en la tarjeta de producto, la ficha, el carrito o una talla.
- Con la cifra en pesos enteros, como número y sin formato: el componente escribe el signo de pesos y la coma de miles.
- sale solo con un precio de antes real y mayor que el actual; el porcentaje, solo si el producto lo trae.
- range cuando el precio cambia con algo que se elige después, como la talla, el color o el modelo.
- pending cuando el producto se enseña antes de tener precio.

## Cuándo no usarlo

- Con centavos: los precios de Coppel llegan en pesos enteros. Un decimal es un error de datos: el componente no lo redondea, enseña la parte entera y en desarrollo avisa del error.
- Con otro formato de moneda o de miles que el de México.
- Para los abonos («$199 semanales») ni el precio a crédito: los compone la tarjeta o la ficha de producto junto al Price.
- Para un total, un saldo o un importe de un pago: el Price dice lo que cuesta un producto.
- Con el color de la oferta para destacar un precio que no está rebajado.
- Con un precio de 0: si aún no hay precio, pending.

## Variantes y jerarquías

```ejemplo
regular: 10000
sale discount: 5000 10000 50
range: 1299 2499
pending: Precio por confirmar
```

Las variantes (`config.variant`) dicen qué precio es. La jerarquía la pone el tamaño (`config.size`): el precio actual es siempre lo más
destacado, y el precio de antes, el porcentaje y el texto de pendiente, lo secundario.

| Variante | Qué enseña | Cuándo |
|---|---|---|
| `regular` | El precio, en `price.regular.text`. | El precio normal. Por defecto. |
| `sale` | El precio de oferta, en `price.sale.text`, el precio de antes tachado y, si el producto lo trae, el porcentaje. | Cuando el producto está rebajado y hay un precio de antes real. |
| `range` | Desde el precio más bajo hasta el más alto: «$1,299 – $2,499». | Cuando el precio depende de algo que se elige después: la talla, el color, el modelo. |
| `pending` | «Precio por confirmar», en el color secundario y sin cifra. | Cuando el producto se enseña y todavía no tiene precio. |

**Importe que resta** (`config.negative`, solo en `regular`): un descuento o un abono aplicado en un resumen de compra o de crédito se
escribe con un menos pegado delante («-$500»), en el mismo color que los demás importes.

| Tamaño | Dónde |
|---|---|
| `sm` | Una lista densa, el carrito, el resumen de compra, una talla. |
| `md` | La tarjeta de producto. Por defecto. |
| `lg` | La ficha de producto. |

## Anatomía

```ejemplo
sale discount: 5000 10000 50
```

1. **Contenedor** (`container`): la línea del precio. Sus partes van una detrás de otra, separadas `price.gap` y alineadas por la base del texto; si no caben, pasan a la línea siguiente, sin partir ninguna cifra.
2. **Precio** (`price`): `data.value`, con `price.size.<tamaño>.typography` y el color de la variante (`price.<variante>.text`). Con `config.negative`, un menos pegado delante («-$500»). En `range`, el más bajo; en `pending`, el texto «Precio por confirmar», con `price.size.<tamaño>.pending-typography`.
3. **Precio más alto** (`max-price`): solo en `range`, `data.maxValue` detrás de un guion, separado `price.range-gap`, con el mismo estilo que el precio.
4. **Precio de antes** (`previous-price`): solo en `sale`, `data.previousValue`, tachado, con `price.size.<tamaño>.previous-typography` y `price.previous.text`.
5. **Descuento** (`discount`): solo en `sale` y si hay `data.discountPercent`, el porcentaje con un menos delante («-50%»), con `price.size.<tamaño>.previous-typography`, `price.discount.font-weight` y `price.discount.text`.

**Formato.** El de México, igual en las tres plataformas y sin propiedad para cambiarlo: el signo de pesos pegado a la cifra, la coma de
miles y sin decimales («$1,299», «$10,000»). Las cifras llegan en pesos enteros y el componente no redondea: un decimal es un error de
datos, y entonces enseña la parte entera y avisa en desarrollo. El porcentaje, sin espacio, como lo escribe el formato de México («50%»).

## Estados

El Price no tiene estados: no se pulsa ni cambia con la persona. Cambia cuando cambia el producto (otra talla, otra oferta), y eso lo
decide quien lo usa con `config.variant` y `data`.

| Situación | Qué pasa |
|---|---|
| Reposo | El único. No responde al cursor, al toque ni al teclado, y no recibe el foco. |
| `sale` sin `data.discountPercent` | Se enseñan el precio de oferta y el de antes, sin porcentaje. |
| `range` con los dos precios iguales | Es un precio normal: quien lo usa pasa a `regular`. |
| `regular` con `config.negative` | La cifra lleva un menos delante («-$500»), en el mismo color: resta. |

## Accesibilidad

- Rol `text`: se lee como texto, nunca como botón, en su sitio del orden de lectura, junto al nombre del producto.
- **El tachado no se anuncia:** un lector de pantalla lee «$5,000 $10,000» y no dice cuál es cuál. Por eso el Price tiene su propio nombre accesible, que sustituye a lo que se ve: «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento». Lo que se ve, el tachado incluido, se oculta al lector.
- **Las cifras se leen como moneda:** el nombre accesible dice «pesos» y no depende de cómo lea cada voz el signo «$», que algunas leen como «dólar». En `regular`, «10,000 pesos»; en `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar».
- **Un importe que resta no depende del color** (WCAG 1.4.1): lo dicen el signo menos, que se ve, y el nombre accesible, «menos 500 pesos». Va en el mismo color que los demás importes.
- El color de la oferta no es la única señal: el tachado, el precio de antes y el porcentaje dicen lo mismo, y el nombre accesible lo dice con palabras.
- Contraste, medido con la fórmula de WCAG 2.2 sobre `surface.raised`, `surface.background.default` y `surface.background.primary`: el precio de oferta, 7,61:1, 5,93:1 y 4,60:1 en Coppel Light, y 6,12:1, 7,84:1 y 6,12:1 en Coppel Dark; el precio de antes y el texto de pendiente, 8,86:1, 6,91:1 y 5,35:1 en Coppel Light, y 6,62:1, 8,49:1 y 6,62:1 en Coppel Dark. Todo cumple 4,5:1, también en `sm`.
- Producción usaba Poppins (SemiBold el precio y Regular el tachado) y el DSDD usa su propia familia con los mismos pesos: no se ha medido la tinta contra la del original, y queda en el informe.
- Comprobado con `validar.mjs` (cada color de texto sobre las dos superficies donde va un componente, en los dos temas) y con un cálculo aparte, con la misma fórmula, sobre `surface.background.primary`. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 15/11/2026 · Sale del Price de Web (`s4jXiV6cFryTCItSdkhxw1`, página `11:448`, `TypePrice=Discount/Regular`), del `.Price` de la Card de Android (`5825:2676`) y de iOS (`5364:10074`), con `PriceType=regular/discount/range/pending`, y de los precios de la ProductCard de Web. Se toman como inventario de casos: se pidió construir la mejor versión con los tokens actuales.
- 15/11/2026 · **Decisiones de negocio del responsable del DSDD:** nunca centavos, porque los precios de Coppel llegan en pesos enteros (no hay nada que redondear); el formato es el de México, con coma de miles, igual en todas partes, y el componente no deja cambiarlo; «pendiente» es un precio aún no disponible; el porcentaje de descuento es opcional; los abonos no son parte del Price.
- 15/11/2026 · Un componente en las tres plataformas, con cuatro variantes: las de las apps (`regular`, `discount`, `range`, `pending`). `discount` pasa a llamarse `sale`, la oferta, porque el descuento es una de sus partes (el porcentaje).
- 15/11/2026 · Quien lo usa da la cifra en número, y el componente la escribe. En producción cada pantalla escribía su texto («$12,499»), y nada impedía un formato distinto.
- 15/11/2026 · Un precio con decimales es un error de datos (responsable del DSDD: los precios llegan en pesos enteros). El componente no lo redondea, porque redondear inventaría un peso que no existe, ni lo esconde: enseña la parte entera, igual en las tres plataformas, y en desarrollo avisa del error (`console.error` en web; `require` en Android y `assert` en iOS), para que se corrija en el origen antes de publicar.
- 15/11/2026 · El precio de oferta va en rojo, como en producción, con un semántico nuevo, `text.promotion.deep` (`red.700` en Coppel Light y `red.300` en Coppel Dark), el texto de la familia de la promoción del Badge. El rojo de producción no llega a 4,5:1 sobre todas las superficies (#C7170C da 3,57:1 sobre `surface.background.primary`, y el #FF574D de la ProductCard de Web, 3,12:1 sobre blanco), y `red.600` se queda en 3,80:1 sobre `surface.background.default`. No se usa `text.states.error.deep`, que daría el mismo contraste: el Badge ya decidió que una oferta no es un error.
- 15/11/2026 · Orden visual: el precio actual primero y destacado, después el de antes y el porcentaje, como en las tres plataformas de producción. El nombre accesible va al revés, «antes… ahora…», porque es como se dice una rebaja.
- 15/11/2026 · Tres tamaños con estilos completos de la escala (`typography.subheader.2`, `typography.subheader.1` y `typography.header.3` para el precio; `typography.body.*` para lo secundario). Producción usaba 20 en las apps y 16 o 20 en web, y el tachado a 12 o a 14: ahora cada tamaño fija el estilo del precio y el del precio de antes, y no se mezclan.
- 15/11/2026 · El precio de antes va en `text.body.secondary`, en peso regular y tachado, y no en rojo: es lo que se dejó de cobrar.
- 15/11/2026 · El porcentaje es texto del color de la oferta, no un Badge: va en la línea del precio y lo dice todo con la cifra. «Oferta» como etiqueta del producto sigue siendo un Badge.
- 15/11/2026 · El rango usa un guion largo entre las dos cifras («$1,299 – $2,499»); producción usaba un guion corto, que se lee como un menos.
- 15/11/2026 · «Precio por confirmar» en lugar de «Pendiente de precio»: dice qué pasa con el precio y no suena a un error. Va en el color secundario y en el estilo de texto, no en el del precio, para que no parezca una cifra. En iOS producción lo pintaba en Helvetica Neue: va en la familia del DSDD.
- 16/11/2026 · El rango separa sus dos cifras con `price.range-gap`, como dice la anatomía; el código de las tres plataformas usaba `price.gap`, y se corrigió en la `v2.31.1`.
- 16/11/2026 · El precio queda en el estilo de la escala, en SmBd (decisión del responsable del DSDD): da el 88 % de la tinta del Poppins SemiBold de producción a la misma talla, como el título del Alert (89 %), y contrasta 16,65:1 el normal y 7,61:1 el de oferta.
- 20/11/2026 · **Importe que resta, `config.negative`** (decisión del responsable del DSDD, 20/11/2026, al construir la DescriptionList: «-$500» en el color normal del texto). Un booleano opcional del Price, solo en `regular`, con el menos pegado delante del signo de pesos y el nombre accesible «menos 500 pesos». No se da un número negativo en `data.value`: el precio sigue siendo una cifra en pesos enteros, y la resta es una forma de enseñarla. Lo usa la fila de importe de la DescriptionList (el descuento de un resumen de compra). Versión menor del contrato, 0.3.0.
- 16/11/2026 · Categoría `status`, «Estado» en el site, junto al Badge (decisión del responsable del sistema de diseño): no se abre un grupo del menú para un solo componente. Se propuso `data-visualization`; se revisará cuando lleguen la DescriptionList y la Table.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
