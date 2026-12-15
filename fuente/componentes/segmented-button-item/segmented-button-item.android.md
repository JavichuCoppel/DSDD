---
# BORRADOR (13/12/2026). Lo propio de Android; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: RadioButton del framework sin círculo (android:button="@null"), con el fondo y los colores de los tokens
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DsSegmentedButtonItem), un Box con Modifier.selectable y Role.RadioButton
---

# SegmentedButtonItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:id` del `RadioButton` (por confirmar): su `tag` ya lleva `data.value` | `Modifier.testTag` |
| `data.value` | `tag` del `RadioButton` | Parámetro `value` |
| `data.icon` | Con `icon`, `android:drawableTop` o un `ImageView` en una vista propia (por confirmar), con el texto oculto; con `text` o `detail`, `android:drawableStart` con `android:drawablePadding` de `segmented-button.leading.gap` (por confirmar) | Parámetro `icon`, que pinta un `Icon` con `contentDescription = null`: solo, o delante de la etiqueta en un `Row`, de `segmented-button.leading.icon-size`. Con `image` a la vez, no se pinta |
| `data.image` | Un `ImageView` centrado en una vista propia, con `contentDescription` nula y sin `tint`, de `segmented-button.image.height` de alto y `adjustViewBounds` (por confirmar) | Parámetro `image`, un `Painter`: un `Image` con `contentDescription = null`, sin `colorFilter`, de `segmented-button.image.height` de alto y `ContentScale.Fit`, solo con `type` `Image`; deshabilitado, con `Modifier.alpha` de `segmented-button-item.image.disabled-opacity` |
| `data.imageOnDark` | El recurso en `drawable-night`, o un segundo `Drawable` que la vista pinta con el tema oscuro (por confirmar) | Parámetro `imageOnDark`, otro `Painter`: el DS lo pinta en Coppel Dark, en todos los segmentos; sin él, `image` en todas partes |
| `data.label` | `android:text`; con `type` `icon` o `image`, `contentDescription` | Parámetro `label`, también con un icono delante, en dos líneas entre palabras si no cabe; con `type` `icon` o `image`, la `contentDescription` del segmento |
| `data.detail` | Una segunda línea en el texto, con un `TextAppearanceSpan` (por confirmar) | Parámetro `detail`, un segundo `Text` debajo de la etiqueta, con la semántica fusionada (`Modifier.semantics(mergeDescendants = true)`) |
| `state.selected` | `isChecked`: lo pone el `RadioGroup` | `selected`: su `value` es el de la fila |
| `state.disabled` | `isEnabled = false` | Parámetro `disabled` (`enabled = false` en `Modifier.selectable`) |
| `accessibility.hint` | `ViewCompat.setStateDescription` o `tooltipText` (por confirmar) | `Modifier.semantics { stateDescription = … }` (por confirmar) |

## Área táctil y texto

- El segmento entero: su área táctil, de 48 × 48 dp como mínimo, que crece en vertical sin que crezca el segmento.
- **La etiqueta en dos líneas:** si no cabe, se parte entre palabras y centrada (`TextAlign.Center`, `Hyphens.None`, sin `maxLines`); el detalle, igual, solo entre palabras.
- **Texto escalable:** la etiqueta y el detalle, en sp, crecen con el tamaño de fuente del sistema y pasan a la línea siguiente si no caben, solo entre palabras y sin recortar; el segmento crece como mínimo hasta su palabra más larga (lo decide el SegmentedButton).

## Reglas de la plataforma

- Solo dentro de un `DsSegmentedButton`.
- Sin la onda de Material: el pulsado es el sombreado `segmented-button-item.unselected.bg.active`.
- La imagen no se tiñe (sin `tint` ni `colorFilter`) ni se recorta: con el tema Coppel Dark, en todos los segmentos, se pinta su versión para fondo oscuro (`imageOnDark`, o el recurso `-night`; por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.RadioButton`, con `selected` en la semántica del elegido.

**TalkBack**

- Lee la etiqueta y el detalle (o la `contentDescription` del segmento de icono o de imagen), «botón de opción», «seleccionado» si lo está, y «desactivado» si lo está.
- El icono de delante de la etiqueta y la imagen no se leen: `contentDescription = null`.

## Código

> **Ejemplo de referencia, sin compilar.** Los colores salen de los tokens (`segmented-button-item.unselected.bg.hover` → `DsTokens.SegmentedButtonItemUnselectedBgHover`).

### Compose · Segmento deshabilitado

```kotlin
DsSegmentedButtonItem(
    value = "18",
    label = "18 meses",
    disabled = true,
    modifier = Modifier.testTag("credit-term-24"),
)
```

### Compose · Solo con el logo de Coppel

```kotlin
DsSegmentedButtonItem(value = "coppel", label = "Crédito Coppel", image = DsLogos.CoppelPrimaryBlue, imageOnDark = DsLogos.CoppelPrimaryWhite, modifier = Modifier.testTag("payment-coppel"))
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Contrato 0.2.0: `icon` también delante de la etiqueta con `type` `text` o `detail`, y el parámetro nuevo `logo`, excluyente con `icon`; la etiqueta, en dos líneas entre palabras si no cabe |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: parámetros `image` e `imageOnDark`, solo con `type` `Image`; se retira `logo`; token `segmented-button-item.image.disabled-opacity` en lugar de `segmented-button-item.logo.disabled-opacity`. Sin énfasis primario con la imagen (constraint del contrato, 15/12/2026): su versión para fondo oscuro, solo en Coppel Dark |
