---
# BORRADOR (13/11/2026). Lo propio de iOS; el contrato común está en display.contrato.json y la guía en display.guia.md.
component: display
platform: ios
technologies:
  uikit:
    name: UIKit
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: Por construir: ningún repositorio tiene hoy un Display
---

# Display · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit |
|---|---|
| `componentId` | `accessibilityIdentifier` |
| `data.text` | `text` |
| `config.color` | `labelType` (por confirmar) |
| `config.align` | `textAlignment` |

## Reglas de la plataforma

- Por construir. El estilo sale de `typography.display` y el color, de `text.heading.*`.

## Accesibilidad

- **Nivel WCAG:** AA. Se anuncia como titular: `accessibilityTraits = .header`.

## Código

### UIKit · Uso

Por construir.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Planificado | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
