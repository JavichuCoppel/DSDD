---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en toast.contrato.json y la guía en toast.guia.md.
component: toast
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Snackbar de Material Components con una vista propia del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: SnackbarHost de Material 3 con DsToast como contenido
---

# Toast · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Snackbar) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista del toast | `Modifier.testTag` de `DsToast` |
| `data.title` | `title` de `DsToastView` | Parámetro `title` de `DsToast` |
| `data.message` | Texto de `Snackbar.make` | `message` de `showSnackbar` |
| `data.actionLabel` | `setAction` | `actionLabel` de `showSnackbar` |
| `bindings.open` | `show()` y `dismiss()` del Snackbar | `SnackbarHostState.showSnackbar`, que vuelve al cerrarse, y `currentSnackbarData?.dismiss()` |
| `config.variant` | `variant` de `DsToastView` | Parámetro `variant` de `DsToast` |
| `config.persistent` | `Snackbar.LENGTH_INDEFINITE` | `SnackbarDuration.Indefinite` |
| `config.showIcon` | `showIcon` de `DsToastView` | Parámetro `showIcon` de `DsToast` |
| `config.dismissible` | `dismissible` de `DsToastView` | `withDismissAction` de `showSnackbar` |
| `accessibility.closeLabel` | `contentDescription` del botón de cerrar | Parámetro `closeLabel`, que va a `contentDescription` |
| `events.onClose` | `BaseTransientBottomBar.BaseCallback.onDismissed` | Resultado `SnackbarResult.Dismissed` de `showSnackbar` |
| `events.onActionPress` | Escucha de `setAction` | Resultado `SnackbarResult.ActionPerformed` de `showSnackbar` |

## Solo en esta plataforma

- En el código nativo se llama Snackbar. La píldora del sistema (`android.widget.Toast`) no es este componente ni otro del DSDD: no admite acción, desde la API 30 no admite vista propia ni posición, y la pinta el sistema, con el icono de la app, sin los tokens del DS. Solo se usa para un aviso que tiene que verse con la app en segundo plano (por ejemplo, «Descarga completada»); con la app en primer plano, siempre este componente, como recomienda la referencia de `Toast` de Android.
- Sale abajo, encima de la barra de navegación y de un botón flotante, a `toast.edge-offset` de ellos.
- `SnackbarHostState` encola: uno a la vez, como pide el contrato.

## Área táctil y texto

- La acción es un Button secondary-inverse `sm`, con un área táctil de 48 × 48 dp como mínimo, aunque su contorno mida el alto del Button `sm`, `button.size.sm.height`.
- Cerrar es un IconButton tertiary-inverse, con su área táctil de 48 × 48 dp; su icono mide el del IconButton `sm`, `icon-button.size.sm.icon-size`.
- El mensaje escala con el tamaño de letra del sistema, en sp, y el toast crece hacia abajo. Si la acción no cabe al lado, baja a su propia línea.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `toast.*`; nunca un color suelto en el componente.
- Un toast con acción lleva `SnackbarDuration.Indefinite`; sin acción, `SnackbarDuration.Long`. `SnackbarHost` ya alarga el tiempo con el que recomiende el sistema para quien lo necesita (`calculateRecommendedTimeoutMillis`).
- Ocupa el ancho de la pantalla menos `toast.edge-offset` a cada lado, entre `toast.min-width` y `toast.max-width` (`widthIn`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** región viva educada, `LiveRegionMode.Polite`; en `error`, `LiveRegionMode.Assertive`.

**TalkBack**

- Lee el título y el mensaje al aparecer, sin mover el foco.
- La acción y cerrar se alcanzan con los gestos de TalkBack mientras el toast está en pantalla.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`toast.success.border.default` → `@color/toast_success_border_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```kotlin
DsToastView.make(vista, variant = ToastVariant.Success, message = getString(R.string.producto_eliminado))
    .setAction(R.string.deshacer) { deshacer() }
    .setDuration(Snackbar.LENGTH_INDEFINITE)
    .show()
```

### Jetpack Compose · Uso

```kotlin
scope.launch {
    val resultado = toasts.showSnackbar(
        DsToastVisuals(
            variant = ToastVariant.Success,
            message = "Eliminaste el producto de tu carrito",
            actionLabel = "Deshacer",
            duration = SnackbarDuration.Indefinite,
        ),
    )
    if (resultado == SnackbarResult.ActionPerformed) deshacer()
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsToast(
    data: SnackbarData,
    modifier: Modifier = Modifier,
    closeLabel: String = "Cerrar",
) {
    val v = data.visuals as DsToastVisuals
    Surface(
        modifier = modifier
            .padding(DsTokens.ToastEdgeOffset)
            .widthIn(min = DsTokens.ToastMinWidth, max = DsTokens.ToastMaxWidth)
            .semantics { liveRegion = if (v.variant == ToastVariant.Error) LiveRegionMode.Assertive else LiveRegionMode.Polite },
        shape = RoundedCornerShape(DsTokens.ToastRadius),
        color = v.variant.bg,
        border = BorderStroke(DsTokens.ToastBorderWidth, v.variant.border),
        shadowElevation = DsTokens.ToastShadow,
    ) {
        Row(
            modifier = Modifier.padding(horizontal = DsTokens.ToastPaddingHorizontal, vertical = DsTokens.ToastPaddingVertical),
            horizontalArrangement = Arrangement.spacedBy(DsTokens.ToastGap),
        ) {
            if (v.showIcon) Icon(v.variant.icon, contentDescription = null, tint = v.variant.iconColor)
            Column(Modifier.weight(1f).padding(top = DsTokens.ToastContentOffset), verticalArrangement = Arrangement.spacedBy(DsTokens.ToastContentGap)) {
                v.title?.let { Text(it, color = DsTokens.ToastTitleTextDefault, style = DsTypography.ToastTitle) }
                Text(v.message, color = v.variant.text, style = DsTypography.ToastMessage)
            }
            v.actionLabel?.let { DsButton(it, onPress = { data.performAction() }, variant = DsButtonVariant.SecondaryInverse, size = DsButtonSize.Sm) }
            if (v.withDismissAction) IconButton(onClick = { data.dismiss() }) {
                Icon(iconoCerrar, contentDescription = closeLabel, tint = DsTokens.IconButtonTertiaryInverseIconDefault)
            }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Snackbar de Android y del Toast de Web |
| 0.2.0 | 16/11/2026 | Beta | Cerrar es un IconButton y la acción un Button secondary (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Superficie invertida, con la acción en `secondary-inverse` y cerrar en `tertiary-inverse` (CDS-T76) |
