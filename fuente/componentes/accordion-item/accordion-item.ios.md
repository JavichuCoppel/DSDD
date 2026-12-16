---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en accordion-item.contrato.json y la guía en accordion-item.guia.md.
component: accordion-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DSAccordionItemView propia del DS, con un UIControl de cabecera y la vista del panel
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DisclosureGroup con un DisclosureGroupStyle del DS
---

# AccordionItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.title` | Propiedad `title` | Parámetro `title`, la etiqueta del `DisclosureGroup` |
| `config.size` | Lo pasa la `DSAccordionView` | Lo pasa el `DSAccordion` |
| `state.open` | Lo calcula la `DSAccordionView` | `isExpanded` del `DisclosureGroup`, calculado por el `DSAccordion` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |

## Área táctil y texto

- **Área táctil:** la cabecera entera, de lado a lado, y nunca menos de 44 × 44 pt.
- **Dynamic Type:** el título crece hacia abajo; el icono se queda arriba.

## Reglas de la plataforma

- La cabecera es el botón; el icono `chevron-down` gira media vuelta con la sección abierta, en `accordion-item.transition-duration`, salvo con «Reducir movimiento».
- El sombreado de pulsado es el fondo de la cabecera, con `accordion-item.header.bg.active`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** rasgos `.button` y `.header` en la cabecera

**VoiceOver**

- En SwiftUI, `DisclosureGroup` anuncia el estado solo («contraído», «expandido»). En UIKit, `accessibilityValue` lleva el estado y `accessibilityLabel`, el título.
- El icono no es elemento de accesibilidad.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### UIKit · Componente

```swift
final class DSAccordionItemView: UIView {
    let cabecera = UIControl()
    var abierta = false { didSet { cabecera.accessibilityValue = abierta ? "Expandido" : "Contraído" } }

    func configurar(title: String) {
        cabecera.isAccessibilityElement = true
        cabecera.accessibilityLabel = title
        cabecera.accessibilityTraits = [.button, .header]
    }
}
```

### SwiftUI · Componente

```swift
struct DSAccordionItem<Content: View>: View {
    let value: String
    let title: String
    @ViewBuilder var content: Content
    @Environment(\.dsAccordion) private var accordion
    @Environment(\.isEnabled) private var isEnabled

    var body: some View {
        DisclosureGroup(isExpanded: accordion.abierta(value)) {
            content.foregroundStyle(isEnabled ? DsTokens.accordionItemPanelTextDefault : DsTokens.accordionItemPanelTextDisabled)
        } label: {
            DSText(title).font(.dsAccordionTitle).accessibilityAddTraits(.isHeader)
        }
        .disclosureGroupStyle(DSAccordionItemStyle())
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto del panel, en su token `accordion-item.panel.text`: más claro que el título, y en gris al deshabilitar (CDS-T76) |
