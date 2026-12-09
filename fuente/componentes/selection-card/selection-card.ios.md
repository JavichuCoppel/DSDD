---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en selection-card.contrato.json y la guía en selection-card.guia.md.
component: selection-card
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: UIControl propio que contiene un DSSelectionCardOption por tarjeta en un UIStackView o una rejilla
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia del DS con un Binding al valor elegido y un DSSelectionCardOption por tarjeta
---

# SelectionCard · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | Propiedad `value`, con `sendActions(for: .valueChanged)` | `selection: Binding<String?>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.orientation` | Propiedad `orientation`: `UIStackView` vertical o una rejilla de columnas iguales (por confirmar) | Parámetro `orientation`: `VStack` o `LazyVGrid` con columnas `.flexible()` (por confirmar) |
| `config.layout` | Propiedad `layout` | Parámetro `layout` |
| `config.labelHidden` | Propiedad `labelHidden`: la leyenda pasa a `accessibilityLabel` | `.labelsHidden()` sobre la leyenda (por confirmar) |
| `config.required` | Propiedad `isRequired` (por confirmar) | Parámetro `isRequired` (por confirmar) |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `selection`, o `.onChange(of:)` |

## Área táctil y texto

- **Área táctil:** cada tarjeta entera, con 44 × 44 pt como mínimo. La tarjeta ya es mayor por su relleno: su área es la que se ve.
- Entre dos tarjetas queda `selection-card.gap.<orientación>`: sus áreas no se pisan.
- **Texto escalable:** Tipo dinámico, la leyenda, los títulos y las descripciones escalan con el ajuste del sistema. Las tarjetas crecen hacia abajo; en fila, con los tamaños de accesibilidad pasan a columna.

## Reglas de la plataforma

- Los colores salen de los tokens `selection-card.*` y `selection-card-option.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- La separación entre tarjetas es `selection-card.gap.vertical` o `selection-card.gap.horizontal`.
- Cada tarjeta sabe si es la elegida comparando su valor con `value`, y al pulsarla cambia el `Binding`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** grupo (`accessibilityElement(children: .contain)`), con cada tarjeta como botón con el rasgo `isSelected` en la elegida. iOS no tiene un rasgo de radio: se anuncia como el `Picker` del sistema.

**VoiceOver**

- Lee la leyenda al entrar en el grupo, y cada tarjeta con su título, su descripción, «seleccionado» si es la elegida y su posición («2 de 4», por confirmar).
- Doble toque para elegir. Con teclado externo, las flechas pasan entre tarjetas y Espacio elige.
- El icono no se anuncia: lleva `isAccessibilityElement = false`, como pedía la documentación de producción.

## Código

### UIKit · Básico

```
let income = DSSelectionCard(label: "Ingresos mensuales")
income.options = [
    DSSelectionCardOption(value: "under-10k", label: "Menos de $10,000"),
    DSSelectionCardOption(value: "10k-20k", label: "$10,000 – $20,000"),
]
income.accessibilityIdentifier = "credit-monthly-income"
income.addTarget(self, action: #selector(incomeChanged), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var income: String? = nil

DSSelectionCard("Ingresos mensuales", selection: $income) {
    DSSelectionCardOption(value: "under-10k", label: "Menos de $10,000")
    DSSelectionCardOption(value: "10k-20k", label: "$10,000 – $20,000")
}
.accessibilityIdentifier("credit-monthly-income")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
