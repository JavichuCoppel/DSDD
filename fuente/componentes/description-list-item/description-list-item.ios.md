---
# BORRADOR (20/11/2026). Lo propio de iOS; el contrato común está en description-list-item.contrato.json y la guía en description-list-item.guia.md.
component: description-list-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Vista propia DSDescriptionListItemView, un UIStackView con dos UILabel y el DSPriceView, DSLink o DSIconButton del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: LabeledContent con el estilo DSDescriptionListStyle, y el DSPrice, DSLink o DSIconButton del DS
---

# DescriptionListItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `data.term` | Propiedad `term: String` | El `label` de `LabeledContent` |
| `data.value` | Propiedad `value: String?` | El `content` de `LabeledContent`, un `Text` |
| `data.amount` | Propiedad `amount: Int?`, que recibe el `DSPriceView` | Parámetro `amount: Int?`: el `content` es un `DSPrice` |
| `data.linkLabel` | Propiedad `linkLabel: String?` | Parámetro `linkLabel: String?` |
| `data.actionIcon` | Propiedad `actionIcon: DSIcon?` | Parámetro `actionIcon: DSIcon?` |
| `config.size` | El `size` de la lista | El `size` de la lista, por el entorno |
| `config.orientation` | El `orientation` de la lista | El `orientation` de la lista, por el entorno |
| `config.valueAlign` | El `valueAlign` de la lista | El `valueAlign` de la lista, por el entorno |
| `config.valueType` | Implícito: con `amount` es un importe | Implícito: con `amount` es un importe (por confirmar si se prefiere un parámetro) |
| `config.action` | Propiedad `action: DSDescriptionListAction` | Parámetro `action: DSDescriptionListAction` |
| `config.emphasized` | Propiedad `emphasized: Bool` | Parámetro `emphasized: Bool` |
| `config.negative` | Propiedad `negative: Bool`, que pasa a `negative` del `DSPriceView` | Parámetro `negative: Bool`, que pasa a `negative` del `DSPrice` |
| `accessibility.actionLabel` | `accessibilityLabel` del `DSIconButton` | Parámetro `actionLabel: String?`, el `accessibilityLabel` del `DSIconButton` |
| `events.onActionPress` | Cierre `onActionPress: (() -> Void)?` | Parámetro `onActionPress: (() -> Void)?` |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa es su Link o su IconButton, cada uno con el área de su componente.
- Área táctil del Link y del IconButton: 44 × 44 pt como mínimo cada uno.
- Una fila con acción mide al menos el alto de esa área, para que las áreas de dos filas vecinas no se pisen.
- **Dynamic Type:** el texto crece con el tamaño del sistema y la fila con él; el valor no se corta.

## Reglas de la plataforma

- **SwiftUI:** `LabeledContent(term) { … }` con `DSDescriptionListStyle`: en horizontal, el término y el valor en dos columnas iguales; en vertical, uno encima del otro. La acción va fuera de la `LabeledContent`, al final de la fila.
- `.accessibilityElement(children: .combine)` sobre la `LabeledContent` funde el término y el valor en un solo elemento de VoiceOver; la acción va fuera de ella y queda como elemento aparte.
- **El Link es `lg`**, el único tamaño del Link de las apps; su `accessibilityLabel` añade el término: «Cambiar dirección de entrega».

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila es texto, un solo elemento con el término y el valor (`.combine`); el Link lleva `.isLink` y el IconButton `.isButton`, cada uno como elemento propio.
- VoiceOver lee «Marca, Adidas»; el Price, con su nombre accesible («5,000 pesos»).

## Código

> **Ejemplos de referencia, sin compilar.**

### SwiftUI · Componente

```swift
struct DSDescriptionListItem: View {
    let term: String
    var value: String? = nil
    var amount: Int? = nil
    var action: DSDescriptionListAction = .none
    var linkLabel: String? = nil
    var actionIcon: DSIcon? = nil
    var actionLabel: String? = nil
    var emphasized = false
    var negative = false
    var onActionPress: (() -> Void)? = nil
    @Environment(\.descriptionListLayout) private var l

    var body: some View {
        HStack(alignment: .top, spacing: DSTokens.descriptionListItemColumnGap) {
            LabeledContent {
                if let amount {
                    HStack(alignment: .firstTextBaseline, spacing: DSTokens.priceGap) {
                        DSPrice(value: amount, size: emphasized ? .md : .sm, negative: negative)
                        if let value { Text(value).foregroundStyle(DSTokens.descriptionListItemValueTextDefault) }   // el periodo de un abono
                    }
                }
                else { Text(value ?? "").foregroundStyle(DSTokens.descriptionListItemValueTextDefault) }
            } label: {
                Text(term).foregroundStyle(emphasized ? DSTokens.descriptionListItemEmphasizedTextDefault : DSTokens.descriptionListItemTermTextDefault)
            }
            .fontWeight(emphasized ? DSTokens.descriptionListItemEmphasizedFontWeight : DSTokens.descriptionListItemFontWeight)
            .labeledContentStyle(DSDescriptionListStyle(orientation: l.orientation, valueAlign: l.valueAlign))
            .accessibilityElement(children: .combine)
            switch action {
            case .link: DSLink(linkLabel ?? "", size: .lg, action: { onActionPress?() })
                .accessibilityLabel("\(linkLabel ?? "") \(term.lowercased())")
            case .iconButton: DSIconButton(actionIcon!, label: actionLabel ?? "", style: .tertiaryNeutral, size: .sm, action: { onActionPress?() })
            case .none: EmptyView()
            }
        }
        .padding(.vertical, l.size.paddingVertical)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión |
