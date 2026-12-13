---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en radio-group.contrato.json y la guía en radio-group.guia.md.
component: radio-group
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Column o Row con Modifier.selectableGroup, con un DsRadio por opción y colores por token
---

# RadioGroup · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en el grupo |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetro `value` (state hoisting) |
| `config.size` | Parámetro `size`, que se pasa a cada `DsRadio` |
| `config.orientation` | Parámetro `orientation`: `Column` o `Row` |
| `config.labelHidden` | Parámetro `labelHidden`: la leyenda pasa a `Modifier.semantics { contentDescription = … }` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |
| `events.onValueChange` | Parámetro `onValueChange: (String) -> Unit` |

## Área táctil y texto

- **Área táctil:** cada opción, la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). El control no crece: crece la fila, que mide lo que su área. En columna, las opciones se apilan sin hueco: la separación la da el área, y `radio-group.gap.vertical` no se aplica. Así el área de una opción no pisa la de la siguiente.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. Las filas crecen hacia abajo.

## Reglas de la plataforma

- El grupo es un `Column` (o un `Row`) con `Modifier.selectableGroup()`, para que TalkBack lo anuncie como un solo grupo.
- Los colores salen de los tokens `radio-group.*` y `radio.*`: nunca un color suelto.
- La separación entre opciones es `radio-group.gap.vertical` o `radio-group.gap.horizontal`, como `Arrangement.spacedBy`.
- Cada opción sabe si es la elegida comparando su valor con `value`, y al pulsarla llama a `onValueChange` con el suyo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** grupo seleccionable (`selectableGroup`), con `Role.RadioButton` en cada opción

**Interacción con teclado y TalkBack**

- TalkBack lee la leyenda, cada opción con su estado («seleccionado», «no seleccionado») y el texto de ayuda o de error.
- Con teclado, Tab y las flechas pasan entre opciones, y Espacio elige.

**Semántica**

- `Modifier.selectableGroup()` en el grupo, y `error(errorText)` en `semantics` con `state.invalid`.

## Código

### Básico

```
var delivery by rememberSaveable { mutableStateOf<String?>(null) }

DsRadioGroup(
    label = "Forma de entrega",
    value = delivery,
    onValueChange = { delivery = it },
    modifier = Modifier.testTag("checkout-delivery"),
) {
    DsRadio(value = "home", label = "Envío a domicilio")
    DsRadio(value = "store", label = "Recoger en tienda")
}
```

### Estados

```
DsRadioGroup(label = "Forma de entrega", value = null, invalid = true, errorText = "Elige una forma de entrega", onValueChange = { }) { … }
DsRadioGroup(label = "Forma de entrega", value = "home", enabled = false, onValueChange = { }) { … }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioGroup v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 13/12/2026 | Beta | La frontera con el SegmentedButton en «Cuándo no usarlo» y el contrato 0.2.4 (CDS-T126). Sin cambios en esta plataforma |
