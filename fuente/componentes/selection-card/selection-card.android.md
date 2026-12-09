---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en selection-card.contrato.json y la guía en selection-card.guia.md.
component: selection-card
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Column o FlowRow con Modifier.selectableGroup, con un DsSelectionCardOption por tarjeta y colores por token
---

# SelectionCard · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en el grupo |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetro `value` (state hoisting) |
| `config.size` | Parámetro `size`, que se pasa a cada `DsSelectionCardOption` |
| `config.orientation` | Parámetro `orientation`: `Column` o `FlowRow` (por confirmar) |
| `config.layout` | Parámetro `layout`, que se pasa a cada `DsSelectionCardOption` |
| `config.labelHidden` | Parámetro `labelHidden`: la leyenda pasa a `Modifier.semantics { contentDescription = … }` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |
| `events.onValueChange` | Parámetro `onValueChange: (String) -> Unit` |

## Área táctil y texto

- **Área táctil:** cada tarjeta entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`), y la tarjeta mide lo que su área: si su contenido queda más bajo (en `sm`, sin descripción), la tarjeta crece hasta el mínimo con el contenido centrado. El área no sobresale de la tarjeta.
- Entre dos tarjetas queda `selection-card.gap.<orientación>`: sus áreas no se pisan.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. Las tarjetas crecen hacia abajo.

## Reglas de la plataforma

- El grupo es un `Column` (o un `FlowRow` en fila) con `Modifier.selectableGroup()`, para que TalkBack lo anuncie como un solo grupo.
- Los colores salen de los tokens `selection-card.*` y `selection-card-option.*`: nunca un color suelto.
- La separación entre tarjetas es `selection-card.gap.vertical` o `selection-card.gap.horizontal`, como `Arrangement.spacedBy`. En fila, cada tarjeta lleva `Modifier.weight(1f)` dentro de su línea, para que todas tengan el mismo ancho.
- Cada tarjeta sabe si es la elegida comparando su valor con `value`, y al pulsarla llama a `onValueChange` con el suyo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** grupo seleccionable (`selectableGroup`), con `Role.RadioButton` en cada tarjeta

**Interacción con teclado y TalkBack**

- TalkBack lee la leyenda, cada tarjeta con su título, su descripción y su estado («seleccionado», «no seleccionado»), y el texto de ayuda o de error.
- Con teclado, Tab y las flechas pasan entre tarjetas, y Espacio elige.

**Semántica**

- `Modifier.selectableGroup()` en el grupo, y `error(errorText)` en `semantics` con `state.invalid`.

## Código

### Básico

```
var income by rememberSaveable { mutableStateOf<String?>(null) }

DsSelectionCard(
    label = "Ingresos mensuales",
    value = income,
    onValueChange = { income = it },
    modifier = Modifier.testTag("credit-monthly-income"),
) {
    DsSelectionCardOption(value = "under-10k", label = "Menos de $10,000")
    DsSelectionCardOption(value = "10k-20k", label = "$10,000 – $20,000")
}
```

### Estados

```
DsSelectionCard(label = "Ingresos mensuales", value = null, invalid = true, errorText = "Elige un tramo de ingresos", onValueChange = { }) { … }
DsSelectionCard(label = "Ingresos mensuales", value = "under-10k", enabled = false, onValueChange = { }) { … }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
