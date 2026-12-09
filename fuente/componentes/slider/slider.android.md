---
# BORRADOR (23/11/2026). Lo propio de Android; el contrato común está en slider.contrato.json y la guía en slider.guia.md.
component: slider
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Slider y RangeSlider de Material 3 para Compose, con el pulgar y la pista propios del DS (parámetros thumb y track)
  xml:
    name: Views (XML)
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Slider y RangeSlider de Material Components, con los colores y medidas de los tokens
---

# Slider · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose | Views (XML) |
|---|---|---|
| `componentId` | `Modifier.testTag` | `android:tag` o `contentDescription` de test (por confirmar) |
| `data.unit` | Parámetro `unit` del envoltorio del DS | Propiedad `unit` del envoltorio del DS |
| `data.label` | Parámetro `label` del envoltorio del DS | Atributo `app:dsLabel` del envoltorio (por confirmar) |
| `bindings.value` | `value: Float` del `Slider`, o `value.start` del `RangeSlider` | `value` del `Slider`, o `values[0]` del `RangeSlider` |
| `bindings.endValue` | `value.endInclusive` del `RangeSlider` | `values[1]` del `RangeSlider` |
| `config.variant` | `Slider` (`single`) o `RangeSlider` (`range`) | `Slider` o `RangeSlider` |
| `config.size` | Parámetro `size`; las apps usan `lg` | Estilo del DS por tamaño; las apps usan `lg` |
| `config.format` | Parámetro `format`, que escribe con `NumberFormat` de `es-MX` (por confirmar) | `LabelFormatter` propio del DS (por confirmar) |
| `config.values` | Parámetro `values: List<Float>`: `Slider` sobre los índices (`valueRange = 0f..(n - 1)`, `steps = n - 2`) y el valor de la lista al emitir (por confirmar) | Propiedad `values` del envoltorio: `valueFrom = 0`, `valueTo = n - 1`, `stepSize = 1` y un `LabelFormatter` con el valor de la lista (por confirmar) |
| `config.showValue` | Parámetro `showValue` | Propiedad `showValue` del envoltorio |
| `config.showMarks` | `steps` del `Slider` con las marcas del DS; sin ellas, `steps` y la pista lisa | `app:tickVisible` |
| `config.showLimits` | Parámetro `showLimits` | Propiedad `showLimits` del envoltorio |
| `config.min` | `valueRange.start` | `android:valueFrom` |
| `config.max` | `valueRange.endInclusive` | `android:valueTo` |
| `config.step` | `steps = ((max - min) / step) - 1` | `android:stepSize` |
| `state.disabled` | `enabled = false` (Compose lo invierte) | `isEnabled = false` |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` | `contentDescription` |
| `accessibility.startLabel` | `contentDescription` del primer pulgar (por confirmar) | Por confirmar: el `RangeSlider` de Views no nombra cada pulgar |
| `accessibility.endLabel` | `contentDescription` del segundo pulgar (por confirmar) | Por confirmar |
| `events.onValueChange` | `onValueChange: (Float) -> Unit`, o `value.start` del `RangeSlider` | `addOnChangeListener`, con `fromUser` |
| `events.onEndValueChange` | `value.endInclusive` en `onValueChange` del `RangeSlider` | `addOnChangeListener` del `RangeSlider`, `values[1]` |
| `events.onChangeEnd` | `onValueChangeFinished` | `addOnSliderTouchListener`, `onStopTrackingTouch` |

## Área táctil y texto

- **Área de cada pulgar:** 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), centrada en el pulgar. El pulgar no crece: crece su área.
- **Área de la pista:** toda la fila de la pista mide lo que el área del pulgar, y tocar en ella lleva hasta ahí el pulgar más cercano, como hace Material.
- **Rango:** cuando los pulgares se acercan más que su área, el área de cada uno se corta en el punto medio entre los dos; en el máximo, responde el que se puede mover hacia fuera. Nunca se pisan.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La etiqueta, el valor y los límites crecen hacia abajo; la pista no cambia de grosor.

## Reglas de la plataforma

- Los colores salen de los tokens `slider.*`: nunca un color suelto.
- El pulgar de Material 3 es una línea vertical: se sustituye por el círculo del DS (parámetro `thumb` en Compose; `thumbRadius`, `thumbTintList` y `haloRadius` a cero en Views), del color de `slider.thumb.bg.*`.
- La pista se corta a `slider.track-gap` de cada pulgar, como la de Material 3 desde 2024, y lleva sus puntos de fin del color del relleno.
- **Valores irregulares (`config.values`).** El `stepSize` de Views y el `steps` de Compose solo hacen pasos iguales: con una lista irregular, el Slider va sobre sus índices y el envoltorio del DS traduce el índice al valor de la lista en `onValueChange` y en `stateDescription`. Las marcas son las de cada índice.
- Los dos pulgares del rango pueden coincidir: en Views, `minSeparation` en 0.
- Sin la burbuja de valor de Material (`labelBehavior = gone` en Views; sin `Label` en Compose): el valor va encima de la pista.
- Con «Quitar animaciones» del sistema, el pulgar salta a su sitio sin transición.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** control deslizante, uno por pulgar (`ProgressBarRangeInfo` en la semántica)

**Interacción con teclado y TalkBack**

- TalkBack lee el nombre (la etiqueta o `contentDescription`), el valor con formato (`stateDescription`: «$1,299») y el rol.
- Deslizar arriba o abajo con un dedo, o subir y bajar el volumen con el foco en el pulgar, sube o baja un paso (`setProgress` de la semántica).
- Con un teclado físico, las flechas suben o bajan un paso.
- En el rango, cada pulgar es un elemento de TalkBack con su nombre: «Precio, mínimo».
- Con `state.disabled`, TalkBack lo anuncia como desactivado.

**Semántica**

- `Modifier.semantics { stateDescription = … }` con el valor escrito con `config.format`, para que TalkBack no lea un porcentaje.

## Código

### Jetpack Compose · Valor único

```
var plazo by rememberSaveable { mutableFloatStateOf(12f) }

DsSlider(
    value = plazo,
    onValueChange = { plazo = it },
    label = "Plazo",
    valueRange = 6f..48f,
    step = 6f,
    format = SliderFormat.Number,
    unit = "meses",
    showMarks = true,
    modifier = Modifier.testTag("credit-term"),
)
```

### Jetpack Compose · Rango

```
var precio by rememberSaveable(stateSaver = RangeSaver) { mutableStateOf(1299f..5000f) }

DsRangeSlider(
    value = precio,
    onValueChange = { precio = it },
    onValueChangeFinished = { buscar(precio) },
    label = "Precio",
    valueRange = 0f..20000f,
    step = 1f,
    format = SliderFormat.Currency,
    modifier = Modifier.testTag("filter-price"),
)
```

### Views (XML) · Valor único

```
<com.google.android.material.slider.Slider
    android:id="@+id/credit_term"
    android:valueFrom="6"
    android:valueTo="48"
    android:stepSize="6"
    app:labelBehavior="gone"
    style="@style/Widget.DS.Slider.Lg" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Primera versión, propuesta desde el inventario del Slider de producción de Android, con la API del contrato |
