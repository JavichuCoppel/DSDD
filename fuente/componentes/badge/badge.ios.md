---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en badge.contrato.json y la guía en badge.guia.md.
component: badge
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: UIView propia con un UIStackView (UIImageView y UILabel)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: HStack con fondo RoundedRectangle, propio del DS
---

# Badge · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.icon` | Propiedad `icon: UIImage?` | Parámetro `icon: Image?` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `config.variant` | Propiedad `variant: DSBadgeVariant` | Parámetro `variant` |
| `config.appearance` | Propiedad `appearance: DSBadgeAppearance` (`.subtle`, `.plain`) | Parámetro `appearance` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- **Texto escalable:** Tipo dinámico, la etiqueta escala con el ajuste del sistema y el Badge crece a lo ancho, en una línea.

## Reglas de la plataforma

- Los colores salen de los tokens `badge.*`, como colores dinámicos que cambian con el tema: nunca un color suelto. Con `.plain`, de `badge.plain.*`, sin fondo.
- No usa `.badge()` de SwiftUI: ese es el contador de una fila de lista o de una pestaña, otro componente.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** texto (`.isStaticText`)

**VoiceOver**

- Lee la etiqueta como texto, sin pista: nunca como botón.
- No se agrupa con otros elementos por su cuenta: dentro de la tarjeta de producto, va en el grupo de la tarjeta y se lee el primero, «Producto X, Oferta» en el orden que fije la tarjeta.
- Si hay varios, VoiceOver lee cada uno: «Nuevo», «Exclusivo en línea».
- El icono está oculto para VoiceOver (`accessibilityHidden`): la etiqueta ya lo dice.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Básico

```
let oferta = DSBadge()
oferta.label = "Oferta"
oferta.variant = .promotion
oferta.accessibilityIdentifier = "product-badge-offer"
```

### SwiftUI · Básico

```
DSBadge("Oferta", variant: .promotion)
    .accessibilityIdentifier("product-badge-offer")

DSBadge("Domicilio favorito", icon: DSIcon.star, variant: .neutral)

DSBadge("Vendido por Coppel", icon: DSIcon.store, variant: .neutral, appearance: .plain)
```

### SwiftUI · Componente

```
struct DSBadge: View {
    let label: String
    var icon: Image? = nil
    var variant: DSBadgeVariant = .neutral
    var appearance: DSBadgeAppearance = .subtle

    var body: some View {
        // Sin caja: sin fondo, sin relleno lateral y con los colores de badge.plain.<variante>
        let plain = appearance == .plain
        HStack(spacing: DSTokens.badgeGap) {
            icon?.resizable().frame(width: DSTokens.badgeIconSize, height: DSTokens.badgeIconSize).foregroundStyle(plain ? variant.plainIcon : variant.icon).accessibilityHidden(true)
            Text(label).lineLimit(1).foregroundStyle(plain ? variant.plainText : variant.text)
        }
        .padding(.horizontal, plain ? DSTokens.badgePlainPaddingHorizontal : DSTokens.badgePaddingHorizontal)
        .padding(.vertical, DSTokens.badgePaddingVertical)
        .background(plain ? Color.clear : variant.bg, in: RoundedRectangle(cornerRadius: DSTokens.badgeRadius))
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(.isStaticText)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde los Ribbons de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | El estilo sin caja (`config.appearance` `plain`): icono del tono y texto del cuerpo, sin fondo ni relleno lateral |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
