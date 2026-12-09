---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en image.contrato.json y la guía en image.guia.md.
component: image
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Image de Chakra UI v3 dentro de AspectRatio, envueltos en DsImage con el marco, el respaldo y el fundido del DS
---

# Image · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.src` | `src` de `Image` |
| `data.alt` | `alt` de `Image` |
| `config.aspectRatio` | Prop `aspectRatio` de `DsImage`, que pasa `ratio` a `AspectRatio`: `1`, `3 / 2` o `2` |
| `config.fit` | `fit` de `Image` (la propiedad CSS `object-fit`): `cover` o `contain` |
| `config.decorative` | Prop `decorative` de `DsImage`: pone `alt=""` y no admite `alt` |

## Solo en esta plataforma

- `loading="lazy"` en las imágenes que quedan fuera de la primera pantalla, y `fetchPriority="high"` en la principal de una página de producto. Es una decisión de rendimiento de cada pantalla, no del contrato.
- El marco con su proporción reserva el alto antes de que llegue la imagen: es lo que evita el salto que mide el *Cumulative Layout Shift*.

## Estados

- **Cargando:** el marco (`AspectRatio`) pinta `image.placeholder.bg.default`, y la imagen está con opacidad 0.
- **Cargada:** en el `onLoad` nativo, la imagen pasa a opacidad 1 con una transición de `image.fade-duration` y `image.fade-easing`. Con `@media (prefers-reduced-motion: reduce)`, sin transición.
- **Sin imagen:** con `src` vacío o en el `onError` nativo, no se pinta `Image` y el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`.
- `onLoad` y `onError` son los del elemento `img`, internos de `DsImage`: no son eventos del contrato.

## Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor, y el alto, el que da la proporción. No se fijan `width` ni `height` en `DsImage`.
- La imagen se recorta con las esquinas del marco (`overflow: hidden` y `image.radius`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `img`, el nativo de `img`.

**Lector de pantalla**

- El nombre es `alt`. Con `decorative`, `alt=""`, y el lector la salta.
- Sin imagen, el marco lleva `role="img"` y `aria-label` con el mismo texto alternativo, y el icono de respaldo, `aria-hidden="true"`. Si es decorativa, el marco va con `aria-hidden="true"`.
- No recibe el foco. Si se pulsa, va dentro de un `Link` o de un `Button`; con el texto alternativo dentro del enlace, el enlace se nombra con él.

**Atributos ARIA**

- `alt` en `img`; `role="img"` y `aria-label` en el marco solo cuando no hay imagen; `aria-hidden="true"` en el icono de respaldo.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsImage
  data-testid="plp-card-image"
  src={producto.foto}
  alt={producto.nombre}
  aspectRatio="1-1"
  fit="contain"
/>
```

### Componente

```
import { AspectRatio, Image, Center } from '@chakra-ui/react'
import { useState } from 'react'

const RATIO = { '1-1': 1, '3-2': 3 / 2, '2-1': 2 }

// La receta del DS pone image.radius, image.placeholder.* y el fundido, y lo quita con
// @media (prefers-reduced-motion: reduce). DsIcon pinta el icono image de la librería.
export function DsImage({ src, alt, aspectRatio = '1-1', fit = 'cover', decorative = false, ...resto }) {
  const [fase, setFase] = useState(src ? 'cargando' : 'sin-imagen')
  const nombre = decorative ? '' : alt
  return (
    <AspectRatio ratio={RATIO[aspectRatio]} className="ds-image" data-fase={fase} {...resto}>
      {fase === 'sin-imagen' ? (
        <Center role={decorative ? undefined : 'img'} aria-label={nombre || undefined} aria-hidden={decorative || undefined}>
          <DsIcon name="image" aria-hidden />
        </Center>
      ) : (
        <Image src={src} alt={nombre} fit={fit} onLoad={() => setFase('cargada')} onError={() => setFase('sin-imagen')} />
      )}
    </AspectRatio>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
