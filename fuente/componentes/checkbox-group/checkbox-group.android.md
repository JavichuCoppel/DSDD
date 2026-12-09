---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en checkbox-group.contrato.json y la guía en checkbox-group.guia.md.
component: checkbox-group
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Column o Row con un DsCheckbox por opción, y un TriStateCheckbox para la casilla madre, con colores por token
---

# CheckboxGroup · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en el grupo |
| `data.label` | Parámetro `label` |
| `data.selectAllLabel` | Parámetro `selectAllLabel` |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetro `value: List<String>` (state hoisting) |
| `config.size` | Parámetro `size`, que se pasa a cada `DsCheckbox` |
| `config.orientation` | Parámetro `orientation`: `Column` o `Row` |
| `config.labelHidden` | Parámetro `labelHidden`: la leyenda pasa a `Modifier.semantics { contentDescription = … }` |
| `config.selectAll` | Parámetro `selectAll`: un `TriStateCheckbox` encima, con `ToggleableState` calculado de `value` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |
| `events.onValueChange` | Parámetro `onValueChange: (List<String>) -> Unit` |

## Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), la casilla madre incluida. La casilla no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `checkbox-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. Las filas crecen hacia abajo.

## Reglas de la plataforma

- El grupo es un `Column` (o un `Row`) con `Modifier.semantics { isTraversalGroup = true }`, para que TalkBack lo recorra como un grupo.
- Los colores salen de los tokens `checkbox-group.*` y `checkbox.*`: nunca un color suelto.
- La separación entre opciones es `checkbox-group.gap.vertical` o `checkbox-group.gap.horizontal`, como `Arrangement.spacedBy`.
- Cada opción sabe si está marcada mirando si su valor está en `value`, y al pulsarla llama a `onValueChange` con la lista nueva.
- La casilla madre no está en `value`: su `ToggleableState` es `On`, `Off` o `Indeterminate` según cuántas opciones estén marcadas.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** grupo, con `Role.Checkbox` en cada casilla

**Interacción con teclado y TalkBack**

- TalkBack lee la leyenda, cada casilla con su estado («marcada», «no marcada», «parcialmente marcada» en la madre) y el texto de ayuda o de error.
- Con teclado, Tab pasa entre casillas y Espacio marca o desmarca.

**Semántica**

- `isTraversalGroup` en el grupo, `Role.Checkbox` en cada casilla y `error(errorText)` en `semantics` con `state.invalid`.

## Código

### Básico

```
var days by rememberSaveable { mutableStateOf(listOf<String>()) }

DsCheckboxGroup(
    label = "Días de entrega",
    value = days,
    onValueChange = { days = it },
    modifier = Modifier.testTag("filters-weekdays"),
) {
    DsCheckbox(value = "mon", label = "Lunes")
    DsCheckbox(value = "tue", label = "Martes")
}
```

### Casilla madre

```
DsCheckboxGroup(label = "Días de entrega", value = days, selectAll = true, selectAllLabel = "Todos los días", onValueChange = { days = it }) { … }
```

### Estados

```
DsCheckboxGroup(label = "Días de entrega", value = emptyList(), invalid = true, errorText = "Elige al menos un día", onValueChange = { }) { … }
DsCheckboxGroup(label = "Días de entrega", value = days, enabled = false, onValueChange = { }) { … }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde las demos de grupo del Checkbox v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
