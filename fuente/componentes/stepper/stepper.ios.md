---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en stepper.contrato.json y la guía en stepper.guia.md.
component: stepper
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, DsStepperView, sobre UIStackView (UIStepper no es esto)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, DsStepper, sobre HStack y VStack (Stepper de SwiftUI no es esto)
---

# Stepper · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `config.size` | Propiedad `size` (`.sm`, `.md`) | Parámetro `size` |
| `config.orientation` | `axis` del `UIStackView` | Parámetro `orientation`: `HStack` o `VStack` |
| `state.currentStep` | Propiedad `currentStep`, desde 1 | Parámetro `currentStep`, desde 1 |
| `state.stepProgress` | Propiedad `stepProgress: Int?`, de 1 a 99 | Parámetro `stepProgress: Int?` |
| `accessibility.label` | `accessibilityLabel` del contenedor | `.accessibilityLabel` del contenedor |

## Solo en esta plataforma

- `UIStepper` en UIKit y `Stepper` en SwiftUI son el control de sumar y restar un número: en el DSDD, el NumberField. El indicador de pasos no existe en el sistema y es una vista propia.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción siguen el tamaño de texto del sistema (Dynamic Type); en fila, la etiqueta pasa a dos líneas antes que salirse de su columna, y con los tamaños de accesibilidad el Stepper pasa a columna.

## Reglas de la plataforma

- En las apps, `config.size` `sm` en una tarjeta y `md` a lo ancho de la pantalla.
- Con 5 o 6 pasos, `orientation` vertical: en fila no caben en el ancho de un teléfono (la guía da la cuenta).
- Los colores y las medidas salen de los tokens `stepper.*` y `stepper-step.*`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** lista (`.accessibilityElement(children: .contain)`)

**VoiceOver**

- El contenedor es un grupo con su nombre («Pasos de la compra»); cada paso, un elemento con su etiqueta, su posición y su estado: «Pago, paso actual, 2 de 3».
- No es un control: no lleva el rasgo `.button` ni acción.
- Con avance, el actual lo dice en su `accessibilityValue`: «Pago, paso actual, en curso, 50%».

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### SwiftUI · Uso

```swift
DsStepper(currentStep: 2, accessibilityLabel: "Pasos de la compra") {
    DsStepperStep(label: "Entrega")
    DsStepperStep(label: "Pago")
    DsStepperStep(label: "Confirmación")
}
.accessibilityIdentifier("checkout-steps")
```

### SwiftUI · Componente

```swift
struct DsStepper: View {
    let currentStep: Int
    let accessibilityLabel: String
    var stepProgress: Int? = nil
    var size: StepperSize = .md
    var orientation: StepperOrientation = .horizontal
    @ViewBuilder let pasos: () -> [DsStepperStep]

    var body: some View {
        let lista = pasos()
        let estado = { (i: Int) -> StepStatus in i + 1 < currentStep ? .complete : i + 1 == currentStep ? .current : .pending }
        Group {
            if orientation == .horizontal {
                HStack(alignment: .top, spacing: DsTokens.stepperGapHorizontal) {
                    ForEach(lista.indices, id: \.self) { i in lista[i].pintar(indice: i, total: lista.count, estado: estado(i), size: size, avance: i + 1 == currentStep ? stepProgress : nil) }
                }
            } else {
                VStack(alignment: .leading, spacing: 0) {
                    ForEach(lista.indices, id: \.self) { i in lista[i].pintar(indice: i, total: lista.count, estado: estado(i), size: size, avance: i + 1 == currentStep ? stepProgress : nil) }
                }
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(accessibilityLabel)
    }
}
```

### UIKit · Uso

```swift
let pasos = DsStepperView(labels: ["Entrega", "Pago", "Confirmación"], currentStep: 2)
pasos.accessibilityLabel = "Pasos de la compra"
pasos.accessibilityIdentifier = "checkout-steps"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al Stepper de producción (verde, de 2 a 5 pasos) |
| 0.2.0 | 15/11/2026 | Beta | De 2 a 6 pasos y avance dentro del paso actual (`state.stepProgress`) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | `stepper.gap.horizontal` pasa a 12 y es el hueco a cada lado del conector (CDS-T76) |
