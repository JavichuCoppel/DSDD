---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en counter-badge.contrato.json y la guía en counter-badge.guia.md.
component: counter-badge
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia DSCounterBadgeView sobre el icono; en una UITabBar, badgeValue y badgeColor del UITabBarItem
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia con .overlay(alignment: .topTrailing); en un TabView y en una fila de List, el modificador .badge
---

# CounterBadge · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del ancla | `.accessibilityIdentifier` del ancla |
| `data.count` | Propiedad `count: Int` | Parámetro `count: Int` |
| `config.variant` | Propiedad `variant: DSCounterBadgeVariant` (`.number`, `.dot`) | Parámetro `variant: DSCounterBadgeVariant` |
| `config.placement` | Propiedad `placement: DSCounterBadgePlacement` (`.anchored`, `.inline`) | Parámetro `placement: DSCounterBadgePlacement` |
| `config.max` | Propiedad `max: Int = 99` | Parámetro `max: Int = 99` |
| `accessibility.label` | `accessibilityValue` del ancla | `.accessibilityValue` del ancla |

## Solo en esta plataforma

- **El nombre y la cifra van separados:** el ancla conserva su `accessibilityLabel` («Carrito») y la cifra va en `accessibilityValue` («3 productos»). VoiceOver los lee juntos, en ese orden, y así el valor se actualiza sin tocar el nombre.
- **En una barra de pestañas**, `UITabBarItem.badgeValue` y `.badge` de `TabView` ya los anuncia el sistema: el componente da el color (`badgeColor`) y el texto; el punto es un `badgeValue` vacío (por confirmar en la versión mínima de la app).
- **En línea** (`.inline`), un `HStack` con la etiqueta y la píldora, en `counter-badge.inline.*`. Es el contador del Tab, como en Android (ver tab.ios.md).
- **SwiftUI:** `.overlay(alignment: .topTrailing) { … }` sobre el icono, con `.offset` de los tokens `offset-x` y `offset-y`. `.badge` de SwiftUI no se usa fuera de `TabView` y `List`: no tiene colores propios.

## Área táctil y texto

- No se pulsa: no tiene área táctil ni gesto. Se pulsa el ancla, con su área.
- **Dynamic Type:** la cifra crece con el tamaño de texto del sistema (`UIFontMetrics`), en una línea, y la píldora a lo ancho.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `counter-badge.*`; nunca `.systemRed` ni un color suelto.
- Con `count` igual a 0, la vista se oculta (`isHidden = true`) y `accessibilityValue` vuelve a `nil`.
- Por encima de `max`, la cifra es el máximo con «+».

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: forma parte del ancla

**VoiceOver**

- Lee «Carrito, 3 productos, botón»: el nombre del ancla, su valor y su rasgo. La vista del CounterBadge lleva `isAccessibilityElement = false`.
- El plural sale de `String(localized:)` con un `.stringsdict` o de la concordancia automática (`^[\(count) producto](inflect: true)`).
- No anuncia los cambios: sin `UIAccessibility.post(notification: .announcement, …)`; lo anuncia la acción que lo provoca.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores salen de los tokens (`counter-badge.number.bg.default` →
> `DSTokens.counterBadgeNumberBgDefault`).

### SwiftUI · Uso

```swift
DSIconButton(icon: .cart, label: "Carrito", action: abrirCarrito)
    .dsCounterBadge(count: 3, accessibilityLabel: "3 productos")
    .accessibilityIdentifier("header-cart-count")
```

### SwiftUI · Componente

```swift
extension View {
    func dsCounterBadge(count: Int, accessibilityLabel: String, variant: DSCounterBadgeVariant = .number, max: Int = 99) -> some View {
        overlay(alignment: .topTrailing) {
            if count > 0 {
                DSCounterBadgeShape(texto: variant == .number ? (count > max ? "\(max)+" : "\(count)") : nil, variant: variant)
                    .accessibilityHidden(true)
            }
        }
        .accessibilityValue(count > 0 ? accessibilityLabel : "")
    }
}
```

### UIKit · Uso

```swift
let contador = DSCounterBadgeView(count: 3, variant: .number)
contador.attach(to: cartButton.imageView!)
cartButton.accessibilityValue = "3 productos"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el Badge de iOS de producción (`Size=Large` y `Size=Small`), con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | En línea detrás de una etiqueta (`config.placement` `inline`, propiedad `placement`), con la píldora neutra `counter-badge.inline.*`, para el Tab (CDS-T54) |
| 0.3.1 | 29/11/2026 | Beta | El contador en línea también va en el Tab de iOS, que es de marca desde ese día (decisión del responsable del DSDD, CDS-T72) |
