---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en skeleton.contrato.json y la guía en skeleton.guia.md.
component: skeleton
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Skeleton, SkeletonCircle y SkeletonText de Chakra UI v3, envueltos en DsSkeleton con los colores y el pulso del DS
---

# Skeleton · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `config.variant` | Prop `variant` de `DsSkeleton`, que pinta `SkeletonText`, `SkeletonCircle` o `Skeleton`. No es el `variant` de Chakra, que fija la animación y se queda en `pulse` |
| `config.lines` | `noOfLines` de `SkeletonText` |

## Estados

- **Cargando:** el pulso es una animación CSS de opacidad, de 1 a `skeleton.pulse-opacity`, en `skeleton.pulse-duration` y con `skeleton.pulse-easing`.
- **«Reducir movimiento»:** con `@media (prefers-reduced-motion: reduce)` la animación se quita y la forma queda con opacidad completa.

## Reglas de la plataforma

- El color, las esquinas y el pulso salen de los tokens `skeleton.*`; nunca un color suelto en el componente.
- En `circle` y `rectangle`, el tamaño es el de la pieza que sustituye: `boxSize`, o `width` y `height`, que pone quien lo usa. En `text`, el ancho del contenedor.
- La región que carga es de quien lo usa: su contenedor lleva `aria-busy="true"` mientras dura, y se quita al pintar el contenido.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `presentation`.

**Lector de pantalla**

- Cada `DsSkeleton` lleva `aria-hidden="true"`: no se lee ninguna forma.
- El contenedor de la región lleva `aria-busy="true"` mientras carga. Si la espera es larga, un texto oculto a la vista dentro de la región («Cargando») se anuncia una vez, con `role="status"`. Qué hace cada lector con `aria-busy`, por confirmar.
- No recibe el foco.

**Atributos ARIA**

- `aria-hidden="true"` en cada forma; `aria-busy` en el contenedor de la región.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<Box aria-busy={cargando}>
  {cargando ? (
    <Stack gap="3">
      <DsSkeleton variant="rectangle" height="200px" />
      <DsSkeleton variant="text" lines={2} />
      <VisuallyHidden role="status">Cargando</VisuallyHidden>
    </Stack>
  ) : (
    <TarjetaProducto producto={producto} />
  )}
</Box>
```

### Componente

```
import { Skeleton, SkeletonCircle, SkeletonText } from '@chakra-ui/react'

// La receta del DS pone el color, las esquinas y el pulso de los tokens, y quita la animación con
// @media (prefers-reduced-motion: reduce). Cómo se sobrescribe la animación pulse de Chakra v3, por confirmar.
export function DsSkeleton({ variant = 'text', lines = 3, ...resto }) {
  const comun = { 'aria-hidden': true, variant: 'pulse', className: 'ds-skeleton', ...resto }
  if (variant === 'circle') return <SkeletonCircle {...comun} />
  if (variant === 'rectangle') return <Skeleton {...comun} />
  return <SkeletonText noOfLines={lines} {...comun} />
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
