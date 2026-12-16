---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en tab.contrato.json y la guía en tab.guia.md.
component: tab
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsTabs.Tab de @coppel/dsdd/componentes, sobre Tabs.Trigger de Chakra UI v3, con el DsCounterBadge en línea
---

# Tab · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTabs.Tab` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` (en el `Tabs.Trigger`) |
| `data.value` | `value` |
| `data.label` | `label`: el componente la pinta en una línea, entera |
| `data.count` | `count`: es el `count` del `DsCounterBadge` en línea (`placement="inline"`, `max={999}`) que el componente pinta detrás de la etiqueta; con 0 o sin valor no se pinta |
| `state.selected` | No es una prop: lo pone el `DsTabs` con su `value`. Se ve en `aria-selected="true"` y `data-selected` |
| `accessibility.label` | `aria-label` del `Tabs.Trigger`. Con contador, se le suma detrás `countLabel` («Opiniones, 128 opiniones»): un `aria-label` en la pestaña tapa el del contador |
| `accessibility.countLabel` | `countLabel`: es el `accessibilityLabel` del `DsCounterBadge`, que lo pone como `aria-label` de la cifra; el nombre de la pestaña lo lee detrás de la etiqueta |

## Área táctil y texto

- La pestaña entera: su área táctil, con `tab.height` de alto como mínimo; nunca menos de 24 × 24 px.
- El texto va en una línea (`white-space: nowrap`) y crece con el tamaño de letra del navegador; la pestaña crece con él.

## Reglas de la plataforma

- Solo como hijo directo de un `DsTabs`; fuera de él no se pinta y avisa en la consola.
- El contador ES el `DsCounterBadge` del paquete, con su receta y sus tokens (`counter-badge.inline.*`): el Tab no lleva tokens propios para él. Por encima de 999 enseña «999+».
- El foco de teclado es el anillo `tab.<situación>.focus-ring` con `outline-offset` negativo, por dentro de la pestaña, para que `overflow-x: auto` de la fila no lo corte.
- El color pasa de un estado a otro en `tab.transition-duration`, con `tab.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- Sin `disabled`: el contrato no tiene pestaña deshabilitada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tab`, con `aria-selected` y, si tiene vista, `aria-controls`.

**Lector de pantalla**

- Lee la etiqueta, lo que cuenta el contador si lo hay («128 opiniones», el `aria-label` de la cifra), «pestaña», «seleccionada» si lo está y la posición.

## Código

### Pestaña con contador

```tsx
import { DsTabs } from '@coppel/dsdd/componentes'

<DsTabs.Tab value="reviews" label="Opiniones" count={128} countLabel="128 opiniones" data-testid="product-detail-tab-reviews" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el `.Tab` de producción, con el CounterBadge en línea |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsTabs.Tab`, sobre el `Tabs.Trigger` de Chakra, con el `DsCounterBadge` en línea y `max` 999 (CDS-T116 F5, tanda T4). La etiqueta y el contador son props (`label`, `count`, `countLabel`), no hijos; `countLabel` es el `aria-label` de la cifra, que el lector lee detrás de la etiqueta |
| 0.2.1 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
