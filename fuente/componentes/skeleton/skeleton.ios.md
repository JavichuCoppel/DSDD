---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en skeleton.contrato.json y la guía en skeleton.guia.md.
component: skeleton
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsSkeletonView, con una animación de opacidad
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsSkeleton, sobre RoundedRectangle y Circle
---

# Skeleton · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `config.variant` | Propiedad `variant` de `DsSkeletonView` | Parámetro `variant` de `DsSkeleton` |
| `config.lines` | Propiedad `lines` de `DsSkeletonView` | Parámetro `lines` de `DsSkeleton` |

## Solo en esta plataforma

- SwiftUI tiene `.redacted(reason: .placeholder)`, que convierte una vista en su silueta. No se usa: pinta con los colores del sistema, no con `skeleton.*`, y no deja elegir el pulso. Se puede valorar cuando el DS tenga temas en SwiftUI.

## Estados

- **Cargando:** el pulso anima la opacidad de 1 a `skeleton.pulse-opacity`, en `skeleton.pulse-duration`, ida y vuelta, con `.repeatForever(autoreverses: true)` en SwiftUI y `CABasicAnimation` de `opacity` en UIKit.
- **«Reducir movimiento»:** con `@Environment(\.accessibilityReduceMotion)` o `UIAccessibility.isReduceMotionEnabled`, no hay pulso y la forma queda con opacidad 1.

## Reglas de la plataforma

- El color, las esquinas y el pulso salen de los tokens `skeleton.*`; nunca un color suelto en el componente.
- En `circle` y `rectangle`, el tamaño es el de la pieza que sustituye (`.frame` o restricciones), que pone quien lo usa. En `text`, el ancho del contenedor.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol: no se anuncia.

**VoiceOver**

- Cada forma queda fuera de VoiceOver: `.accessibilityHidden(true)` en SwiftUI y `accessibilityElementsHidden = true` en UIKit.
- La región que carga se anuncia una sola vez: su contenedor es un elemento con la etiqueta «Cargando» mientras dura (`.accessibilityElement(children: .ignore)`), y al llegar el contenido se avisa con `UIAccessibility.post(notification: .layoutChanged, argument: nil)`. Por confirmar con VoiceOver.
- No recibe el foco.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores salen de los tokens (`skeleton.text.bg.default` →
> `DsColor.skeletonTextBgDefault`). Cada ficha enseña solo los de su tecnología.

### SwiftUI · Uso

```swift
VStack(alignment: .leading, spacing: DsTokens.spacing12) {
    if cargando {
        DsSkeleton(variant: .rectangle).frame(height: alturaImagen)
        DsSkeleton(variant: .text, lines: 2)
    } else {
        TarjetaProducto(producto: producto)
    }
}
.accessibilityElement(children: cargando ? .ignore : .contain)
.accessibilityLabel(cargando ? "Cargando" : "")
```

### SwiftUI · Componente

```swift
struct DsSkeleton: View {
    var variant: DsSkeletonVariant = .text
    var lines = 3
    @Environment(\.accessibilityReduceMotion) private var reducirMovimiento
    @State private var tenue = false

    var body: some View {
        Group {
            switch variant {
            case .text:
                VStack(alignment: .leading, spacing: DsTokens.skeletonTextLineGap) {
                    ForEach(0..<lines, id: \.self) { i in
                        RoundedRectangle(cornerRadius: DsTokens.skeletonTextRadius)
                            .fill(DsColor.skeletonTextBgDefault)
                            .frame(height: DsTokens.skeletonTextHeight)
                            .containerRelativeFrame(.horizontal) { ancho, _ in i == lines - 1 && lines > 1 ? ancho * 0.6 : ancho }
                    }
                }
            case .circle: Circle().fill(DsColor.skeletonCircleBgDefault)
            case .rectangle: RoundedRectangle(cornerRadius: DsTokens.skeletonRectangleRadius).fill(DsColor.skeletonRectangleBgDefault)
            }
        }
        .opacity(tenue ? DsTokens.skeletonPulseOpacity : 1)
        .onAppear {
            guard !reducirMovimiento else { return }
            withAnimation(DsMotion.curva(DsTokens.skeletonPulseEasing, duracion: DsTokens.skeletonPulseDuration / 2).repeatForever(autoreverses: true)) { tenue = true }
        }
        .accessibilityHidden(true)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
