---
# BORRADOR (23/11/2026). Lo propio de Android; el contrato común está en variant-selector.contrato.json y la guía en variant-selector.guia.md.
component: variant-selector
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: FlowRow con Modifier.selectableGroup, como grupo propio, con un DsVariantSelectorOption por opción y colores por token
---

# VariantSelector · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en el grupo |
| `data.label` | Parámetro `label`, con `Modifier.semantics { contentDescription = label }` en el grupo |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetro `value` (state hoisting) |
| `config.type` | Parámetro `type`, que se pasa a cada `DsVariantSelectorOption` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |
| `events.onValueChange` | Parámetro `onValueChange: (String) -> Unit` |

## Área táctil y texto

- **Área táctil:** cada opción entera, la de su VariantSelectorOption, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`); la opción mide al menos lo que su área, así que el área no sobresale.
- Las opciones se separan `variant-selector.gap.<tipo>` en las dos direcciones: sus áreas no se pisan tampoco entre filas.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. Las opciones crecen con el texto y pasan a la línea siguiente.

## Reglas de la plataforma

- El grupo es un `FlowRow` con `Modifier.selectableGroup()`, para que TalkBack lo anuncie como un solo grupo, y `Arrangement.spacedBy` con `variant-selector.gap.<tipo>` en horizontal y en vertical. No es un `LazyRow`: nada se desplaza en horizontal.
- Los colores salen de los tokens `variant-selector.*` y `variant-selector-option.*`: nunca un color suelto.
- Cada opción sabe si es la elegida comparando su valor con `value`, y al pulsarla llama a `onValueChange` con el suyo; la agotada no lo llama.
- Al elegir en otro grupo (el color), la lista de este no cambia: las variantes que no existen en esa combinación pasan a `soldOut`, tachadas en su sitio. Si todas quedan tachadas, la ficha explica que no hay existencias; el grupo no lleva «Avísame cuando haya» ni ninguna otra acción.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** grupo seleccionable (`selectableGroup`), con `Role.RadioButton` en cada opción

**Interacción con teclado y TalkBack**

- TalkBack lee la leyenda, cada opción con su nombre, su precio, «agotada» si lo está y su estado («seleccionado», «no seleccionado»), y el texto de ayuda o de error.
- Con teclado, Tab y las flechas pasan entre opciones y saltan las agotadas, y Espacio elige.

**Semántica**

- `Modifier.selectableGroup()` en el grupo, y `error(errorText)` en `semantics` con `state.invalid`.

## Código

### Básico

```
var size by rememberSaveable { mutableStateOf<String?>(null) }

DsVariantSelector(
    type = VariantSelectorType.Text,
    label = "Talla",
    value = size,
    onValueChange = { size = it },
    modifier = Modifier.testTag("product-size"),
) {
    DsVariantSelectorOption(value = "25", label = "25", price = 899)
    DsVariantSelectorOption(value = "26", label = "26", price = 699, previousPrice = 899)
    DsVariantSelectorOption(value = "27", label = "27", price = 899, soldOut = true)
}
```

### Color

```
DsVariantSelector(type = VariantSelectorType.Swatch, label = "Color", value = color, onValueChange = { color = it }) {
    DsVariantSelectorOption(value = "azul-marino", label = "Azul marino", swatch = "#1F2A44")
    DsVariantSelectorOption(value = "rosa", label = "Rosa", swatch = "#F4C6CC")
}
```

### Error

```
DsVariantSelector(label = "Talla", value = null, required = true, invalid = true, errorText = "Elige una talla para agregar al carrito", onValueChange = { }) { … }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
