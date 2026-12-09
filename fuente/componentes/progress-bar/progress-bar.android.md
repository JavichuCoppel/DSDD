---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en progress-bar.contrato.json y la guía en progress-bar.guia.md.
component: progress-bar
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: LinearProgressIndicator de Material Components, con hueco y marca de fin
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: LinearProgressIndicator de Material 3, envuelto en DsProgressBar
---

# ProgressBar · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.label` | Un `TextView` encima, enlazado con `labelFor` | Parámetro `label` de `DsProgressBar`, que pinta un `Text` y da el nombre a la barra |
| `data.valueText` | `stateDescription` del indicador y el texto del valor | Parámetro `valueText`, que va a `semantics { stateDescription }` y al texto del valor |
| `data.value` | `setProgressCompat(value, animated)` | Parámetro `value`, que pasa `progress = { value / max }` |
| `config.size` | `app:trackThickness` con `@dimen/progress_bar_size_<tamaño>_height` | Parámetro `size`, que fija el grosor con `DsTokens.ProgressBarSize<Tamaño>Height` |
| `config.showValue` | Un `TextView` del valor, a la derecha de la etiqueta | Parámetro `showValue` |
| `config.max` | `android:max` | Parámetro `max` |
| `state.indeterminate` | `android:indeterminate` | Parámetro `indeterminate`: llama a la versión de `LinearProgressIndicator` sin `progress` |
| `accessibility.label` | `contentDescription` del indicador | Parámetro `accessibilityLabel`, que va a `semantics { contentDescription }` |

## Variantes

Sin variantes de color. En las apps se usa `config.size` `lg`.

## Estados

- **Hueco y marca de fin:** `gapSize` y `drawStopIndicator` en Compose, con `progress-bar.track-gap` y el color `progress-bar.stop.bg.default`; en XML, `app:indicatorTrackGapSize` y `app:trackStopIndicatorSize`. Desde qué versión de Material los tiene cada tecnología, por confirmar.
- **Indeterminada:** la animación de Material se sustituye por la del DS, con `progress-bar.loop-duration`. Cómo se cambia su duración en Compose y en XML, por confirmar.
- **«Reducir movimiento»:** si el sistema tiene las animaciones quitadas (escala de animación en 0), el tramo queda quieto en el centro y pulsa hasta `progress-bar.pulse-opacity`, y el relleno salta sin transición. Cómo se lee ese ajuste en cada tecnología, por confirmar.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y el valor escalan con el tamaño de letra del sistema, en sp; si no caben en una línea, la etiqueta pasa a dos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `progress-bar.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor, `match_parent` o `fillMaxWidth`.
- Esquinas redondas en el relleno y en la pista: `StrokeCap.Round` en Compose y `app:trackCornerRadius` en XML, con `progress-bar.radius`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** barra de progreso (`ProgressBarRangeInfo`).

**TalkBack**

- `LinearProgressIndicator` anuncia el porcentaje con su `ProgressBarRangeInfo`; con `data.valueText`, `stateDescription` lo sustituye y TalkBack dice «Paso 2 de 4».
- En la indeterminada, `ProgressBarRangeInfo.Indeterminate`: TalkBack la anuncia en curso, sin valor.
- El nombre sale de la etiqueta o de `accessibility.label` en `contentDescription`. La etiqueta visible no se lee dos veces: el `Text` de la etiqueta va con `clearAndSetSemantics` y su texto pasa al indicador (por confirmar en XML).
- Un cambio de valor no se anuncia solo. El resultado, al terminar, lo dice otro componente.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`progress-bar.fill.bg.default` → `@color/progress_bar_fill_bg_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.google.android.material.progressindicator.LinearProgressIndicator
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="checkout-progress"
    android:max="4"
    android:progress="2"
    app:trackThickness="@dimen/progress_bar_size_lg_height"
    app:trackCornerRadius="@dimen/progress_bar_radius"
    app:indicatorColor="@color/progress_bar_fill_bg_default"
    app:trackColor="@color/progress_bar_track_bg_default"
    app:indicatorTrackGapSize="@dimen/progress_bar_track_gap"
    app:trackStopIndicatorSize="@dimen/progress_bar_size_lg_height" />
```

### Jetpack Compose · Uso

```kotlin
DsProgressBar(label = "Elige cómo quieres pagar", value = 2f, max = 4f, valueText = "Paso 2 de 4")

DsProgressBar(label = "Validando tu solicitud", indeterminate = true)
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsProgressBar(
    modifier: Modifier = Modifier,
    label: String? = null,
    valueText: String? = null,
    value: Float = 0f,
    size: ProgressBarSize = ProgressBarSize.Lg,
    showValue: Boolean = true,
    max: Float = 100f,
    indeterminate: Boolean = false,
    accessibilityLabel: String? = null,
) {
    val porcentaje = ((value.coerceIn(0f, max) / max) * 100).roundToInt()
    val nombre = label ?: accessibilityLabel
    Column(modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(DsTokens.ProgressBarLabelGap)) {
        Row(Modifier.fillMaxWidth().clearAndSetSemantics {}, horizontalArrangement = Arrangement.SpaceBetween) {
            label?.let { Text(it, color = DsTokens.ProgressBarLabelTextDefault, style = size.textStyle) }
            if (showValue && !indeterminate) Text(valueText ?: "$porcentaje%", color = DsTokens.ProgressBarValueTextDefault, style = size.textStyle)
        }
        val semantica = Modifier.fillMaxWidth().height(size.height).semantics {
            nombre?.let { contentDescription = it }
            if (!indeterminate) valueText?.let { stateDescription = it }
        }
        if (indeterminate) {
            // La animación del DS (progress-bar.loop-duration) y su versión quieta con «reducir movimiento»: por confirmar
            LinearProgressIndicator(modifier = semantica, color = DsTokens.ProgressBarFillBgDefault,
                trackColor = DsTokens.ProgressBarTrackBgDefault, strokeCap = StrokeCap.Round, gapSize = DsTokens.ProgressBarTrackGap)
        } else {
            LinearProgressIndicator(progress = { value.coerceIn(0f, max) / max }, modifier = semantica,
                color = DsTokens.ProgressBarFillBgDefault, trackColor = DsTokens.ProgressBarTrackBgDefault,
                strokeCap = StrokeCap.Round, gapSize = DsTokens.ProgressBarTrackGap,
                drawStopIndicator = { /* punto de progress-bar.stop.bg.default al final de la pista */ })
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
