---
# BORRADOR (28/11/2026, CDS-T58). Lo propio de Android; el contrato común está en countdown.contrato.json y la guía en countdown.guia.md.
component: countdown
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 28/11/2026
    base: Vista propia, DsCountdownView, sobre LinearLayout con TextView, y la pausa como DsIconButton; por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 28/11/2026
    base: Composable propio, DsCountdown, sobre Column, FlowRow y Text, con DsIconButton para la pausa; por confirmar con desarrollo
---

# Countdown · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.endsAt` | `endsAt`, un `Instant` que la vista lee de un texto ISO 8601 (`app:endsAt`) | `endsAt: Instant` |
| `data.label` | `app:countdownLabel` | `label` |
| `data.endedText` | `app:endedText` | `endedText` |
| `bindings.paused` | `paused` | `paused` |
| `config.variant` | `app:variant` (`boxed`, `inline`) | `variant: CountdownVariant` |
| `config.size` | `app:size` (`md`, `lg`) | `size: CountdownSize` |
| `config.seconds` | `app:seconds` (`last_hour`, `always`, `never`) | `seconds: CountdownSeconds` |
| `config.pausable` | `app:pausable` | `pausable` |
| `accessibility.pauseLabel` | `contentDescription` del `DsIconButton` de la pausa mientras la cuenta se actualiza | `pauseLabel` |
| `accessibility.resumeLabel` | `contentDescription` del `DsIconButton` de la pausa mientras está detenida | `resumeLabel` |
| `events.onPausedChange` | `setOnPausedChangeListener` | `onPausedChange` |
| `events.onEnd` | `setOnEndListener` | `onEnd` |

## Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `boxed` | `LinearLayout` vertical con la etiqueta y una fila de cajas (`FlexboxLayout`, por confirmar) que pasa a la línea siguiente si no cabe | `Column` con la etiqueta y un `FlowRow` de cajas; las cajas comparten ancho con `IntrinsicSize.Max` |
| `inline` | Un `TextView` con un `SpannableString` (las cifras en `countdown.inline.value-font-weight`) y la pausa detrás | Un `Text` con `AnnotatedString` y la pausa detrás, en un `FlowRow` |

## Área táctil y texto

- La pausa es un IconButton `sm`: su área táctil, 48 × 48 dp.
- Lo demás no se pulsa y no tiene área.
- Las cifras usan `fontFeatureSettings = "tnum"`, para que la cuenta no baile al cambiar.
- El texto sigue el tamaño de letra del sistema (`sp`); las cajas crecen con él y pasan a la línea siguiente sin partir una unidad.

## Reglas de la plataforma

- Los colores, las tipografías y las medidas salen del tema del DS, que lee los tokens `countdown.*`; la pausa, de los del IconButton.
- El tiempo que falta se calcula con `endsAt` menos la hora del sistema en cada tic (`LaunchedEffect` con `delay` en Compose, `Handler` en
  XML), nunca restando a un contador. El tic es de un segundo si se ven los segundos y, si no, se alinea con el cambio de minuto.
- La cuenta solo corre con la pantalla a la vista (`repeatOnLifecycle(STARTED)`); al volver, se recalcula.
- Con `paused`, el tic se detiene; `onEnd` se emite igualmente al llegar a `endsAt`.
- Las cifras cambian sin animación, también con las animaciones del sistema apagadas.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** temporizador, sin rol propio en Android: un grupo con `contentDescription` (`mergeDescendants` en
  Compose, `importantForAccessibility` en XML) y `liveRegion` apagado.

**TalkBack**

- La cuenta se lee como un solo elemento, con la etiqueta y el tiempo en palabras («Termina en 2 días, 8 horas y 24 minutos»); la
  descripción se reescribe una vez por minuto y no se anuncia sola (`liveRegion = None`).
- `endedText` se anuncia una vez, en una región `Polite` (`LiveRegionMode.Polite` en Compose, `ACCESSIBILITY_LIVE_REGION_POLITE` en XML).
- La pausa se anuncia como botón con el nombre de lo que hará, que cambia al pulsarla: «Pausar la cuenta regresiva» o «Reanudar la cuenta regresiva». No es un botón de alternar: sin `toggleable` ni `stateDescription`.

**Orden del foco**

- La cuenta y después la pausa.

## Código

> **Ejemplos de referencia, sin compilar.**

### XML · Uso

```
<mx.coppel.dsdd.countdown.DsCountdownView
    android:id="@+id/cuentaHotSale"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:tag="hot-sale-countdown"
    app:variant="boxed"
    app:countdownLabel="Termina en"
    app:endsAt="2026-12-01T23:59:00-06:00"
    app:endedText="La oferta terminó" />
```

### XML · Componente

```
class DsCountdownView(context: Context, attrs: AttributeSet?) : LinearLayout(context, attrs) {
    var endsAt: Instant = Instant.now()
    var paused = false
    var onEnd: (() -> Unit)? = null
    private val tic = object : Runnable {
        override fun run() {
            val falta = Duration.between(Instant.now(), endsAt).coerceAtLeast(Duration.ZERO)
            pintar(falta) // cajas o texto, y contentDescription en palabras
            if (falta.isZero) { onEnd?.invoke(); return }
            if (!paused) postDelayed(this, siguienteTic(falta))
        }
    }
}
```

### Jetpack Compose · Uso

```
DsCountdown(
    endsAt = Instant.parse("2026-12-02T05:59:00Z"),
    label = "Termina en",
    endedText = "La oferta terminó",
    paused = pausada,
    onPausedChange = { pausada = it },
    onEnd = { ofertaVigente = false },
    modifier = Modifier.testTag("hot-sale-countdown"),
)
```

### Jetpack Compose · Componente

```
@Composable
fun DsCountdown(endsAt: Instant, label: String, modifier: Modifier = Modifier, endedText: String? = null,
    variant: CountdownVariant = CountdownVariant.Boxed, size: CountdownSize = CountdownSize.Md,
    seconds: CountdownSeconds = CountdownSeconds.LastHour, pausable: Boolean = true, paused: Boolean = false,
    onPausedChange: (Boolean) -> Unit = {}, onEnd: () -> Unit = {}, pauseLabel: String = "Pausar la cuenta regresiva",
    resumeLabel: String = "Reanudar la cuenta regresiva") {
    var ahora by remember { mutableStateOf(Instant.now()) }
    val falta = Duration.between(ahora, endsAt).coerceAtLeast(Duration.ZERO)
    LaunchedEffect(ahora, paused) { if (!paused && !falta.isZero) { delay(siguienteTic(falta, seconds)); ahora = Instant.now() } }
    LaunchedEffect(endsAt) { delay(Duration.between(Instant.now(), endsAt).toMillis().coerceAtLeast(0)); ahora = Instant.now(); onEnd() }
    if (falta.isZero && endedText != null) {
        Text(endedText, modifier.semantics { liveRegion = LiveRegionMode.Polite })
        return
    }
    val unidades = partes(falta, seconds)
    FlowRow(modifier) {
        Column(Modifier.clearAndSetSemantics { contentDescription = "$label ${enPalabras(unidades)}" }) {
            Text(label)
            FlowRow(Modifier.height(IntrinsicSize.Max)) { unidades.forEach { CajaUnidad(it, variant, size) } }
        }
        if (pausable) DsIconButton(icon = if (paused) DsIcons.Play else DsIcons.Pause, label = if (paused) resumeLabel else pauseLabel,
            variant = IconButtonVariant.TertiaryNeutral, size = IconButtonSize.Sm, onClick = { onPausedChange(!paused) })
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión. En Android no había Timer en producción (la página de Android Beta está vacía): sale del de Web y de iOS |
