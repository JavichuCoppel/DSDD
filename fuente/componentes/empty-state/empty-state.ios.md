---
# BORRADOR (20/11/2026). Lo propio de iOS; el contrato común está en empty-state.contrato.json y la guía en empty-state.guia.md.
component: empty-state
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: UIContentUnavailableView con una UIContentUnavailableConfiguration del DS (iOS 17)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: ContentUnavailableView con label, description y actions del DS (iOS 17)
---

# EmptyState · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la vista | `.accessibilityIdentifier` |
| `data.illustration` | `image` de la configuración: el spot o el icono de la biblioteca | La imagen del `Label` de `label:` |
| `data.title` | `text` de la configuración | El texto del `Label` de `label:` |
| `data.description` | `secondaryText` de la configuración | `description:` |
| `data.primaryActionLabel` | `button` de la configuración: el título de un `UIButton.Configuration` primary | El primer `DsButton` de `actions:` |
| `data.secondaryActionLabel` | `secondaryButton` de la configuración, con la apariencia del Button secondary (por confirmar) | El segundo `DsButton` de `actions:` |
| `config.size` | `size` de `DsEmptyStateConfiguration`: `.sm` o `.lg`, que fija fuentes, medidas y la talla de los botones | Parámetro `size` de `DsEmptyState` |
| `accessibility.headingLevel` | Sin equivalente: iOS no tiene niveles de encabezado; el título lleva el rasgo `.header` | Sin equivalente: el título lleva `.accessibilityAddTraits(.isHeader)` |
| `events.onPrimaryActionPress` | `primaryAction` del botón | La acción del primer `DsButton` |
| `events.onSecondaryActionPress` | `primaryAction` del botón secundario | La acción del segundo `DsButton` |

## Solo en esta plataforma

- `ContentUnavailableView` ya centra el bloque, lo hace desplazable si no cabe y respeta las zonas seguras: el DS solo cambia sus fuentes, colores y medidas por los tokens.
- `ContentUnavailableView.search` (la búsqueda sin resultados del sistema) no se usa: su texto e icono son del sistema y no siguen la Guía de escritura ni la biblioteca del DSDD. Se usa el EmptyState con `spot / loupe`.
- Si las dos acciones no caben en una fila, se apilan a todo el ancho, con la principal arriba.

## Área táctil y texto

- La acción principal es un Button primary `md` en `lg` y `sm` en `sm`: su área de toque es la del Button, 44 × 44 pt como mínimo, aunque el botón se vea más pequeño.
- La acción secundaria es un Button secondary de la misma talla, con la misma área de toque que la principal.
- Los textos crecen con Dynamic Type y bajan las acciones con ellos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `empty-state.*`, y los de las acciones, de los del Button.
- El spot se entrega como dice Fundamentos › Spots, en PNG @2x y @3x de su tamaño de construcción (`empty-state.size.lg.illustration-size`), o como vector con «Preserve Vector Data»; el icono, como los demás iconos del DS. Cómo toman los colores del tema un PNG queda por confirmar con desarrollo.
- La ilustración no se anuncia: `.accessibilityHidden(true)`.

## Accesibilidad

- **Rol:** al aparecer tras un cambio (una búsqueda sin resultados), se anuncia con `AccessibilityNotification.Announcement` en SwiftUI o `UIAccessibility.post(notification: .announcement, …)` en UIKit, con el título: es el equivalente del `status` del contrato. Que `ContentUnavailableView` lo anuncie solo está por confirmar con VoiceOver.
- El título es un encabezado (`.isHeader`), para que el rotor de VoiceOver lo encuentre.
- El foco no se mueve al aparecer. Si la persona quitó lo último que había, el foco de VoiceOver va al título (`UIAccessibility.post(notification: .layoutChanged, argument: titulo)`).
- Las acciones son Button: se llega deslizando y se activan con doble toque.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Uso

```
var config = DsEmptyStateConfiguration(size: .lg)
config.image = UIImage(named: "spot-carrito")
config.text = "Tu carrito está vacío"
config.secondaryText = "Agrega productos y aquí los verás antes de pagar"
config.primaryButton(title: "Ver productos") { [weak self] in self?.irAProductos() }
let vacio = UIContentUnavailableView(configuration: config.uiConfiguration)
vacio.accessibilityIdentifier = "cart-empty-state"
```

### SwiftUI · Uso

```
DsEmptyState(size: .lg, illustration: Image("spot-error"), title: "No pudimos cargar tus pedidos",
             description: "Inténtalo de nuevo en unos minutos",
             primaryActionLabel: "Reintentar", onPrimaryActionPress: { modelo.cargarPedidos() })
    .accessibilityIdentifier("orders-empty-state")
```

### SwiftUI · Componente

```
struct DsEmptyState: View {
    var size: DsEmptyStateSize = .lg
    var illustration: Image? = nil
    let title: String
    var description: String? = nil
    var primaryActionLabel: String? = nil
    var onPrimaryActionPress: () -> Void = {}
    var secondaryActionLabel: String? = nil
    var onSecondaryActionPress: () -> Void = {}

    var body: some View {
        let t = EmptyStateTokens.size(size)   // empty-state.size.<talla>.*
        let talla: DsButtonSize = size == .lg ? .md : .sm
        ContentUnavailableView {
            VStack(spacing: t.illustrationGap) {
                if let illustration {
                    illustration.resizable().frame(width: t.illustrationSize, height: t.illustrationSize)
                        .foregroundStyle(EmptyStateTokens.illustrationIcon).accessibilityHidden(true)
                }
                Text(title).font(t.titleTypography).foregroundStyle(EmptyStateTokens.titleText)
                    .accessibilityAddTraits(.isHeader)
            }
        } description: {
            if let description {
                Text(description).font(t.descriptionTypography).foregroundStyle(EmptyStateTokens.descriptionText)
            }
        } actions: {
            if let primaryActionLabel {
                ViewThatFits {
                    HStack(spacing: t.actionGap) { botones(talla) }
                    VStack(spacing: t.actionGap) { botones(talla) }
                }
            }
        }
        .frame(maxWidth: t.maxWidth)
    }

    @ViewBuilder private func botones(_ talla: DsButtonSize) -> some View {
        DsButton(primaryActionLabel ?? "", variant: .primary, size: talla, action: onPrimaryActionPress)
        if let secondaryActionLabel {
            DsButton(secondaryActionLabel, variant: .secondary, size: talla, action: onSecondaryActionPress)
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario del Empty State de Web de producción |
