---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en pin-field.contrato.json y la guía en pin-field.guia.md.
component: pin-field
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Un solo BasicTextField con un decorationBox propio del DS que pinta la etiqueta, las celdas y los textos de debajo, con colores y medidas por token
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS sobre un solo EditText que pinta las celdas (por confirmar)
---

# PinField · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`, en un `Text` encima de las celdas |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | `value` y `onValueChange` (state hoisting) |
| `config.type` | `KeyboardOptions(keyboardType = …)`: `KeyboardType.NumberPassword` con `numeric`, que solo enseña dígitos; `KeyboardType.Ascii` y `KeyboardCapitalization.Characters` con `alphanumeric` (por confirmar) |
| `config.size` | Parámetro `size` |
| `config.length` | Parámetro `length`; el DS recorta el valor a esa longitud |
| `config.mask` | Parámetro `mask`, con un `VisualTransformation` que pinta un punto por carácter |
| `config.autocomplete` | `Modifier.semantics { contentType = ContentType.SmsOtpCode }` con `one-time-code`; sin `contentType` con `off` (por confirmar) |
| `state.invalid` | Parámetro `invalid`, con `Modifier.semantics { error(errorText) }` |
| `state.readOnly` | `readOnly = true` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { contentDescription }` añadido a la etiqueta (por confirmar) |
| `accessibility.positionLabel` | `Modifier.semantics { stateDescription = "Posición 3 de 6" }`, que cambia con cada carácter |
| `events.onValueChange` | `onValueChange: (String) -> Unit`, con el código ya limpio |
| `events.onComplete` | `onComplete: (String) -> Unit`, propio del DS |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

`InteractionSource` da el foco y el pulsado de la fila; los tokens `pin-field.cell.*` cambian con `invalid`, `readOnly` y `enabled`. La celda con el foco es la de la posición del cursor (`TextRange`). No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la fila entera de celdas es el campo; con `lg` mide `pin-field.size.lg.box` de alto y su área táctil, 48 × 48 dp como mínimo.
- En una pantalla estrecha las celdas se estrechan y conservan el alto, así que el área no baja del mínimo.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, las celdas crecen en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Reglas de la plataforma

- Un solo campo, nunca uno por celda: el autocompletado del sistema y el teclado rellenan un campo.
- El código de SMS lo leen las APIs de Android (SMS Retriever o SMS User Consent), y lo pide la pantalla, no el componente: el componente solo recibe el valor (por confirmar).
- `ImeAction.Done` en el teclado; `onComplete` no cambia de pantalla.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (el de un campo editable)

**TalkBack**

- Lee la etiqueta, «Editar cuadro de texto», el valor, la posición («Posición 3 de 6») y la ayuda o el error. Producción anunciaba cada celda como «Editar casilla», con «Posición 1 de 6»; aquí la posición es la del cursor de un solo campo.
- La pista «Toca 2 veces para editar texto» la pone el sistema: el DS no la escribe.
- Con `config.mask`, el valor se anuncia como oculto.
- El error se anuncia al aparecer, con `error(errorText)`.

## Código

### Código de verificación

```
var codigo by rememberSaveable { mutableStateOf("") }

DsPinField(
    label = "Código de verificación",
    value = codigo,
    onValueChange = { codigo = it },
    onComplete = { comprobarCodigo(it) },
    length = 6,
    size = DsPinFieldSize.Lg,
    helperText = "Lo enviamos por SMS al celular que termina en 34",
    errorText = "Revisa el código o pide uno nuevo",
    modifier = Modifier.testTag("login-otp"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a OtpFields y `_InputNumber` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
