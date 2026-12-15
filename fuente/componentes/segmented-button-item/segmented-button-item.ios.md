---
# BORRADOR (13/12/2026). Lo propio de iOS; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), una UIView con su etiqueta, su detalle o su icono, dentro del DSSegmentedButton
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), dentro del DSSegmentedButton
---

# SegmentedButtonItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.icon` | Propiedad `icon`, un `UIImageView` no accesible: solo con `.icon`, o delante de la etiqueta en una `UIStackView` con `spacing` de `segmented-button.leading.gap` | Parámetro `icon`, un `Image` con `.accessibilityHidden(true)`: solo, o delante de la etiqueta en un `HStack`, de `segmented-button.leading.icon-size` |
| `data.logo` | Propiedad `logo`, un `UIImageView` no accesible con la imagen del logotipo en `.alwaysOriginal`, de `segmented-button.logo.height` de alto | Parámetro `logo`, un `Image` del logotipo con `.renderingMode(.original)`, `.resizable().scaledToFit()` y `.accessibilityHidden(true)`; deshabilitado, con `.opacity` de `segmented-button-item.logo.disabled-opacity`. `.coppelSecondary` (el logo de Coppel apilado) lleva las dos versiones de la librería y el DS pinta la de fondo oscuro (`color=white`) sobre el énfasis y en Coppel Dark |
| `data.label` | Propiedad `label`, también con un icono o un logotipo delante; con `.icon`, el `accessibilityLabel` | Parámetro `label`, también con un icono o un logotipo delante, en dos líneas entre palabras si no cabe; con `.icon`, el `.accessibilityLabel` |
| `data.detail` | Propiedad `detail`, una segunda `UILabel`; el `accessibilityLabel` del segmento une las dos | Parámetro `detail`, un segundo `Text`, con `.accessibilityElement(children: .combine)` |
| `state.selected` | `isSelected`: lo pone el `DSSegmentedButton` | Lo calcula el `DSSegmentedButton` con su `selection` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

## Área táctil y texto

- El segmento entero: su área táctil, de 44 × 44 pt como mínimo, que crece en vertical sin que crezca el segmento.
- **La etiqueta en dos líneas:** si no cabe, se parte entre palabras y centrada (`numberOfLines = 0` con `.byWordWrapping`, o `.multilineTextAlignment(.center)` sin `.lineLimit(1)`); el detalle sigue en una línea.
- **Dynamic Type:** la etiqueta y el detalle crecen con el tamaño de texto del sistema y pasan a la segunda línea si no caben, sin recortar.

## Reglas de la plataforma

- Solo dentro de un `DSSegmentedButton`.
- No es un segmento de `UISegmentedControl`: es de marca, con los tokens `segmented-button-item.*`.
- El logotipo no se tiñe (`.alwaysOriginal`, `.renderingMode(.original)`): sobre el relleno de marca y con el tema Coppel Dark se pinta su versión para fondo oscuro, la variante oscura del recurso del catálogo (por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** botón (`.isButton`), con el rasgo `.selected` en el elegido y `.notEnabled` si está deshabilitado.

**VoiceOver**

- Lee la etiqueta y el detalle (o el `accessibilityLabel` del segmento de icono), «botón», «seleccionado» si lo está, la posición que da el grupo y «atenuado» si está deshabilitado.
- El icono y el logotipo de delante de la etiqueta no se leen.

## Código

> **Ejemplo de referencia, sin compilar.** Los colores salen de los tokens (`segmented-button-item.selected.bg.default` → `DSTokens.segmentedButtonItemSelectedBgDefault`).

### SwiftUI · Segmento deshabilitado

```swift
DSSegmentedButtonItem(value: "24", label: "24 meses")
    .disabled(true)
    .accessibilityHint("El plazo de 24 meses es para compras de más de $5,000")
    .accessibilityIdentifier("credit-term-24")
```

### SwiftUI · Con el logo de Coppel delante

```swift
DSSegmentedButtonItem(value: "coppel", logo: .coppelSecondary, label: "Crédito")
    .accessibilityIdentifier("payment-coppel")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Contrato 0.2.0: `icon` también delante de la etiqueta con `.text` o `.detail`, y la propiedad nueva `logo`, excluyente con `icon`; la etiqueta, en dos líneas entre palabras si no cabe |
