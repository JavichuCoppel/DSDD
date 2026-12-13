---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en radio-group.contrato.json y la guía en radio-group.guia.md.
component: radio-group
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: UIControl propio que contiene un DSRadio por opción en un UIStackView
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Vista propia del DS con un Binding al valor elegido y un DSRadio por opción
---

# RadioGroup · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | Propiedad `value`, con `sendActions(for: .valueChanged)` | `selection: Binding<String?>` |
| `config.size` | Propiedad `size`, que se pasa a cada `DSRadio` | Parámetro `size` |
| `config.orientation` | Propiedad `axis` del `UIStackView` | Parámetro `orientation`: `VStack` o `HStack` |
| `config.labelHidden` | Propiedad `labelHidden`: la leyenda pasa a `accessibilityLabel` | `.labelsHidden()` |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `selection`, o `.onChange(of:)` |

## Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 44 × 44 pt como mínimo. El control no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `radio-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** Tipo dinámico, la leyenda, las etiquetas y los textos escalan con el ajuste del sistema. Las filas crecen hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `radio-group.*` y `radio.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La exclusión es del grupo: al elegir una opción, el grupo cambia `value` y cada `DSRadio` se redibuja. Una opción nunca desmarca a otra por su cuenta: es el `groupID` de producción, que se retira.
- La separación entre opciones es `radio-group.gap.vertical` o `radio-group.gap.horizontal`, el `spacing` del `UIStackView`, del `VStack` o del `HStack`.
- iOS no tiene un grupo de radios del sistema: el `Picker` con estilo de radios solo existe en macOS.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`. UIKit y SwiftUI no tienen un rasgo de grupo de radios: el grupo es un contenedor de accesibilidad con la leyenda como etiqueta, y cada opción lleva `.isSelected` cuando es la elegida.

**VoiceOver**

- Lee la leyenda al entrar en el grupo, y cada opción con su etiqueta, su estado y su texto de ayuda.
- Doble toque elige la opción. Con teclado externo, las flechas pasan entre opciones y Espacio elige.
- Con `state.invalid`, se anuncia el error con `UIAccessibility.post(notification: .announcement, …)` cuando aparece, como en el Checkbox.

## Código

### UIKit · Básico

```
let delivery = DSRadioGroup(label: "Forma de entrega")
delivery.addOption(DSRadio(value: "home", label: "Envío a domicilio"))
delivery.addOption(DSRadio(value: "store", label: "Recoger en tienda"))
delivery.accessibilityIdentifier = "checkout-delivery"
delivery.addTarget(self, action: #selector(deliveryChanged), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var delivery: String? = nil

DSRadioGroup("Forma de entrega", selection: $delivery) {
    DSRadio("Envío a domicilio", value: "home")
    DSRadio("Recoger en tienda", value: "store")
}
.accessibilityIdentifier("checkout-delivery")
```

### SwiftUI · Estados

```
DSRadioGroup("Forma de entrega", selection: $delivery, isInvalid: true, errorText: "Elige una forma de entrega") { … }
DSRadioGroup("Forma de entrega", selection: $delivery) { … }
    .disabled(true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioGroup v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 13/12/2026 | Beta | La frontera con el SegmentedButton en «Cuándo no usarlo» y el contrato 0.2.4 (CDS-T126). Sin cambios en esta plataforma |
