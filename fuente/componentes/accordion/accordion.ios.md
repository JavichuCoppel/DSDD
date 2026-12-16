---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en accordion.contrato.json y la guía en accordion.guia.md.
component: accordion
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIStackView propia del DS con un DSAccordionItemView por sección
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: VStack propio del DS con un DisclosureGroup por sección y un DisclosureGroupStyle del DS
---

# Accordion · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la `UIStackView` | `.accessibilityIdentifier` |
| `bindings.value` | Propiedad `value: [String]`, que cambia con `onValueChange` | `Binding<[String]>` en el parámetro `value` |
| `config.size` | Propiedad `size`, que se pasa a cada sección | Parámetro `size`, que se pasa a cada sección |
| `config.multiple` | Propiedad `multiple` | Parámetro `multiple` |
| `state.disabled` | `isEnabled = false` en cada sección | `.disabled(true)` |
| `accessibility.headingLevel` | Sin nivel en UIKit: cada cabecera lleva el rasgo `.header` | `.accessibilityHeading(_:)` en cada cabecera, con el nivel (por confirmar) |
| `events.onValueChange` | Cierre `onValueChange: ([String]) -> Void` | El `Binding` cambia, y `onChange(of:)` si hace falta avisar |

## Área táctil y texto

- **Área táctil:** cada cabecera responde en toda su fila, y su área nunca baja de 44 × 44 pt. En `lg`, el tamaño de las apps, la cabecera mide más que el mínimo.
- **Dynamic Type:** el título crece con el tamaño de letra del sistema, hacia abajo, y la cabecera con él.

## Reglas de la plataforma

- Sin `multiple`, abrir una sección cierra la otra: lo calcula el Accordion, no cada sección.
- Los colores y las medidas salen de los tokens `accordion.*` y `accordion-item.*`: nunca un color suelto.
- El separador es una vista de `accordion.border-width` de alto debajo de cada sección, con `accordion.border.default`.
- Con «Reducir movimiento» (`accessibilityReduceMotion`), el panel aparece y desaparece sin animación.
- `lg` por defecto en la app.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el contenedor no lleva rol; cada cabecera, rasgos `.button` y `.header`.

**VoiceOver**

- Cada cabecera se lee con su título, «encabezado», «botón» y su estado, «contraído» o «expandido».
- El rotor de encabezados salta de sección en sección.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let faq = DSAccordionView(size: .lg)
faq.accessibilityIdentifier = "coppel-pay-faq"
faq.addItem(value: "what-is", title: "¿Qué es Coppel Pay?", content: respuesta)
faq.onValueChange = { abiertas in self.abiertas = abiertas }
```

### SwiftUI · Uso

```swift
@State private var abiertas: [String] = []

DSAccordion(value: $abiertas) {
    DSAccordionItem(value: "what-is", title: "¿Qué es Coppel Pay?") { DSText("Coppel Pay es la forma de pagar a plazos…") }
    DSAccordionItem(value: "who", title: "¿Quién puede comprar con Coppel Pay?") { /* … */ }
}
.accessibilityIdentifier("coppel-pay-faq")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto de las secciones, más claro que el título (CDS-T76) |
