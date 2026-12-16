---
# BORRADOR (03/11/2026). Lo propio de Android; el contrato común está en button.contrato.json y la guía en button.guia.md.
component: button
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 1.3.0
    updated: 06/11/2026
    base: MaterialButton (Material Components para Android, tema Material 3)
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 1.3.0
    updated: 06/11/2026
    base: Button de Material 3 para Compose, con colores y borde por variante
---

# Button · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (MaterialButton) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.startIcon` | `app:icon` con `app:iconGravity="textStart"` | Parámetro `startIcon` |
| `data.label` | `android:text` | Parámetro `label` |
| `data.loadingText` | Sustituye a `android:text` mientras carga | Parámetro `loadingText` |
| `data.endIcon` | `app:icon` con `app:iconGravity="textEnd"` | Parámetro `endIcon` |
| `config.variant` | Un estilo por variante: relleno, con contorno o de texto | Parámetro `variant` de `DsButton`, que cambia los colores y el borde sobre el `Button` de Material |
| `config.size` | Un estilo por tamaño | Parámetro `size` |
| `state.loading` | Lo resuelve el DS: Material no trae estado de carga | Parámetro `loading` |
| `state.disabled` | `isEnabled = false` | Parámetro `disabled` |
| `accessibility.label` | `contentDescription` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `AccessibilityNodeInfoCompat.setHintText` | Etiqueta de la acción: `Modifier.semantics { onClick(label = …, action = null) }` |
| `events.onPress` | `setOnClickListener` | Parámetro `onPress`, que `DsButton` pasa al `onClick` de Material |

## Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `primary` | MaterialButton relleno, con los colores `button.primary.*` | `Button` con los colores `button.primary.*` |
| `secondary` | MaterialButton con contorno, borde y texto `button.secondary.*` | `Button` con fondo transparente, borde y texto `button.secondary.*` |
| `secondary-neutral` | MaterialButton con contorno, borde y texto `button.secondary-neutral.*` | `Button` con fondo transparente, borde y texto `button.secondary-neutral.*` |
| `secondary-inverse` | MaterialButton con contorno, borde y texto `button.secondary-inverse.*` | `Button` con fondo transparente, borde y texto `button.secondary-inverse.*` |
| `tertiary` | MaterialButton de texto, sin fondo ni borde: solo el texto `button.tertiary.*` | `Button` con fondo y borde transparentes: solo se ve el texto `button.tertiary.*` |
| `danger` | MaterialButton relleno, con los colores `button.danger.*` | `Button` con los colores `button.danger.*` |

## Estados

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde y texto de la variante |
| Pulsado | XML: color active de la variante, declarado por estado en la lista de colores del fondo. Compose: color active, leído del estado de interacción del botón. El color de pulsado del DS sustituye a la onda de Material |
| Foco | Con teclado físico o D-pad: anillo con el token `focus-ring` |
| Hover | Con ratón o trackpad (tablets, Chromebook): color hover de la variante. Compose lo lee del estado de interacción del botón |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | Material no trae estado de carga: indicador circular en el lugar del icono, texto «Cargando…» y botón no pulsable. Con los colores de reposo de la variante, no con los de deshabilitado |

## Área táctil y texto

- **Área táctil:** 48 × 48 dp. `sm` y `md` miden menos y amplían el área táctil sin crecer visualmente.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. El alto es mínimo, no fijo.

## Reglas de la plataforma

- Los colores salen de recursos con el nombre del token (XML) o de un objeto de tokens del DS (Compose). Nunca un
  hexadecimal en el layout.
- Radio completo (forma de píldora) en los tres tamaños: token `button.radius`.

> **Medidas pendientes de validar (CDS-T2).** Salen de los mismos tokens que web: Figma no publica las medidas del
> botón. Pasan a definitivas cuando el equipo de App las confirme.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Con TalkBack: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado físico: Tab hasta el botón y Enter o Espacio para activarlo.
- Accesible con Switch Access y con el mando de dirección (D-pad).

**Lector de pantalla**

- TalkBack anuncia la etiqueta y «botón»: la etiqueta es el propio texto.
- Deshabilitado se anuncia como «desactivado»: explicar por qué cerca del botón.
- Al pasar a «Cargando», anunciar el cambio de estado; no basta con el indicador visual.
- El área táctil no baja del mínimo, aunque el botón se vea más pequeño.
- Contraste mínimo 4,5:1 del texto y 3:1 del borde o fondo contra la pantalla.

**Propiedades de accesibilidad**

- Descripción de contenido (solo icono).
- Descripción de estado (cargando).

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`button.primary.bg.active` → `@color/button_primary_bg_active`). Cada ficha enseña solo los de su tecnología.

### XML · Variantes

```xml
<com.google.android.material.button.MaterialButton
    style="@style/Widget.DSDD.Button.Primary"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/guardar" />

<!-- Secondary, SecondaryNeutral, SecondaryInverse, Tertiary y Danger: el mismo botón con su estilo -->
<com.google.android.material.button.MaterialButton
    style="@style/Widget.DSDD.Button.Secondary"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/cancelar" />
```

### XML · Colores por estado

```xml
<!-- res/values/themes.xml -->
<style name="Widget.DSDD.Button.Primary" parent="Widget.Material3.Button">
    <item name="backgroundTint">@color/button_primary_bg</item>
    <item name="android:textColor">@color/button_primary_text</item>
    <item name="strokeColor">@color/button_primary_border</item>
    <item name="strokeWidth">@dimen/button_border_width</item>
    <item name="cornerRadius">@dimen/button_radius</item>
    <item name="android:minHeight">@dimen/button_size_md_height</item>
    <item name="android:paddingStart">@dimen/button_size_md_padding_horizontal</item>
    <item name="android:paddingEnd">@dimen/button_size_md_padding_horizontal</item>
    <item name="rippleColor">@android:color/transparent</item>
    <!-- Anillo de foco: un selector con state_focused, con los tokens focus-ring -->
    <item name="android:foreground">@drawable/button_primary_focus_ring</item>
</style>

<!-- res/color/button_primary_bg.xml: un color por estado, de los tokens -->
<selector xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:state_enabled="false" android:color="@color/button_primary_bg_disabled" />
    <item android:state_pressed="true" android:color="@color/button_primary_bg_active" />
    <item android:state_hovered="true" android:color="@color/button_primary_bg_hover" />
    <item android:color="@color/button_primary_bg_default" />
</selector>
```

### XML · Con iconos y carga

```kotlin
binding.guardar.setIconResource(R.drawable.ic_add)        // icono add de la biblioteca del DSDD
binding.guardar.iconGravity = MaterialButton.ICON_GRAVITY_TEXT_START
binding.guardar.iconPadding = resources.getDimensionPixelSize(R.dimen.button_size_md_gap)

// Material no trae estado de carga: indicador en el lugar del icono y botón no pulsable.
// No se usa isEnabled: pintaría los colores de deshabilitado, y Cargando lleva los de reposo.
fun MaterialButton.cargando(activo: Boolean, texto: CharSequence) {
    isClickable = !activo
    icon = if (activo) IndeterminateDrawable.createCircularDrawable(context, CircularProgressIndicatorSpec(context, null)) else null
    text = texto
}
```

### Jetpack Compose · Variantes

```kotlin
DsButton("Guardar", onPress = { guardar() })
DsButton("Cancelar", onPress = { volver() }, variant = DsButtonVariant.Secondary)
DsButton("Eliminar", onPress = { borrar() }, variant = DsButtonVariant.Danger, size = DsButtonSize.Lg)
```

### Jetpack Compose · Colores por estado

```kotlin
@Composable
fun DsButton(
    label: String,
    onPress: () -> Unit,
    modifier: Modifier = Modifier,
    variant: DsButtonVariant = DsButtonVariant.Primary,
    size: DsButtonSize = DsButtonSize.Md,
    disabled: Boolean = false,
    loading: Boolean = false,
    loadingText: String? = null,
    startIcon: ImageVector? = null,
    endIcon: ImageVector? = null,
) {
    val interaccion = remember { MutableInteractionSource() }
    val pulsado by interaccion.collectIsPressedAsState()
    val sobre by interaccion.collectIsHoveredAsState()
    val enfocado by interaccion.collectIsFocusedAsState()
    // Cargando gana a deshabilitado y lleva los colores de reposo
    val estado = when {
        loading -> Estado.Default
        disabled -> Estado.Disabled
        pulsado -> Estado.Active
        sobre -> Estado.Hover
        else -> Estado.Default
    }
    // El color de pulsado del DS sustituye a la onda de Material
    CompositionLocalProvider(LocalRippleConfiguration provides null) {
        Button(
            onClick = onPress,
            enabled = !disabled && !loading,
            interactionSource = interaccion,
            shape = CircleShape,                               // button.radius
            border = BorderStroke(DsTokens.ButtonBorderWidth, variant.border(estado)),
            colors = ButtonDefaults.buttonColors(
                containerColor = variant.bg(estado), contentColor = variant.text(estado),
                disabledContainerColor = variant.bg(estado), disabledContentColor = variant.text(estado),
            ),
            contentPadding = PaddingValues(horizontal = size.paddingHorizontal),
            modifier = modifier.heightIn(min = size.height).anilloDeFoco(enfocado, variant),  // button.focus-ring.*
        ) { Contenido(label, loading, loadingText, startIcon, endIcon, size) }
    }
}
```

### Jetpack Compose · Con iconos y carga

```kotlin
@Composable
private fun Contenido(label: String, loading: Boolean, loadingText: String?, startIcon: ImageVector?, endIcon: ImageVector?, size: DsButtonSize) {
    Row(horizontalArrangement = Arrangement.spacedBy(size.gap), verticalAlignment = Alignment.CenterVertically) {
        when {
            loading -> CircularProgressIndicator(Modifier.size(size.iconSize), strokeWidth = 2.dp, color = LocalContentColor.current)
            startIcon != null -> Icon(startIcon, contentDescription = null, modifier = Modifier.size(size.iconSize))
        }
        Text(if (loading) loadingText ?: label else label, style = DsType.label(size))
        if (endIcon != null && !loading) Icon(endIcon, contentDescription = null, modifier = Modifier.size(size.iconSize))
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 1.0.0 | 05/10/2026 | Beta | Primera especificación para XML y Jetpack Compose |
| 1.1.0 | 03/11/2026 | Beta | Tokens completos (fondo, texto y borde en los cuatro estados de cada variante, `line-height` y transición), todos a semánticos; `danger` más oscuro y texto blanco en los rellenos para llegar a 4,5:1 |
| 1.2.0 | 04/11/2026 | Beta | Opción `iconOnly` y equivalencias de todas las propiedades del contrato |
| 1.2.1 | 04/11/2026 | Beta | Cargando con los colores de reposo; hover y foco en el código; sin onda de Material; `onPress` y el `Button` base, como en el código |
| 1.2.2 | 05/11/2026 | Beta | Los ejemplos usan los iconos de la biblioteca del DSDD |
| 1.2.3 | 05/11/2026 | Beta | Archivo renombrado, y secciones con los nombres de la norma |
| 1.2.4 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 1.3.0 | 12/11/2026 | Beta | Iconos en `data.startIcon` y `data.endIcon` |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
