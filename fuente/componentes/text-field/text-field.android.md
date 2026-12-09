---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en text-field.contrato.json y la guía en text-field.guia.md.
component: text-field
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: BasicTextField con un decorationBox propio del DS (etiqueta encima, caja, textos de debajo), con colores y medidas por token
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: TextInputLayout de Material Components con un estilo propio del DS (por confirmar)
---

# TextField · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`, en un `Text` encima de la caja |
| `data.leadingIcon` · `data.trailingIcon` | Parámetros `leadingIcon` y `trailingIcon`, con `contentDescription = null` |
| `data.prefix` · `data.suffix` | Parámetros `prefix` y `suffix` |
| `data.placeholder` | Parámetro `placeholder` |
| `data.helperText` · `data.errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `value` y `onValueChange` (state hoisting) |
| `config.type` | `KeyboardOptions(keyboardType = …)`: `Text`, `Email`, `Phone`, `Uri`, `Password` y `Decimal`; `password` con `PasswordVisualTransformation`; `currency` con un `VisualTransformation` del DS |
| `config.size` | Parámetro `size` |
| `config.clearable` | Parámetro `clearable` |
| `config.required` | Parámetro `required` |
| `config.minLength` · `config.pattern` | Parámetros `minLength` y `pattern` (`Regex`), comprobados por el DS al perder el foco |
| `config.maxLength` · `config.showCounter` | Parámetros `maxLength` y `showCounter` |
| `config.autocomplete` | `Modifier.semantics { contentType = … }` con los `ContentType` de autofill (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.readOnly` | `readOnly = true` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `accessibility.clearLabel` · `accessibility.showPasswordLabel` | `contentDescription` de cada botón |
| `events.onValueChange` | `onValueChange: (String) -> Unit` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

`InteractionSource` da el foco y el pulsado de la caja y de los botones; los tokens `text-field.box.*` cambian con `invalid`, `readOnly` y `enabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `lg` mide `text-field.size.lg.height` de alto y su área táctil, 48 × 48 dp.
- El botón de borrar y el de contraseña miden `text-field.size.<tamaño>.action` y su área táctil, 48 × 48 dp, dentro de la caja; las dos áreas no se pisan.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, la caja crece en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Temas

Los colores salen de los tokens `text-field.*` como colores del tema del DS (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- `singleLine = true`: para varias líneas está el TextArea.
- `ImeAction.Next` para pasar al campo siguiente y `ImeAction.Done` en el último.
- Se usa `BasicTextField`, no el `OutlinedTextField` de Material 3: su etiqueta va dentro de la caja.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (el de un campo editable)

**TalkBack**

- Lee la etiqueta, «obligatorio» si lo es, el valor o «Editar cuadro de texto», y la ayuda o el error.
- El error se anuncia al aparecer, con `error(errorText)`.
- El botón de contraseña anuncia «Mostrar contraseña» o «Ocultar contraseña».

## Código

### Básico

```
var email by rememberSaveable { mutableStateOf("") }

DsTextField(
    label = "Correo electrónico",
    value = email,
    onValueChange = { email = it },
    type = DsTextFieldType.Email,
    size = DsTextFieldSize.Lg,
    required = true,
    helperText = "Te enviaremos aquí la confirmación",
    errorText = "Escribe un correo con @",
    modifier = Modifier.testTag("checkout-email"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a TextField y PasswordField de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
