---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en price.contrato.json y la guía en price.guia.md.
component: price
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia DsPriceView, un LinearLayout con TextView y el formato de NumberFormat
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Composable propio DsPrice, un FlowRow con Text y el formato de NumberFormat
---

# Price · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.value` | Atributo `app:value` y `setValue(Long)` | Parámetro `value: Long?` |
| `data.maxValue` | `app:maxValue` | Parámetro `maxValue: Long?` |
| `data.previousValue` | `app:previousValue` | Parámetro `previousValue: Long?` |
| `data.discountPercent` | `app:discountPercent` | Parámetro `discountPercent: Int?` |
| `config.variant` | `app:priceVariant` (`regular`, `sale`, `range`, `pending`) | Parámetro `variant: PriceVariant` |
| `config.size` | `app:priceSize` (`sm`, `md`, `lg`) | Parámetro `size: PriceSize` |
| `config.negative` | `app:priceNegative` (booleano) | Parámetro `negative: Boolean` |

## Solo en esta plataforma

- **El formato** sale de `NumberFormat.getCurrencyInstance(Locale("es", "MX"))` con `maximumFractionDigits = 0`.
- **Las cifras llegan en pesos enteros**, y por eso los parámetros son `Long`. Un decimal es un error de datos y se detecta al convertir la respuesta del servicio: en depuración, `require` falla; en producción se toma la parte entera (`toLong()`), sin redondear, igual que en web.
- El formato se fija en es-MX aunque el teléfono esté en otro idioma: es el de Coppel, no el de la persona.
- Los importes nunca van en `Float` ni en `Double`.

## Área táctil y texto

- No se pulsa: no tiene área táctil ni `clickable`.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. Cada cifra va en una línea (`maxLines = 1`, `softWrap = false`); si no caben, el precio de antes y el porcentaje pasan a la línea siguiente del `FlowRow`.

## Reglas de la plataforma

- Los colores y estilos salen de los tokens `price.*`; nunca un color suelto.
- El tachado es `TextDecoration.LineThrough` en Compose y `Paint.STRIKE_THRU_TEXT_FLAG` en XML.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto

**TalkBack**

- El Price es un solo elemento: `Modifier.clearAndSetSemantics { contentDescription = … }` en Compose y `contentDescription` del `DsPriceView` con `importantForAccessibility` de sus `TextView` en `no` en XML.
- Lee «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento»; en `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar»; en `regular` con `negative`, «menos 500 pesos».
- Dentro de la tarjeta de producto, va en el grupo de la tarjeta (`mergeDescendants`), detrás del nombre del producto.

## Código

> **Ejemplos de referencia, sin compilar.** Los estilos salen de los tokens (`price.size.md.typography` → `DsTypography.PriceMd`).

### Jetpack Compose · Uso

```kotlin
DsPrice(value = 5000, variant = PriceVariant.Sale, previousValue = 10000, discountPercent = 50, modifier = Modifier.testTag("product-price"))
```

### Jetpack Compose · Componente

```kotlin
private val mxn = NumberFormat.getCurrencyInstance(Locale("es", "MX")).apply { maximumFractionDigits = 0 }
private val cifra = NumberFormat.getIntegerInstance(Locale("es", "MX"))

// Al convertir la respuesta del servicio: un precio con decimales es un error de datos
fun precioEnPesos(importe: BigDecimal): Long {
    if (BuildConfig.DEBUG) require(importe.stripTrailingZeros().scale() <= 0) { "$importe no es un precio en pesos enteros" }
    return importe.toLong()
}

@Composable
fun DsPrice(
    value: Long?,
    modifier: Modifier = Modifier,
    variant: PriceVariant = PriceVariant.Regular,
    size: PriceSize = PriceSize.Md,
    negative: Boolean = false,
    maxValue: Long? = null,
    previousValue: Long? = null,
    discountPercent: Int? = null,
) {
    val dicho = when (variant) {
        PriceVariant.Pending -> "Precio por confirmar"
        PriceVariant.Sale -> "Antes ${cifra.format(previousValue)} pesos, ahora ${cifra.format(value)} pesos" + (discountPercent?.let { ", $it% de descuento" } ?: "")
        PriceVariant.Range -> "Desde ${cifra.format(value)} hasta ${cifra.format(maxValue)} pesos"
        PriceVariant.Regular -> (if (negative) "menos " else "") + "${cifra.format(value)} pesos"
    }
    FlowRow(
        modifier = modifier.clearAndSetSemantics { contentDescription = dicho },
        horizontalArrangement = Arrangement.spacedBy(if (variant == PriceVariant.Range) DsTokens.PriceRangeGap else DsTokens.PriceGap),
    ) {
        if (variant == PriceVariant.Pending) Text("Precio por confirmar", style = size.pendingStyle, color = DsTokens.PricePendingTextDefault)
        else Text((if (negative && variant == PriceVariant.Regular) "-" else "") + mxn.format(value), style = size.style, color = variant.color, maxLines = 1)
        if (variant == PriceVariant.Range) Text("– ${mxn.format(maxValue)}", style = size.style, color = variant.color, maxLines = 1)
        if (variant == PriceVariant.Sale) {
            Text(mxn.format(previousValue), style = size.previousStyle.copy(textDecoration = TextDecoration.LineThrough), color = DsTokens.PricePreviousTextDefault, maxLines = 1)
            discountPercent?.let { Text("-$it%", style = size.previousStyle.copy(fontWeight = DsTokens.PriceDiscountFontWeight), color = DsTokens.PriceDiscountTextDefault) }
        }
    }
}
```

### XML · Uso

```xml
<mx.coppel.ds.DsPriceView
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:priceVariant="sale"
    app:value="5000"
    app:previousValue="10000"
    app:discountPercent="50" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el .Price de la Card de Android de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | `config.negative`: importe que resta («-$500»), para la DescriptionList |
