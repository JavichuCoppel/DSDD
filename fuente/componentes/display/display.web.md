---
component: display
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: planned
    version: 0.3.0
    updated: 09/12/2026
    base: DsDisplay de @coppel/dsdd/componentes, sobre Chakra UI v3
---

# Display · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsDisplay` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.color` | Prop `color`: `default` → `text.heading.default`, `inverse` → `text.heading.inverse` |
| `config.align` | Prop `align` (`start` / `center` / `end`) |

## Solo en esta plataforma

- **La prop `as`** sobreescribe la etiqueta semántica (h1 por defecto). El contrato dice «uno por pantalla»; la etiqueta es siempre `h1` salvo que el contexto exija otro nivel.

## Reglas de la plataforma

- El estilo tipográfico viene del textStyle `typography.display` (Reckless Neue, peso 500); el color, del token semántico `text.heading.*`.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada.

## Accesibilidad

- **Nivel WCAG:** AA. **Rol:** titular `h1` por defecto.
- El color `inverse` está diseñado para fondos oscuros; el contraste frente al fondo claro no cumple AA y no debe usarse sobre fondo blanco.

## Código

### Uso

```tsx
import { DsDisplay } from '@coppel/dsdd/componentes'

// Titular de portada (h1 por defecto)
<DsDisplay data-testid="campaign-hero-title">Ofertas de hoy</DsDisplay>

// Con color inverse sobre fondo oscuro
<div style={{ background: '#081754' }}>
  <DsDisplay color="inverse">Ofertas de hoy</DsDisplay>
</div>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Planificado | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Planificado | Componente React DsDisplay: receta Chakra v3 con textStyle typography.display, prop `as` |
