---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en spinner.contrato.json y la guía en spinner.guia.md.
component: spinner
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DsSpinner propio del DS, con un Box de rol status, el icono loader de la librería y VisuallyHidden de Chakra UI v3; no usa el Spinner de Chakra, que dibuja un borde
---

# Spinner · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `Box` |
| `data.label` | Prop `label`: el texto debajo del icono |
| `config.size` | Prop `size` (receta del DS) |
| `config.appearance` | Prop `appearance`: `brand` y `brand-navy` pintan los cuatro puntos en lugar del icono |
| `config.labelHidden` | Prop `labelHidden`: la etiqueta va en `VisuallyHidden` |

## Solo en esta plataforma

- El `Spinner` de Chakra no se usa: pinta un círculo con un borde que gira, y el DS usa el icono `loader` de la librería, el mismo que el estado de carga del Button.

## Reglas de la plataforma

- El color, las medidas y el giro salen de los tokens `spinner.*`: nunca un valor suelto en el componente.
- El giro es una animación CSS de una vuelta en `spinner.rotation-duration`, con `spinner.rotation-easing` y repetida sin fin.
- Con `appearance="brand"` o `"brand-navy"`, cuatro puntos de `spinner.brand.dot` o `spinner.brand-navy.dot` avanzan en ola: una animación CSS del primer paso al segundo en `spinner.rotation-duration` que vuelve al primero de golpe y se repite. Con `prefers-reduced-motion`, se quedan en el primer paso.
- Con `@media (prefers-reduced-motion: reduce)`, la animación se quita y `VisuallyHidden` deja de ocultar la etiqueta.
- El `Box` de rol `status` se pinta con el Spinner y se quita con él.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`

**Lector de pantalla**

- Al aparecer se anuncia `data.label`, sin interrumpir lo que se esté leyendo (`role="status"` ya es `aria-live="polite"`).
- El icono lleva `aria-hidden="true"`.
- El Spinner no recibe el foco.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
{cargando ? <DsSpinner label="Buscando resultados" size="lg" data-testid="search-results-loading" /> : <Resultados />}

<DsSpinner label="Actualizando el total" size="sm" labelHidden />
```

### Componente

```
import { Box, VisuallyHidden, Text } from '@chakra-ui/react'
// loader, de la biblioteca del DSDD. Cómo llega al código: PENDIENTE
import { Loader } from './iconos'

export function DsSpinner({ label, size = 'md', labelHidden = false, ...resto }) {
  const Etiqueta = labelHidden ? VisuallyHidden : Text
  return (
    <Box role="status" className={`ds-spinner ds-spinner--${size}`} {...resto}>
      <Loader className="ds-spinner__icono" aria-hidden />
      <Etiqueta className="ds-spinner__etiqueta">{label}</Etiqueta>
    </Box>
  )
}

// .ds-spinner__icono { animation: ds-giro var(--spinner-rotation-duration) var(--spinner-rotation-easing) infinite }
// @media (prefers-reduced-motion: reduce) { .ds-spinner__icono { animation: none } .ds-spinner__etiqueta { position: static; width: auto; height: auto; clip: auto; overflow: visible; white-space: normal } }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | La talla `lg` en la escala de iconos: `size.icon.2xl` (48), en lugar de `size.control.lg` |
