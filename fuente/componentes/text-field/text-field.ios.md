---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en text-field.contrato.json y la guía en text-field.guia.md.
component: text-field
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: UIView propia del DS con un UITextField (o UISecureField para password) y UILabel encima y debajo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Vista propia del DS con TextField o SecureField y un TextFieldStyle propio
---

# TextField · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.leadingIcon` · `data.trailingIcon` | Propiedades `leadingIcon` y `trailingIcon` | Parámetros `leadingIcon` y `trailingIcon` |
| `data.prefix` · `data.suffix` | Propiedades `prefix` y `suffix` | Parámetros `prefix` y `suffix` |
| `data.placeholder` | `placeholder` | `prompt` |
| `data.helperText` · `data.errorText` | Propiedades `helperText` y `errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `text`, con `.editingChanged` | `text: Binding<String>` |
| `config.type` | `keyboardType` (`.default`, `.emailAddress`, `.phonePad`, `.URL`, `.decimalPad`) e `isSecureTextEntry` | `.keyboardType` y `SecureField` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.clearable` | `clearButtonMode = .whileEditing`, con el botón del DS | Parámetro `isClearable` |
| `config.required` | Propiedad `isRequired` | Parámetro `isRequired` |
| `config.minLength` · `config.pattern` | Propiedades `minLength` y `pattern`, comprobadas al terminar de editar | Parámetros `minLength` y `pattern` (`Regex`), comprobados al perder el foco |
| `config.maxLength` · `config.showCounter` | Propiedades `maxLength` y `showsCounter` | Parámetros `maxLength` y `showsCounter` |
| `config.autocomplete` | `textContentType` | `.textContentType` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | Propiedad `isReadOnly` (por confirmar) | Parámetro `isReadOnly` (por confirmar) |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `accessibility.clearLabel` · `accessibility.showPasswordLabel` | `accessibilityLabel` de cada botón | `.accessibilityLabel` de cada botón |
| `events.onValueChange` | `addTarget(_:action:for: .editingChanged)` | El `Binding`, o `.onChange(of:)` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

El foco es el de `@FocusState` en SwiftUI y `isFirstResponder` en UIKit. Los tokens `text-field.box.*` cambian con `isInvalid`, `isReadOnly` y `isEnabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `lg` mide `text-field.size.lg.height` de alto y su área táctil, 44 × 44 pt.
- El botón de borrar y el de contraseña miden `text-field.size.<tamaño>.action` y su área táctil, 44 × 44 pt, dentro de la caja; las dos áreas no se pisan.
- **Texto escalable:** Tipo dinámico. La caja crece en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Temas

Los colores salen de los tokens `text-field.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- Un `TextField` de una línea: para varias líneas está el TextArea.
- `.submitLabel(.next)` para pasar al campo siguiente y `.done` en el último.
- `currency` usa `.decimalPad`, que no tiene tecla de terminar: la barra de herramientas del teclado lleva «Listo» (por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (rasgo de campo de texto de UIKit y SwiftUI)

**VoiceOver**

- Lee la etiqueta, «obligatorio» si lo es, el valor, «campo de texto» y la ayuda o el error.
- El error se anuncia al aparecer, con `UIAccessibility.post(notification: .announcement, …)`.
- El botón de contraseña anuncia «Mostrar contraseña» o «Ocultar contraseña».

## Código

### Básico

```
@State private var email = ""

DSTextField("Correo electrónico", text: $email)
    .type(.email)
    .size(.lg)
    .isRequired(true)
    .helperText("Te enviaremos aquí la confirmación")
    .errorText("Escribe un correo con @")
    .textContentType(.emailAddress)
    .accessibilityIdentifier("checkout-email")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a TextField y PasswordField de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
