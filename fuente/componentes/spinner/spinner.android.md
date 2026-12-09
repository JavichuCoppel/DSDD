---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en spinner.contrato.json y la guía en spinner.guia.md.
component: spinner
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Column propia del DS con el icono loader de la librería, girado con rememberInfiniteTransition
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DSSpinnerView propia del DS, un LinearLayout vertical con un ImageView que gira con un ObjectAnimator y un TextView
---

# Spinner · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose | XML |
|---|---|---|
| `componentId` | `Modifier.testTag` | `android:tag` (por confirmar) |
| `data.label` | Parámetro `label` | Atributo `app:label` |
| `config.size` | Parámetro `size` | Atributo `app:spinnerSize` |
| `config.appearance` | Parámetro `appearance = SpinnerAppearance.Brand` o `.BrandNavy`: los cuatro puntos en lugar del icono | Atributo `app:appearance="brand"` o `"brand_navy"` |
| `config.labelHidden` | Parámetro `labelHidden`: sin texto visible, el `label` queda en `contentDescription` | Atributo `app:labelHidden`: `TextView` en `GONE` y el texto en `contentDescription` |

## Solo en esta plataforma

- No se usa `CircularProgressIndicator`: dibuja un arco de Material, y el DS usa el icono `loader` de la librería en todas las plataformas.
- «Reducir movimiento» en Android es «Quitar animaciones» (escala de animación a cero): se lee con `Settings.Global.ANIMATOR_DURATION_SCALE` (por confirmar en Compose).

## Reglas de la plataforma

- El color, las medidas y el giro salen de los tokens `spinner.*`: nunca un valor suelto.
- El giro es una vuelta en `spinner.rotation-duration`, lineal y repetida sin fin (`infiniteRepeatable` en Compose, `ObjectAnimator` con `REPEAT_COUNT_INFINITE` en XML).
- Con `brand` o `brand-navy`, los cuatro puntos de `spinner.brand.dot` o `spinner.brand-navy.dot` van del primer paso al segundo en `spinner.rotation-duration` y vuelven al primero de golpe (`infiniteRepeatable` con `RepeatMode.Restart`). Si se usa la animación Lottie de producción, se tiñe con el mismo token. Sin animaciones del sistema, se quedan en el primer paso.
- Con las animaciones del sistema quitadas, el icono no gira y la etiqueta se ve siempre, también con `labelHidden`.
- El texto, en sp, respeta el tamaño de fuente del sistema.
- **Tirar para recargar** (`SwipeRefreshLayout` o `PullToRefreshBox`) lo pinta el sistema; su indicador toma el color de `spinner.icon.default` y la pantalla ofrece también un botón para actualizar (WCAG 2.5.7). No es un componente del DSDD (CDS-T22).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** región viva cortés, con indicador de progreso indeterminado

**TalkBack**

- Al aparecer se anuncia `label`: `liveRegion = LiveRegionMode.Polite` en Compose y `accessibilityLiveRegion="polite"` en XML.
- El conjunto se lee como un solo elemento, con `progressBarRangeInfo = ProgressBarRangeInfo.Indeterminate` en Compose.
- El icono va sin `contentDescription`: el texto lo da `label`.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### Jetpack Compose · Uso

```kotlin
if (cargando) DsSpinner(label = "Buscando resultados", size = SpinnerSize.Lg, modifier = Modifier.testTag("search-results-loading"))
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsSpinner(label: String, modifier: Modifier = Modifier, size: SpinnerSize = SpinnerSize.Md, labelHidden: Boolean = false) {
    val sinAnimaciones = rememberSinAnimaciones()
    val giro = rememberInfiniteTransition(label = "giro").animateFloat(
        0f, 360f, infiniteRepeatable(tween(Motion.spinner.rotationDuration, easing = LinearEasing)), label = "giro",
    )
    Column(
        modifier.semantics(mergeDescendants = true) {
            liveRegion = LiveRegionMode.Polite
            progressBarRangeInfo = ProgressBarRangeInfo.Indeterminate
            contentDescription = label
        },
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(size.gap),
    ) {
        Icon(DsIcons.Loader, contentDescription = null, Modifier.size(size.box).rotate(if (sinAnimaciones) 0f else giro.value), tint = SpinnerTokens.icon)
        if (!labelHidden || sinAnimaciones) DsText(label, style = SpinnerTokens.label(size), color = SpinnerTokens.text)
    }
}
```

### XML · Uso

```xml
<mx.coppel.dsdd.DSSpinnerView
    android:id="@+id/cargando"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    app:label="Buscando resultados"
    app:spinnerSize="lg" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | La talla `lg` en la escala de iconos: `size.icon.2xl` (48), en lugar de `size.control.lg` |
