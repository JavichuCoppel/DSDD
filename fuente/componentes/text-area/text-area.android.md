---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en text-area.contrato.json y la guía en text-area.guia.md.
component: text-area
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: BasicTextField multilínea con el decorationBox del DS, el mismo que el del TextField
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: TextInputLayout con TextInputEditText multilínea y un estilo propio del DS (por confirmar)
---

# TextArea · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`, en un `Text` encima de la caja |
| `data.placeholder` | Parámetro `placeholder` |
| `data.helperText` · `data.errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `value` y `onValueChange` (state hoisting) |
| `config.size` | Parámetro `size` |
| `config.rows` · `config.maxRows` | `minLines` y `maxLines` de `BasicTextField` |
| `config.required` | Parámetro `required` |
| `config.minLength` | Parámetro `minLength`, comprobado por el DS al perder el foco |
| `config.maxLength` · `config.showCounter` | Parámetros `maxLength` y `showCounter` |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.readOnly` | `readOnly = true` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `events.onValueChange` | `onValueChange: (String) -> Unit` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

`InteractionSource` da el foco y el pulsado de la caja; los tokens `text-area.box.*` cambian con `invalid`, `readOnly` y `enabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `config.rows` en 1 mide al menos su área táctil, 48 × 48 dp.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, cada fila crece y la caja con ellas.

## Temas

Los colores salen de los tokens `text-area.*` como colores del tema del DS (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- `singleLine = false`, `minLines` y `maxLines`: a partir de `maxLines` el texto se desplaza dentro de la caja.
- `ImeAction.Default`: la tecla de Intro escribe un salto de línea.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (el de un campo editable multilínea)

**TalkBack**

- Lee la etiqueta, «obligatorio» si lo es, el valor o «Editar cuadro de texto», y la ayuda, el error o el contador.
- El error se anuncia al aparecer, con `error(errorText)`.

## Código

### Básico

```
var notas by rememberSaveable { mutableStateOf("") }

DsTextArea(
    label = "Indicaciones de entrega",
    value = notas,
    onValueChange = { notas = it },
    size = DsTextAreaSize.Lg,
    maxLength = 200,
    showCounter = true,
    helperText = "Ayuda al repartidor a encontrar tu casa",
    modifier = Modifier.testTag("checkout-delivery-notes"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. En producción solo existía como el tipo multilínea del TextField |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | Intenciones de teclado como el TextField (`activate`) |
