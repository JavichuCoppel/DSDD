---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en tag.contrato.json y la guía en tag.guia.md.
component: tag
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: FilterChip e InputChip de Material 3, con los colores y el contorno de los tokens del DS
---

# Tag · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.icon` | Parámetro `icon`, que va al `leadingIcon` del chip |
| `data.swatch` | Parámetro `swatch: Color?`, un círculo en el `leadingIcon` |
| `data.swatchImage` | Parámetro `swatchImage: String?`, el mismo círculo en el `leadingIcon`, con `AsyncImage` de Coil y `ContentScale.Crop` |
| `data.label` | Parámetro `label`, que va al `label` del chip |
| `data.count` | Parámetro `count: Int?`, pintado entre paréntesis dentro del `label` |
| `bindings.selected` | Parámetro `selected` de `FilterChip` (state hoisting) |
| `config.size` | Parámetro `size`; las apps usan `md` |
| `config.removable` | Parámetro `removable`: con `true` se pinta `InputChip`, con la X en `trailingIcon` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.removeLabel` | Prefijo de la `contentDescription` de un Tag con `removable` («Quitar Plateado») |
| `events.onSelectedChange` | Parámetro `onSelectedChange: (Boolean) -> Unit`, desde el `onClick` de `FilterChip` |
| `events.onRemove` | Parámetro `onRemove: () -> Unit`, desde el `onClick` de `InputChip` |

## Área táctil y texto

- **Área táctil:** el Tag entero, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). La píldora no crece: crece su área, centrada en ella.
- La X de un Tag con `removable` no tiene área propia: `trailingIcon` va sin `onClick`, y el toque es el del chip.
- Varios Tags en filas, con `FlowRow` y `tag.group-gap` en las dos direcciones: con `md`, el área que sobresale de cada píldora cabe en esa separación y las de dos filas no se pisan.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La píldora crece a lo alto con el texto.

## Reglas de la plataforma

- Los colores salen de los tokens `tag.*`, por `FilterChipDefaults.filterChipColors` y `filterChipBorder`: nunca un color suelto. El color de `data.swatch` y la imagen de `data.swatchImage` son lo único que llega como dato.
- La muestra con imagen pinta `tag.swatch.placeholder` de fondo: es lo que se ve mientras Coil la carga o si falla (sin `error` ni `placeholder` propios).
- Con `enabled = false`, las dos muestras llevan `Modifier.alpha` con `tag.swatch.disabled-opacity`.
- La marca es el icono `check` de la biblioteca del DSDD en el `leadingIcon`, no el que pone Material por defecto.
- Un Tag con `removable` usa `InputChip` con `selected = false`: no se marca.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Checkbox` en un Tag que se marca, como `FilterChip`; `Role.Button` en uno que se quita (por confirmar con Desarrollo)

**TalkBack**

- Un Tag que se marca lee la etiqueta y el contador, el rol y el estado (`stateDescription`: «Seleccionado» o «No seleccionado», no configurable): «Color Café (19), seleccionado. Toca dos veces para deseleccionar».
- Uno que se quita lee su `contentDescription`, con el prefijo de `accessibility.removeLabel`, y la acción: «Quitar Plateado, botón. Toca dos veces para activar».
- La marca, el icono, las dos muestras y la X van con `contentDescription = null`: la etiqueta ya lo dice.
- Con `state.disabled`, TalkBack lo anuncia como desactivado y no responde al doble toque.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`tag.selected.bg.default` → `DsTokens.TagSelectedBgDefault`).

### Jetpack Compose · Uso

```kotlin
FlowRow(horizontalArrangement = Arrangement.spacedBy(DsTokens.TagGroupGap), verticalArrangement = Arrangement.spacedBy(DsTokens.TagGroupGap)) {
    colores.forEach { c ->
        DsTag(
            label = c.nombre, swatch = c.color, count = c.total,
            selected = c.id in elegidos, onSelectedChange = { marcar(c.id, it) },
            modifier = Modifier.testTag("filter-color-${c.id}"),
        )
    }
}

DsTag(label = "Últimos 30 días", removable = true, onRemove = { quitar("periodo") })
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsTag(
    label: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    swatch: Color? = null,
    swatchImage: String? = null,
    count: Int? = null,
    selected: Boolean = false,
    size: TagSize = TagSize.Md,
    removable: Boolean = false,
    enabled: Boolean = true,
    removeLabel: String = "Quitar",
    onSelectedChange: (Boolean) -> Unit = {},
    onRemove: () -> Unit = {},
) {
    val texto = if (count != null) "$label ($count)" else label
    val muestra = Modifier.size(size.iconSize).alpha(if (enabled) 1f else DsTokens.TagSwatchDisabledOpacity).clip(CircleShape)
        .border(DsTokens.TagBorderWidth, DsTokens.TagSwatchBorder, CircleShape)
    // La marca va delante y la muestra se queda: es lo que identifica la opción. El icono solo, sin muestra.
    val marca = selected && !removable
    val inicio: @Composable (() -> Unit)? = if (marca || swatch != null || swatchImage != null || icon != null) { {
        Row(horizontalArrangement = Arrangement.spacedBy(size.gap), verticalAlignment = Alignment.CenterVertically) {
            if (marca) Icon(iconoCheck, contentDescription = null, Modifier.size(size.iconSize))
            when {
                swatch != null -> Box(muestra.background(swatch))
                swatchImage != null -> AsyncImage(model = swatchImage, contentDescription = null, contentScale = ContentScale.Crop,
                    modifier = muestra.background(DsTokens.TagSwatchPlaceholder))
                icon != null && !marca -> Icon(icon, contentDescription = null, Modifier.size(size.iconSize))
            }
        }
    } } else null
    if (removable) {
        InputChip(
            selected = false, onClick = onRemove, enabled = enabled,
            label = { Text(texto) }, leadingIcon = inicio,
            trailingIcon = { Icon(iconoCerrar, contentDescription = null, Modifier.size(size.iconSize)) },
            shape = CircleShape, colors = DsTagColors.unselected(), border = DsTagColors.unselectedBorder(),
            modifier = modifier.height(size.height).semantics { contentDescription = "$removeLabel $label" },
        )
    } else {
        FilterChip(
            selected = selected, onClick = { onSelectedChange(!selected) }, enabled = enabled,
            label = { Text(texto) }, leadingIcon = inicio,
            shape = CircleShape, colors = DsTagColors.colors(), border = DsTagColors.border(selected, enabled),
            modifier = modifier.height(size.height),
        )
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Chip de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | La muestra admite también una imagen (`data.swatchImage`), decorativa, con su relleno de espera; las dos muestras se atenúan deshabilitadas |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 13/12/2026 | Beta | El SegmentedButton en la frontera de la Definición de la guía, contrato 0.3.3 (CDS-T126). Sin cambios en esta plataforma |
