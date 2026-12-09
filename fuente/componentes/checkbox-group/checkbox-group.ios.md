---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en checkbox-group.contrato.json y la guía en checkbox-group.guia.md.
component: checkbox-group
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: UIControl propio que contiene un DSCheckbox por opción en un UIStackView, y la casilla madre si la hay
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Vista propia del DS con un Binding a la lista de valores marcados y un DSCheckbox por opción
---

# CheckboxGroup · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.selectAllLabel` | Propiedad `selectAllLabel` | Parámetro `selectAllLabel` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | Propiedad `value: [String]`, con `sendActions(for: .valueChanged)` | `selection: Binding<Set<String>>` |
| `config.size` | Propiedad `size`, que se pasa a cada `DSCheckbox` | Parámetro `size` |
| `config.orientation` | Propiedad `axis` del `UIStackView` | Parámetro `orientation`: `VStack` o `HStack` |
| `config.labelHidden` | Propiedad `labelHidden`: la leyenda pasa a `accessibilityLabel` | `.labelsHidden()` |
| `config.selectAll` | Propiedad `showsSelectAll`: un `DSCheckbox` encima, con su estado calculado de `value` | Parámetro `selectAll` |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `selection`, o `.onChange(of:)` |

## Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 44 × 44 pt como mínimo, la casilla madre incluida. La casilla no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `checkbox-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** Tipo dinámico, la leyenda, las etiquetas y los textos escalan con el ajuste del sistema. Las filas crecen hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `checkbox-group.*` y `checkbox.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La lista es del grupo: al marcar una opción, el grupo cambia `value` y cada `DSCheckbox` se redibuja. Una casilla nunca desmarca a otra: el `groupID` de producción, que las hacía excluirse, sigue prohibido.
- La separación entre opciones es `checkbox-group.gap.vertical` o `checkbox-group.gap.horizontal`, el `spacing` del `UIStackView`, del `VStack` o del `HStack`.
- La casilla madre no está en `value`: su estado (marcada, a medias o sin marcar) se calcula de cuántas opciones están marcadas.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `group`. UIKit y SwiftUI no tienen un rasgo de grupo: el grupo es un contenedor de accesibilidad con la leyenda como etiqueta, y cada casilla se anuncia con su estado.

**VoiceOver**

- Lee la leyenda al entrar en el grupo, y cada casilla con su etiqueta, su estado y su texto de ayuda. La madre a medias se anuncia como «mixto» (`accessibilityValue`).
- Doble toque marca o desmarca. Con teclado externo, Tab pasa entre casillas y Espacio marca o desmarca.
- Con `state.invalid`, se anuncia el error con `UIAccessibility.post(notification: .announcement, …)` cuando aparece, como en el Checkbox.

## Código

### UIKit · Básico

```
let days = DSCheckboxGroup(label: "Días de entrega")
days.addOption(DSCheckbox(value: "mon", label: "Lunes"))
days.addOption(DSCheckbox(value: "tue", label: "Martes"))
days.accessibilityIdentifier = "filters-weekdays"
days.addTarget(self, action: #selector(daysChanged), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var days: Set<String> = []

DSCheckboxGroup("Días de entrega", selection: $days) {
    DSCheckbox("Lunes", value: "mon")
    DSCheckbox("Martes", value: "tue")
}
.accessibilityIdentifier("filters-weekdays")
```

### SwiftUI · Casilla madre y estados

```
DSCheckboxGroup("Días de entrega", selection: $days, selectAll: true, selectAllLabel: "Todos los días") { … }
DSCheckboxGroup("Días de entrega", selection: $days, isInvalid: true, errorText: "Elige al menos un día") { … }
DSCheckboxGroup("Días de entrega", selection: $days) { … }
    .disabled(true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde las demos de grupo del Checkbox v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
