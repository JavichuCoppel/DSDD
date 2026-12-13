---
# BORRADOR (13/12/2026). Lo propio de iOS; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), una UIView con su etiqueta, su detalle o su icono, dentro del DSSegmentedButton
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), dentro del DSSegmentedButton
---

# SegmentedButtonItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.icon` | Propiedad `icon`, un `UIImageView` no accesible | Parámetro `icon`, un `Image` con `.accessibilityHidden(true)` |
| `data.label` | Propiedad `label`; con icono, el `accessibilityLabel` | Parámetro `label`; con icono, el `.accessibilityLabel` |
| `data.detail` | Propiedad `detail`, una segunda `UILabel`; el `accessibilityLabel` del segmento une las dos | Parámetro `detail`, un segundo `Text`, con `.accessibilityElement(children: .combine)` |
| `state.selected` | `isSelected`: lo pone el `DSSegmentedButton` | Lo calcula el `DSSegmentedButton` con su `selection` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

## Área táctil y texto

- El segmento entero: su área táctil, de 44 × 44 pt como mínimo, que crece en vertical sin que crezca el segmento.
- **Dynamic Type:** la etiqueta y el detalle crecen con el tamaño de texto del sistema y pasan a la segunda línea si no caben, sin recortar.

## Reglas de la plataforma

- Solo dentro de un `DSSegmentedButton`.
- No es un segmento de `UISegmentedControl`: es de marca, con los tokens `segmented-button-item.*`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** botón (`.isButton`), con el rasgo `.selected` en el elegido y `.notEnabled` si está deshabilitado.

**VoiceOver**

- Lee la etiqueta y el detalle (o el `accessibilityLabel` del segmento de icono), «botón», «seleccionado» si lo está, la posición que da el grupo y «atenuado» si está deshabilitado.

## Código

> **Ejemplo de referencia, sin compilar.** Los colores salen de los tokens (`segmented-button-item.selected.bg.default` → `DSTokens.segmentedButtonItemSelectedBgDefault`).

### SwiftUI · Segmento deshabilitado

```swift
DSSegmentedButtonItem(value: "24", label: "24 meses")
    .disabled(true)
    .accessibilityHint("El plazo de 24 meses es para compras de más de $5,000")
    .accessibilityIdentifier("credit-term-24")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
