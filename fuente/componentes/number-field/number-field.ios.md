---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en number-field.contrato.json y la guía en number-field.guia.md.
component: number-field
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia del DS con un UITextField numérico entre dos UIButton, y UILabel encima y debajo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS con un TextField numérico entre dos Button, con accessibilityAdjustableAction
---

# NumberField · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` | Propiedad `helperText` | Modificador `.helperText` |
| `data.warningText` | Propiedad `warningText` | Modificador `.warningText` |
| `data.errorText` | Propiedad `errorText` | Modificador `.errorText` |
| `bindings.value` | Propiedad `value: Int` y evento `.valueChanged` | `Binding<Int>` |
| `config.size` | Propiedad `size` | Modificador `.size` |
| `config.buttons` | Solo `sides`: con `end` cada flecha mide la mitad del alto y no llega al área táctil | Solo `sides`: con `end` cada flecha mide la mitad del alto y no llega al área táctil |
| `config.removable` | Propiedad `isRemovable` | Modificador `.removable` |
| `config.min` · `config.max` · `config.step` | Propiedades `minimumValue`, `maximumValue` y `stepValue`, como `UIStepper` | Parámetro `in: ClosedRange<Int>` y `step`, como `Stepper` |
| `state.warning` | Propiedad `isWarning` | Modificador `.warning` |
| `state.invalid` | Propiedad `isError` | Modificador `.isError` |
| `state.readOnly` | Propiedad `isReadOnly` | Modificador `.readOnly` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `accessibility.decrementLabel` · `accessibility.incrementLabel` · `accessibility.removeLabel` | `accessibilityLabel` de cada botón | `.accessibilityLabel` de cada botón |
| `events.onValueChange` | `.valueChanged` | El `Binding` cambia |
| `events.onRemove` | Cierre `onRemove` | Cierre `onRemove` |

## Solo en esta plataforma

Nada: todo lo de iOS está en el contrato común.

## Variantes

Sin variantes. Las apps usan `lg`.

## Estados

El color de la caja sale de `number-field.box.*` según `isEnabled`, `isReadOnly`, `isWarning`, `isError` y el foco del texto. El botón de menos se apaga en el mínimo (o pasa a eliminar con `isRemovable`), y el de más en el máximo.

## Área táctil y texto

- **Área táctil:** cada botón mide `number-field.size.lg.action` y su área táctil, 44 × 44 pt.
- El valor está entre los dos botones; las tres áreas no se pisan.
- **Texto escalable:** Tipo dinámico. La caja crece en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Temas

Los colores salen de los tokens `number-field.*` del tema activo (Coppel Light o Coppel Dark).

## Reglas de la plataforma

- `keyboardType = .numberPad`, para el teclado numérico.
- Los botones no son elementos de accesibilidad aparte: el campo es ajustable y VoiceOver sube y baja la cantidad.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `.adjustable` (`UIAccessibilityTraits.adjustable` y `accessibilityAdjustableAction`)

**Interacción con teclado**

- Con teclado físico, flecha arriba y abajo suman y restan `config.step` (por confirmar).

**Lector de pantalla**

- VoiceOver lee la etiqueta, la cantidad y el texto de ayuda, de aviso o de error. Deslizar arriba o abajo suma o resta; en el mínimo con `removable`, una acción personalizada «Eliminar».
- El aviso y el error se anuncian al aparecer (`UIAccessibility.post(notification: .announcement)`).

## Código

### Básico

```
@State private var piezas = 1

DSNumberField("Cantidad", value: $piezas, in: 1...50)
    .size(.lg)
    .helperText("Máximo 50 piezas")
    .accessibilityIdentifier("cart-quantity")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.2.0 | 14/11/2026 | Beta | `config.buttons` (en las apps, solo `sides`) y `config.max` por defecto 50 |
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al NumberField de producción |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
