---
# BORRADOR (20/11/2026). Lo propio de web; el contrato común está en tab.contrato.json y la guía en tab.guia.md.
component: tab
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Tabs.Trigger de Chakra UI v3, con el DsCounterBadge en línea
---

# Tab · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Tabs.Trigger` |
| `data.value` | `value` de `Tabs.Trigger` |
| `data.label` | El texto hijo de `Tabs.Trigger` |
| `data.count` | `count` del `DsCounterBadge` en línea, hijo de `Tabs.Trigger` detrás del texto |
| `state.selected` | `data-selected` y `aria-selected`, que pone `Tabs.Root` con su `value` |
| `accessibility.label` | `aria-label` de `Tabs.Trigger` |
| `accessibility.countLabel` | `accessibilityLabel` del `DsCounterBadge`: un `VisuallyHidden` dentro del `Tabs.Trigger` |

## Área táctil y texto

- La pestaña entera: su área táctil, con `tab.height` de alto; nunca menos de 24 × 24 px.
- El texto va en una línea (`white-space: nowrap`) y crece con el tamaño de letra del navegador; la pestaña crece con él.

## Reglas de la plataforma

- Solo dentro de un `Tabs.List`.
- El foco de teclado es el anillo `tab.<situación>.focus-ring` con `outline-offset` negativo, por dentro de la pestaña, para que `overflow-x: auto` de la fila no lo corte.
- Sin `disabled`: el contrato no tiene pestaña deshabilitada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tab`, con `aria-selected` y `aria-controls`.

**Lector de pantalla**

- Lee la etiqueta, el texto oculto del contador si lo hay, «pestaña», «seleccionada» si lo está y la posición.
- La cifra que se ve lleva `aria-hidden="true"`.

## Código

> **Ejemplo de referencia, sin compilar.**

### Chakra UI · Pestaña con contador

```tsx
<Tabs.Trigger value="reviews" data-testid="product-detail-tab-reviews">
  Opiniones <DsCounterBadge placement="inline" count={128} max={999} accessibilityLabel="128 opiniones" />
</Tabs.Trigger>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el `.Tab` de producción, con el CounterBadge en línea |
