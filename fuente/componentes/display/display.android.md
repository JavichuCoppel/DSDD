---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en display.contrato.json y la guía en display.guia.md.
component: display
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: Por construir: ningún repositorio tiene hoy un Display
---

# Display · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.text` | Parámetro `text` |
| `config.color` | Parámetro `color`, desde el token `text.heading.*` (por confirmar) |
| `config.align` | `config.textAlign` |

## Reglas de la plataforma

- Por construir. El estilo sale de `typography.display` y el color, de `text.heading.*`.

## Accesibilidad

- **Nivel WCAG:** AA. Se anuncia como titular: `Modifier.semantics { heading() }`.

## Código

### Jetpack Compose · Uso

Por construir.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Planificado | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
