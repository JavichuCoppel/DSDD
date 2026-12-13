---
# BORRADOR (12/12/2026, CDS-T97). Lo propio de Android; el contrato común está en floating-action-button.contrato.json y la guía en floating-action-button.guia.md.
component: floating-action-button
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 12/12/2026
    base: FloatingActionButton y ExtendedFloatingActionButton de Material Components para Android
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 12/12/2026
    base: FloatingActionButton y ExtendedFloatingActionButton de Material 3 para Compose, con los colores, la forma y la sombra del DS
---

# FloatingActionButton · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Material Components) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.icon` | `app:srcCompat` (solo icono) o `app:icon` (extendido) | Parámetro `icon` de `DsFloatingActionButton` |
| `data.label` | `android:contentDescription` (solo icono) o `android:text` (extendido) | Parámetro `label`: `contentDescription` del `Icon` o `text` del extendido |
| `config.extended` | `ExtendedFloatingActionButton` en vez de `FloatingActionButton` | Parámetro `extended`: `ExtendedFloatingActionButton` en vez de `FloatingActionButton` |
| `state.collapsed` | `shrink()` y `extend()` | Parámetro `collapsed`, que va al `expanded = !collapsed` |
| `accessibility.hint` | `AccessibilityNodeInfoCompat.setHintText` | Etiqueta de la acción: `Modifier.semantics { onClick(label = …, action = null) }` |
| `events.onPress` | `setOnClickListener` | Parámetro `onPress`, que va al `onClick` |

## Solo en esta plataforma

- Es el único componente del DSDD solo de Android: iOS y Web están en `not-applicable` (el motivo, en el contrato).
- Va en el `floatingActionButton` del `Scaffold` de Compose, o en un `CoordinatorLayout` en XML, abajo a la derecha (`FabPosition.End`), a `floating-action-button.edge-offset` del borde y, con BottomNav, encima de él.
- **El margen de abajo del contenido lo pone quien usa el componente.** El `PaddingValues` del `Scaffold` descuenta el BottomNav, pero no el botón: la lista lleva en su `contentPadding` el alto del botón más dos veces `floating-action-button.edge-offset`. En XML, `clipToPadding="false"` y ese mismo `paddingBottom` en el `RecyclerView`.
- **El pliegue del extendido** lo decide quien lo usa a partir del desplazamiento de la lista: `collapsed` es `true` mientras baja y `false` al subir o al llegar arriba. En XML, `ExtendedFloatingActionButton.shrink()` y `extend()`.
- El Toast, que en el código nativo es el Snackbar, sale encima del botón: el `Scaffold` y el `CoordinatorLayout` ya lo apartan.

## Variantes

| Forma | XML | Jetpack Compose |
|---|---|---|
| Solo icono | `FloatingActionButton` con el estilo `Widget.DSDD.FloatingActionButton` | `FloatingActionButton` con la forma, los colores y la sombra del DS |
| Extendido | `ExtendedFloatingActionButton` con el estilo `Widget.DSDD.FloatingActionButton.Extended` | `ExtendedFloatingActionButton(text, icon, expanded = !collapsed, …)` con los mismos colores |

## Estados

| Estado | Cómo se ve |
|---|---|
| Por defecto | Relleno `floating-action-button.bg.default`, con su sombra |
| Pulsado | `floating-action-button.bg.active`. El color de pulsado del DS sustituye a la onda de Material |
| Foco | Con teclado físico o D-pad: anillo `floating-action-button.focus-ring` por fuera del botón |
| Hover | Con ratón o trackpad (tablets, Chromebook): `floating-action-button.bg.hover` |
| Plegado | El extendido con `collapsed`: solo el icono, con la animación de Material de `floating-action-button.transition-duration`; sin animar si el sistema reduce las animaciones |

## Área táctil y texto

- **Área táctil:** 56 × 56 dp, la del propio botón, que ya pasa del mínimo de Android; el extendido, del mismo alto y más ancho.
- La etiqueta del extendido escala con el tamaño de letra del sistema y el botón crece con ella; nunca se corta ni pasa a dos líneas: si no cabe, se pliega a su icono.
- El icono no escala con el tamaño de letra del sistema.

## Reglas de la plataforma

- Los colores salen de recursos con el nombre del token (XML) o de un objeto de tokens del DS (Compose). Nunca un hexadecimal en el layout.
- Forma: `floating-action-button.radius`; alto: `floating-action-button.height`; icono: `floating-action-button.icon-size`; sombra: `floating-action-button.shadow`, con la elevación del DS en vez de la de Material.
- Un solo botón por pantalla; si la pantalla no tiene la acción, el botón no se añade: no se deshabilita.
- Con el teclado abierto, el botón no sube con él: en Compose, sin `imePadding` en el botón.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Con TalkBack: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado físico: Tab hasta el botón y Enter o Espacio para activarlo.
- Accesible con Switch Access y con el mando de dirección (D-pad).
- Orden de lectura: después del contenido de la pantalla, que es lo que se lee primero, por confirmar con `Modifier.semantics { traversalIndex }` si el `Scaffold` lo recorre antes.

**Lector de pantalla**

- TalkBack anuncia `data.label` y «botón». En el de solo icono, sin `contentDescription` el botón se anuncia vacío: es obligatorio.
- Plegado, el extendido conserva su nombre: en Compose, `Modifier.semantics { contentDescription = label }` en el botón; en XML, `android:contentDescription` con el mismo texto que `android:text`.

**Propiedades de accesibilidad**

- Descripción de contenido (obligatoria).
- Pista de la acción, si `accessibility.hint` la da.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`floating-action-button.bg.active` → `@color/floating_action_button_bg_active`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<androidx.coordinatorlayout.widget.CoordinatorLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- El paddingBottom lo pone el código: el alto del botón más dos veces su edge-offset (WCAG 2.4.11) -->
    <androidx.recyclerview.widget.RecyclerView
        android:id="@+id/direcciones"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:clipToPadding="false" />

    <com.google.android.material.floatingactionbutton.ExtendedFloatingActionButton
        android:id="@+id/agregar_direccion"
        style="@style/Widget.DSDD.FloatingActionButton.Extended"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="@dimen/floating_action_button_edge_offset"
        android:text="@string/agregar_direccion"
        android:contentDescription="@string/agregar_direccion"
        app:icon="@drawable/ic_add" />
</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

### XML · Estilo

```xml
<style name="Widget.DSDD.FloatingActionButton.Extended" parent="Widget.Material3.ExtendedFloatingActionButton.Icon.Primary">
    <item name="backgroundTint">@color/floating_action_button_bg</item>
    <item name="iconTint">@color/floating_action_button_icon</item>
    <item name="android:textColor">@color/floating_action_button_text</item>
    <item name="iconSize">@dimen/floating_action_button_icon_size</item>
    <item name="iconPadding">@dimen/floating_action_button_gap</item>
    <item name="android:minHeight">@dimen/floating_action_button_height</item>
    <item name="android:paddingStart">@dimen/floating_action_button_padding_start</item>
    <item name="android:paddingEnd">@dimen/floating_action_button_padding_end</item>
    <item name="shapeAppearanceOverlay">@style/ShapeAppearance.DSDD.FloatingActionButton</item>
    <item name="android:textAppearance">@style/TextAppearance.DSDD.FloatingActionButton</item>
    <item name="rippleColor">@android:color/transparent</item>
</style>
```

### Jetpack Compose · Uso

```kotlin
val lista = rememberLazyListState()
val bajando by remember { derivedStateOf { lista.firstVisibleItemIndex > 0 } }   // quien lo usa decide cuándo se pliega

Scaffold(
    bottomBar = { DsBottomNav(/* … */) },
    floatingActionButton = {
        DsFloatingActionButton(
            label = "Agregar dirección",
            icon = DsIcons.Add,
            extended = true,
            collapsed = bajando,
            onPress = { abrirNuevaDireccion() },
        )
    },
) { relleno ->
    LazyColumn(
        state = lista,
        // El Scaffold no descuenta el botón: el margen de abajo lo pone la lista (WCAG 2.4.11)
        contentPadding = PaddingValues(bottom = relleno.calculateBottomPadding() + DsFab.margenContenido),
    ) { /* … */ }
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsFloatingActionButton(
    label: String,
    icon: ImageVector,
    modifier: Modifier = Modifier,
    extended: Boolean = false,
    collapsed: Boolean = false,
    onPress: () -> Unit,
) {
    val interaccion = remember { MutableInteractionSource() }
    val estado = DsFab.estado(interaccion)                                  // default, hover o active
    val forma = RoundedCornerShape(DsFab.radius)
    val sombra = Modifier.dsElevation(DsFab.shadow, forma)                   // la sombra del DS, no la de Material
    val anillo = Modifier.anilloDeFoco(interaccion, DsFab.focusRing, forma)
    CompositionLocalProvider(LocalRippleConfiguration provides null) {
        if (extended) ExtendedFloatingActionButton(
            text = { Text(label, style = DsFab.etiqueta, maxLines = 1) },
            icon = { Icon(icon, contentDescription = null, modifier = Modifier.size(DsFab.iconSize)) },
            expanded = !collapsed,
            onClick = onPress,
            shape = forma,
            containerColor = DsFab.bg(estado),
            contentColor = DsFab.text(estado),
            elevation = FloatingActionButtonDefaults.elevation(0.dp, 0.dp, 0.dp, 0.dp),
            interactionSource = interaccion,
            // Plegado conserva su nombre: la etiqueta desaparece, el contentDescription no
            modifier = modifier.then(sombra).then(anillo).heightIn(min = DsFab.height).semantics { contentDescription = label },
        ) else FloatingActionButton(
            onClick = onPress,
            shape = forma,
            containerColor = DsFab.bg(estado),
            contentColor = DsFab.icon(estado),
            elevation = FloatingActionButtonDefaults.elevation(0.dp, 0.dp, 0.dp, 0.dp),
            interactionSource = interaccion,
            modifier = modifier.then(sombra).then(anillo).size(DsFab.height),
        ) { Icon(icon, contentDescription = label, modifier = Modifier.size(DsFab.iconSize)) }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 12/12/2026 | Beta | Primera versión, desde el FAB y el FAB extendido de Material 3 (CDS-T97) |
