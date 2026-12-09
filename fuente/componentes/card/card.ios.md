---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en card.contrato.json y la guía en card.guia.md.
component: card
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia con un UIStackView vertical para los tres huecos, y UIControl si se pulsa
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: VStack con fondo y borde de RoundedRectangle, propio del DS, dentro de un Button con un ButtonStyle propio si se pulsa
---

# Card · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `config.variant` | Propiedad `variant: CardVariant` | Parámetro `variant: CardVariant` |
| `config.padding` | Propiedad `padding: CardPadding` | Parámetro `padding: CardPadding` |
| `config.pressable` | `DSCardControl`, subclase de `UIControl` | Hay `action`: la tarjeta va dentro de un `Button` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel(_:)` |
| `events.onPress` | `addTarget(_:action:for: .touchUpInside)` | `action` del `Button` |

## Área táctil y texto

- **Área táctil:** toda la tarjeta, y nunca menos de 44 × 44 pt, el mínimo de las Human Interface Guidelines.
- **Dynamic Type:** la tarjeta no tiene alto fijo y crece con el texto.

## Reglas de la plataforma

- Los tres huecos son tres `@ViewBuilder`, `header`, `content` y `actions`, en un `VStack` con `spacing` de `card.gap.<relleno>` (en UIKit, tres vistas en un `UIStackView`).
- Los colores, el radio, el relleno y la sombra salen de los tokens `card.*`; nunca un valor suelto.
- La tarjeta que se pulsa usa un `ButtonStyle` propio: el borde cambia a `card.outline.border.active` con `configuration.isPressed`, sin atenuar el contenido. Sin `action`, no es un botón.
- En iPad con puntero, `.hoverEffect` no se usa: el cursor cambia el borde a `card.outline.border.hover` con `.onHover`.
- **Una lista de filas ListItem en el cuerpo va a sangre** con `.cardBleed()`: `.padding(.horizontal, -relleno)`, con el `card.padding.<relleno>` que `DSCard` pone en el entorno (`\.cardPadding`). En UIKit, la vista de la lista se ancla a los bordes de la tarjeta y no a sus márgenes. Cada `DsListItem` lleva el `size` igual al de la tarjeta. Nada más del cuerpo va a sangre.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `.isButton` con `action`; sin él, un contenedor (`.accessibilityElement(children: .contain)`)

**VoiceOver**

- Con `action`, lee la tarjeta como un botón con su título y su contenido (`.accessibilityElement(children: .combine)`).
- Sin `action`, recorre el contenido en orden y se para en las acciones.
- Deshabilitada, «atenuado».

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres salen de los tokens (`card.outline.border.default` → `DSTokens.cardOutlineBorderDefault`).

### SwiftUI · Uso

```swift
DSCard {
    Text("Método de pago").font(DSTypography.subheader2)
} content: {
    Text("Tarjeta Coppel terminada en 4521")
} actions: {
    DSButton("Cambiar", variant: .secondary) { cambiar() }
}

DSCard(action: { abrirPedido(4521) }) { Text("Pedido 4521") } content: { Text("Llega el jueves 20 de noviembre") }
    .accessibilityIdentifier("order-card")

DSCard {
    Text("Ayuda con tu pedido").font(DSTypography.subheader2)
} content: {
    Text("Ten a la mano tu número de pedido")
    VStack(spacing: 0) {
        DsListItem(label: "Escribir por WhatsApp", description: "800 000 0000", size: .md, leading: .icon, leadingIcon: .whatsapp, trailing: .chevron) { abrirWhatsApp() }
    }
    .cardBleed()
} actions: { EmptyView() }
```

### SwiftUI · Componente

```swift
struct DSCard<Header: View, Content: View, Actions: View>: View {
    var variant: CardVariant = .outline
    var padding: CardPadding = .md
    var action: (() -> Void)? = nil
    @ViewBuilder var header: Header
    @ViewBuilder var content: Content
    @ViewBuilder var actions: Actions

    var body: some View {
        if let action {
            Button(action: action) { cuerpo(conAcciones: false) }.buttonStyle(DSCardButtonStyle())
                .accessibilityElement(children: .combine)
        } else {
            cuerpo(conAcciones: true).accessibilityElement(children: .contain)
        }
    }

    private func cuerpo(conAcciones: Bool) -> some View {
        VStack(alignment: .leading, spacing: padding.separacion) { header; content; if conAcciones { actions } }
            .padding(padding.relleno)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: DSTokens.cardRadius).fill(DSTokens.cardOutlineBgDefault))
            .overlay(variant == .outline ? RoundedRectangle(cornerRadius: DSTokens.cardRadius).stroke(DSTokens.cardOutlineBorderDefault, lineWidth: DSTokens.cardBorderWidth) : nil)
            .shadow(variant == .elevated ? DSTokens.cardElevatedShadow : .none)
            .environment(\.cardPadding, padding.relleno)
    }
}

/// El relleno de la tarjeta que contiene a la vista: lo pone DSCard.
private struct CardPaddingKey: EnvironmentKey { static let defaultValue: CGFloat = 0 }
extension EnvironmentValues {
    var cardPadding: CGFloat { get { self[CardPaddingKey.self] } set { self[CardPaddingKey.self] = newValue } }
}

/// Una lista de filas ListItem a sangre: se sale del relleno de la tarjeta por los dos lados.
private struct CardBleed: ViewModifier {
    @Environment(\.cardPadding) private var relleno
    func body(content: Content) -> some View { content.padding(.horizontal, -relleno) }
}
extension View { func cardBleed() -> some View { modifier(CardBleed()) } }
```

### UIKit · Uso

```swift
let tarjeta = DSCardControl(variant: .outline, padding: .md)
tarjeta.header = etiquetaTitulo
tarjeta.content = vistaEntrega
tarjeta.addTarget(self, action: #selector(abrirPedido), for: .touchUpInside)
tarjeta.accessibilityIdentifier = "order-card"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Una lista de filas ListItem en el cuerpo va a sangre, con el tamaño de fila igual al relleno (CDS-T111) |
