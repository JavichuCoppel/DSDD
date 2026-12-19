---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en accordion-item.contrato.json y la guía en accordion-item.guia.md.
component: accordion-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 19/12/2026
    base: DsAccordion.Item de @coppel/dsdd/componentes, sobre el Accordion.Item de Chakra UI v3 (con Accordion.ItemTrigger, Accordion.ItemIndicator y Accordion.ItemContent) y la receta del Accordion
---

# AccordionItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsAccordion.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Accordion.Item` |
| `data.value` | `value` |
| `data.title` | `title`: el texto de la cabecera, que es su nombre accesible. Sin título, la sección avisa en la consola |
| `config.size` | No es una prop de la sección: la pone el `size` del `DsAccordion`, igual en todas |
| `state.open` | No es una prop de la sección: está abierta si su `value` está en el `value` del `DsAccordion` |
| `state.disabled` | `disabled`: su cabecera no responde y el foco la salta; si estaba abierta, sigue abierta |

## Área táctil y texto

- **Área de pulsación:** toda la cabecera, de lado a lado, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- El título crece hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- `Accordion.ItemTrigger` es el botón: lleva el título y el `Accordion.ItemIndicator` con el `chevron-down` de la biblioteca (uno de los trazados que el paquete lleva por dentro), que gira con `[data-state=open]`.
- El sombreado de hover y pulsado es el fondo de la cabecera, con `accordion-item.header.bg.hover` y `active`, y `accordion-item.radius`.
- El anillo de foco es `outline` con `outline-offset` negativo, para que quede por dentro: `accordion-item.header.focus-ring` y `accordion-item.focus-ring-width`, solo con `:focus-visible`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button` en la cabecera, dentro de un encabezado del nivel de `headingLevel`; `region` en el panel.

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en `Accordion.ItemTrigger`, y `aria-labelledby` en `Accordion.ItemContent` (los pone Chakra).
- El icono lleva `aria-hidden="true"`.

## Código

### Una sección deshabilitada

```
import { DsAccordion } from '@coppel/dsdd/componentes'

<DsAccordion defaultValue={['what-is']}>
  <DsAccordion.Item value="what-is" title="¿Qué es Coppel Pay?" data-testid="faq-what-is-coppel-pay">…</DsAccordion.Item>
  <DsAccordion.Item value="limit" title="¿Cuál es mi límite de compra?" disabled>…</DsAccordion.Item>
</DsAccordion>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto del panel, en su token `accordion-item.panel.text`: más claro que el título, y en gris al deshabilitar (CDS-T76) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsAccordion.Item` de `@coppel/dsdd/componentes` (CDS-T116 F5): `value`, `title` y `disabled`; el tamaño y si está abierta los pone el `DsAccordion` |
