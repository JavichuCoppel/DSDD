---
# BORRADOR (05/11/2026). Lo propio de Android; el contrato común está en alert.contrato.json y la guía en alert.guia.md.
component: alert
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.3.1
    updated: 13/11/2026
    base: Vista propia del DS sobre MaterialCardView
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.3.1
    updated: 13/11/2026
    base: Surface de Material 3 con una fila propia del DS
---

# Alert · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (DsAlertView) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.title` | `app:title` | Parámetro `title` |
| `data.message` | `app:message` | Parámetro `message` |
| `data.linkLabel` | `app:linkLabel` | Parámetro `linkLabel` |
| `bindings.open` | `visibility` de la vista | Parámetro `open`, que cambia con `onClose`: con `false`, `DsAlert` no compone nada |
| `config.variant` | `app:variant` | Parámetro `variant` |
| `config.showIcon` | `app:showIcon` | Parámetro `showIcon` |
| `config.dismissible` | `app:dismissible` | Parámetro `dismissible` |
| `accessibility.closeLabel` | `contentDescription` del botón de cerrar | Parámetro `closeLabel`, que va a `contentDescription` |
| `events.onClose` | `setOnCloseListener` | Parámetro `onClose` |
| `events.onLinkPress` | `setOnLinkClickListener` | Parámetro `onLinkPress` |

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`) y su área táctil, 48 × 48 dp.
- El mensaje escala con el tamaño de letra del sistema, en sp, y la alerta crece hacia abajo.
- El enlace es un Link `md`, subrayado.
- El título, si lo hay, va encima del mensaje, con `alert.title.*`. Título, mensaje y enlace se separan `alert.content-gap`.
- El bloque de textos baja `alert.content-offset` para alinear su primera línea con el icono: la del título si lo hay, y si no, la del mensaje.
- Cerrar centra su icono en el alto del icono de tipo.
- El sombreado de cerrar es el del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.*`.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `alert.*`; nunca un color suelto en el componente.
- Ocupa el ancho de su contenedor, `match_parent` o `fillMaxWidth`, entre `alert.min-width` y `alert.max-width` (`widthIn`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** PENDIENTE: si se anuncia al aparecer.

**TalkBack**

- El mensaje llega a 4,5:1 sobre su fondo, y el icono, a 3:1.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El icono del tipo es decorativo: el mensaje ya lo dice.
- El título es texto: no lleva `heading()` en su semántica.
- PENDIENTE: adónde va el foco al cerrar.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`alert.info.border.default` → `@color/alert_info_border_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.coppel.dsdd.DsAlertView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:variant="info"
    app:message="@string/fecha_entrega"
    app:dismissible="false" />
```

### Jetpack Compose · Uso

```kotlin
DsAlert(
    variant = AlertVariant.Error,
    title = "No se guardó tu dirección",
    message = "No pudimos guardar tu dirección.",
    linkLabel = "Intentar de nuevo",
    onLinkPress = { reintentar() },
    open = abierta,
    onClose = { abierta = false },
)
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsAlert(
    message: String,
    modifier: Modifier = Modifier,
    variant: AlertVariant = AlertVariant.Info,
    title: String? = null,
    linkLabel: String? = null,
    showIcon: Boolean = true,
    dismissible: Boolean = true,
    open: Boolean = true,
    closeLabel: String = "Cerrar",
    onClose: () -> Unit = {},
    onLinkPress: () -> Unit = {},
) {
    if (!open) return
    Surface(
        modifier = modifier.fillMaxWidth().widthIn(min = DsTokens.AlertMinWidth, max = DsTokens.AlertMaxWidth),
        shape = RoundedCornerShape(DsTokens.AlertRadius),
        color = variant.bg,
        border = BorderStroke(DsTokens.AlertBorderWidth, variant.border),
    ) {
        Row(
            modifier = Modifier.padding(horizontal = DsTokens.AlertPaddingHorizontal, vertical = DsTokens.AlertPaddingVertical),
            horizontalArrangement = Arrangement.spacedBy(DsTokens.AlertGap),
        ) {
            if (showIcon) Icon(variant.icon, contentDescription = null, tint = variant.iconColor)
            Column(
                Modifier.weight(1f).padding(top = DsTokens.AlertContentOffset),
                verticalArrangement = Arrangement.spacedBy(DsTokens.AlertContentGap),
            ) {
                title?.let { Text(it, color = DsTokens.AlertTitleTextDefault, style = DsTypography.AlertTitle) }
                Text(message, color = variant.text)
                linkLabel?.let { TextButton(onClick = onLinkPress) { Text(it, textDecoration = TextDecoration.Underline) } }
            }
            if (dismissible) IconButton(onClick = onClose) {
                Icon(iconoCerrar, contentDescription = closeLabel, tint = DsTokens.IconButtonTertiaryNeutralIconDefault)
            }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 05/11/2026 | Beta | Primera versión, desde el Alert v2.0.0 de Figma |
| 0.1.1 | 05/11/2026 | Beta | Enlace subrayado |
| 0.1.2 | 05/11/2026 | Beta | Mensaje y cerrar alineados con el icono |
| 0.1.3 | 06/11/2026 | Beta | Sombreado de cerrar en hover y pulsado |
| 0.1.4 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 0.2.0 | 12/11/2026 | Beta | `open` en `bindings`, con `onClose` como evento de cambio |
| 0.3.0 | 13/11/2026 | Beta | Título opcional, `data.title`, y `alert.content-gap` entre título, mensaje y enlace |
| 0.3.1 | 13/11/2026 | Beta | Ancho mínimo y máximo, `alert.min-width` y `alert.max-width` |
| 0.4.0 | 16/11/2026 | Beta | Cerrar es un IconButton y el enlace un Link (regla 31) |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
