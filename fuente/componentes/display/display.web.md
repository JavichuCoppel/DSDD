---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en display.contrato.json y la guía en display.guia.md.
component: display
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: Por construir: ningún repositorio tiene hoy un Display
---

# Display · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.color` | Prop `color` con el token `text.heading.*` (por confirmar) |
| `config.align` | Prop `textAlign` |

## Reglas de la plataforma

- Por construir. El estilo sale de `typography.display` y el color, de `text.heading.*`.

## Accesibilidad

- **Nivel WCAG:** AA. Se anuncia como titular: titular `h1` por defecto, con `as`.

## Código

### Chakra UI · Uso

Por construir.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Planificado | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
