---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en tooltip.contrato.json y la guía en tooltip.guia.md.
component: tooltip
platform: android
technologies:
  xml:
    name: XML
    status: planned
    version: 0.2.0
    updated: 15/11/2026
    base: Sin vista propia todavía. El tooltipText del sistema no lee los tokens del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: TooltipBox y PlainTooltip de Material 3, envueltos en DsTooltip con los colores y las medidas del DS
---

# Tooltip · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del control (por confirmar) | `Modifier.testTag` de `PlainTooltip` |
| `data.text` | `android:tooltipText` del control (por confirmar) | Parámetro `text`, que pinta `PlainTooltip` |
| `bindings.open` | Sin equivalente: lo abre el sistema (por confirmar) | `TooltipState.isVisible`, con `show()` y `dismiss()` |
| `config.placement` | Sin equivalente: el sistema lo coloca (por confirmar) | Parámetro `placement`, que elige el `PopupPositionProvider` (por confirmar para `start` y `end`) |
| `config.align` | Sin equivalente (por confirmar) | Parámetro `align`, que desplaza el `PopupPositionProvider` hacia el inicio o el final del control (por confirmar) |
| `config.showArrow` | Sin equivalente (por confirmar) | `caretShape` de `PlainTooltip` solo si es `true` |
| `events.onOpenChange` | Sin equivalente (por confirmar) | Parámetro `onOpenChange`, que se llama al cambiar `isVisible` |

## Solo en esta plataforma

- En una pantalla táctil se abre con una pulsación larga sobre el control, y con el cursor si hay ratón. Por eso nunca es la única forma de saber qué hace un control.

## Área táctil y texto

- El tooltip no tiene nada que se pulse: el área es la del control que lo abre, y no baja de 48 × 48 dp.
- El texto escala con el tamaño de letra del sistema, en sp, y se parte en varias líneas al llegar a `tooltip.max-width`.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `tooltip.*`: `containerColor` y `contentColor` de `PlainTooltip`, y la forma con `tooltip.radius`.
- La flecha es el `caretShape` de `PlainTooltip` (Material 3 1.4 o posterior, por confirmar), con `tooltip.arrow-size`; sin flecha, `caretShape` se queda en su valor por defecto, sin pico.
- La separación con el control es `tooltip.offset`, en `rememberPlainTooltipPositionProvider`.
- Se cierra solo al pasar el tiempo del sistema; con `isPersistent = false`, que es el valor por defecto.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol propio en Android: el tooltip es visual.

**TalkBack**

- El control lleva su nombre en `contentDescription`, con el mismo texto que el tooltip si es un botón de solo icono: TalkBack no lee el tooltip, así que el nombre no puede depender de él.
- El texto pasa de 4,5:1 sobre su fondo en los dos temas.

**Teclado**

- Con teclado físico, el foco en el control lo abre y Escape lo cierra: por confirmar en `TooltipBox`.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`tooltip.bg.default` → `DsTokens.TooltipBgDefault`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<!-- Planificado: el tooltip del sistema no lee los tokens del DS. Mientras tanto, el nombre va en contentDescription. -->
<ImageButton
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:contentDescription="@string/busqueda_por_voz"
    android:tooltipText="@string/busqueda_por_voz" />
```

### Jetpack Compose · Uso

```kotlin
DsTooltip(text = "Realiza tus búsquedas por voz") {
    IconButton(onClick = { buscarPorVoz() }) {
        Icon(iconoMicrofono, contentDescription = "Realiza tus búsquedas por voz")
    }
}
```

### Jetpack Compose · Componente

```kotlin
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun DsTooltip(
    text: String,
    modifier: Modifier = Modifier,
    placement: TooltipPlacement = TooltipPlacement.Top,
    align: TooltipAlign = TooltipAlign.Center,
    showArrow: Boolean = true,
    onOpenChange: (Boolean) -> Unit = {},
    content: @Composable () -> Unit,
) {
    val state = rememberTooltipState()
    LaunchedEffect(state) { snapshotFlow { state.isVisible }.drop(1).collect(onOpenChange) }
    TooltipBox(
        positionProvider = placement.positionProvider(align, DsTokens.TooltipOffset),
        tooltip = {
            PlainTooltip(
                modifier = modifier.widthIn(max = DsTokens.TooltipMaxWidth),
                caretShape = if (showArrow) TooltipDefaults.caretShape(DsTokens.TooltipArrowSize) else null,
                shape = RoundedCornerShape(DsTokens.TooltipRadius),
                containerColor = DsTokens.TooltipBgDefault,
                contentColor = DsTokens.TooltipTextDefault,
            ) { Text(text, style = DsTypography.Tooltip) }
        },
        state = state,
        content = content,
    )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión. Producción no tenía tooltip en Android; XML, planificado |
| 0.2.0 | 15/11/2026 | Beta | Fondo azul marino (`surface.inverse.default`), la flecha al inicio, en el centro o al final del lado (`config.align`) y sin flecha (`config.showArrow`) |
| 0.4.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
