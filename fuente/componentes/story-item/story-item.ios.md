---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de iOS; el contrato común está en story-item.contrato.json y la guía en story-item.guia.md.
component: story-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: UICollectionViewCell propia, DsStoryItemCell (UIImageView circular con el anillo en un CAShapeLayer y un UILabel), por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: Button con VStack, AsyncImage recortada en Circle, el anillo con strokeBorder y el DsBadge, por confirmar con desarrollo
---

# StoryItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la celda | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.image` | Propiedad `imageURL`, cargada en el `UIImageView` | Parámetro `image`, en una `AsyncImage` con `.clipShape(Circle())` |
| `data.badge` | Propiedad `badgeText`, que pinta un `DsBadgeView` `promotion` | Parámetro `badge`, que pinta un `DsBadge` `promotion` |
| `data.label` | Texto del `UILabel` de la etiqueta | Parámetro `label` |
| `state.viewed` | Propiedad `isViewed`: cambia el color y el grosor del anillo | Parámetro `viewed` |
| `accessibility.label` | `accessibilityLabel` de la celda | `.accessibilityLabel` |
| `accessibility.unviewedLabel` | `accessibilityValue` sin ver | `.accessibilityValue` sin ver |
| `accessibility.viewedLabel` | `accessibilityValue` visto | `.accessibilityValue` visto |

## Área táctil y texto

- **Área táctil:** la columna entera del grupo, con 44 × 44 pt como mínimo. El círculo no crece: crece la columna.
- **Texto escalable:** la etiqueta crece con Dynamic Type y pasa a dos líneas si no cabe en una. Nunca se recorta en una línea.

## Reglas de la plataforma

- Solo dentro de un `DsStories`.
- El anillo lo dibuja el DS: un trazo de `story-item.unviewed.ring-width` o `story-item.viewed.ring-width`, en `story-item.<situación>.ring`, separado de la imagen por `story-item.ring-gap`. Sin degradados.
- El Badge es el `DsBadge` `promotion` del DSDD con sus tokens (`badge.promotion.*`), centrado sobre el borde inferior del anillo.
- Con Badge, la etiqueta baja la mitad del alto del Badge, para que no la tape.
- La etiqueta ocupa el ancho del anillo y, además, la mitad del hueco entre grupos a cada lado (`stories.gap`), por confirmar cómo se
  expresa en el layout nativo: los ejemplos de código la limitan al ancho de la columna.
- El pulsado es el cambio de color del anillo (`story-item.<situación>.ring.active`), sin atenuar la celda entera.
- Con «Reducir movimiento», el anillo cambia sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** rasgo `.button`.

**VoiceOver**

- Lee la etiqueta, el texto del Badge si lo hay y el estado como valor («historias nuevas» o «historias vistas»).
- La imagen no se anuncia (`.accessibilityHidden(true)`) y el Badge se lee dentro del nombre del grupo (`.accessibilityElement(children: .ignore)`).

## Código

> **Ejemplos de referencia, sin compilar.**

### SwiftUI · Un grupo visto

```
DsStoryItem(value: "tendencias", image: URL(string: "https://…/tendencias.jpg"), label: "Tendencias", viewed: true)
    .accessibilityIdentifier("home-stories-tendencias")
```

### SwiftUI · Componente

```
struct DsStoryItem: View {
    let value: String; let image: URL?; var badge: String? = nil; let label: String; var viewed = false
    var accion: () -> Void = {}
    var body: some View {
        let t = DsTheme.storyItem
        Button(action: accion) {
            VStack(spacing: t.gap) {
                AsyncImage(url: image) { $0.resizable().scaledToFill() } placeholder: { t.imageBg }
                    .frame(width: t.imageSize, height: t.imageSize).clipShape(Circle())
                    .padding(t.ringGap + t.unviewed.ringWidth)
                    .overlay(Circle().strokeBorder(viewed ? t.viewed.ring : t.unviewed.ring, lineWidth: viewed ? t.viewed.ringWidth : t.unviewed.ringWidth))
                    .overlay(alignment: .bottom) { if let badge { DsBadge(.promotion, badge) } }   // centrado sobre el borde, por confirmar
                Text(label).lineLimit(2).multilineTextAlignment(.center)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel([label, badge].compactMap { $0 }.joined(separator: ", "))
        .accessibilityValue(viewed ? "Historias vistas" : "Historias nuevas")
        .accessibilityAddTraits(.isButton)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, desde el `_Story` de iOS Retail |
