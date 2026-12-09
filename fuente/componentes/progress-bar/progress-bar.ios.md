---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en progress-bar.contrato.json y la guía en progress-bar.guia.md.
component: progress-bar
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS, DsProgressBarView, con la accesibilidad de UIProgressView
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: ProgressView con un ProgressViewStyle propio del DS
---

# ProgressBar · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label`, que pinta un `UILabel` y da el `accessibilityLabel` | El `label` de `ProgressView` |
| `data.valueText` | Propiedad `valueText`: el texto del valor y el `accessibilityValue` | `currentValueLabel` de `ProgressView` y `.accessibilityValue` |
| `data.value` | Propiedad `value` | `value` de `ProgressView(value:total:)` |
| `config.size` | Propiedad `size`, que fija el grosor con `progress-bar.size.<tamaño>.height` | Parámetro `size` de `DsProgressBarStyle` |
| `config.showValue` | Propiedad `showValue` | Parámetro `showValue` de `DsProgressBarStyle` |
| `config.max` | Propiedad `max` | `total` de `ProgressView(value:total:)` |
| `state.indeterminate` | Propiedad `isIndeterminate` | `ProgressView` sin `value`: `fractionCompleted` es `nil` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |

## Variantes

Sin variantes de color. En las apps se usa `config.size` `lg`.

## Estados

- **Hueco y marca de fin:** `UIProgressView` no los tiene, y el estilo lineal de SwiftUI tampoco: los pintan `DsProgressBarView` y `DsProgressBarStyle`, con `progress-bar.track-gap` y `progress-bar.stop.bg.default`.
- **Indeterminada:** el tramo se desplaza en `progress-bar.loop-duration`. `UIProgressView` no tiene indeterminada: la pinta `DsProgressBarView`.
- **«Reducir movimiento»:** con `UIAccessibility.isReduceMotionEnabled` o `@Environment(\.accessibilityReduceMotion)`, el tramo queda quieto en el centro y pulsa hasta `progress-bar.pulse-opacity`, y el relleno salta sin animación.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y el valor siguen el texto dinámico; si no caben en una línea, la etiqueta pasa a dos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `progress-bar.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor (`.frame(maxWidth: .infinity)` o restricciones a los márgenes).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el de `UIProgressView` o `ProgressView` (por confirmar en `DsProgressBarView`: `accessibilityTraits` con `.updatesFrequently`).

**VoiceOver**

- VoiceOver lee el nombre y el valor: el porcentaje o, con `data.valueText`, el `accessibilityValue` («Paso 2 de 4»).
- En la indeterminada no hay valor: VoiceOver la anuncia en curso. Qué dice exactamente, por confirmar.
- La etiqueta visible no se lee dos veces: la barra y sus textos forman un solo elemento accesible.
- Un cambio de valor no se anuncia solo. El resultado, al terminar, lo dice otro componente.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores salen de los tokens (`progress-bar.fill.bg.default` →
> `DsColor.progressBarFillBgDefault`). Cada ficha enseña solo los de su tecnología.

### SwiftUI · Uso

```swift
ProgressView("Elige cómo quieres pagar", value: 2, total: 4) {
    Text("Paso 2 de 4")
}
.progressViewStyle(DsProgressBarStyle(size: .lg))
.accessibilityValue("Paso 2 de 4")

ProgressView("Validando tu solicitud")
    .progressViewStyle(DsProgressBarStyle(size: .lg))
```

### SwiftUI · Componente

```swift
struct DsProgressBarStyle: ProgressViewStyle {
    var size: DsProgressBarSize = .lg
    var showValue = true
    @Environment(\.accessibilityReduceMotion) private var reducirMovimiento

    func makeBody(configuration: Configuration) -> some View {
        VStack(alignment: .leading, spacing: DsTokens.progressBarLabelGap) {
            HStack {
                configuration.label.foregroundStyle(DsColor.progressBarLabelTextDefault)
                Spacer()
                if showValue, let fraccion = configuration.fractionCompleted {
                    (configuration.currentValueLabel ?? AnyView(Text("\(Int((fraccion * 100).rounded()))%")))
                        .foregroundStyle(DsColor.progressBarValueTextDefault)
                }
            }
            .font(size.font)
            // Pista, hueco de progressBarTrackGap, relleno y marca de fin; la indeterminada, con su tramo
            // (quieto y con pulso si reducirMovimiento). Dibujo por confirmar.
            DsProgressTrack(fraccion: configuration.fractionCompleted, size: size, reducirMovimiento: reducirMovimiento)
        }
        .accessibilityElement(children: .combine)
    }
}
```

### UIKit · Uso

```swift
let barra = DsProgressBarView(size: .lg)
barra.label = "Elige cómo quieres pagar"
barra.max = 4
barra.value = 2
barra.valueText = "Paso 2 de 4"
barra.accessibilityIdentifier = "checkout-progress"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
