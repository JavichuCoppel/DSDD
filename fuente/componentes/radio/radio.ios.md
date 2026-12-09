---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en radio.contrato.json y la guía en radio.guia.md.
component: radio
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: UIControl propio, con el control y el punto dibujados con CAShapeLayer
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: Vista propia del DS, con el control y el punto dibujados con Circle
---

# Radio · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` (o `.tag`) |
| `data.label` | Propiedad `label` | Etiqueta de `DSRadio` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `config.size` | El `size` del `DSRadioGroup` | El `size` del `DSRadioGroup` |
| `state.checked` | Propiedad `isSelected`, que pone el grupo | Lo calcula el grupo: el `value` de la opción es el de `selection` |
| `state.invalid` | El `isInvalid` del `DSRadioGroup` | El `isInvalid` del `DSRadioGroup` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

## Área táctil y texto

- **Área táctil:** la fila entera, con 44 × 44 pt como mínimo. El control no crece: crece la fila, que mide lo que su área, con el control y la etiqueta centrados en ella.
- **Texto escalable:** Tipo dinámico, la etiqueta y el texto de ayuda escalan con el ajuste del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Solo dentro de un `DSRadioGroup`. Una opción no se agrupa ni se excluye por su cuenta: fuera el `groupID` de producción.
- Los colores salen de los tokens `radio.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- El control y el punto son círculos dibujados (`CAShapeLayer` en UIKit, `Circle` en SwiftUI). No se usa un SF Symbol ni un icono de la librería.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`. Se anuncia como botón con el rasgo `.isSelected` cuando es la elegida, como las opciones de los selectores del sistema.

**VoiceOver**

- Doble toque para elegir la opción. Espacio con teclado externo.
- Lee la etiqueta, el estado y el texto de ayuda.

## Código

### UIKit · Básico

```
let home = DSRadio(value: "home", label: "Envío a domicilio")
home.helperText = "Llega en 3 a 5 días"
home.accessibilityIdentifier = "checkout-delivery-home"
```

### SwiftUI · Básico

```
DSRadio("Envío a domicilio", value: "home", helperText: "Llega en 3 a 5 días")
    .accessibilityIdentifier("checkout-delivery-home")
```

### SwiftUI · Deshabilitada

```
DSRadio("Envío exprés", value: "express")
    .disabled(true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioButton v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | Parte del RadioGroup (`partOf`): sin página ni spec propias, su API va en las del grupo |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
