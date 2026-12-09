---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en text-area.contrato.json y la guía en text-area.guia.md.
component: text-area
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: UIView propia del DS con un UITextView sin desplazamiento hasta maxRows, y UILabel encima y debajo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Vista propia del DS con TextField(axis: .vertical) y lineLimit, con el estilo del DS
---

# TextArea · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.placeholder` | Propiedad `placeholder` (el `UITextView` no la trae: la pinta el DS) | `prompt` |
| `data.helperText` · `data.errorText` | Propiedades `helperText` y `errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `text`, con `textViewDidChange` | `text: Binding<String>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.rows` · `config.maxRows` | Propiedades `rows` y `maxRows`: el alto crece y `isScrollEnabled` se activa al pasar de `maxRows` | `.lineLimit(rows...maxRows)` |
| `config.required` | Propiedad `isRequired` | Parámetro `isRequired` |
| `config.minLength` | Propiedad `minLength`, comprobada al terminar de editar | Parámetro `minLength`, comprobado al perder el foco |
| `config.maxLength` · `config.showCounter` | Propiedades `maxLength` y `showsCounter` | Parámetros `maxLength` y `showsCounter` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | `isEditable = false` | Parámetro `isReadOnly` (por confirmar) |
| `state.disabled` | `isUserInteractionEnabled = false` con los tokens de deshabilitado | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | `textViewDidChange(_:)` del delegado | El `Binding`, o `.onChange(of:)` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`.

## Estados

El foco es el de `@FocusState` en SwiftUI y `isFirstResponder` en UIKit. Los tokens `text-area.box.*` cambian con `isInvalid`, `isReadOnly` y `isEnabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `config.rows` en 1 mide al menos su área táctil, 44 × 44 pt.
- **Texto escalable:** Tipo dinámico. Cada fila crece con el ajuste del sistema, y la caja con ellas.

## Temas

Los colores salen de los tokens `text-area.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- Intro escribe un salto de línea; para cerrar el teclado, la barra de herramientas lleva «Listo» (por confirmar).
- A partir de `config.maxRows` el texto se desplaza dentro de la caja.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `textbox` (rasgo de campo de texto de UIKit y SwiftUI)

**VoiceOver**

- Lee la etiqueta, «obligatorio» si lo es, el valor, «campo de texto» y la ayuda, el error o el contador.
- El error se anuncia al aparecer, con `UIAccessibility.post(notification: .announcement, …)`.

## Código

### Básico

```
@State private var notas = ""

DSTextArea("Indicaciones de entrega", text: $notas)
    .size(.lg)
    .maxLength(200)
    .showsCounter(true)
    .helperText("Ayuda al repartidor a encontrar tu casa")
    .accessibilityIdentifier("checkout-delivery-notes")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. En producción solo existía como el tipo multilínea del TextField |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | Intenciones de teclado como el TextField (`activate`) |
