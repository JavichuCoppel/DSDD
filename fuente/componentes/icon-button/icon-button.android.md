---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en icon-button.contrato.json y la guía en icon-button.guia.md.
component: icon-button
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: MaterialButton con el estilo de botón de icono de Material 3 (Material Components para Android)
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: IconButton e IconToggleButton de Material 3 para Compose, con colores y borde por variante
---

# IconButton · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (MaterialButton) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.label` | `android:contentDescription` | `contentDescription` del `Icon` |
| `data.icon` | `app:icon` | Parámetro `icon` de `DsIconButton` |
| `data.selectedIcon` | `app:icon` con un selector de `state_checked` | Parámetro `selectedIcon` |
| `bindings.selected` | `isChecked`, con `isCheckable = true` | Parámetro `selected`; con `toggleable`, `IconToggleButton(checked = selected, …)` |
| `config.variant` | Un estilo por variante | Parámetro `variant`, que cambia colores y borde |
| `config.size` | Un estilo por tamaño | Parámetro `size` |
| `config.toggleable` | `isCheckable = true` | Parámetro `toggleable`: `IconToggleButton` en vez de `IconButton` |
| `state.loading` | Lo resuelve el DS: Material no trae estado de carga | Parámetro `loading` |
| `state.disabled` | `isEnabled = false` | Parámetro `disabled` (`enabled = !disabled`) |
| `accessibility.hint` | `AccessibilityNodeInfoCompat.setHintText` | Etiqueta de la acción: `Modifier.semantics { onClick(label = …, action = null) }` |
| `events.onPress` | `setOnClickListener` | Parámetro `onPress`, que va al `onClick` |
| `events.onSelectedChange` | `addOnCheckedChangeListener` | Parámetro `onSelectedChange`, que va al `onCheckedChange` |

## Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `primary` | Relleno, con los colores `icon-button.primary.*` | `FilledIconButton` con los colores `icon-button.primary.*` |
| `secondary` | Con contorno, borde e icono `icon-button.secondary.*` | `OutlinedIconButton` con borde e icono `icon-button.secondary.*` |
| `secondary-neutral` | Con contorno, borde e icono `icon-button.secondary-neutral.*` | `OutlinedIconButton` con borde e icono `icon-button.secondary-neutral.*` |
| `tertiary-neutral` | Sin fondo ni borde: icono `icon-button.tertiary-neutral.*` y sombreado al pulsar | `IconButton` con icono `icon-button.tertiary-neutral.*` |
| `tertiary-inverse` | Sin fondo ni borde: icono `icon-button.tertiary-inverse.*` y sombreado al pulsar | `IconButton` con icono `icon-button.tertiary-inverse.*` |
| `danger` | Relleno, con los colores `icon-button.danger.*` | `FilledIconButton` con los colores `icon-button.danger.*` |
| `elevated` | Relleno de superficie y la elevación `icon-button.elevated.shadow`, sin borde | `FilledIconButton` dentro de una `Surface` con `shadowElevation`, por confirmar |

## Estados

| Estado | Cómo se ve |
|---|---|
| Por defecto | Fondo, borde e icono de la variante |
| Pulsado | Color active de la variante. El color de pulsado del DS sustituye a la onda de Material |
| Foco | Con teclado físico o D-pad: anillo con el token `focus-ring` de la variante |
| Hover | Con ratón o trackpad (tablets, Chromebook): color hover de la variante |
| Activado | Con `toggleable`: el icono pasa a `data.selectedIcon`. TalkBack anuncia «activado» o «desactivado» |
| Deshabilitado | Colores disabled de la variante; no recibe toques |
| Cargando | Indicador circular en el lugar del icono y botón no pulsable, con los colores de reposo de la variante |

## Área táctil y texto

- **Área táctil:** 48 × 48 dp. `sm` y `md` se ven más pequeños y amplían el área sin crecer; `lg` ya la cubre.
- Dos IconButton vecinos se separan lo bastante para que sus áreas no se pisen.
- El icono no escala con el tamaño de letra del sistema: crece con `size`.

## Reglas de la plataforma

- Los colores salen de recursos con el nombre del token (XML) o de un objeto de tokens del DS (Compose). Nunca un hexadecimal en el layout.
- Círculo en los tres tamaños: token `icon-button.radius`. El lado, `icon-button.size.<talla>.height`, y el icono, `icon-button.size.<talla>.icon-size`.
- El botón Atrás del sistema no es un IconButton: la flecha de la barra superior sí lo es, con `tertiary-neutral`.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Con TalkBack: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado físico: Tab hasta el botón y Enter o Espacio para activarlo.
- Accesible con Switch Access y con el mando de dirección (D-pad).

**Lector de pantalla**

- TalkBack anuncia `data.label` y «botón». Sin `contentDescription`, el botón se anuncia vacío: es obligatorio.
- Con `toggleable`, anuncia además si está activado; el nombre no cambia.
- Deshabilitado se anuncia como «desactivado»: explicar por qué cerca del botón.
- Al pasar a cargando, anunciar el cambio de estado (`stateDescription`); no basta con el indicador visual.

**Propiedades de accesibilidad**

- Descripción de contenido (obligatoria).
- Estado activado (solo con `toggleable`).
- Descripción de estado (cargando).

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`icon-button.tertiary-neutral.bg.active` → `@color/icon_button_tertiary_neutral_bg_active`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<com.google.android.material.button.MaterialButton
    android:id="@+id/cerrar"
    style="@style/Widget.DSDD.IconButton.TertiaryNeutral.Md"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:contentDescription="@string/cerrar"
    app:icon="@drawable/ic_close" />

<!-- Favorito: se activa y se desactiva; el icono cambia con state_checked -->
<com.google.android.material.button.MaterialButton
    android:id="@+id/favorito"
    style="@style/Widget.DSDD.IconButton.Elevated.Sm"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:checkable="true"
    android:contentDescription="@string/agregar_a_favoritos"
    app:icon="@drawable/ic_favorito_selector" />
```

### XML · Estilo

```xml
<style name="Widget.DSDD.IconButton.TertiaryNeutral.Md" parent="Widget.Material3.Button.IconButton">
    <item name="iconTint">@color/icon_button_tertiary_neutral_icon</item>
    <item name="backgroundTint">@color/icon_button_tertiary_neutral_bg</item>
    <item name="iconSize">@dimen/icon_button_size_md_icon_size</item>
    <item name="android:minWidth">@dimen/icon_button_size_md_height</item>
    <item name="android:minHeight">@dimen/icon_button_size_md_height</item>
    <item name="cornerRadius">@dimen/icon_button_radius</item>
    <item name="rippleColor">@android:color/transparent</item>
    <!-- El área táctil: Material la amplía hasta el mínimo con minTouchTargetSize (48 dp, la norma de Material; no es un token del DS) -->
    <item name="minTouchTargetSize">48dp</item>
</style>
```

### Jetpack Compose · Uso

```kotlin
DsIconButton(label = "Cerrar", icon = DsIcons.Close, onPress = { cerrar() })

DsIconButton(
    label = "Agregar a favoritos",
    icon = DsIcons.Heart,
    selectedIcon = DsIcons.HeartFilled,
    variant = DsIconButtonVariant.Elevated,
    size = DsIconButtonSize.Sm,
    toggleable = true,
    selected = favorito,
    onSelectedChange = { favorito = it },
    loading = guardando,
)
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsIconButton(
    label: String,
    icon: ImageVector,
    modifier: Modifier = Modifier,
    selectedIcon: ImageVector? = null,
    variant: DsIconButtonVariant = DsIconButtonVariant.TertiaryNeutral,
    size: DsIconButtonSize = DsIconButtonSize.Md,
    toggleable: Boolean = false,
    selected: Boolean = false,
    onSelectedChange: (Boolean) -> Unit = {},
    onPress: () -> Unit = {},
    loading: Boolean = false,
    disabled: Boolean = false,
) {
    val interaccion = remember { MutableInteractionSource() }
    val estado = variant.estado(interaccion, loading, disabled)          // default, hover, active o disabled
    val dibujo = if (toggleable && selected && selectedIcon != null) selectedIcon else icon
    val contenido: @Composable () -> Unit = {
        if (loading) CircularProgressIndicator(Modifier.size(size.iconSize), strokeWidth = 2.dp, color = variant.icon(estado))
        else Icon(dibujo, contentDescription = label, tint = variant.icon(estado), modifier = Modifier.size(size.iconSize))
    }
    // El área de 48 la pone minimumInteractiveComponentSize; el círculo mide size.height
    val forma = Modifier.minimumInteractiveComponentSize().size(size.height).anilloDeFoco(interaccion, variant)
    CompositionLocalProvider(LocalRippleConfiguration provides null) {
        if (toggleable) IconToggleButton(
            checked = selected, onCheckedChange = { onSelectedChange(it); onPress() }, enabled = !disabled && !loading,
            interactionSource = interaccion, modifier = modifier.then(forma).fondo(variant, estado), content = contenido,
        ) else IconButton(
            onClick = onPress, enabled = !disabled && !loading,
            interactionSource = interaccion, modifier = modifier.then(forma).fondo(variant, estado), content = contenido,
        )
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el IconButton y el ToggleIcon de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
