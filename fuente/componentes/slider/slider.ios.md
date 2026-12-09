---
# BORRADOR (23/11/2026). Lo propio de iOS; el contrato común está en slider.contrato.json y la guía en slider.guia.md.
component: slider
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: UISlider con el pulgar y las pistas de los tokens (valor único); UIControl propio para el rango, que UISlider no tiene
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Control propio del DS, dibujado con Shape y DragGesture, con accessibilityRepresentation de Slider; el rango, también propio
---

# Slider · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.unit` | Propiedad `unit` | Parámetro `unit` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `bindings.value` | `value` de `UISlider`, o `lowerValue` del rango propio | `value: Binding<Double>`, o `range.lowerBound` |
| `bindings.endValue` | `upperValue` del rango propio | `range.upperBound` de `range: Binding<ClosedRange<Double>>` |
| `config.variant` | `UISlider` (`single`) o el rango propio (`range`) | `DSSlider(value:)` o `DSSlider(range:)` |
| `config.size` | Propiedad `size`; las apps usan `.lg` | Parámetro `size`; las apps usan `.lg` |
| `config.format` | Propiedad `format`, con `NumberFormatter` en `es_MX` (por confirmar) | Parámetro `format`, con `FormatStyle` (`.currency(code: "MXN")`, `.percent`) |
| `config.values` | Propiedad `values: [Double]`: `UISlider` de 0 a su largo menos uno, redondeado al índice en `.valueChanged` | Parámetro `values: [Double]`, con `accessibilityAdjustableAction` que salta de valor en valor |
| `config.showValue` | Propiedad `showValue` | Parámetro `showValue` |
| `config.showMarks` | Propiedad `showMarks` | Parámetro `showMarks` |
| `config.showLimits` | Propiedad `showLimits` | Parámetro `showLimits` |
| `config.min` | `minimumValue` | `in: ClosedRange<Double>`, su `lowerBound` |
| `config.max` | `maximumValue` | `in:`, su `upperBound` |
| `config.step` | Propiedad `step`: el valor se redondea en `.valueChanged` | `step:` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.startLabel` | `accessibilityLabel` del elemento del pulgar inferior | `.accessibilityLabel` del pulgar inferior |
| `accessibility.endLabel` | `accessibilityLabel` del elemento del pulgar superior | `.accessibilityLabel` del pulgar superior |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` con `isContinuous = true` | El `Binding` de `value`, o `.onChange(of:)` |
| `events.onEndValueChange` | `.valueChanged` del rango propio, `upperValue` | El `Binding` de `range` |
| `events.onChangeEnd` | `.touchUpInside` y `.touchUpOutside` (por confirmar) | `onEditingChanged` con `false` |

## Solo en esta plataforma

- **El rango es un control propio.** `UISlider` y el `Slider` de SwiftUI tienen un solo pulgar. El rango se construye con dos pulgares dibujados con los tokens y dos elementos de accesibilidad ajustables (`UIAccessibilityElement` con `.adjustable` en UIKit; `.accessibilityAdjustableAction` en SwiftUI), uno por pulgar.
- **El valor único en SwiftUI también es propio.** El `Slider` del sistema solo cambia el color del relleno (`.tint`): su pulgar es blanco con sombra y no toma `slider.thumb.bg.*`. Se dibuja con los tokens, y `.accessibilityRepresentation { Slider(…) }` le da la accesibilidad del control del sistema.

## Área táctil y texto

- **Área de cada pulgar:** 44 × 44 pt como mínimo, centrada en el pulgar. El pulgar no crece: crece su área.
- **Área de la pista:** toda la fila de la pista mide lo que el área del pulgar, y tocar en ella lleva hasta ahí el pulgar más cercano. `UISlider` no lo hace solo: se añade un `UITapGestureRecognizer` a la pista.
- **Rango:** cuando los pulgares se acercan más que su área, el área de cada uno se corta en el punto medio entre los dos; en el máximo, responde el que se puede mover hacia fuera. Nunca se pisan.
- **Texto escalable:** con Dynamic Type, la etiqueta, el valor y los límites crecen hacia abajo; la pista no cambia de grosor.

## Reglas de la plataforma

- Los colores salen de los tokens `slider.*`: nunca un color suelto, ni el blanco del pulgar del sistema.
- En `UISlider`, el pulgar es una imagen generada con el color de `slider.thumb.bg.*` (`setThumbImage(_:for:)` por estado: `.normal`, `.highlighted`, `.disabled`), y las pistas, `minimumTrackTintColor` y `maximumTrackTintColor`. El hueco de `slider.track-gap` y los puntos de fin se dibujan en una subclase (`trackRect(forBounds:)`).
- **Valores irregulares (`config.values`).** `UISlider` no tiene pasos, y el `step:` de SwiftUI solo los hace iguales: el control va sobre los índices de la lista y traduce el índice al valor. `accessibilityValue` dice el valor con su formato («24 meses»), y deslizar arriba o abajo va al siguiente o al anterior de la lista.
- Los dos pulgares del rango pueden coincidir.
- Con «Reducir movimiento», el pulgar salta a su sitio sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rasgo:** ajustable (`.adjustable`), uno por pulgar

**Interacción con teclado y VoiceOver**

- VoiceOver lee el nombre, el valor con formato (`accessibilityValue`: «$1,299») y «ajustable».
- Deslizar arriba o abajo con un dedo sube o baja un paso (`accessibilityIncrement` y `accessibilityDecrement`).
- Con un teclado físico y Acceso Total por Teclado, las flechas suben o bajan un paso.
- En el rango, cada pulgar es un elemento con su nombre: «Precio, mínimo» y «Precio, máximo».
- Con `state.disabled`, VoiceOver lo anuncia como atenuado.

## Código

### SwiftUI · Valor único

```
@State private var plazo = 12.0

DSSlider(value: $plazo, in: 6...48, step: 6, label: "Plazo",
         format: .number, unit: "meses", showMarks: true)
    .accessibilityIdentifier("credit-term")
```

### SwiftUI · Rango

```
@State private var precio = 1299.0...5000.0

DSSlider(range: $precio, in: 0...20000, step: 1, label: "Precio", format: .currency,
         onEditingChanged: { editando in if !editando { buscar(precio) } })
    .accessibilityIdentifier("filter-price")
```

### UIKit · Valor único

```
let plazo = DSSlider(size: .lg)
plazo.label = "Plazo"
plazo.minimumValue = 6
plazo.maximumValue = 48
plazo.step = 6
plazo.format = .number
plazo.unit = "meses"
plazo.accessibilityIdentifier = "credit-term"
plazo.addTarget(self, action: #selector(cambiaPlazo), for: .valueChanged)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Primera versión, propuesta desde el inventario del Slider de producción de iOS, con la API del contrato. El rango es un control propio |
