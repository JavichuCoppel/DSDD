---
# BORRADOR (18/11/2026). Lo propio de web; el contrato común está en pagination-item.contrato.json y la guía en pagination-item.guia.md.
component: pagination-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 18/11/2026
    base: Pagination.Item de Chakra UI v3, dentro del Pagination del DS
---

# PaginationItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Pagination.Item` |
| `data.page` | `value` de `Pagination.Item`, y su texto |
| `config.size` | El `size` del Pagination |
| `state.selected` | Lo calcula el Pagination desde `page`; Chakra lo expone como `data-selected` (por confirmar) y el DS añade `aria-current="page"` |
| `state.disabled` | `disabled` (botón) o `aria-disabled="true"` sin `href` (enlace) |
| `accessibility.label` | `aria-label` de `Pagination.Item`, «Página 3» por defecto |

## Área táctil y texto

- La píldora en `sm`: su área táctil, 32 × 32 px como mínimo.
- La píldora en `md`: su área táctil, 40 × 40 px como mínimo.
- Con tres o cuatro cifras la píldora crece a lo ancho, y su área con ella.
- El número crece si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Es un `<a href>` si la página tiene dirección y un `<button type="button">` si no: lo decide el `type` del Pagination.
- La página actual lleva `aria-current="page"`, y el texto en seminegrita sale de `pagination-item.selected-font-weight`.
- El color pasa de un estado a otro en `pagination-item.transition-duration`, con `pagination-item.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El anillo de foco, con `:focus-visible`: solo al llegar con el teclado.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `link`, el nativo de `<a href>`; `button` si es un botón.

**Lector de pantalla**

- «Página 3, enlace» y, en la actual, «Página 5, página actual, enlace».
- Deshabilitado: «Página 3, no disponible» (el texto exacto lo pone cada lector).

## Código

> **Ejemplo de referencia, sin compilar.**

### Chakra UI · Un número

```tsx
<Pagination.Item type="page" value={3} aria-label="Página 3" aria-current={page === 3 ? 'page' : undefined} data-testid="search-results-page-3">
  3
</Pagination.Item>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 18/11/2026 | Beta | Propuesta de /dsdd. Sustituye a la celda `.IconButton` del Pagination de producción |
