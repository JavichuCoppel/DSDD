---
# BORRADOR (28/11/2026, CDS-T60). Lo propio de web; el contrato común está en carousel.contrato.json y la guía en carousel.guia.md.
component: carousel
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.1
    updated: 28/11/2026
    base: Carousel de Chakra UI v3 (sobre el de Ark UI), envuelto en DsCarousel con una receta propia del DS, por confirmar la versión que lo trae
---

# Carousel · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Carousel.Root` |
| `data.title` | Encabezado `h2` de `DsCarousel`, con su `id` en `aria-labelledby` de `Carousel.Root` |
| `data.seeAllLabel` | Texto del `DsLink` de la fila del título |
| `bindings.page` | `page` de `Carousel.Root`, que cuenta desde 0: `DsCarousel` suma 1 al leerlo y resta 1 al darlo, por confirmar |
| `bindings.paused` | Estado del `Carousel.AutoplayTrigger`, por confirmar; si no lo expone, `DsCarousel` llama a `play()` y `pause()` |
| `config.variant` | `slidesPerPage` 1 y `loop` en `single`; `slidesPerPage="auto"` sin `loop` en `multiple`, por confirmar |
| `config.autoplay` | `autoplay` de `Carousel.Root` |
| `config.interval` | `autoplay={{ delay: interval }}`, por confirmar |
| `config.showArrows` | Pinta `Carousel.PrevTrigger` y `Carousel.NextTrigger` |
| `accessibility.label` | `aria-label` en `Carousel.Root` cuando no hay título |
| `accessibility.previousLabel` | `aria-label` del `DsIconButton` de `Carousel.PrevTrigger` |
| `accessibility.nextLabel` | `aria-label` del `DsIconButton` de `Carousel.NextTrigger` |
| `accessibility.pauseLabel` | `aria-label` del `DsIconButton` de `Carousel.AutoplayTrigger` mientras avanza |
| `accessibility.resumeLabel` | `aria-label` del mismo `DsIconButton` cuando está detenido |
| `events.onPageChange` | `onPageChange` de `Carousel.Root`, con `details.page + 1` |
| `events.onPausedChange` | Cambio del `Carousel.AutoplayTrigger`, por confirmar |
| `events.onSeeAll` | `onClick` del `DsLink` de «Ver todo» |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `allowMouseDrag` | `boolean` | `false` | Arrastrar con el ratón compite con seleccionar texto y con los enlaces de las diapositivas; en web se avanza con las flechas y con el gesto de los paneles táctiles. |
| `seeAllHref` | `string` | — | La dirección del listado completo: «Ver todo» es un enlace de verdad, que se abre en otra pestaña si la persona quiere. |

## Variantes

| Variante | Chakra UI |
|---|---|
| `single` | `slidesPerPage={1}`, `loop`, `Carousel.IndicatorGroup` debajo de `Carousel.ItemGroup` |
| `multiple` | `slidesPerPage="auto"`, cada `Carousel.Item` del ancho de su contenido, sin `loop` y sin indicador |

Por debajo de `breakpoint.md`, `Carousel.ItemGroup` deja asomar la siguiente diapositiva: en `single`, `slidesPerPage={1}` con `spacing` de `carousel.gap` y un `padding` final de `carousel.peek` (por confirmar el nombre de la prop en la receta).

## Área táctil y texto

- Las flechas son IconButton `md`: su área táctil, 40 × 40 px, supera los 24 de WCAG 2.5.8.
- La pausa es un IconButton `sm`: su área táctil, 32 × 32 px.
- «Ver todo» es un Link: su área, la del Link, 24 × 24 px como mínimo.
- Las flechas van encima de las diapositivas, separadas de su borde por `carousel.arrow-inset`: no pisan el área de lo que se pulsa dentro de la diapositiva salvo en esa franja, y por eso el contenido de la diapositiva no pone nada pulsable en ella.
- Los puntos del indicador no se pulsan y no tienen área.
- El texto del título crece con el tamaño de letra del navegador y pasa a la línea siguiente si no cabe; «Ver todo» se queda a la derecha.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de la receta del DS, que lee los tokens `carousel.*`; nunca un valor suelto.
- Las flechas son `DsIconButton` `elevated` `md` con chevron-left y chevron-right, y la pausa, `DsIconButton` `tertiary-neutral` `sm` sin `toggleable`: los tokens son los del IconButton. La pausa cambia `icon` y `label` con `bindings.paused`, y no lleva `aria-pressed`.
- El indicador es `Carousel.IndicatorGroup`, centrado y separado de las diapositivas por `carousel.indicator-gap`. Cada `Carousel.Indicator` lleva `carousel.page-indicator.dot-size` de alto; el actual (`data-current`), `carousel.page-indicator.selected-width` de ancho y `carousel.page-indicator.selected.bg`; los demás, `carousel.page-indicator.dot-size` y `carousel.page-indicator.unselected.bg`. Se le quita el `button` de Ark: los puntos son `span` con `aria-hidden`.
- El desplazamiento usa `carousel.transition-duration` y `carousel.transition-easing`. Con `prefers-reduced-motion`, cambia de página sin desplazarse y el avance automático no arranca.
- El avance automático se detiene con `pointerenter` y `focusin` dentro de `Carousel.Root`, y sigue con `pointerleave` y `focusout` si `bindings.paused` es `false`. También se detiene si la pestaña del navegador no está a la vista.
- `Carousel.Item` lleva `inert` cuando no se ve: lo que tiene dentro no recibe el foco.
- En `multiple`, `Carousel.PrevTrigger` y `Carousel.NextTrigger` se deshabilitan en el límite; si tenía el foco, `DsCarousel` lo pasa a la otra flecha.
- Con colores forzados (`forced-colors`), los puntos se pintan con `CanvasText` y la píldora actual con `Highlight`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `region` (un `section`)

**Interacción con teclado**

- Tab llega, en el orden en que se ven, a «Ver todo», la flecha anterior, lo que se pulsa en la diapositiva que se ve, la flecha siguiente y la pausa: es el orden del DOM de `DsCarousel`.
- Enter o Espacio activan la flecha, la pausa o el enlace con el foco.
- El foco dentro del carrusel detiene el avance automático.

**Lector de pantalla**

- `Carousel.Root` lleva `aria-roledescription="carrusel"` y su nombre, `aria-labelledby` al título o `aria-label`.
- Cada `Carousel.Item` lleva `role="group"`, `aria-roledescription="diapositiva"` y `aria-label="2 de 5"`.
- `Carousel.ItemGroup` lleva `aria-live="polite"` mientras no avanza solo, y `aria-live="off"` con el avance automático en marcha.
- Los puntos llevan `aria-hidden="true"`: la posición la dice cada diapositiva.

**Atributos ARIA**

- `aria-roledescription`, `aria-labelledby` o `aria-label`, y `aria-live` en el grupo de diapositivas.
- La pausa no lleva `aria-pressed`: su `aria-label` cambia entre «Pausar» y «Reanudar», como el control de rotación del APG.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
import { DsCarousel } from './DsCarousel'
import { ProductCard } from './ProductCard'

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

### Componente

```
import { Carousel } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton'
import { DsLink } from './DsLink'
// Iconos de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconChevronLeft, IconChevronRight, IconPause, IconPlay } from './iconos'

export function DsCarousel({ variant = 'single', title, label, seeAllLabel, seeAllHref, onSeeAll, page = 1, onPageChange,
  autoplay = false, interval = 6000, paused = false, onPausedChange, showArrows = true,
  previousLabel = 'Anterior', nextLabel = 'Siguiente', pauseLabel = 'Pausar', resumeLabel = 'Reanudar', children, ...resto }) {
  const id = React.useId(), single = variant === 'single', piezas = React.Children.toArray(children)
  return (
    <Carousel.Root as="section" aria-roledescription="carrusel" aria-labelledby={title ? id : undefined} aria-label={title ? undefined : label}
      slideCount={piezas.length} slidesPerPage={single ? 1 : 'auto'} loop={single}
      page={page - 1} onPageChange={(e) => onPageChange?.(e.page + 1)}
      autoplay={single && autoplay && !paused ? { delay: interval } : false} {...resto}>
      {(title || seeAllLabel) && (
        <div className="ds-carousel-header">
          {title && <h2 id={id}>{title}</h2>}
          {seeAllLabel && <DsLink size="md" href={seeAllHref} onClick={onSeeAll} endIcon={<IconChevronRight />}>{seeAllLabel}</DsLink>}
        </div>
      )}
      {showArrows && <Carousel.PrevTrigger asChild><DsIconButton variant="elevated" size="md" label={previousLabel} icon={<IconChevronLeft />} /></Carousel.PrevTrigger>}
      <Carousel.ItemGroup aria-live={single && autoplay && !paused ? 'off' : 'polite'}>
        {piezas.map((pieza, i) => (
          <Carousel.Item key={i} index={i} role="group" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${piezas.length}`}>{pieza}</Carousel.Item>
        ))}
      </Carousel.ItemGroup>
      {showArrows && <Carousel.NextTrigger asChild><DsIconButton variant="elevated" size="md" label={nextLabel} icon={<IconChevronRight />} /></Carousel.NextTrigger>}
      {single && (
        <div className="ds-carousel-footer">
          {autoplay && (
            <DsIconButton variant="tertiary-neutral" size="sm" label={paused ? resumeLabel : pauseLabel}
              icon={paused ? <IconPlay /> : <IconPause />} onClick={() => onPausedChange?.(!paused)} />
          )}
          <Carousel.IndicatorGroup aria-hidden>
            {piezas.map((_, i) => <Carousel.Indicator key={i} index={i} asChild><span /></Carousel.Indicator>)}
          </Carousel.IndicatorGroup>
        </div>
      )}
    </Carousel.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde los carruseles de banners y de tarjetas de Web (versiones 1.0 y 2.1 de producción) |
| 0.1.1 | 28/11/2026 | Beta | La pausa deja de ser un botón de alternar: sin `toggleable`, cambia de icono y de nombre («Pausar», «Reanudar») con `bindings.paused` (contrato 0.1.3) |
