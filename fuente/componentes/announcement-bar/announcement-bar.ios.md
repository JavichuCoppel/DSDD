---
# BORRADOR (07/12/2026). Lo propio de iOS; el contrato común está en announcement-bar.contrato.json y la guía en announcement-bar.guia.md.
component: announcement-bar
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.1
    updated: 15/12/2026
    base: UIView propia a todo el ancho con un UIStackView centrado; con enlace, UIControl
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.1
    updated: 15/12/2026
    base: HStack centrado con el fondo del tono a todo el ancho; con enlace, dentro de un Button con un ButtonStyle propio
---

# AnnouncementBar · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `data.href` | No aplica: la navegación la hace la acción | No aplica: la navegación la hace `action` |
| `data.message` | Propiedad `message: String` | Parámetro `message: String` |
| `data.linkLabel` | Propiedad `linkLabel: String?` | Parámetro `linkLabel: String?` |
| `config.variant` | Propiedad `variant: AnnouncementBarVariant` | Parámetro `variant: AnnouncementBarVariant` |
| `accessibility.label` | No aplica: iOS no tiene regiones con nombre fuera de la web | No aplica |
| `events.onPress` | `addTarget(_:action:for: .touchUpInside)` | `action` del `Button` |

## Solo en esta plataforma

- **Debajo de la barra de navegación** (TopBar), como primer elemento del contenido que se desplaza: no se queda fijo con la barra.

## Área táctil y texto

- **Área táctil:** toda la franja, y nunca menos de 44 × 44 pt, el mínimo de las Human Interface Guidelines.
- **Dynamic Type:** la franja no tiene alto fijo y crece con el texto; el mensaje pasa a dos líneas antes de cortarse, y nunca se trunca.

## Reglas de la plataforma

- El fondo llega a los bordes de la pantalla (ignora los márgenes de la zona segura a los lados) y el texto se queda dentro de ella.
- Con enlace, un `ButtonStyle` propio pinta `bg.hover` al apuntar (puntero en iPad, `.hoverEffect`) y `bg.active` mientras se pulsa.
- El foco de teclado dibuja un borde por dentro con `announcement-bar.<tono>.focus-ring-inset` y `announcement-bar.focus-ring-width`.
- Los colores, el relleno, el alto mínimo y la tipografía salen de los tokens `announcement-bar.*`; nunca un valor suelto.

## Accesibilidad

- **Un solo elemento:** con enlace, `.accessibilityElement(children: .combine)` y el rasgo `.isLink`, que VoiceOver lee como «enlace».
- **Emoji:** `accessibilityLabel` es el mensaje sin emojis, seguido de la etiqueta; el texto visible conserva el emoji.
- Sin enlace, el mensaje es un texto estático (`.isStaticText`).

## Código

### SwiftUI · Con enlace

```swift
AnnouncementBar(
    message: "Quiero todo para mi bebé 👶",
    linkLabel: "Ver artículos",
    variant: .brand
) { router.open(.bebes) }
.accessibilityIdentifier("cintillo-bebe")
```

### UIKit · Con enlace

```swift
let bar = AnnouncementBarView(message: "Quiero todo para mi bebé 👶", linkLabel: "Ver artículos", variant: .brand)
bar.accessibilityIdentifier = "cintillo-bebe"
bar.addTarget(self, action: #selector(abrirBebes), for: .touchUpInside)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 07/12/2026 | Beta | Primera versión, desde el inventario del Cintillo de Android e iOS (CDS-T103) |
| 0.1.1 | 15/12/2026 | Beta | Subtítulos de «Código» con mayúscula, como los de las demás guías: el site juntaba «Con enlace» de web y «con enlace» de las apps en dos secciones con el mismo id |
