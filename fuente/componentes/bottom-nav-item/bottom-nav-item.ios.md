---
# BORRADOR (16/11/2026). Lo propio de iOS; el contrato común está en bottom-nav-item.contrato.json y la guía en bottom-nav-item.guia.md.
component: bottom-nav-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: UITabBarItem del UITabBarController, con el DSCounterBadge como insignia
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: Tab de TabView, con el DSCounterBadge como insignia
---

# BottomNavItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `UITabBarItem` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value`, guardada en el `tag` del `UITabBarItem` (por confirmar) | Parámetro `value` del `Tab` |
| `data.icon` | `image` del `UITabBarItem` | Parámetro `icon` |
| `data.count` | `badgeValue`, con el texto que escribe el `DSCounterBadge` | `.badge(count)` |
| `data.label` | `title` del `UITabBarItem` | Parámetro `label` |
| `config.counterVariant` | Con `dot`, `badgeValue` vacío y la apariencia del punto (por confirmar) | Parámetro `counterVariant` |
| `state.selected` | El destino del `selectedIndex` de la barra | El `value` igual a la `selection` de la barra |
| `accessibility.label` | `accessibilityLabel` del `UITabBarItem` | `.accessibilityLabel` |
| `accessibility.countLabel` | `accessibilityValue` del `UITabBarItem` | `.accessibilityValue` |

## Área táctil y texto

- **Área táctil:** la columna entera del destino, con 44 × 44 pt como mínimo. La da la barra de pestañas del sistema.
- **Texto escalable:** la etiqueta no crece con el Tipo dinámico; con los tamaños de accesibilidad, mantener pulsado el destino enseña su `largeContentTitle` y su `largeContentImage`.

## Reglas de la plataforma

- Solo dentro de un `DSBottomNav`.
- El contador toma los colores y la fuente del `DSCounterBadge` (`counter-badge.*`) con `badgeBackgroundColor` y `badgeTextAttributes` de la apariencia del destino; nunca el rojo del sistema.
- El icono es el mismo en reposo y elegido: no se usa `selectedImage` con otro icono.
- El efecto al pulsar es el de la barra de pestañas del sistema; la píldora y su sombreado, los de `bottom-nav-item.*` (por confirmar en iOS 26, donde el sistema pinta su cápsula).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tab`. El sistema anuncia «pestaña», la posición y el estado, con `.isSelected` en el elegido.

**VoiceOver**

- Lee la etiqueta, «pestaña», «seleccionado» si lo está, «2 de 5» y, con contador, su `accessibility.countLabel`.
- El icono no se anuncia aparte.

## Código

### UIKit · Un destino con contador

```
let cuenta = UITabBarItem(title: "Mi cuenta", image: DSIcon.userProfile.image, tag: 3)
cuenta.accessibilityIdentifier = "app-bottom-nav-account"
cuenta.badgeValue = DSCounterBadge.texto(2)
cuenta.accessibilityValue = "2 avisos nuevos"
```

### SwiftUI · Un destino con contador

```
DSBottomNavItem(value: "account", icon: .userProfile, label: "Mi cuenta", count: 2, countLabel: "2 avisos nuevos") {
    CuentaView()
}
.accessibilityIdentifier("app-bottom-nav-account")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | Píldora del elegido en `surface.selected` e icono en azul (CDS-T76). Cambian los tokens, no el código |
