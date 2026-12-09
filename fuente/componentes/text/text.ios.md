---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en text.contrato.json y la guía en text.guia.md.
component: text
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: CPLabel de la librería de iOS
---

# Text · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit (CPLabel) |
|---|---|
| `componentId` | `accessibilityIdentifier` |
| `data.text` | `text` o `attributedText` (admite HTML) |
| `config.textStyle` | `customFont` (por confirmar: hoy es un UIFont suelto, no un estilo) |
| `config.color` | `labelType`: `default` → `text`, `secondary` → `textSoft`, `error` → `textError`; los demás roles, por confirmar |
| `config.align` | `textAlignment` |
| `config.maxLines` | `numberOfLines`, con `lineBreakMode` en elipsis |
| `events.onLinkPress` | `CPLabelDelegate.textLabel(_:didTapLinkAt:textIdentifier:)` |

## Solo en esta plataforma

- `LabelType` tiene un `customColor` libre: no es del contrato, que solo admite roles `text.*`. Queda como deuda.

## Área táctil y texto

- Un enlace dentro de una frase sigue a su línea de texto: está exento del mínimo de los enlaces en línea.
- Un texto que es solo un enlace, fuera de una frase, tiene un área de pulsación de al menos 44 × 44 pt (las Human Interface Guidelines).
- El texto escala con el tamaño de letra del sistema y crece hacia abajo.

## Reglas de la plataforma

- El estilo y el color salen de los tokens; nunca un `UIFont` ni un `UIColor` sueltos.

## Accesibilidad

- **Nivel WCAG:** AA. VoiceOver lee el texto entero, también lo que `numberOfLines` corta.
- Cada enlace se anuncia como enlace.

## Código

### UIKit · Uso

```swift
// Sin compilar: no hay repositorio del DSDD todavía.
let nota = CPLabel()
nota.text = "Al continuar aceptas los términos."
nota.accessibilityIdentifier = "checkout-legal-note"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
