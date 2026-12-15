---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en pagination-item.contrato.json y la guía en pagination-item.guia.md.
component: pagination-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsPagination.Item de @coppel/dsdd/componentes, sobre Pagination.Item de Chakra UI v3, dentro del DsPagination
---

# PaginationItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsPagination.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, que llega con `getItemProps(página)` del `DsPagination` |
| `data.page` | `page`, que pone el `DsPagination`; es el `value` de `Pagination.Item` y su texto, sin separador de miles |
| `config.size` | El `size` del `DsPagination`, igual en todos sus números |
| `state.selected` | Lo calcula el Pagination desde `page`: `aria-current="page"` y `data-selected` (los pone Chakra) |
| `state.disabled` | `disabled` en `getItemProps(página)`: `disabled` en un botón, o `aria-disabled="true"` sin `href` en un enlace |
| `accessibility.label` | `aria-label`, en `getItemProps(página)`; por defecto «Página 3» |

## Área táctil y texto

- La píldora en `sm`: su área táctil, 32 × 32 px como mínimo.
- La píldora en `md`: su área táctil, 40 × 40 px como mínimo.
- Con tres o cuatro cifras la píldora crece a lo ancho, y su área con ella.
- El número crece si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Es un `<a href>` si el `DsPagination` tiene `getHref` y un `<button type="button">` si no.
- Lo pinta el `DsPagination`: fuera de él no se pinta y avisa en la consola.
- La página actual lleva `aria-current="page"`, y el texto en seminegrita sale de `pagination-item.selected-font-weight`.
- Deshabilitado no responde al cursor ni avisa: un enlace deshabilitado no lleva a ninguna parte aunque se pulse.
- El color pasa de un estado a otro en `pagination-item.transition-duration`, con `pagination-item.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El anillo de foco, con `:focus-visible`: solo al llegar con el teclado.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `link`, el nativo de `<a href>`, con `getHref`; `button` si es un botón (sin `getHref`).

**Lector de pantalla**

- «Página 3, enlace» y, en la actual, «Página 5, página actual, enlace».
- Deshabilitado: «Página 3, no disponible» (el texto exacto lo pone cada lector).

## Código

### Lo que llega a un número

```tsx
import { DsPagination } from '@coppel/dsdd/componentes'

<DsPagination totalPages={10} page={page} onPageChange={setPage}
  getItemProps={(p) => ({ 'data-testid': `search-results-page-${p}`, disabled: p === cargando })} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.IconButton` del Pagination de producción |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsPagination.Item`, sobre el `Pagination.Item` de Chakra, que pinta el `DsPagination` (CDS-T116 F5, tanda T4). Sus props llegan con `getItemProps` del Pagination. Resuelto el «por confirmar» de `state.selected`: Chakra pone `data-selected` y `aria-current="page"` en la actual |
