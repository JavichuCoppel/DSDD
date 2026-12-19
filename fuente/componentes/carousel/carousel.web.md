---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en carousel.contrato.json y la guía en carousel.guia.md.
component: carousel
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 19/12/2026
    base: Carousel de Chakra UI v3.38 (Ark UI + zag), sin su receta, con una receta propia del DS. El desplazamiento al cambiar de página lo anima DsCarousel directamente (rAF + cubic-bezier) para poder fijar la duración y la curva de los tokens; el avance automático también es propio, porque el de zag no respeta prefers-reduced-motion ni la visibilidad de la pestaña.
---

# Carousel · Web

## Cómo se llama cada parte del contrato

| Contrato | Implementación en web |
|---|---|
| `componentId` | `data-testid` en la raíz del carrusel (`section[data-dsdd-carousel]`) |
| `data.title` | Encabezado `h2` con `data-dsdd-carousel-title`, cuyo `id` va en `aria-labelledby` del carrusel |
| `data.seeAllLabel` | Texto del `DsLink` con `data-dsdd-carousel-see-all` en la cabecera |
| `bindings.page` | `page` (controlado) y `defaultPage` (no controlado): cuentan desde 1; zag cuenta desde 0, DsCarousel convierte internamente |
| `bindings.paused` | `paused` (controlado) y `defaultPaused` (no controlado): el avance automático propio de DsCarousel lee este estado |
| `config.variant` | `variant='single'` → una diapositiva a la vez, flechas siempre visibles, puntos indicadores, bucle (zag `loop`). `variant='multiple'` → se miden las que caben, sin bucle, sin puntos |
| `config.autoplay` | Avance automático propio de DsCarousel: solo en `single`, activa el botón de pausa |
| `config.interval` | Milisegundos de cada diapositiva (mínimo 5000); zag solo recibe el índice de destino |
| `config.showArrows` | Pinta `DsIconButton` para prev y next (`data-dsdd-carousel-prev` y `data-dsdd-carousel-next`); en `single` siempre aparecen |
| `accessibility.label` | `aria-label` en la `section` del carrusel cuando no hay `title`; con título, el nombre lo da `aria-labelledby` |
| `accessibility.previousLabel` | `aria-label` del `DsIconButton` anterior |
| `accessibility.nextLabel` | `aria-label` del `DsIconButton` siguiente |
| `accessibility.pauseLabel` | `aria-label` del botón de pausa cuando el carrusel avanza (`bindings.paused` en `false`) |
| `accessibility.resumeLabel` | `aria-label` del mismo botón cuando el avance está detenido (`bindings.paused` en `true`) |
| `events.onPageChange` | `onPageChange(página)` al terminar de desplazarse; `página` cuenta desde 1 |
| `events.onPausedChange` | `onPausedChange(detenido)` al pulsar el botón de pausa o al detenerse por reducir movimiento |
| `events.onSeeAll` | `onPress` del `DsLink` de «Ver todo» |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultPage` | `number` | `1` | Página inicial en modo no controlado; el contrato solo define `bindings.page` como controlado. |
| `defaultPaused` | `boolean` | `false` | Estado inicial del avance en modo no controlado. |
| `seeAllHref` | `string` | `'#'` | La dirección del listado completo: «Ver todo» es un enlace de verdad, que el navegador puede abrir en otra pestaña. |

## Variantes

| Variante | Comportamiento en web |
|---|---|
| `single` | Una diapositiva a la vez, desplazamiento animado con rAF y los tokens de duración y curva. Flechas siempre visibles. Puntos indicadores debajo. Bucle al llegar al extremo. |
| `multiple` | DsCarousel mide cuántas tarjetas caben, pide a zag esa `slidesPerPage` y la actualiza con un `ResizeObserver`. Sin bucle, sin puntos. Las flechas se deshabilitan al llegar al límite. |

Por debajo de `breakpoint.md`, en `single`, el grupo de diapositivas deja asomar la siguiente con un `grid-auto-columns` que descuenta `carousel.peek` y `carousel.gap`: quien usa el carrusel sabe que hay más.

## Área táctil y texto

- Las flechas son `DsIconButton` `elevated` `md`: área táctil 40 × 40 px, por encima de los 24 × 24 de WCAG 2.5.8.
- La pausa es un `DsIconButton` `tertiary-neutral` `sm`: área táctil 32 × 32 px.
- «Ver todo» es un `DsLink`: área mínima del enlace.
- Las flechas van encima de las diapositivas, separadas del borde por `carousel.arrow-inset`; el contenido dentro de la diapositiva no pone nada pulsable en esa franja.
- Los puntos del indicador son `span` con `aria-hidden="true"`: no se pulsan y no tienen área táctil.
- El título crece con el tamaño de letra del navegador y pasa de línea si no cabe; «Ver todo» se queda a la derecha.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de la receta del DS (`piezas/carousel.mjs`), que lee los tokens `carousel.*`; nunca un valor suelto.
- Las flechas son `DsIconButton` `elevated` `md` con los iconos `anterior` y `siguiente` del DS, y la pausa, `DsIconButton` `tertiary-neutral` `sm` sin `toggleable`: no lleva `aria-pressed`. Cambia de icono y de `aria-label` con `bindings.paused`. Los iconos de pausa y de reproducción van en SVG en línea como solución provisional: no existen en la biblioteca del DSDD todavía; cuando se añadan se sustituirán con `<Icono nombre="pausa" />` y `<Icono nombre="reanudar" />`.
- El indicador tiene puntos (`span` con `data-dsdd-carousel-dot`), ocultos al lector (`aria-hidden` en el contenedor). El actual lleva `data-current`. Los puntos no son botones.
- El desplazamiento usa `carousel.transition-duration` y `carousel.transition-easing`. Con `prefers-reduced-motion: reduce`, el grupo salta sin desplazarse y el avance automático no arranca.
- El avance automático se detiene al entrar el cursor o el foco en el carrusel, y se reanuda al salir si `bindings.paused` es `false`. También se detiene si la pestaña no está a la vista (`document.visibilitychange`).
- `Carousel.Item` lleva `inert` cuando no se ve: su contenido no recibe foco ni responde a eventos.
- En `multiple`, las flechas se deshabilitan en el límite; si tenían el foco, DsCarousel lo mueve a la otra flecha.
- Con colores forzados (`forced-colors`), los puntos se pintan con `CanvasText` y el actual con `Highlight`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `region` (una `section`)

**Interacción con teclado**

- Tab llega, en el orden del DOM, a «Ver todo», la flecha anterior, lo que se pulsa en la diapositiva visible, la flecha siguiente y la pausa.
- Enter o Espacio activan el elemento con el foco.
- El foco dentro del carrusel detiene el avance automático (WCAG 2.2.2).

**Lector de pantalla**

- La `section` lleva `aria-roledescription="carrusel"` y su nombre por `aria-labelledby` al título o `aria-label`.
- Cada `Carousel.Item` lleva `role="group"`, `aria-roledescription="diapositiva"` y `aria-label="2 de 5"`.
- `Carousel.ItemGroup` lleva `aria-live="polite"` sin avance automático, y `aria-live="off"` mientras avanza.
- Los puntos llevan `aria-hidden="true"` en su contenedor: la posición la anuncia cada diapositiva.

**Atributos ARIA**

- `aria-roledescription`, `aria-labelledby` o `aria-label`, `aria-live` en el grupo de diapositivas, `aria-label` en las flechas y la pausa.
- La pausa no lleva `aria-pressed`: su `aria-label` cambia entre «Pausar» y «Reanudar», como en el patrón de rotación del APG de WCAG 2.1.

## Código

### Uso

```tsx
import { DsCarousel } from '@coppel/dsdd/componentes'

<DsCarousel
  variant="multiple"
  title="Te puede interesar"
  seeAllLabel="Ver todo"
  seeAllHref="/ofertas"
  page={pagina}
  onPageChange={setPagina}
>
  {productos.map((p) => <ProductCard key={p.id} producto={p} />)}
</DsCarousel>
```

### Con avance automático

```tsx
import { DsCarousel } from '@coppel/dsdd/componentes'

<DsCarousel
  variant="single"
  title="Ofertas de la semana"
  seeAllLabel="Ver todo"
  seeAllHref="/ofertas"
  autoplay
  interval={6000}
  paused={detenido}
  onPausedChange={setDetenido}
  aria-label={undefined}
>
  <Banner imagen="..." />
  <Banner imagen="..." />
  <Banner imagen="..." />
</DsCarousel>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde los carruseles de banners y de tarjetas de Web (versiones 1.0 y 2.1 de producción) |
| 0.1.1 | 28/11/2026 | Beta | La pausa deja de ser un botón de alternar: sin `toggleable`, cambia de icono y de nombre («Pausar», «Reanudar») con `bindings.paused` (contrato 0.1.3) |
| 0.2.0 | 19/12/2026 | Beta | El componente React del paquete, `DsCarousel` de `@coppel/dsdd/componentes` (CDS-T116 F5), sobre el Carousel de Chakra UI v3.38: página y pausa controladas o no, desplazamiento y avance automático propios, que respetan «reducir movimiento» y la pestaña oculta |
