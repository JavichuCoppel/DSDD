---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en pin-field.contrato.json y la guía en pin-field.guia.md.
component: pin-field
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIView propia del DS con un solo UITextField transparente encima de las celdas y UILabel encima y debajo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Vista propia del DS con un solo TextField, oculto bajo las celdas que pinta el DS
---

# PinField · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `data.errorText` | Propiedad `errorText` | Parámetro `errorText` |
| `bindings.value` | `text`, con `.editingChanged` | `text: Binding<String>` |
| `config.type` | `keyboardType = .numberPad` con `numeric`; `.asciiCapable` y `autocapitalizationType = .allCharacters` con `alphanumeric` | `.keyboardType(.numberPad)` con `numeric`; `.keyboardType(.asciiCapable)` y `.textInputAutocapitalization(.characters)` con `alphanumeric` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.length` | Propiedad `length`; el DS recorta el texto a esa longitud | Parámetro `length` |
| `config.mask` | Propiedad `isMasked`, que pinta un punto por carácter | Parámetro `isMasked` |
| `config.autocomplete` | `textContentType = .oneTimeCode` con `one-time-code`; `nil` con `off` | `.textContentType(.oneTimeCode)` con `one-time-code` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | Propiedad `isReadOnly` (por confirmar) | Parámetro `isReadOnly` (por confirmar) |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `accessibility.positionLabel` | `accessibilityValue` con el valor y la posición («Posición 3 de 6») | `.accessibilityValue` |
| `events.onValueChange` | `addTarget(_:action:for: .editingChanged)` | El `Binding`, o `.onChange(of:)` |
| `events.onComplete` | Cierre `onComplete`, propio del DS | `.onComplete { }`, propio del DS |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

El foco es el de `@FocusState` en SwiftUI y `isFirstResponder` en UIKit; la celda con el foco es la del final del texto. Los tokens `pin-field.cell.*` cambian con `isInvalid`, `isReadOnly` y `isEnabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la fila entera de celdas es el campo; con `lg` mide `pin-field.size.lg.box` de alto y su área táctil, 44 × 44 pt como mínimo.
- En una pantalla estrecha las celdas se estrechan y conservan el alto, así que el área no baja del mínimo.
- **Texto escalable:** Tipo dinámico. Las celdas crecen en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Reglas de la plataforma

- Un solo campo de texto, nunca uno por celda: el código que llega por SMS sale encima del teclado («Desde Mensajes») en un campo con `.oneTimeCode`, y lo rellena entero en ese campo (por confirmar).
- `.numberPad` no tiene tecla de terminar: la barra de herramientas del teclado lleva «Listo» (por confirmar).
- `onComplete` no cambia de pantalla.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (rasgo de campo de texto de UIKit y SwiftUI)

**VoiceOver**

- Lee la etiqueta, el valor, la posición («Posición 3 de 6»), «campo de texto» y la ayuda o el error. Producción anunciaba cada celda como «Editar casilla», con «Posición 1 de 6»; aquí la posición es la del cursor de un solo campo.
- La pista «Toca 2 veces para editar texto» la pone el sistema: el DS no la escribe.
- Con `config.mask`, el valor se anuncia como oculto.
- El error se anuncia al aparecer, con `UIAccessibility.post(notification: .announcement, …)`.

## Código

### Código de verificación

```
@State private var codigo = ""

DSPinField("Código de verificación", text: $codigo, length: 6)
    .size(.lg)
    .helperText("Lo enviamos por SMS al celular que termina en 34")
    .errorText("Revisa el código o pide uno nuevo")
    .textContentType(.oneTimeCode)
    .onComplete { comprobarCodigo($0) }
    .accessibilityIdentifier("login-otp")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a OtpFields y `_InputNumber` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
