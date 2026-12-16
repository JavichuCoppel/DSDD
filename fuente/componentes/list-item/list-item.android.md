---
# BORRADOR (16/11/2026). Lo propio de Android; el contrato común está en list-item.contrato.json y la guía en list-item.guia.md.
component: list-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: Vista propia DsListItemView para la fila de un RecyclerView, con MaterialCheckBox y MaterialSwitch del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: ListItem de Material 3 para Compose, con los colores, los textos y el relleno de los tokens del DS
---

# ListItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.leadingIcon` | `app:leadingIcon` (un drawable de la librería del DS) | Parámetro `leadingIcon: DsIcon?` |
| `data.overline` | `app:overline` | `overlineContent` de `ListItem` |
| `data.label` | `app:label` | `headlineContent` de `ListItem` |
| `data.description` | `app:description` | `supportingContent` de `ListItem` |
| `data.trailingText` | `app:trailingText` | Parámetro `trailingText`, dentro de `trailingContent` |
| `bindings.checked` | `isChecked` y `setChecked` del control | Parámetro `checked` (state hoisting) |
| `config.size` | `app:listItemSize` (`sm`, `md`, `lg`) | Parámetro `size: ListItemSize` |
| `config.leading` | `app:leading` (`none`, `icon`, `avatar`, `image`), con la vista en el hueco `leading_container` | Parámetro `leading: ListItemLeading`, con el composable en `leadingContent` |
| `config.trailing` | `app:trailing` (`none`, `chevron`, `checkbox`, `switch`) | Parámetro `trailing: ListItemTrailing` |
| `config.divider` | `DsDividerItemDecoration` del `RecyclerView` (por confirmar) | Parámetro `divider`: un `DsDivider` debajo |
| `state.disabled` | `isEnabled = false` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `contentDescription` de la fila | `Modifier.semantics { contentDescription = … }` |
| `events.onPress` | `setOnClickListener` de la fila | Parámetro `onPress`, en `Modifier.clickable(role = Role.Button)` |
| `events.onCheckedChange` | `setOnCheckedChangeListener` del control | Parámetro `onCheckedChange: (Boolean) -> Unit`, en `Modifier.toggleable` |

## Solo en esta plataforma

- **La lista es un `RecyclerView` (XML) o una `LazyColumn` (Compose):** la fila no pinta el marco de la lista. TalkBack anuncia el recuento con `collectionInfo` en la lista y `collectionItemInfo` en cada fila.
- El efecto de pulsado de Material (`ripple`) se sustituye por el fondo `list-item.bg.active`: el estado se ve igual que en web y en iOS.

## Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), que es el alto mínimo de la fila `sm`. La casilla y el interruptor no tienen área propia: se pulsa la fila, que mide lo que su área, y las filas de una lista se apilan sin hueco.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La fila crece hacia abajo; el título y la descripción no se cortan.

## Reglas de la plataforma

- **Compose:** `ListItem` de Material 3, con `ListItemDefaults.colors` desde los tokens `list-item.*` y el relleno de `list-item.size.<tamaño>`. El Avatar, la Image, el Checkbox y el Switch del DS van en `leadingContent` y `trailingContent`, con su propio tamaño.
- **Con la flecha,** `Modifier.clickable(role = Role.Button, onClick = onPress)` en la fila y la flecha como `Icon` sin `contentDescription`.
- **Con casilla o interruptor,** `Modifier.toggleable(value = checked, role = Role.Checkbox o Role.Switch, onValueChange = onCheckedChange)` en la fila, y el `DsCheckbox` o `DsSwitch` de dentro con `onCheckedChange = null`: no tiene foco ni área propia.
- `Modifier.semantics(mergeDescendants = true)` en la fila: TalkBack la lee como un solo elemento, con el título, la descripción y el estado del control.
- **XML:** `DsListItemView`, un `ConstraintLayout` para el `ViewHolder`, con los mismos huecos y la misma regla de una sola cosa que se pulsa.
- **El Switch, siempre `lg`:** con `trailing = Switch`, el `DsSwitch` va sin `size` en los tres tamaños de la fila: las apps solo usan su talla `lg` (`switch.android.md`). Su carril, `switch.size.lg.height`, cabe en lo que deja libre una fila `sm` o `md`. El Avatar y el Checkbox toman el tamaño de la fila.
- **Dentro de una `DsCard`,** las filas van en una `Column` con `Modifier.cardBleed()` (`card.android.md`), y cada una con el `size` igual al de la tarjeta.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno sin acción; `Role.Button` con la flecha; `Role.Checkbox` o `Role.Switch` con el control.

**TalkBack**

- Lee la fila entera de una vez: título, descripción, texto superior y, con el control, «casilla marcada» o «activado».
- Con la flecha, «Toca dos veces para activar»; con el control, «Toca dos veces para cambiar».
- Con `enabled = false`, «desactivado».
- En la lista, «elemento 2 de 5».

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`list-item.bg.hover` → `DsTokens.ListItemBgHover`).

### Jetpack Compose · Uso

```kotlin
LazyColumn {
    item { DsListItem(label = "Mis pedidos", description = "Revisa el estado de tus compras", leading = ListItemLeading.Icon, leadingIcon = DsIcons.Cart,
        trailing = ListItemTrailing.Chevron, divider = true, onPress = { abrirPedidos() }, modifier = Modifier.testTag("account-menu-orders")) }
    item { DsListItem(label = "Notificaciones", leading = ListItemLeading.Icon, leadingIcon = DsIcons.Notifications,
        trailing = ListItemTrailing.Switch, checked = avisos, onCheckedChange = { avisos = it }) }
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsListItem(
    label: String,
    modifier: Modifier = Modifier,
    size: ListItemSize = ListItemSize.Md,
    leading: ListItemLeading = ListItemLeading.None,
    leadingIcon: DsIcon? = null,
    leadingContent: (@Composable () -> Unit)? = null,
    overline: String? = null,
    description: String? = null,
    trailingText: String? = null,
    trailing: ListItemTrailing = ListItemTrailing.None,
    checked: Boolean = false,
    onCheckedChange: ((Boolean) -> Unit)? = null,
    onPress: (() -> Unit)? = null,
    divider: Boolean = false,
    enabled: Boolean = true,
) {
    val accion = when (trailing) {
        ListItemTrailing.Chevron -> Modifier.clickable(enabled = enabled, role = Role.Button) { onPress?.invoke() }
        ListItemTrailing.Checkbox -> Modifier.toggleable(checked, enabled, Role.Checkbox) { onCheckedChange?.invoke(it) }
        ListItemTrailing.Switch -> Modifier.toggleable(checked, enabled, Role.Switch) { onCheckedChange?.invoke(it) }
        ListItemTrailing.None -> Modifier
    }
    Column(modifier) {
        ListItem(
            modifier = accion.semantics(mergeDescendants = true) {}.heightIn(min = size.altoMinimo),
            overlineContent = overline?.let { { Text(it, style = size.superior) } },   // overline-font-size y overline-font-weight
            headlineContent = { Text(label, style = size.titulo) },
            supportingContent = description?.let { { Text(it, style = size.secundario) } },
            leadingContent = when (leading) {
                ListItemLeading.Icon -> { { Icon(leadingIcon!!.painter, contentDescription = null, Modifier.size(size.icono)) } }
                ListItemLeading.None -> null
                else -> leadingContent
            },
            trailingContent = {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(size.separacion)) {
                    if (trailingText != null && (trailing == ListItemTrailing.None || trailing == ListItemTrailing.Chevron)) Text(trailingText, style = size.secundario)
                    when (trailing) {
                        ListItemTrailing.Chevron -> Icon(DsIcons.ChevronRight.painter, contentDescription = null, Modifier.size(size.icono))
                        ListItemTrailing.Checkbox -> DsCheckbox(checked = checked, onCheckedChange = null, size = size.control, labelHidden = true, label = label, enabled = enabled)
                        ListItemTrailing.Switch -> DsSwitch(checked = checked, onCheckedChange = null, labelHidden = true, label = label, enabled = enabled)
                        ListItemTrailing.None -> Unit
                    }
                }
            },
            colors = ListItemDefaults.colors(containerColor = DsTokens.ListItemBgDefault, headlineColor = DsTokens.ListItemTextDefault,
                supportingColor = DsTokens.ListItemSecondaryTextDefault, overlineColor = DsTokens.ListItemSecondaryTextDefault,
                leadingIconColor = DsTokens.ListItemIconDefault, disabledHeadlineColor = DsTokens.ListItemTextDisabled),
        )
        if (divider) DsDivider(variant = DividerVariant.Subtle)
    }
}
```

### XML · Uso

```xml
<com.coppel.dsdd.DsListItemView
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:leading="icon"
    app:leadingIcon="@drawable/ds_ic_cart"
    app:label="Mis pedidos"
    app:description="Revisa el estado de tus compras"
    app:trailing="chevron" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (CDS-T111) |
| 0.4.0 | 16/12/2026 | Beta | El texto superior, más pequeño y en seminegrita, para distinguirlo de la descripción (CDS-T76) |
