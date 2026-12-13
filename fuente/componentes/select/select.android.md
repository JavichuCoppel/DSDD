---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en select.contrato.json y la guía en select.guia.md.
component: select
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: ExposedDropdownMenuBox con un BasicTextField de solo lectura y el decorationBox del DS, el mismo que el del TextField
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: TextInputLayout con el estilo ExposedDropdownMenu y un estilo propio del DS (por confirmar)
---

# Select · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`, en un `Text` encima de la caja |
| `data.placeholder` | Parámetro `placeholder` |
| `data.helperText` · `data.errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `value` y `onValueChange` (state hoisting) |
| `bindings.open` | `expanded` y `onExpandedChange` de `ExposedDropdownMenuBox` |
| `config.size` | Parámetro `size` |
| `config.required` | Parámetro `required` |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.readOnly` | Parámetro `readOnly`: la caja recibe el foco y no abre el menú |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `events.onValueChange` | `onValueChange: (String) -> Unit` |
| `events.onOpenChange` | `onExpandedChange: (Boolean) -> Unit` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

`InteractionSource` da el foco y el pulsado de la caja; los tokens `select.box.*` cambian con `invalid`, `readOnly`, `enabled` y `expanded`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera abre el menú, y cada opción del menú es una fila que se pulsa entera, las dos con 48 × 48 dp como mínimo. Las opciones se apilan sin hueco.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, la caja y las opciones crecen en alto.

## Temas

Los colores salen de los tokens `select.*` y `select-option.*` como colores del tema del DS (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- El menú es `ExposedDropdownMenu`, anclado a la caja (`Modifier.menuAnchor`), con el fondo, el borde y la sombra de `select.list.*`.
- Enseña hasta seis opciones y desplaza el resto.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** desplegable (`Role.DropdownList`)

**TalkBack**

- Lee la etiqueta, «obligatorio» si lo es, la opción elegida y si el menú está abierto o cerrado, y la ayuda o el error.
- Cada opción se anuncia con su texto y, la elegida, como seleccionada.

## Código

### Básico

```
var estado by rememberSaveable { mutableStateOf("") }

DsSelect(
    label = "Estado de entrega",
    placeholder = "Elige un estado",
    options = listOf(DsSelectOption("nl", "Nuevo León"), DsSelectOption("jal", "Jalisco")),
    value = estado,
    onValueChange = { estado = it },
    size = DsSelectSize.Lg,
    modifier = Modifier.testTag("checkout-delivery-state"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `SelectField` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 17/11/2026 | Beta | Sin cambios en esta plataforma: el SelectOption de iOS pasa a not-applicable |
| 0.2.2 | 13/12/2026 | Beta | El SegmentedButton en la Definición y en la regla del número de opciones de la guía, contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
