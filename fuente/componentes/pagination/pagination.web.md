---
# BORRADOR (18/11/2026). Lo propio de web; el contrato común está en pagination.contrato.json y la guía en pagination.guia.md.
component: pagination
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 18/11/2026
    base: Pagination de Chakra UI v3 (Root, PrevTrigger, Items, Item, Ellipsis, PageText y NextTrigger), con el IconButton del DS en las flechas
---

# Pagination · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Pagination.Root` |
| `data.totalPages` | `count` de `Pagination.Root`, con `pageSize={1}`: Chakra cuenta elementos, y con una página por elemento el total es el de páginas |
| `bindings.page` | `page` de `Pagination.Root` (controlado) |
| `config.variant` | `numbered`: `Pagination.Items` con su `Pagination.Item` y su `Pagination.Ellipsis`; `compact`: `Pagination.PageText`, con el texto «Página 3 de 10» (el formato, por confirmar) |
| `config.size` | `size` de la receta del DS, que pasa el mismo `size` al IconButton de las flechas y a cada número |
| `config.siblingCount` | `siblingCount` de `Pagination.Root` |
| `config.fullWidth` | Prop propia `fullWidth` de la receta: `width="full"` y `justify="space-between"` en la fila |
| `accessibility.label` | `aria-label` del `<nav>` que pinta `Pagination.Root` (por confirmar que lo admite; si no, un `<nav>` alrededor) |
| `events.onPageChange` | `onPageChange` de `Pagination.Root`, que recibe `{ page }`: se pasa `details.page` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Enlaces o botones | `type`: `link` o `button` (por confirmar) | `link` si hay dirección | Si cada página tiene su dirección (`?page=3`), cada número y cada flecha es un `<a href>`: se puede abrir en otra pestaña, compartir y lo rastrean los buscadores, como en GOV.UK y USWDS. Si la página es un estado de la pantalla, `<button>`. El evento es el mismo. |
| Dirección de cada página | `getHref(page)` (por confirmar) | — | Con `type="link"`, la función que da la dirección de cada página. |
| Variante por ancho | Media query | `compact` por debajo del punto de corte `sm` de la rejilla | En web cambia el ancho de la ventana; en las apps no hay Pagination. |

## Área táctil y texto

- Cada flecha es un IconButton: su área es la del IconButton de su tamaño (ver el IconButton).
- Cada número en `sm`: su área táctil, 32 × 32 px, la de la píldora.
- Cada número en `md`: su área táctil, 40 × 40 px.
- Las áreas no se pisan: entre dos piezas de la fila queda `pagination.gap`.
- El texto crece si aumenta el tamaño de letra del navegador; la píldora crece con él y la fila pasa a la línea siguiente si no cabe.

## Reglas de la plataforma

- Marcado: `<nav aria-label="Paginación">` con una lista; cada número y cada flecha en su elemento de la lista, y la elipsis en un elemento con `aria-hidden="true"`.
- La página actual lleva `aria-current="page"`. Es un enlace como los demás (GOV.UK y USWDS), y pulsarlo no emite `onPageChange`.
- Las flechas en el límite se deshabilitan con `disabled` (botón) o `aria-disabled="true"` sin `href` (enlace): no desaparecen.
- Los colores y las medidas salen de los tokens `pagination.*` y `pagination-item.*`, y los de las flechas, de `icon-button.*`; nunca un color suelto.
- Con `data.totalPages` en 1, no se pinta nada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `navigation`, el nativo de `<nav>`, con `aria-label`.

**Interacción con teclado**

- Tab recorre la flecha anterior, los números y la flecha siguiente; la elipsis, el texto de `compact` y las flechas deshabilitadas no reciben el foco.
- Intro activa el enlace con el foco; si es un botón, también Espacio.

**Lector de pantalla**

- Se anuncia «navegación, Paginación».
- Cada número, «Página 3», y la actual, «Página 5, página actual».
- Las flechas, «Página anterior» y «Página siguiente»; en el límite, deshabilitadas.
- En `compact`, «Página 3 de 10».

**Atributos ARIA**

- `aria-label` en el `<nav>`.
- `aria-current="page"` en la página actual.
- `aria-label` en cada número («Página 3») y en cada flecha.
- `aria-hidden="true"` en la elipsis y en los iconos de las flechas.

## Código

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `pagination.*`, `pagination-item.*` e `icon-button.*` del tema del DS. Los nombres de Chakra UI v3 son los de su documentación; lo marcado «por confirmar», sin comprobar.

### Chakra UI · Con dirección por página

```tsx
import { Pagination, ButtonGroup } from '@chakra-ui/react'
import { IconButton } from '@coppel/dsdd' // el IconButton del DS
// Iconos chevron-left y chevron-right de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconChevronLeft, IconChevronRight } from './iconos'

<Pagination.Root count={totalPages} pageSize={1} page={page} siblingCount={1} type="link"
  getHref={(p) => `?page=${p}`} onPageChange={(d) => setPage(d.page)} aria-label="Paginación" data-testid="search-results-pagination">
  <ButtonGroup size="md">
    <Pagination.PrevTrigger asChild>
      <IconButton variant="tertiary-neutral" size="md" aria-label="Página anterior"><IconChevronLeft aria-hidden /></IconButton>
    </Pagination.PrevTrigger>
    <Pagination.Items render={(p) => <Pagination.Item {...p} aria-label={`Página ${p.value}`}>{p.value}</Pagination.Item>} />
    <Pagination.NextTrigger asChild>
      <IconButton variant="tertiary-neutral" size="md" aria-label="Página siguiente"><IconChevronRight aria-hidden /></IconButton>
    </Pagination.NextTrigger>
  </ButtonGroup>
</Pagination.Root>
```

### Chakra UI · Compact

```tsx
// Por debajo del punto de corte sm: las flechas con «Página 3 de 10»
<Pagination.Root count={totalPages} pageSize={1} page={page} onPageChange={(d) => setPage(d.page)} aria-label="Paginación">
  <Pagination.PrevTrigger asChild>
    <IconButton variant="tertiary-neutral" size="md" aria-label="Página anterior"><IconChevronLeft aria-hidden /></IconButton>
  </Pagination.PrevTrigger>
  <Text>Página {page} de {totalPages}</Text>
  <Pagination.NextTrigger asChild>
    <IconButton variant="tertiary-neutral" size="md" aria-label="Página siguiente"><IconChevronRight aria-hidden /></IconButton>
  </Pagination.NextTrigger>
</Pagination.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Primera versión, desde el Pagination de producción como inventario de casos: las flechas son IconButton tertiary-neutral y cada número, un PaginationItem |
