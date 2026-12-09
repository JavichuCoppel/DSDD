---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en price.contrato.json y la guía en price.guia.md.
component: price
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia DSPriceView, un UIStackView con UILabel y el formato de FormatStyle
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia DSPrice, un HStack con Text y el formato de FormatStyle
---

# Price · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value: Int?` | Parámetro `value: Int?` |
| `data.maxValue` | Propiedad `maxValue: Int?` | Parámetro `maxValue: Int?` |
| `data.previousValue` | Propiedad `previousValue: Int?` | Parámetro `previousValue: Int?` |
| `data.discountPercent` | Propiedad `discountPercent: Int?` | Parámetro `discountPercent: Int?` |
| `config.variant` | Propiedad `variant: DSPriceVariant` (`.regular`, `.sale`, `.range`, `.pending`) | Parámetro `variant: DSPriceVariant` |
| `config.size` | Propiedad `size: DSPriceSize` (`.sm`, `.md`, `.lg`) | Parámetro `size: DSPriceSize` |
| `config.negative` | Propiedad `negative: Bool` | Parámetro `negative: Bool` |

## Solo en esta plataforma

- **El formato** sale de `IntegerFormatStyle<Int>.Currency(code: "MXN", locale: Locale(identifier: "es_MX"))` con `.precision(.fractionLength(0))`.
- **Las cifras llegan en pesos enteros**, y por eso los parámetros son `Int`. Un decimal es un error de datos y se detecta al convertir la respuesta del servicio: en depuración, `assert` falla; en producción se toma la parte entera (`NSDecimalRound` con `.down`), sin redondear, igual que en web.
- El formato se fija en es_MX aunque el teléfono esté en otro idioma: es el de Coppel, no el de la persona.
- Los importes nunca van en `Double`.

## Área táctil y texto

- No se pulsa: no tiene área táctil ni gesto.
- **Dynamic Type:** los estilos crecen con el tamaño de texto del sistema (`UIFontMetrics`). Si no caben en una línea, el precio de antes y el porcentaje pasan debajo: por confirmar con desarrollo si con `ViewThatFits` o con un `Layout` de flujo en SwiftUI, y con el eje del `UIStackView` en UIKit. Cada cifra va en una línea.

## Reglas de la plataforma

- Los colores y estilos salen de los tokens `price.*`; nunca un color del sistema ni Helvetica Neue.
- El tachado es `.strikethrough()` en SwiftUI y `NSAttributedString.Key.strikethroughStyle` en UIKit.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto (`.staticText`)

**VoiceOver**

- El Price es un solo elemento: `.accessibilityElement(children: .ignore)` con `.accessibilityLabel` en SwiftUI, e `isAccessibilityElement = true` con `accessibilityLabel` en UIKit.
- Lee «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento»; en `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar»; en `regular` con `negative`, «menos 500 pesos».
- En la tarjeta de producto, va detrás del nombre del producto en el orden de lectura.

## Código

> **Ejemplos de referencia, sin compilar.** Los estilos salen de los tokens (`price.size.md.typography` → `DSTypography.priceMd`).

### SwiftUI · Uso

```swift
DSPrice(value: 5000, variant: .sale, previousValue: 10000, discountPercent: 50)
    .accessibilityIdentifier("product-price")
```

### SwiftUI · Componente

```swift
private let mxn = IntegerFormatStyle<Int>.Currency(code: "MXN", locale: Locale(identifier: "es_MX")).precision(.fractionLength(0))
private let cifra = IntegerFormatStyle<Int>(locale: Locale(identifier: "es_MX"))

// Al convertir la respuesta del servicio: un precio con decimales es un error de datos
func precioEnPesos(_ importe: Decimal) -> Int {
    var entero = Decimal(), copia = importe
    NSDecimalRound(&entero, &copia, 0, .down)
    assert(entero == importe, "\(importe) no es un precio en pesos enteros")
    return NSDecimalNumber(decimal: entero).intValue
}

struct DSPrice: View {
    var value: Int?
    var variant: DSPriceVariant = .regular
    var size: DSPriceSize = .md
    var negative = false
    var maxValue: Int? = nil
    var previousValue: Int? = nil
    var discountPercent: Int? = nil

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: variant == .range ? DSTokens.priceRangeGap : DSTokens.priceGap) {
            if variant == .pending { Text("Precio por confirmar").font(size.pendingFont).foregroundStyle(DSTokens.pricePendingTextDefault) }
            else if let value { Text((negative && variant == .regular ? "-" : "") + value.formatted(mxn)).font(size.font).foregroundStyle(variant.color).lineLimit(1) }
            if variant == .range, let maxValue { Text("– \(maxValue.formatted(mxn))").font(size.font).foregroundStyle(variant.color).lineLimit(1) }
            if variant == .sale, let previousValue {
                Text(previousValue, format: mxn).font(size.previousFont).strikethrough().foregroundStyle(DSTokens.pricePreviousTextDefault).lineLimit(1)
                if let discountPercent { Text("-\(discountPercent)%").font(size.previousFont.weight(DSTokens.priceDiscountFontWeight)).foregroundStyle(DSTokens.priceDiscountTextDefault) }
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(dicho)
    }

    private var dicho: String {
        switch variant {
        case .pending: return "Precio por confirmar"
        case .sale: return "Antes \(previousValue?.formatted(cifra) ?? "") pesos, ahora \(value?.formatted(cifra) ?? "") pesos" + (discountPercent.map { ", \($0)% de descuento" } ?? "")
        case .range: return "Desde \(value?.formatted(cifra) ?? "") hasta \(maxValue?.formatted(cifra) ?? "") pesos"
        case .regular: return (negative ? "menos " : "") + "\(value?.formatted(cifra) ?? "") pesos"
        }
    }
}
```

### UIKit · Uso

```swift
let precio = DSPriceView(value: 5000, variant: .sale, previousValue: 10000, discountPercent: 50)
precio.accessibilityIdentifier = "product-price"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el .Price de la Card de iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | `config.negative`: importe que resta («-$500»), para la DescriptionList |
