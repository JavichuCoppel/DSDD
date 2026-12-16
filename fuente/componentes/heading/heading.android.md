---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en heading.contrato.json y la guía en heading.guia.md.
component: heading
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.1
    updated: 16/12/2026
    base: Texto de la librería de Android, con semántica de titular
---

# Heading · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.text` | Parámetro `text` |
| `config.level` | Parámetro `typography`, con el estilo `typography.*` de su nivel (sus valores, por confirmar) |
| `config.color` | Parámetro `color`, desde el token `text.heading.*` (por confirmar) |
| `config.align` | `config.textAlign` |

## Reglas de la plataforma

- El estilo y el color salen de los tokens; nunca un `sp` ni un color sueltos.

## Accesibilidad

- **Nivel WCAG:** AA. Lleva `Modifier.semantics { heading() }`: TalkBack lo anuncia como titular, sin nivel.

## Código

### Jetpack Compose · Uso

```kotlin
// Sin compilar: no hay repositorio del DSDD todavía.
DsHeading(text = "Resumen de tu compra", modifier = Modifier.semantics { heading() }.testTag("cart-summary-title"))
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/12/2026 | Beta | El documento nombra las clases del DSDD, `DsHeading`, y no las de la librería anterior (CDS-T83) |
