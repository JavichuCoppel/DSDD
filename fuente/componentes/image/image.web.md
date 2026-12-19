---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en image.contrato.json y la guía en image.guia.md.
component: image
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 19/12/2026
    base: DsImage de @coppel/dsdd/componentes, sobre el Image de Chakra UI v3 dentro de su AspectRatio, con una receta propia del DS (el marco, el respaldo y el fundido)
---

# Image · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsImage` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el marco |
| `data.src` | `src`, del `img` |
| `data.alt` | `alt`, del `img`; sin imagen, el `aria-label` del marco |
| `config.aspectRatio` | `aspectRatio` (`1-1`, `3-2`, `2-1`), que pasa `ratio` a `AspectRatio`: `1`, `3 / 2` o `2`, sacado del propio valor |
| `config.fit` | `fit` (receta del DS): el `object-fit` del `img`, `cover` o `contain` |
| `config.decorative` | `decorative`: pone `alt=""` y no admite `alt` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `loading` | `'lazy' \| 'eager'` | — | `lazy` en las imágenes que quedan fuera de la primera pantalla. Es una decisión de rendimiento de cada pantalla, no del contrato. Pasa al `img`. |
| `fetchPriority` | `'high' \| 'low' \| 'auto'` | — | `high` en la foto principal de una página de producto. Pasa al `img`. |
| `srcSet` y `sizes` | `string` | — | Las fuentes por ancho o densidad del `img` nativo. |
| `onLoad` y `onError` | `(evento) => void` | — | Los del `img` nativo, que se llaman además del fundido y del respaldo. No son eventos del contrato. |

- El marco con su proporción reserva el alto antes de que llegue la imagen: es lo que evita el salto que mide el *Cumulative Layout Shift*.

## Estados

- **Cargando:** el marco (`AspectRatio`) pinta `image.placeholder.bg.default`, y la imagen está con opacidad 0. No se pinta el icono.
- **Cargada:** en el `onLoad` nativo, la imagen pasa a opacidad 1 con una transición de `image.fade-duration` y `image.fade-easing`. Con `@media (prefers-reduced-motion: reduce)`, sin transición.
- **Sin imagen:** con `src` vacío o en el `onError` nativo, no se pinta `Image` y el marco enseña el icono `image` de la librería, centrado, de `image.placeholder.icon-size` y en `image.placeholder.icon.default`.
- `onLoad` y `onError` son los del elemento `img`, internos de `DsImage`: no son eventos del contrato.
- Si cambia `src`, la fase vuelve a empezar con la dirección nueva: una imagen que falló y recibe otra dirección vuelve a cargar.
- El marco pinta su fondo siempre: con `contain`, se ve donde la imagen no llega.

## Reglas de la plataforma

- El fondo, las esquinas, el icono y el fundido salen de los tokens `image.*`; nunca un color suelto en el componente.
- El ancho es el de su contenedor, y el alto, el que da la proporción. No se fijan `width` ni `height` en `DsImage`.
- La imagen se recorta con las esquinas del marco (`overflow: hidden` y `image.radius`).
- El `AspectRatio` de Chakra fija `object-fit: cover` en su `img` hija con un selector más fuerte que el del propio `img`: la receta del DS pone `fit` desde el marco, con el mismo selector, para que `contain` llegue.
- **Las restricciones del contrato, en la consola:** sin `decorative` y sin `alt` (o con un texto vacío), avisa y pinta `alt=""`, que la oculta al lector en vez de leerle el nombre del fichero; con `decorative` y `alt`, avisa e ignora `alt`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `img`, el nativo de `img`.

**Lector de pantalla**

- El nombre es `alt`. Con `decorative`, `alt=""`, y el lector la salta.
- Sin imagen, el marco lleva `role="img"` y `aria-label` con el mismo texto alternativo, y el icono de respaldo, `aria-hidden="true"`. Si es decorativa, el marco va con `aria-hidden="true"`.
- No recibe el foco. Si se pulsa, va dentro de un `Link` o de un `Button`; con el texto alternativo dentro del enlace, el enlace se nombra con él.

**Atributos ARIA**

- `alt` en `img`; `role="img"` y `aria-label` en el marco solo cuando no hay imagen; `aria-hidden="true"` en el icono de respaldo.

## Código

### Uso

```
import { DsImage } from '@coppel/dsdd/componentes'

<DsImage
  data-testid="plp-card-image"
  src={producto.foto}
  alt={producto.nombre}
  aspectRatio="1-1"
  fit="contain"
/>
```

### Decorativa y diferida

Una imagen de ambiente que repite lo que dice el texto de al lado, fuera de la primera pantalla.

```
import { DsImage } from '@coppel/dsdd/componentes'

<DsImage
  data-testid="home-banner-image"
  src="/banners/temporada.jpg"
  aspectRatio="2-1"
  decorative
  loading="lazy"
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 19/12/2026 | Beta | El componente React del paquete, `DsImage` de `@coppel/dsdd/componentes` (CDS-T116 F5): las tres fases (cargando, cargada y sin imagen), el fundido sin animación con «reducir movimiento», el icono `image` de respaldo, `fit` desde el marco y las restricciones de `alt` avisadas en la consola |
