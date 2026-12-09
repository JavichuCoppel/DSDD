---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en checkbox.contrato.json y la guía en checkbox.guia.md.
component: checkbox
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: TriStateCheckbox de Material 3 dentro de una fila con Modifier.toggleable, con colores por token
---

# Checkbox · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en la fila |
| `data.value` | Parámetro `value`, dentro de un `DsCheckboxGroup` |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.checked` | Parámetro `checked` (state hoisting) |
| `config.size` | Parámetro `size` |
| `config.labelHidden` | Parámetro `labelHidden`: la etiqueta pasa a `Modifier.semantics { contentDescription = … }` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.indeterminate` | `ToggleableState.Indeterminate` de `TriStateCheckbox` |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |
| `events.onCheckedChange` | Parámetro `onCheckedChange: (Boolean) -> Unit`, desde `Modifier.toggleable(role = Role.Checkbox)` |

## Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). La casilla no crece: crece la fila, que mide lo que su área, con la casilla y la etiqueta centradas en ella. Así, varias casillas apiladas no pisan sus áreas.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `checkbox.*`, que se pasan a `CheckboxDefaults.colors`: nunca un color suelto.
- `onCheckedChange` va en el `Modifier.toggleable` de la fila, y el `TriStateCheckbox` interior lleva `onClick = null` para que no haya dos destinos de toque.
- La marca la dibuja el propio `TriStateCheckbox`, con su animación. No se usa un icono.
- El halo es el indicador de pulsación de la fila, recortado a un círculo de diámetro `checkbox.size.<tamaño>.halo` centrado en la casilla (por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Checkbox`

**Interacción con teclado y TalkBack**

- Doble toque, o Espacio con teclado, para marcar o desmarcar.
- TalkBack lee la etiqueta, el estado («marcada», «sin marcar», «parcialmente marcada») y el texto de ayuda o de error.

**Semántica**

- `Modifier.toggleable` en la fila, para que se anuncie como un solo elemento.
- `error(errorText)` en `semantics` con `state.invalid`.

## Código

### Básico

```
var checked by rememberSaveable { mutableStateOf(false) }

DsCheckbox(
    checked = checked,
    onCheckedChange = { checked = it },
    label = "Acepto los términos y condiciones",
    modifier = Modifier.testTag("checkout-terms"),
)
```

### Estados

```
DsCheckbox(checked = false, indeterminate = true, onCheckedChange = { }, label = "Seleccionar todo")
DsCheckbox(checked = false, invalid = true, errorText = "Marca la casilla para continuar", onCheckedChange = { }, label = "Acepto los términos")
DsCheckbox(checked = true, enabled = false, onCheckedChange = { }, label = "Guardar para futuras compras")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el Checkbox v2.1.1 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | `data.value`, para el CheckboxGroup; la fila mide lo que su área |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
