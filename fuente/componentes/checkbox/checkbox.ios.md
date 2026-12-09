---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en checkbox.contrato.json y la guía en checkbox.guia.md.
component: checkbox
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: UIControl propio, con la casilla y la marca dibujadas con CAShapeLayer
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: Toggle con un ToggleStyle propio del DS
---

# Checkbox · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value`, dentro de un `DSCheckboxGroup` | Parámetro `value`, dentro de un `DSCheckboxGroup` |
| `data.label` | Propiedad `label` | Etiqueta del `Toggle` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.checked` | `isOn`, con `sendActions(for: .valueChanged)` | `isOn: Binding<Bool>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.labelHidden` | Propiedad `labelHidden`: la etiqueta pasa a `accessibilityLabel` | `.labelsHidden()` |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.indeterminate` | Propiedad `isIndeterminate` | Parámetro `isIndeterminate` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onCheckedChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `isOn`, o `.onChange(of:)` |

## Área táctil y texto

- **Área táctil:** la fila entera, con 44 × 44 pt como mínimo. La casilla no crece: crece la fila, que mide lo que su área, con la casilla y la etiqueta centradas en ella. Así, varias casillas apiladas no pisan sus áreas.
- **Texto escalable:** Tipo dinámico, la etiqueta y los textos escalan con el ajuste del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `checkbox.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La marca y la marca parcial son un trazo (`CAShapeLayer` en UIKit, `Path` en SwiftUI) con el grosor `checkbox.mark-width`. No se usa un SF Symbol ni un icono de la librería.
- Cada casilla es independiente. No se agrupan para excluirse entre sí: eso es un radio.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `checkbox`. UIKit y SwiftUI no tienen un rasgo de casilla: se anuncia con `accessibilityValue` («marcada», «sin marcar», «parcialmente marcada»), como hace el Toggle del sistema.

**VoiceOver**

- Doble toque para marcar o desmarcar. Espacio con teclado externo.
- Lee la etiqueta, el valor y el texto de ayuda o de error.
- Con `state.invalid`, se anuncia el error con `UIAccessibility.post(notification: .announcement, …)` cuando aparece.

## Código

### UIKit · Básico

```
let checkbox = DSCheckbox()
checkbox.label = "Acepto los términos y condiciones"
checkbox.accessibilityIdentifier = "checkout-terms"
checkbox.addTarget(self, action: #selector(termsChanged), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var accepted = false

Toggle("Acepto los términos y condiciones", isOn: $accepted)
    .toggleStyle(DSCheckboxStyle(size: .md))
    .accessibilityIdentifier("checkout-terms")
```

### SwiftUI · Estados

```
Toggle("Seleccionar todo", isOn: $all)
    .toggleStyle(DSCheckboxStyle(isIndeterminate: true))
Toggle("Acepto los términos", isOn: $accepted)
    .toggleStyle(DSCheckboxStyle(isInvalid: true, errorText: "Marca la casilla para continuar"))
Toggle("Guardar para futuras compras", isOn: $save)
    .disabled(true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el Checkbox v2.1.1 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | `data.value`, para el CheckboxGroup; la fila mide lo que su área |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
