---
# BORRADOR (13/12/2026). Lo propio de iOS; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), una UIView con su etiqueta, su detalle o su icono, dentro del DSSegmentedButton
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButtonItem), dentro del DSSegmentedButton
---

# SegmentedButtonItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` |
| `data.icon` | Propiedad `icon`, un `UIImageView` no accesible: solo con `.icon`, o delante de la etiqueta en una `UIStackView` con `spacing` de `segmented-button.leading.gap` | Parámetro `icon`, un `Image` con `.accessibilityHidden(true)`: solo, o delante de la etiqueta en un `HStack`, de `segmented-button.leading.icon-size`. Con `image` a la vez, no se pinta |
| `data.image` | Propiedad `image`, un `UIImageView` no accesible con la imagen en `.alwaysOriginal` y `contentMode = .scaleAspectFit`, de `segmented-button.image.height` de alto, solo con `.image` | Parámetro `image`, un `Image` con `.renderingMode(.original)`, `.resizable().scaledToFit()` y `.accessibilityHidden(true)`, de `segmented-button.image.height` de alto, solo con `.image`; deshabilitado, con `.opacity` de `segmented-button-item.image.disabled-opacity` |
| `data.imageOnDark` | Propiedad `imageOnDark`, o la variante oscura del recurso del catálogo (por confirmar) | Parámetro `imageOnDark`: el DS lo pinta en Coppel Dark, en todos los segmentos; sin él, `image` en todas partes |
| `data.label` | Propiedad `label`, también con un icono delante; con `.icon` o `.image`, el `accessibilityLabel` | Parámetro `label`, también con un icono delante, en dos líneas entre palabras si no cabe; con `.icon` o `.image`, el `.accessibilityLabel` |
| `data.detail` | Propiedad `detail`, una segunda `UILabel`; el `accessibilityLabel` del segmento une las dos | Parámetro `detail`, un segundo `Text`, con `.accessibilityElement(children: .combine)` |
| `state.selected` | `isSelected`: lo pone el `DSSegmentedButton` | Lo calcula el `DSSegmentedButton` con su `selection` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

## Área táctil y texto

- El segmento entero: su área táctil, de 44 × 44 pt como mínimo, que crece en vertical sin que crezca el segmento.
- **La etiqueta en dos líneas:** si no cabe, se parte entre palabras y centrada (`numberOfLines = 0` con `.byWordWrapping`, o `.multilineTextAlignment(.center)` sin `.lineLimit(1)`); el detalle, igual, solo entre palabras.
- **Dynamic Type:** la etiqueta y el detalle crecen con el tamaño de texto del sistema y pasan a la línea siguiente si no caben, solo entre palabras y sin recortar; el segmento crece como mínimo hasta su palabra más larga (lo decide el SegmentedButton).

## Reglas de la plataforma

- Solo dentro de un `DSSegmentedButton`.
- No es un segmento de `UISegmentedControl`: es de marca, con los tokens `segmented-button-item.*`.
- La imagen no se tiñe (`.alwaysOriginal`, `.renderingMode(.original)`) ni se recorta: con el tema Coppel Dark, en todos los segmentos, se pinta su versión para fondo oscuro (`imageOnDark`, o la variante oscura del recurso del catálogo; por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** botón (`.isButton`), con el rasgo `.selected` en el elegido y `.notEnabled` si está deshabilitado.

**VoiceOver**

- Lee la etiqueta y el detalle (o el `accessibilityLabel` del segmento de icono o de imagen), «botón», «seleccionado» si lo está, la posición que da el grupo y «atenuado» si está deshabilitado.
- El icono de delante de la etiqueta y la imagen no se leen.

## Código

> **Ejemplo de referencia, sin compilar.** Los colores salen de los tokens (`segmented-button-item.selected.bg.default` → `DSTokens.segmentedButtonItemSelectedBgDefault`).

### SwiftUI · Segmento deshabilitado

```swift
DSSegmentedButtonItem(value: "18", label: "18 meses")
    .disabled(true)
    .accessibilityHint("El plazo de 18 meses es para compras de más de $5,000")
    .accessibilityIdentifier("credit-term-24")
```

### SwiftUI · Solo con el logo de Coppel

```swift
DSSegmentedButtonItem(value: "coppel", image: .coppelPrimaryBlue, imageOnDark: .coppelPrimaryWhite, label: "Crédito Coppel")
    .accessibilityIdentifier("payment-coppel")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Contrato 0.2.0: `icon` también delante de la etiqueta con `.text` o `.detail`, y la propiedad nueva `logo`, excluyente con `icon`; la etiqueta, en dos líneas entre palabras si no cabe |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: propiedades `image` e `imageOnDark`, solo con `.image`; se retira `logo`; token `segmented-button-item.image.disabled-opacity` en lugar de `segmented-button-item.logo.disabled-opacity`. Sin énfasis primario con la imagen (constraint del contrato, 15/12/2026): su versión para fondo oscuro, solo en Coppel Dark |
