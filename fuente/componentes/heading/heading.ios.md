---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en heading.contrato.json y la guía en heading.guia.md.
component: heading
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: CPLabel con el rasgo de titular
---

# Heading · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit (CPLabel) |
|---|---|
| `componentId` | `accessibilityIdentifier` |
| `data.text` | `text` |
| `config.level` | `customFont` (por confirmar: hoy es un UIFont suelto) |
| `config.color` | `labelType` `text` para `default`; `inverse`, por confirmar |
| `config.align` | `textAlignment` |

## Reglas de la plataforma

- El estilo y el color salen de los tokens; nunca un `UIFont` ni un `UIColor` sueltos.

## Accesibilidad

- **Nivel WCAG:** AA. Lleva `accessibilityTraits = .header`: VoiceOver lo anuncia como titular, sin nivel.

## Código

### UIKit · Uso

```swift
// Sin compilar: no hay repositorio del DSDD todavía.
let titulo = CPLabel()
titulo.text = "Resumen de tu compra"
titulo.accessibilityTraits = .header
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
