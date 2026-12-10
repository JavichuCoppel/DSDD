# Price · iOS

**Versión del contrato:** 0.3.0 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en iOS:** beta · **Tecnologías:** UIKit, SwiftUI

## Propósito y alcance

Enseña lo que cuesta un producto, en pesos y sin centavos: el precio normal, la oferta con el precio de antes, un rango o un precio aún no disponible.

> **Borrador.** Propuesta de /dsdd sobre el Price de Web y el `.Price` de las tarjetas de Android e iOS de producción, que se toman como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Price enseña lo que cuesta un producto: el precio normal, la oferta con el precio de antes, un rango o un precio que aún no está disponible. Siempre en pesos, sin centavos y con el formato de México («$10,000»), el mismo en todas las pantallas: quien lo usa le da la cifra y el componente la escribe.

```ejemplo
sale discount: 5000 10000 50
```

El Price es solo la cifra. Los abonos («$199 semanales»), el precio a crédito o «Precio de contado» los compone la tarjeta o la ficha de producto junto a él. Si dice un estado del producto («Oferta», «Nuevo»), es un Badge, que va aparte.

Esta spec se genera desde `componentes/price/price.contrato.json`, `componentes/price/price.guia.md`, `componentes/price/price.ios.md`, `tokens/componentes/price.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Tarjeta de producto** (ProductCard), en el listado y en el carrusel: el precio normal o la oferta, en `md`.
- **Ficha de producto**: el precio grande, en `lg`, con el precio de antes y el porcentaje si hay oferta.
- **Productos con tallas, colores o modelos** que no cuestan lo mismo: el rango, desde el más barato hasta el más caro, hasta que se elige uno.
- **Producto sin precio todavía**, como una preventa o un producto que se enseña antes de publicarse: «Precio por confirmar».
- **Carrito y resumen de compra**: el precio de cada producto, en `sm`.

Un Price por producto. Si hay varios en la pantalla, cada uno va junto al nombre de su producto, en el mismo orden de lectura.

### Cuándo usarlo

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

### Cuándo no usarlo

- Con centavos: los precios de Coppel llegan en pesos enteros. Un decimal es un error de datos: el componente no lo redondea, enseña la parte entera y en desarrollo avisa del error.
- Con otro formato de moneda o de miles que el de México.
- Para los abonos («$199 semanales») ni el precio a crédito: los compone la tarjeta o la ficha de producto junto al Price.
- Para un total, un saldo o un importe de un pago: el Price dice lo que cuesta un producto.
- Con el color de la oferta para destacar un precio que no está rebajado.
- Con un precio de 0: si aún no hay precio, pending.

## Anatomía

```ejemplo
sale discount: 5000 10000 50
```

1. **Contenedor** (`container`): la línea del precio. Sus partes van una detrás de otra, separadas `price.gap` y alineadas por la base del texto; si no caben, pasan a la línea siguiente, sin partir ninguna cifra.
2. **Precio** (`price`): `data.value`, con `price.size.<tamaño>.typography` y el color de la variante (`price.<variante>.text`). Con `config.negative`, un menos pegado delante («-$500»). En `range`, el más bajo; en `pending`, el texto «Precio por confirmar», con `price.size.<tamaño>.pending-typography`.
3. **Precio más alto** (`max-price`): solo en `range`, `data.maxValue` detrás de un guion, separado `price.range-gap`, con el mismo estilo que el precio.
4. **Precio de antes** (`previous-price`): solo en `sale`, `data.previousValue`, tachado, con `price.size.<tamaño>.previous-typography` y `price.previous.text`.
5. **Descuento** (`discount`): solo en `sale` y si hay `data.discountPercent`, el porcentaje con un menos delante («-50%»), con `price.size.<tamaño>.previous-typography`, `price.discount.font-weight` y `price.discount.text`.

**Formato.** El de México, igual en las tres plataformas y sin propiedad para cambiarlo: el signo de pesos pegado a la cifra, la coma de miles y sin decimales («$1,299», «$10,000»). Las cifras llegan en pesos enteros y el componente no redondea: un decimal es un error de datos, y entonces enseña la parte entera y avisa en desarrollo. El porcentaje, sin espacio, como lo escribe el formato de México («50%»).

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La línea del precio: sus partes, una detrás de otra y alineadas por la base del texto. Si no caben, pasan a la línea siguiente sin partir una cifra. No se pulsa. |
| `price` | text | Siempre | No | El precio actual, destacado («$5,000»); en range, el más bajo, y en pending, el texto «Precio por confirmar». |
| `max-price` | text | Con `data.maxValue` | No | En range, el precio más alto, detrás de un guion y con el mismo estilo que el precio: «– $2,499». |
| `previous-price` | text | Con `data.previousValue` | No | En sale, el precio de antes, tachado, más pequeño y en el color secundario. |
| `discount` | text | Con `data.discountPercent` | No | En sale y si el producto lo trae, el descuento en porcentaje («-50%»), del color de la oferta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, product-price).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `value` | number | — | — | No | `price` | — | El precio actual, en pesos enteros; en range, el más bajo. El componente lo escribe con el formato de México («$10,000»): quien lo usa no le da formato. |
| `maxValue` | number | — | — | No | `max-price` | — | Solo en range: el precio más alto, en pesos enteros. Mayor que data.value. |
| `previousValue` | number | — | — | No | `previous-price` | — | Solo en sale: el precio de antes de la oferta, en pesos enteros. Mayor que data.value. |
| `discountPercent` | number | — | — | No | `discount` | — | Solo en sale, y opcional: el descuento en porcentaje, un entero entre 1 y 99, si el producto lo trae. El componente no lo calcula. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `regular` · `sale` · `range` · `pending` | `regular` | No | `container` | `price.regular.*` · `price.sale.*` · `price.range.*` · `price.pending.*` · `price.previous.*` · `price.discount.*` | Qué precio es: regular, el normal; sale, la oferta con el precio de antes; range, desde un precio hasta otro, cuando varía con la talla o el modelo; pending, todavía sin precio. |
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `price.size.*` | El tamaño, de los tokens price.size.\*: sm en una lista densa o el resumen del carrito, md en la tarjeta de producto y lg en la ficha de producto. |
| `negative` | boolean | — | `false` | No | `price` | — | Solo en regular: el importe resta, como un descuento o un abono aplicado en un resumen. Escribe un signo menos pegado delante de la cifra («-$500»), en el mismo color, y el nombre accesible dice «menos 500 pesos». |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `text` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `regular` | que esté `data.value` | error | Un precio normal necesita data.value. |
| `config.variant` = `sale` | que esté `data.value` | error | Una oferta necesita su precio actual, data.value. |
| `config.variant` = `sale` | que esté `data.previousValue` | error | Una oferta necesita el precio de antes, data.previousValue: sin él no es una oferta. |
| `config.variant` = `range` | que esté `data.value` | error | Un rango necesita su precio más bajo, data.value. |
| `config.variant` = `range` | que esté `data.maxValue` | error | Un rango necesita su precio más alto, data.maxValue. |
| `config.variant` = `pending` | que no esté `data.value` | warning | Un precio pendiente no enseña cifra: data.value se ignora. |
| `config.variant` = `sale` | que no esté `config.negative` | warning | config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente. |
| `config.variant` = `range` | que no esté `config.negative` | warning | config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente. |
| `config.variant` = `pending` | que no esté `config.negative` | warning | config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente. |

## Variantes y jerarquías

```ejemplo
regular: 10000
sale discount: 5000 10000 50
range: 1299 2499
pending: Precio por confirmar
```

Las variantes (`config.variant`) dicen qué precio es. La jerarquía la pone el tamaño (`config.size`): el precio actual es siempre lo más destacado, y el precio de antes, el porcentaje y el texto de pendiente, lo secundario.

| Variante | Qué enseña | Cuándo |
|---|---|---|
| `regular` | El precio, en `price.regular.text`. | El precio normal. Por defecto. |
| `sale` | El precio de oferta, en `price.sale.text`, el precio de antes tachado y, si el producto lo trae, el porcentaje. | Cuando el producto está rebajado y hay un precio de antes real. |
| `range` | Desde el precio más bajo hasta el más alto: «$1,299 – $2,499». | Cuando el precio depende de algo que se elige después: la talla, el color, el modelo. |
| `pending` | «Precio por confirmar», en el color secundario y sin cifra. | Cuando el producto se enseña y todavía no tiene precio. |

**Importe que resta** (`config.negative`, solo en `regular`): un descuento o un abono aplicado en un resumen de compra o de crédito se escribe con un menos pegado delante («-$500»), en el mismo color que los demás importes.

| Tamaño | Dónde |
|---|---|
| `sm` | Una lista densa, el carrito, el resumen de compra, una talla. |
| `md` | La tarjeta de producto. Por defecto. |
| `lg` | La ficha de producto. |

## Estados

El Price no tiene estados: no se pulsa ni cambia con la persona. Cambia cuando cambia el producto (otra talla, otra oferta), y eso lo decide quien lo usa con `config.variant` y `data`.

| Situación | Qué pasa |
|---|---|
| Reposo | El único. No responde al cursor, al toque ni al teclado, y no recibe el foco. |
| `sale` sin `data.discountPercent` | Se enseñan el precio de oferta y el de antes, sin porcentaje. |
| `range` con los dos precios iguales | Es un precio normal: quien lo usa pasa a `regular`. |
| `regular` con `config.negative` | La cifra lleva un menos delante («-$500»), en el mismo color: resta. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `price.regular.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | El precio. |
| `price.sale.text.default` | color | `text.promotion.deep` | #A1221A | #FF8E85 | El precio de oferta, en el rojo de la promoción: 4,5:1 sobre las tres superficies en los dos temas. |
| `price.range.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Los dos precios y el guion. |
| `price.pending.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | «Precio por confirmar», en el color secundario, para que no parezca una cifra. |
| `price.previous.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | El precio de antes, tachado. |
| `price.discount.text.default` | color | `text.promotion.deep` | #A1221A | #FF8E85 | El porcentaje, del color del precio de oferta. |
| `price.discount.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del porcentaje: 600, sobre el estilo del precio de antes. |
| `price.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre el precio, el precio de antes y el porcentaje. |
| `price.range-gap` | dimension | `spacing.4` | 4px | 4px | Separación a cada lado del guion del rango. |
| `price.size.sm.typography` | typography | `typography.subheader.2` | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | El precio en una lista densa o en el carrito. |
| `price.size.sm.previous-typography` | typography | `typography.body.sm` | Sharp Sans Disp No2 · 12px / 1.5 · 400 | Sharp Sans Disp No2 · 12px / 1.5 · 400 | El precio de antes y el porcentaje. |
| `price.size.sm.pending-typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | «Precio por confirmar». |
| `price.size.md.typography` | typography | `typography.subheader.1` | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | El precio en la tarjeta de producto. Por defecto. |
| `price.size.md.previous-typography` | typography | `typography.body.md` | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | El precio de antes y el porcentaje. |
| `price.size.md.pending-typography` | typography | `typography.body.lg` | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | «Precio por confirmar». |
| `price.size.lg.typography` | typography | `typography.header.3` | Sharp Sans Disp No2 · 24px / 1.3 · 600 | Sharp Sans Disp No2 · 24px / 1.3 · 600 | El precio en la ficha de producto. |
| `price.size.lg.previous-typography` | typography | `typography.body.lg` | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | El precio de antes y el porcentaje. |
| `price.size.lg.pending-typography` | typography | `typography.body.lg` | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | «Precio por confirmar». |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `text`: se lee como texto, nunca como botón, en su sitio del orden de lectura, junto al nombre del producto.
- **El tachado no se anuncia:** un lector de pantalla lee «$5,000 $10,000» y no dice cuál es cuál. Por eso el Price tiene su propio nombre accesible, que sustituye a lo que se ve: «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento». Lo que se ve, el tachado incluido, se oculta al lector.
- **Las cifras se leen como moneda:** el nombre accesible dice «pesos» y no depende de cómo lea cada voz el signo «$», que algunas leen como «dólar». En `regular`, «10,000 pesos»; en `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar».
- **Un importe que resta no depende del color** (WCAG 1.4.1): lo dicen el signo menos, que se ve, y el nombre accesible, «menos 500 pesos». Va en el mismo color que los demás importes.
- El color de la oferta no es la única señal: el tachado, el precio de antes y el porcentaje dicen lo mismo, y el nombre accesible lo dice con palabras.
- Contraste, medido con la fórmula de WCAG 2.2 sobre `surface.raised`, `surface.background.subtle` y `surface.background.primary`: el precio de oferta, 7,61:1, 5,93:1 y 4,60:1 en Coppel Light, y 6,12:1, 7,84:1 y 6,12:1 en Coppel Dark; el precio de antes y el texto de pendiente, 8,86:1, 6,91:1 y 5,35:1 en Coppel Light, y 6,62:1, 8,49:1 y 6,62:1 en Coppel Dark. Todo cumple 4,5:1, también en `sm`.
- Producción usaba Poppins (SemiBold el precio y Regular el tachado) y el DSDD usa su propia familia con los mismos pesos: no se ha medido la tinta contra la del original, y queda en el informe.
- Comprobado con `validar.mjs` (cada color de texto sobre las dos superficies donde va un componente, en los dos temas) y con un cálculo aparte, con la misma fórmula, sobre `surface.background.primary`. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En iOS

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto (`.staticText`)

**VoiceOver**

- El Price es un solo elemento: `.accessibilityElement(children: .ignore)` con `.accessibilityLabel` en SwiftUI, e `isAccessibilityElement = true` con `accessibilityLabel` en UIKit.
- Lee «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento»; en `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar»; en `regular` con `negative`, «menos 500 pesos».
- En la tarjeta de producto, va detrás del nombre del producto en el orden de lectura.

## Reglas: siempre y nunca

### Siempre

- Para decir lo que cuesta un producto o un servicio, en pesos, junto a su nombre: en la tarjeta de producto, la ficha, el carrito o una talla.
- Con la cifra en pesos enteros, como número y sin formato: el componente escribe el signo de pesos y la coma de miles.
- sale solo con un precio de antes real y mayor que el actual; el porcentaje, solo si el producto lo trae.
- range cuando el precio cambia con algo que se elige después, como la talla, el color o el modelo.
- pending cuando el producto se enseña antes de tener precio.

### Nunca

- Con centavos: los precios de Coppel llegan en pesos enteros. Un decimal es un error de datos: el componente no lo redondea, enseña la parte entera y en desarrollo avisa del error.
- Con otro formato de moneda o de miles que el de México.
- Para los abonos («$199 semanales») ni el precio a crédito: los compone la tarjeta o la ficha de producto junto al Price.
- Para un total, un saldo o un importe de un pago: el Price dice lo que cuesta un producto.
- Con el color de la oferta para destacar un precio que no está rebajado.
- Con un precio de 0: si aún no hay precio, pending.

## Implementación por plataforma

### iOS

Estado en iOS según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| UIKit | beta | 0.1.0 | 15/11/2026 | Vista propia DSPriceView, un UIStackView con UILabel y el formato de FormatStyle |
| SwiftUI | beta | 0.1.0 | 15/11/2026 | Vista propia DSPrice, un HStack con Text y el formato de FormatStyle |

#### Cómo se llama cada parte del contrato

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

#### Solo en esta plataforma

- **El formato** sale de `IntegerFormatStyle<Int>.Currency(code: "MXN", locale: Locale(identifier: "es_MX"))` con `.precision(.fractionLength(0))`.
- **Las cifras llegan en pesos enteros**, y por eso los parámetros son `Int`. Un decimal es un error de datos y se detecta al convertir la respuesta del servicio: en depuración, `assert` falla; en producción se toma la parte entera (`NSDecimalRound` con `.down`), sin redondear, igual que en web.
- El formato se fija en es_MX aunque el teléfono esté en otro idioma: es el de Coppel, no el de la persona.
- Los importes nunca van en `Double`.

#### Área táctil y texto

- No se pulsa: no tiene área táctil ni gesto.
- **Dynamic Type:** los estilos crecen con el tamaño de texto del sistema (`UIFontMetrics`). Si no caben en una línea, el precio de antes y el porcentaje pasan debajo: por confirmar con desarrollo si con `ViewThatFits` o con un `Layout` de flujo en SwiftUI, y con el eje del `UIStackView` en UIKit. Cada cifra va en una línea.

#### Reglas de la plataforma

- Los colores y estilos salen de los tokens `price.*`; nunca un color del sistema ni Helvetica Neue.
- El tachado es `.strikethrough()` en SwiftUI y `NSAttributedString.Key.strikethroughStyle` en UIKit.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los estilos salen de los tokens (`price.size.md.typography` → `DSTypography.priceMd`).

#### SwiftUI · Uso

```swift
DSPrice(value: 5000, variant: .sale, previousValue: 10000, discountPercent: 50)
    .accessibilityIdentifier("product-price")
```

#### SwiftUI · Componente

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

#### UIKit · Uso

```swift
let precio = DSPriceView(value: 5000, variant: .sale, previousValue: 10000, discountPercent: 50)
precio.accessibilityIdentifier = "product-price"
```

## Traducción a Figma

Component set `Price`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `regular` · `sale` · `range` · `pending` | `config.variant` |
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `negative` | variante | `false` · `true` | `config.negative` |
| `value` | texto | — | `data.value` |
| `showMaxValue` | booleano | — | `data.maxValue`: enseña `max-price` |
| `maxValue` | texto | — | `data.maxValue` |
| `showPreviousValue` | booleano | — | `data.previousValue`: enseña `previous-price` |
| `previousValue` | texto | — | `data.previousValue` |
| `showDiscount` | booleano | — | `data.discountPercent`: enseña `discount` |
| `discountPercent` | texto | — | `data.discountPercent` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `price`: 9 variables, una por token de «Tokens autorizados» salvo los 9 que son sombra o tipografía compuesta, que en Figma son estilos de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 15/11/2026 · Sale del Price de Web (`s4jXiV6cFryTCItSdkhxw1`, página `11:448`, `TypePrice=Discount/Regular`), del `.Price` de la Card de Android (`5825:2676`) y de iOS (`5364:10074`), con `PriceType=regular/discount/range/pending`, y de los precios de la ProductCard de Web. Se toman como inventario de casos: se pidió construir la mejor versión con los tokens actuales.
- 15/11/2026 · **Decisiones de negocio del responsable del DSDD:** nunca centavos, porque los precios de Coppel llegan en pesos enteros (no hay nada que redondear); el formato es el de México, con coma de miles, igual en todas partes, y el componente no deja cambiarlo; «pendiente» es un precio aún no disponible; el porcentaje de descuento es opcional; los abonos no son parte del Price.
- 15/11/2026 · Un componente en las tres plataformas, con cuatro variantes: las de las apps (`regular`, `discount`, `range`, `pending`). `discount` pasa a llamarse `sale`, la oferta, porque el descuento es una de sus partes (el porcentaje).
- 15/11/2026 · Quien lo usa da la cifra en número, y el componente la escribe. En producción cada pantalla escribía su texto («$12,499»), y nada impedía un formato distinto.
- 15/11/2026 · Un precio con decimales es un error de datos (responsable del DSDD: los precios llegan en pesos enteros). El componente no lo redondea, porque redondear inventaría un peso que no existe, ni lo esconde: enseña la parte entera, igual en las tres plataformas, y en desarrollo avisa del error (`console.error` en web; `require` en Android y `assert` en iOS), para que se corrija en el origen antes de publicar.
- 15/11/2026 · El precio de oferta va en rojo, como en producción, con un semántico nuevo, `text.promotion.deep` (`red.700` en Coppel Light y `red.300` en Coppel Dark), el texto de la familia de la promoción del Badge. El rojo de producción no llega a 4,5:1 sobre todas las superficies (#C7170C da 3,57:1 sobre `surface.background.primary`, y el #FF574D de la ProductCard de Web, 3,12:1 sobre blanco), y `red.600` se queda en 3,80:1 sobre `surface.background.subtle`. No se usa `text.states.error.deep`, que daría el mismo contraste: el Badge ya decidió que una oferta no es un error.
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

## Preguntas abiertas

- ¿Qué precio puede enseñarse como precio de antes (el de lista, el último cobrado) y desde cuántos días? Es regla de negocio, y quizá legal.
- ¿Se enseña el porcentaje siempre que el producto lo trae, o hay un mínimo (por ejemplo, desde el 5 %)?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el .Price de la Card de iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | `config.negative`: importe que resta («-$500»), para la DescriptionList |

## Contrato completo · JSON

Contenido íntegro de `componentes/price/price.contrato.json`, con SHA-1 `5fae3c24747031c50d7c3e7936d150b34e23c065`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "price",
  "name": "Price",
  "version": "0.3.0",
  "category": "status",
  "description": "Enseña lo que cuesta un producto, en pesos y sin centavos: el precio normal, la oferta con el precio de antes, un rango o un precio aún no disponible.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La línea del precio: sus partes, una detrás de otra y alineadas por la base del texto. Si no caben, pasan a la línea siguiente sin partir una cifra. No se pulsa."
    },
    {
      "name": "price",
      "kind": "text",
      "required": true,
      "description": "El precio actual, destacado («$5,000»); en range, el más bajo, y en pending, el texto «Precio por confirmar»."
    },
    {
      "name": "max-price",
      "kind": "text",
      "presentWhen": "data.maxValue",
      "description": "En range, el precio más alto, detrás de un guion y con el mismo estilo que el precio: «– $2,499»."
    },
    {
      "name": "previous-price",
      "kind": "text",
      "presentWhen": "data.previousValue",
      "description": "En sale, el precio de antes, tachado, más pequeño y en el color secundario."
    },
    {
      "name": "discount",
      "kind": "text",
      "presentWhen": "data.discountPercent",
      "description": "En sale y si el producto lo trae, el descuento en porcentaje («-50%»), del color de la oferta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, product-price)."
  },
  "data": [
    {
      "name": "value",
      "type": "number",
      "part": "price",
      "description": "El precio actual, en pesos enteros; en range, el más bajo. El componente lo escribe con el formato de México («$10,000»): quien lo usa no le da formato."
    },
    {
      "name": "maxValue",
      "type": "number",
      "part": "max-price",
      "description": "Solo en range: el precio más alto, en pesos enteros. Mayor que data.value."
    },
    {
      "name": "previousValue",
      "type": "number",
      "part": "previous-price",
      "description": "Solo en sale: el precio de antes de la oferta, en pesos enteros. Mayor que data.value."
    },
    {
      "name": "discountPercent",
      "type": "number",
      "part": "discount",
      "description": "Solo en sale, y opcional: el descuento en porcentaje, un entero entre 1 y 99, si el producto lo trae. El componente no lo calcula."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "regular",
        "sale",
        "range",
        "pending"
      ],
      "default": "regular",
      "part": "container",
      "tokens": [
        "price.regular.*",
        "price.sale.*",
        "price.range.*",
        "price.pending.*",
        "price.previous.*",
        "price.discount.*"
      ],
      "description": "Qué precio es: regular, el normal; sale, la oferta con el precio de antes; range, desde un precio hasta otro, cuando varía con la talla o el modelo; pending, todavía sin precio."
    },
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "price.size.*"
      ],
      "description": "El tamaño, de los tokens price.size.*: sm en una lista densa o el resumen del carrito, md en la tarjeta de producto y lg en la ficha de producto."
    },
    {
      "name": "negative",
      "type": "boolean",
      "default": false,
      "part": "price",
      "description": "Solo en regular: el importe resta, como un descuento o un abono aplicado en un resumen. Escribe un signo menos pegado delante de la cifra («-$500»), en el mismo color, y el nombre accesible dice «menos 500 pesos»."
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "text",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "config.variant": "regular"
      },
      "require": {
        "present": "data.value"
      },
      "severity": "error",
      "message": "Un precio normal necesita data.value."
    },
    {
      "when": {
        "config.variant": "sale"
      },
      "require": {
        "present": "data.value"
      },
      "severity": "error",
      "message": "Una oferta necesita su precio actual, data.value."
    },
    {
      "when": {
        "config.variant": "sale"
      },
      "require": {
        "present": "data.previousValue"
      },
      "severity": "error",
      "message": "Una oferta necesita el precio de antes, data.previousValue: sin él no es una oferta."
    },
    {
      "when": {
        "config.variant": "range"
      },
      "require": {
        "present": "data.value"
      },
      "severity": "error",
      "message": "Un rango necesita su precio más bajo, data.value."
    },
    {
      "when": {
        "config.variant": "range"
      },
      "require": {
        "present": "data.maxValue"
      },
      "severity": "error",
      "message": "Un rango necesita su precio más alto, data.maxValue."
    },
    {
      "when": {
        "config.variant": "pending"
      },
      "require": {
        "absent": "data.value"
      },
      "severity": "warning",
      "message": "Un precio pendiente no enseña cifra: data.value se ignora."
    },
    {
      "when": {
        "config.variant": "sale"
      },
      "require": {
        "absent": "config.negative"
      },
      "severity": "warning",
      "message": "config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente."
    },
    {
      "when": {
        "config.variant": "range"
      },
      "require": {
        "absent": "config.negative"
      },
      "severity": "warning",
      "message": "config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente."
    },
    {
      "when": {
        "config.variant": "pending"
      },
      "require": {
        "absent": "config.negative"
      },
      "severity": "warning",
      "message": "config.negative solo vale en regular: un importe que resta no es una oferta, un rango ni un precio pendiente."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para decir lo que cuesta un producto o un servicio, en pesos, junto a su nombre: en la tarjeta de producto, la ficha, el carrito o una talla.",
      "Con la cifra en pesos enteros, como número y sin formato: el componente escribe el signo de pesos y la coma de miles.",
      "sale solo con un precio de antes real y mayor que el actual; el porcentaje, solo si el producto lo trae.",
      "range cuando el precio cambia con algo que se elige después, como la talla, el color o el modelo.",
      "pending cuando el producto se enseña antes de tener precio."
    ],
    "never": [
      "Con centavos: los precios de Coppel llegan en pesos enteros. Un decimal es un error de datos: el componente no lo redondea, enseña la parte entera y en desarrollo avisa del error.",
      "Con otro formato de moneda o de miles que el de México.",
      "Para los abonos («$199 semanales») ni el precio a crédito: los compone la tarjeta o la ficha de producto junto al Price.",
      "Para un total, un saldo o un importe de un pago: el Price dice lo que cuesta un producto.",
      "Con el color de la oferta para destacar un precio que no está rebajado.",
      "Con un precio de 0: si aún no hay precio, pending."
    ]
  },
  "openQuestions": [
    "¿Qué precio puede enseñarse como precio de antes (el de lista, el último cobrado) y desde cuántos días? Es regla de negocio, y quizá legal.",
    "¿Se enseña el porcentaje siempre que el producto lo trae, o hay un mínimo (por ejemplo, desde el 5 %)?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/price/price.contrato.json` | `5fae3c24747031c50d7c3e7936d150b34e23c065` |
| `componentes/price/price.guia.md` | `c62c1d75efa138a348f9380bb633b2ded5d5093f` |
| `componentes/price/price.ios.md` | `a09908e0a2e5cd4a8f3b1556f9bf902bb1920867` |
| `tokens/componentes/price.tokens.json` | `a0efe037cdf5b5e93623a327ca8f8eb16dbc9b9a` |
