---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en image.contrato.json y la guía en image.guia.md.
component: image
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsImageView, sobre UIImageView
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsImage, sobre AsyncImage y sus fases
---

# Image · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.src` | Propiedad `src` de `DsImageView` (URL o nombre del recurso) | Parámetro `src` de `DsImage` (el `url` de `AsyncImage`) |
| `data.alt` | `accessibilityLabel` | Parámetro `alt`, que pasa a `.accessibilityLabel` |
| `config.aspectRatio` | Propiedad `aspectRatio`, con una restricción de alto igual al ancho por la proporción | Parámetro `aspectRatio`, con `.aspectRatio(_, contentMode: .fit)` en el marco |
| `config.fit` | `contentMode`: `.scaleAspectFill` o `.scaleAspectFit` | `.aspectRatio(contentMode:)` en la imagen: `.fill` o `.fit` |
| `config.decorative` | `isAccessibilityElement = false` | Parámetro `decorative`: `.accessibilityHidden(true)` |

## Estados

- **Cargando:** el marco pinta `image.placeholder.bg.default`: la fase `.empty` de `AsyncImage`, o el fondo de `DsImageView` mientras no hay `image`.
- **Cargada:** la fase `.success` entra con un fundido de `image.fade-duration` (`.transition(.opacity)`). Con `@Environment(\.accessibilityReduceMotion)` o `UIAccessibility.isReduceMotionEnabled`, sin fundido.
- **Sin imagen:** la fase `.failure`, o `src` vacío: el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`.

## Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor, y el alto, el que da la proporción. No se fija un `.frame` de alto.
- La imagen se recorta con las esquinas del marco (`.clipShape(RoundedRectangle(cornerRadius:))` con `image.radius`; en UIKit, `layer.cornerRadius` y `clipsToBounds`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** imagen (`.isImage`).

**VoiceOver**

- Lee `accessibilityLabel`, que es `data.alt`, con el rasgo `.isImage`. Con `decorative`, `.accessibilityHidden(true)` en SwiftUI e `isAccessibilityElement = false` en UIKit, y VoiceOver la salta.
- Sin imagen, el marco conserva la misma etiqueta y el icono de respaldo va oculto: se anuncia una vez.
- No recibe el foco. Si se pulsa, el botón o la celda que la contiene es la que se pulsa y se nombra.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores salen de los tokens (`image.placeholder.bg.default` →
> `DsColor.imagePlaceholderBgDefault`). Cada ficha enseña solo los de su tecnología.

### SwiftUI · Uso

```swift
DsImage(src: producto.foto, alt: producto.nombre, aspectRatio: .square, fit: .contain)
    .accessibilityIdentifier("plp-card-image")
```

### SwiftUI · Componente

```swift
struct DsImage: View {
    var src: URL?
    var alt: String?
    var aspectRatio: DsImageAspectRatio = .square
    var fit: DsImageFit = .cover
    var decorative = false
    @Environment(\.accessibilityReduceMotion) private var reducirMovimiento

    var body: some View {
        Rectangle()
            .fill(DsColor.imagePlaceholderBgDefault)
            .aspectRatio(aspectRatio.ratio, contentMode: .fit)
            .overlay {
                AsyncImage(url: src, transaction: Transaction(animation: reducirMovimiento ? nil : DsMotion.curva(DsTokens.imageFadeEasing, duracion: DsTokens.imageFadeDuration))) { fase in
                    switch fase {
                    case .success(let imagen):
                        imagen.resizable().aspectRatio(contentMode: fit == .cover ? .fill : .fit).transition(.opacity)
                    case .failure:
                        DsIcon(.image).foregroundStyle(DsColor.imagePlaceholderIconDefault).accessibilityHidden(true)
                    default:
                        Color.clear
                    }
                }
            }
            .clipShape(RoundedRectangle(cornerRadius: DsTokens.imageRadius))
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(alt ?? "")
            .accessibilityAddTraits(.isImage)
            .accessibilityHidden(decorative)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
