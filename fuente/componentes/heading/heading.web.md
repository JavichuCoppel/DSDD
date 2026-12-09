---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en heading.contrato.json y la guía en heading.guia.md.
component: heading
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Text y ComponentHeading de @coppel/components-library, sobre Chakra UI v3
---

# Heading · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.level` | Prop `textStyle`: `header-1` → `h1`, `header-2` → `h2`, `header-3` → `h3`, `subheader-1` → `h4`; `subheader-2`, por confirmar |
| `config.color` | Prop `color` con el token `text.heading.*` (por confirmar) |
| `config.align` | Prop `textAlign` |

## Solo en esta plataforma

- **El nivel del documento** (`h1` a `h6`) va aparte del estilo, con la prop `as`: un `header-2` puede ser `h1` o `h3` según la página.
- El enlace del `ComponentHeading` de hoy no es de Heading: es el «Ver todo» de la cabecera del Carousel o del ProductGroup.

## Reglas de la plataforma

- El estilo y el color salen de los tokens `typography.*` y `text.heading.*`.

## Accesibilidad

- **Nivel WCAG:** AA. **Rol:** titular, con su nivel por `as`.

## Código

### Chakra UI · Uso

```tsx
// Sin compilar: no hay repositorio del DSDD todavía.
<Heading as="h2" textStyle="h2" data-testid="cart-summary-title">Resumen de tu compra</Heading>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
