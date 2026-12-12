---
component: heading
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 09/12/2026
    base: DsHeading de @coppel/dsdd/componentes, sobre Chakra UI v3
---

# Heading · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsHeading` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.level` | Prop `level`: aplica el textStyle `typography.header.1`…`typography.subheader.2` y fija la etiqueta semántica por defecto (`header-1`→h1, `header-2`→h2, `header-3`→h3, `subheader-1`→h4, `subheader-2`→h5) |
| `config.color` | Prop `color` con el token `text.heading.default` o `text.heading.inverse` |
| `config.align` | Prop `align` (`start` / `center` / `end`) |

## Solo en esta plataforma

- **La prop `as`** sobreescribe la etiqueta semántica (h1-h6) sin cambiar el estilo tipográfico: un `header-2` que sea el primer titular de la página puede ir con `as="h1"`.
- El enlace del `ComponentHeading` de la librería actual no es de Heading: es el «Ver todo» de la cabecera del Carousel o del ProductGroup.
- **`subheader-2` → `h5` por defecto** (responsable del DSDD, 12/12/2026): es el nivel natural tras `subheader-1` → `h4`. Con la prop `as` se ajusta por página sin cambiar el token tipográfico.

## Reglas de la plataforma

- El estilo tipográfico sale del textStyle `typography.header.*` / `typography.subheader.*`; el color, del token semántico `text.heading.*`.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada.

## Accesibilidad

- **Nivel WCAG:** AA. **Rol:** titular, con su nivel semántico (`h1`-`h5`) por defecto o el que diga `as`.
- El texto hereda el color del token semántico `text.heading.*`: cumple contraste AA frente al fondo del tema (Coppel Light y Coppel Dark).

## Código

### Uso

```tsx
import { DsHeading } from '@coppel/dsdd/componentes'

// Titular de sección (h2 por defecto con level='header-2')
<DsHeading level="header-2" data-testid="cart-summary-title">Resumen de tu compra</DsHeading>

// Primer titular de la página: estilo header-2 con etiqueta h1
<DsHeading level="header-2" as="h1" data-testid="page-title">Mi cuenta</DsHeading>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | Componente React DsHeading: receta Chakra v3 con textStyles, prop `as`, etiqueta semántica por nivel |
