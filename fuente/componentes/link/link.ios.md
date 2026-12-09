---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en link.contrato.json y la guía en link.guia.md.
component: link
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIButton con UIButton.Configuration plain y título subrayado (iOS 15 o superior)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Link con un estilo propio del DS, o Button si el destino lo abre la app
---

# Link · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.href` | Destino que recibe la acción (propiedad `href` de la subclase del DS) | `destination` de `Link` |
| `data.startIcon` · `data.endIcon` | `configuration.image` con `imagePlacement = .leading` o `.trailing` | Imagen antes o después del texto |
| `data.label` | `configuration.attributedTitle`, con `.underlineStyle = .single` | Texto del `Link`, con `.underline()` |
| `config.size` | La subclase del DS lo traduce a la configuración | Parámetro del estilo |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `events.onPress` | Acción del botón (`addAction`), con el destino | `OpenURLAction` del entorno (`.environment(\.openURL, …)`), con el destino |

## Área táctil y texto

- Su área táctil, 44 × 44 pt como mínimo, la de las Human Interface Guidelines.
- El texto se ve más bajo que esa área: la subclase de UIKit amplía `contentEdgeInsets` y, en SwiftUI, `.frame(minHeight:)` con `.contentShape(Rectangle())`. El dibujo no crece.
- El texto sigue Tipo dinámico; si no cabe, pasa a la línea siguiente.
- Dos enlaces seguidos se apilan, uno por fila, para que sus áreas no se pisen.

## Reglas de la plataforma

- Los colores salen de los tokens `link.*`; nunca un color suelto, ni el `tint` del sistema.
- El pulsado lleva el color `link.text.active` mientras dura la pulsación, sin bajar la opacidad: el texto mantiene su contraste.
- Con teclado en iPad, el foco dibuja el anillo `link.focus-ring` alrededor del área táctil.
- Un enlace a una web abre Safari o un `SFSafariViewController`; uno a una pantalla de la app navega dentro de ella. Lo decide quien recibe `onPress`.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Interacción**

- Con VoiceOver: deslizar hasta el enlace y doble toque para activarlo.
- Con teclado en iPad (Acceso total con teclado): Tab hasta el enlace y Espacio para activarlo.
- Accesible con Control por botón.

**Lector de pantalla**

- VoiceOver anuncia el texto y «enlace» (rasgo `.link`). El rasgo `.button` que pone UIKit se sustituye por `.link`.
- Sin pista: el rasgo ya dice qué pasa.
- Deshabilitado se anuncia como «atenuado» (rasgo `.notEnabled`) y no lleva pista: explicar al lado por qué no se puede ir.
- Los iconos son decorativos: `accessibilityHidden(true)`.
- Si abre Safari u otra app, el texto lo dice («abre en Safari»).

**Propiedades de accesibilidad**

- Etiqueta de accesibilidad, si el texto no basta fuera de contexto.
- Rasgos `.link` y, deshabilitado, `.notEnabled`.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### SwiftUI · Uso

```swift
Link(destination: URL(string: "coppel://marcas")!) {
    HStack(spacing: DSTokens.Link.gap) {
        Text("Descubre todas las marcas").underline()
        Image(dsIcon: .chevronRight).accessibilityHidden(true)
    }
}
.linkStyle(.ds(size: .md))
.accessibilityIdentifier("home-brands-see-all")
```

### SwiftUI · Navegación propia

```swift
// El destino lo abre la app: el entorno recibe la URL y navega
.environment(\.openURL, OpenURLAction { destino in
    router.abrir(destino)
    return .handled
})
```

### UIKit · Uso

```swift
let enlace = DSLink(size: .md)
enlace.title = "Descubre todas las marcas"
enlace.endIcon = UIImage(dsIcon: .chevronRight)
enlace.href = URL(string: "coppel://marcas")
enlace.accessibilityIdentifier = "home-brands-see-all"
enlace.addAction(UIAction { _ in router.abrir(enlace.href) }, for: .touchUpInside)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Link de producción como inventario de casos: siempre subrayado, sin variantes y con `data.href` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
