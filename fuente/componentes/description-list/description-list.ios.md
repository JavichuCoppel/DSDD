---
# BORRADOR (20/11/2026). Lo propio de iOS; el contrato común está en description-list.contrato.json y la guía en description-list.guia.md.
component: description-list
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Vista propia DSDescriptionListView, un UIStackView vertical con las filas y el DSDividerView del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: VStack propia con una LabeledContent por fila y un LabeledContentStyle del DS, con los tokens del DS
---

# DescriptionList · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `data.title` | Propiedad `title: String?`, un `UILabel` con el rasgo `.header` | Parámetro `title: String?`, un `Text` con `.accessibilityAddTraits(.isHeader)` |
| `config.size` | Propiedad `size: DSDescriptionListSize` | Parámetro `size: DSDescriptionListSize` |
| `config.orientation` | Propiedad `orientation: DSDescriptionListOrientation` | Parámetro `orientation: DSDescriptionListOrientation` |
| `config.valueAlign` | Propiedad `valueAlign: DSDescriptionListValueAlign` | Parámetro `valueAlign: DSDescriptionListValueAlign` |
| `config.divider` | Propiedad `divider: Bool`: un `DSDividerView` subtle entre dos filas | Parámetro `divider: Bool`: un `DSDivider` subtle entre dos filas |

## Solo en esta plataforma

- **No es una `List` ni un `Form`:** con ellos iOS pinta su fondo agrupado, sus márgenes y su separador. La DescriptionList va dentro
  de la pantalla que se desplaza, con los tokens del DS, y su separador es el Divider.
- El estilo `DSDescriptionListStyle` (un `LabeledContentStyle`) coloca el término y el valor según `orientation` y `valueAlign`.

## Reglas de la plataforma

- **SwiftUI:** una `VStack(spacing: 0)` con el título y una `LabeledContent` por fila, con `.labeledContentStyle(DSDescriptionListStyle(...))`, y un `DSDivider(.subtle)` entre dos.
- **UIKit:** `DSDescriptionListView`, un `UIStackView` vertical con una `DSDescriptionListItemView` por dato y un `DSDividerView` entre dos.
- La lista pasa `size`, `orientation` y `valueAlign` a todas sus filas.
- El texto sigue Dynamic Type; con los tamaños de accesibilidad, la lista pasa sola a vertical, como hace `LabeledContent` (por confirmar con desarrollo).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** lista: en UIKit, `accessibilityContainerType = .list` en `DSDescriptionListView`; en SwiftUI, la `VStack` con `.accessibilityElement(children: .contain)` (SwiftUI no tiene un tipo de contenedor de lista fuera de `List`: por confirmar con desarrollo si basta). El título lleva el rasgo de encabezado.
- VoiceOver lee cada fila como un solo elemento, término y valor («Marca, Adidas»); el Link o el IconButton de la fila, aparte.
- Sin título, la lista la nombra el encabezado de la sección en que va.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`description-list-item.term.text.default` → `DSTokens.descriptionListItemTermTextDefault`).

### SwiftUI · Uso

```swift
DSDescriptionList(title: "Resumen de compra", size: .sm, valueAlign: .end) {
    DSDescriptionListItem(term: "Subtotal", amount: 5300)
    DSDescriptionListItem(term: "Descuento", amount: 500, negative: true)
    DSDescriptionListItem(term: "Envío", value: "Gratis")
    DSDescriptionListItem(term: "Total", amount: 4800, emphasized: true)
}
.accessibilityIdentifier("checkout-summary")
```

### SwiftUI · Componente

```swift
struct DSDescriptionList<Content: View>: View {
    var title: String? = nil
    var size: DSDescriptionListSize = .md
    var orientation: DSDescriptionListOrientation = .horizontal
    var valueAlign: DSDescriptionListValueAlign = .start
    var divider = true
    @ViewBuilder var content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: DSTokens.descriptionListGap) {
            if let title {
                Text(title).font(DSTypography.descriptionListTitle).foregroundStyle(DSTokens.descriptionListTitleTextDefault)
                    .accessibilityAddTraits(.isHeader)
            }
            Group(subviews: content) { filas in
                VStack(spacing: 0) {
                    ForEach(filas.indices, id: \.self) { i in
                        filas[i].environment(\.descriptionListLayout, .init(size: size, orientation: orientation, valueAlign: valueAlign))
                        if divider && i < filas.count - 1 { DSDivider(.subtle) }
                    }
                }
                .accessibilityElement(children: .contain)
            }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario de la «Table» de iOS de producción |
