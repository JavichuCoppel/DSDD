---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en stepper-step.contrato.json y la guía en stepper-step.guia.md.
component: stepper-step
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, hija de DsStepperView
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, DsStepperStep, dentro de DsStepper
---

# StepperStep · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de cada paso | `.accessibilityIdentifier` de cada paso |
| `data.icon` | Propiedad `icons`, un icono del DS por paso | Parámetro `icon` |
| `data.label` | Propiedad `labels`, un texto por paso | Parámetro `label` |
| `data.description` | Propiedad `descriptions`, un texto por paso | Parámetro `description` |
| `config.size` | La `size` del Stepper | La `size` del Stepper |
| `state.status` | Lo calcula `DsStepperView` desde `currentStep` | Lo calcula `DsStepper` desde `currentStep` |
| `state.progress` | Lo pone `DsStepperView` desde `stepProgress` | Parámetro `progress` de `pintar`, que pone `DsStepper` |

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción siguen Dynamic Type.

## Reglas de la plataforma

- La marca es el icono `check` de la librería del DS, no un SF Symbol.
- El conector se dibuja con `stepper-step.connector-width`; el último paso no lo lleva.
- El avance (`progress`) se dibuja sobre el conector: un tramo de `stepper-step.current.progress` del largo del porcentaje y un punto de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** elemento de lista

**VoiceOver**

- Cada paso es un elemento (`.accessibilityElement(children: .combine)`) con la etiqueta, la descripción y el valor («completado», «paso actual», «pendiente»; con avance, «paso actual, en curso, 50%») en `accessibilityValue`.
- El indicador y el conector van con `.accessibilityHidden(true)`.

## Código

> **Ejemplo de referencia, sin compilar.**

### SwiftUI · Componente

```swift
struct DsStepperStep {
    let label: String
    var description: String? = nil
    var icon: DsIcon? = nil

    func pintar(indice: Int, total: Int, estado: StepStatus, size: StepperSize, avance: Int? = nil) -> some View {
        let colores = estado.colores // stepper-step.complete.*, current.* o pending.*
        return VStack(alignment: .leading, spacing: size.gap) {
            HStack(spacing: DsTokens.stepperGapHorizontal) {
                ZStack {
                    Circle().fill(colores.bg)
                    Circle().strokeBorder(colores.border, lineWidth: DsTokens.stepperStepBorderWidth)
                    if estado == .complete { DsIcon.check.image.foregroundStyle(colores.icon) }
                    else if let icon { icon.image.foregroundStyle(colores.icon) }
                    else { Text("\(indice + 1)").font(size.numberFont).foregroundStyle(colores.text) }
                }
                .frame(width: size.box, height: size.box)
                if indice < total - 1 { DsStepperConector(color: colores.connector, avance: avance, size: size) }
            }
            .accessibilityHidden(true)
            Text(label).font(estado == .current ? size.currentLabelFont : size.labelFont).foregroundStyle(colores.label)
            if let description { Text(description).font(size.descriptionFont).foregroundStyle(DsTokens.stepperStepDescriptionTextDefault) }
        }
        .accessibilityElement(children: .combine)
        .accessibilityValue(estado == .complete ? "completado" : estado == .current ? (avance.map { "paso actual, en curso, \($0) %" } ?? "paso actual") : "pendiente")
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd |
| 0.2.0 | 15/11/2026 | Beta | Avance dentro del paso (`state.progress`), solo en el paso actual |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Nombre en seminegrita en todos los pasos, descripción en normal y el mismo hueco a los dos lados del conector (CDS-T76) |
