---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en text.contrato.json y la guía en text.guia.md.
component: text
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.1
    updated: 16/12/2026
    base: Texto de la librería de Android
---

# Text · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.text` | Parámetro `text` (texto plano, texto anotado o HTML) |
| `config.textStyle` | Parámetro `typography`, con el estilo `typography.body.*` (sus valores, por confirmar) |
| `config.color` | Parámetro `color`, desde el token `text.*` (por confirmar) |
| `config.align` | `config.textAlign` |
| `config.maxLines` | `config.maxLines`, con `overflow` en elipsis |
| `events.onLinkPress` | Enlace del texto anotado (por confirmar: el nombre del evento) |

## Solo en esta plataforma

- La configuración del texto de la librería trae además `textDecoration` y `minLines`: no son del contrato.

## Área táctil y texto

- Un enlace dentro de una frase sigue a su línea de texto: está exento del mínimo de los enlaces en línea.
- Un texto que es solo un enlace, fuera de una frase, tiene un área de pulsación de al menos 48 × 48 dp (Material).
- El texto escala con el tamaño de letra del sistema y crece hacia abajo.

## Reglas de la plataforma

- El estilo y el color salen de los tokens; nunca un `sp` ni un color sueltos.

## Accesibilidad

- **Nivel WCAG:** AA. TalkBack lee el texto entero, también lo que `maxLines` corta.
- Cada enlace se anuncia como enlace y se activa con doble toque.

## Código

### Jetpack Compose · Uso

```kotlin
// Sin compilar: no hay repositorio del DSDD todavía.
DsText(text = "Al continuar aceptas los términos.", modifier = Modifier.testTag("checkout-legal-note"))
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/12/2026 | Beta | El documento nombra las clases del DSDD, `DsText`, y no las de la librería anterior (CDS-T83) |
