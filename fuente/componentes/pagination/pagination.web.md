---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en pagination.contrato.json y la guía en pagination.guia.md.
component: pagination
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsPagination de @coppel/dsdd/componentes, sobre Pagination de Chakra UI v3 (Root, Item y su contexto) con la receta del DS, y el DsIconButton del paquete en las flechas
---

# Pagination · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsPagination` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` (en el `<nav>`) |
| `data.totalPages` | `totalPages`: es el `count` de `Pagination.Root`, con `pageSize={1}` (Chakra cuenta elementos, y con una página por elemento el total es el de páginas). Si no es un entero de 2 en adelante, no se pinta nada |
| `bindings.page` | `page` (controlado) o `defaultPage` (sin controlar). Fuera de rango se lleva a la página más cercana (0 o un negativo, a la 1; más que el total, a la última), y lo que no es un número, a la 1 |
| `config.variant` | `variant`: `numbered`, los números con su elipsis; `compact`, el texto «Página 3 de 10» entre las flechas |
| `config.size` | `size`, de la receta del DS; pasa el mismo `size` al `DsIconButton` de las flechas y a cada número |
| `config.siblingCount` | `siblingCount`, el de `Pagination.Root`. Un negativo cuenta como 0 |
| `config.fullWidth` | `fullWidth`, de la receta: la fila ocupa el ancho, las flechas a los extremos y los números centrados entre las dos |
| `accessibility.label` | `aria-label` del `<nav>` que pinta `Pagination.Root`; por defecto «Paginación» |
| `events.onPageChange` | `onPageChange`, que recibe el número de la página nueva (no el objeto de Chakra). No se llama al pulsar la página actual ni una flecha deshabilitada |
| `anatomy.previous` · `anatomy.next` | El `DsIconButton` del paquete, `variant="tertiary-neutral"` y del `size` del Pagination, con los iconos `chevron-left` y `chevron-right` y los nombres «Página anterior» y «Página siguiente» |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Dirección de cada página | `getHref(página)`, que devuelve la dirección | — | Si cada página tiene su dirección (`?page=3`), cada número y cada flecha es un `<a href>`: se puede abrir en otra pestaña, compartir y lo rastrean los buscadores, como en GOV.UK y USWDS. Sin `getHref`, botones. `onPageChange` se llama igual. |
| Props de un número | `getItemProps(página)`, que devuelve `data-testid`, `aria-label` o `disabled` | — | Los números los pinta el Pagination: así llega a cada uno su `componentId`, su nombre accesible o su `state.disabled` (ver PaginationItem). |
| Variante por ancho | Media query | `compact` por debajo del punto de corte `sm` de la rejilla | La pone quien usa el componente, con el ancho de la ventana; en las apps no hay Pagination. |

## Área táctil y texto

- Cada flecha es un IconButton: su área es la del IconButton de su tamaño (ver el IconButton).
- Cada número en `sm`: su área táctil, 32 × 32 px como mínimo, la de la píldora.
- Cada número en `md`: su área táctil, 40 × 40 px como mínimo.
- Las áreas no se pisan: entre dos piezas de la fila queda `pagination.gap`.
- El texto crece si aumenta el tamaño de letra del navegador; la píldora crece con él y la fila pasa a la línea siguiente si no cabe.

## Reglas de la plataforma

- Marcado: `<nav aria-label="Paginación">` con una lista (`<ul>`); cada número y cada flecha en su `<li>`, y la elipsis en un `<li>` con `aria-hidden="true"`.
- La página actual lleva `aria-current="page"`. Es un enlace o un botón como los demás (GOV.UK y USWDS), y pulsarlo no emite `onPageChange`.
- Las flechas en el límite se deshabilitan con `disabled` (botón) o `aria-disabled="true"` sin `href` (enlace): no desaparecen ni se mueven.
- Los colores y las medidas salen de los tokens `pagination.*` y `pagination-item.*`; los de las flechas, de la receta del `DsIconButton` (`icon-button.*`): el Pagination no lleva tokens propios para ellas.
- Con `data.totalPages` en 1, no se pinta nada.
- Con `compact` y un `siblingCount`, avisa en la consola: compact no enseña números (el aviso del contrato).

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

### Con dirección por página

```tsx
import { DsPagination } from '@coppel/dsdd/componentes'

<DsPagination totalPages={totalPages} page={page} onPageChange={setPage} getHref={(p) => `?page=${p}`}
  aria-label="Paginación de los resultados" data-testid="search-results-pagination" />
```

### Compact, por debajo del punto de corte sm

```tsx
<DsPagination variant="compact" size="sm" totalPages={totalPages} page={page} onPageChange={setPage} />
```

### Sin controlar, con la página pedida deshabilitada mientras carga

```tsx
<DsPagination totalPages={24} defaultPage={1} onPageChange={cargar}
  getItemProps={(p) => (p === cargando ? { disabled: true } : { 'data-testid': `search-results-page-${p}` })} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Primera versión, desde el Pagination de producción como inventario de casos: las flechas son IconButton tertiary-neutral y cada número, un PaginationItem |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsPagination`, sobre el Pagination de Chakra con la receta del DS y el `DsIconButton` en las flechas (CDS-T116 F5, tanda T4). Resueltos los «por confirmar»: `aria-label` va en el `<nav>` que pinta Chakra; enlace o botón lo decide `getHref`, sin prop `type`; el texto de `compact` es «Página 3 de 10». Saneadas las entradas límite (total, página y `siblingCount`) |
