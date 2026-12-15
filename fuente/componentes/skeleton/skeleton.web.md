---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en skeleton.contrato.json y la guía en skeleton.guia.md.
component: skeleton
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 15/12/2026
    base: DsSkeleton de @coppel/dsdd/componentes, chakra.span con una receta propia del DS
---

# Skeleton · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSkeleton` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en la raíz |
| `config.variant` | Prop `variant` (`circle` / `rectangle` / `text`): decide qué se renderiza. `circle` y `rectangle` son un único `<chakra.span>`; `text` es un `<div>` contenedor con N `<chakra.span>` internos |
| `config.lines` | Prop `lines` (número, solo para `text`): cuántos tramos de texto se pinta. El último ocupa el 60 % del ancho |

## Solo en esta plataforma

- En `circle` y `rectangle`, el tamaño lo fija quien lo usa pasando `boxSize`, o `width` y `height` directamente.
- El último tramo de `text` tiene siempre el 60 % del ancho del contenedor; es una constante de diseño, no un token.
- El `variant` de Chakra no se usa: la receta `dsddSkeleton` controla la animación y los colores directamente.

## Estados

- **Cargando:** animación de opacidad `dsddPulso`, de 1 a `skeleton.pulse-opacity`, con `skeleton.pulse-duration` y `skeleton.pulse-easing`.
- **«Reducir movimiento»:** con `@media (prefers-reduced-motion: reduce)` la animación se elimina (`animationName: 'none'`). La forma queda visible a opacidad plena.

## Área táctil y texto

- No es interactivo: no tiene área táctil.
- El Skeleton no contiene texto propio; imita la silueta del contenido que sustituye.

## Reglas de la plataforma

- El color, las esquinas y el pulso salen de tokens `skeleton.*`; nunca un valor suelto en el componente.
- La región que carga es responsabilidad de quien lo usa: su contenedor lleva `aria-busy="true"` mientras dura, y lo quita al pintar el contenido real.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno (elemento decorativo oculto).

**Lector de pantalla**

- Cada elemento `DsSkeleton` lleva `aria-hidden="true"`: el lector no lee ninguna forma.
- El contenedor de la región lleva `aria-busy="true"` mientras carga. Si la espera es larga, un texto oculto a la vista dentro de la región («Cargando», con `role="status"`) se anuncia una vez, sin interrumpir.
- No recibe el foco.

**Atributos ARIA**

- `aria-hidden="true"` en cada elemento `DsSkeleton`.

## Código

### Texto (varias líneas)

```jsx
import { DsSkeleton } from '@coppel/dsdd/componentes'

<DsSkeleton variant="text" lines={3} />
<DsSkeleton variant="text" lines={5} />
```

### Formas

```jsx
{/* Rectángulo (imagen, tarjeta…) */}
<DsSkeleton variant="rectangle" height="200px" width="100%" />

{/* Círculo (avatar…) */}
<DsSkeleton variant="circle" boxSize="48px" />
```

### Dentro de una región de carga

```jsx
{/* El contenedor lleva aria-busy mientras carga y lo quita al pintar el contenido */}
<Box aria-busy={cargando}>
  {cargando ? (
    <Stack gap="3">
      <DsSkeleton variant="rectangle" height="200px" width="100%" />
      <DsSkeleton variant="text" lines={2} />
      <VisuallyHidden role="status">Cargando</VisuallyHidden>
    </Stack>
  ) : (
    <TarjetaProducto producto={producto} />
  )}
</Box>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 10/12/2026 | Beta | Componente implementado (`DsSkeleton`): recipe `dsddSkeleton`, variante `text` con div contenedor y N spans internos; último tramo al 60 % (`ULTIMA_LINEA`), animación `dsddPulso` global |
| 0.3.1 | 15/12/2026 | Beta | Los ejemplos de «Código» son los del componente del paquete: ya no llevan el aviso de que eran solo de referencia |
