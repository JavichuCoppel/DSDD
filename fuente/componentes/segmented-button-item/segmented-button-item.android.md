---
# BORRADOR (13/12/2026). Lo propio de Android; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: RadioButton del framework sin círculo (android:button="@null"), con el fondo y los colores de los tokens
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: Vista propia del DSDD (DsSegmentedButtonItem), un Box con Modifier.selectable y Role.RadioButton
---

# SegmentedButtonItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:id` del `RadioButton` (por confirmar): su `tag` ya lleva `data.value` | `Modifier.testTag` |
| `data.value` | `tag` del `RadioButton` | Parámetro `value` |
| `data.icon` | `android:drawableTop` o un `ImageView` en una vista propia (por confirmar), con el texto oculto | Parámetro `icon`, que pinta un `Icon` con `contentDescription = null` |
| `data.label` | `android:text`; con icono, `contentDescription` | Parámetro `label`; con icono, la `contentDescription` del segmento |
| `data.detail` | Una segunda línea en el texto, con un `TextAppearanceSpan` (por confirmar) | Parámetro `detail`, un segundo `Text` debajo de la etiqueta, con la semántica fusionada (`Modifier.semantics(mergeDescendants = true)`) |
| `state.selected` | `isChecked`: lo pone el `RadioGroup` | `selected`: su `value` es el de la fila |
| `state.disabled` | `isEnabled = false` | Parámetro `disabled` (`enabled = false` en `Modifier.selectable`) |
| `accessibility.hint` | `ViewCompat.setStateDescription` o `tooltipText` (por confirmar) | `Modifier.semantics { stateDescription = … }` (por confirmar) |

## Área táctil y texto

- El segmento entero: su área táctil, de 48 × 48 dp como mínimo, que crece en vertical sin que crezca el segmento.
- **Texto escalable:** la etiqueta y el detalle, en sp, crecen con el tamaño de fuente del sistema y pasan a la segunda línea si no caben, sin recortar.

## Reglas de la plataforma

- Solo dentro de un `DsSegmentedButton`.
- Sin la onda de Material: el pulsado es el sombreado `segmented-button-item.unselected.bg.active`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.RadioButton`, con `selected` en la semántica del elegido.

**TalkBack**

- Lee la etiqueta y el detalle (o la `contentDescription` del segmento de icono), «botón de opción», «seleccionado» si lo está, y «desactivado» si lo está.

## Código

> **Ejemplo de referencia, sin compilar.** Los colores salen de los tokens (`segmented-button-item.unselected.bg.hover` → `DsTokens.SegmentedButtonItemUnselectedBgHover`).

### Compose · Segmento deshabilitado

```kotlin
DsSegmentedButtonItem(
    value = "24",
    label = "24 meses",
    disabled = true,
    modifier = Modifier.testTag("credit-term-24"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
