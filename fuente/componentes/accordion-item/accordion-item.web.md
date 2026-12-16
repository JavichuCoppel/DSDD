---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en accordion-item.contrato.json y la guía en accordion-item.guia.md.
component: accordion-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Accordion.Item de Chakra UI v3, con Accordion.ItemTrigger, Accordion.ItemIndicator y Accordion.ItemContent, y una receta propia del DS
---

# AccordionItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Accordion.Item` |
| `data.value` | `value` de `Accordion.Item` |
| `data.title` | Texto de `Accordion.ItemTrigger` |
| `config.size` | `size` de `Accordion.Root`: el ítem lo hereda |
| `state.open` | Lo calcula Chakra: el `value` del ítem está en el `value` de `Accordion.Root` |
| `state.disabled` | `disabled` de `Accordion.Item` |

## Área táctil y texto

- **Área de pulsación:** todo `Accordion.ItemTrigger`, de lado a lado, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- El título crece hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- `Accordion.ItemTrigger` es el botón: lleva el título y el `Accordion.ItemIndicator` con `chevron-down`, que gira con `[data-state=open]`.
- El sombreado de hover y pulsado es el fondo del `Accordion.ItemTrigger`, con `accordion-item.header.bg.hover` y `active`, y `accordion-item.radius`.
- El anillo de foco es `outline` con `outline-offset` negativo, para que quede por dentro: `accordion-item.header.focus-ring` y `accordion-item.focus-ring-width`, solo con `:focus-visible`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button` en la cabecera, dentro de un encabezado; `region` en el panel.

**Atributos ARIA**

- `aria-expanded` y `aria-controls` en `Accordion.ItemTrigger`, y `aria-labelledby` en `Accordion.ItemContent` (los pone Chakra).
- El icono lleva `aria-hidden="true"`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Componente

```
import { Accordion } from '@chakra-ui/react'
// chevron-down, de la biblioteca del DSDD. Cómo llega al código: PENDIENTE
import { ChevronDown } from './iconos'

export function DsAccordionItem({ value, title, disabled = false, children, ...resto }) {
  const Encabezado = `h${useContext(NivelEncabezado)}`
  return (
    <Accordion.Item value={value} disabled={disabled} {...resto}>
      <Encabezado>
        <Accordion.ItemTrigger>
          {title}
          <Accordion.ItemIndicator><ChevronDown aria-hidden /></Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
      </Encabezado>
      <Accordion.ItemContent>
        <Accordion.ItemBody>{children}</Accordion.ItemBody>
      </Accordion.ItemContent>
    </Accordion.Item>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto del panel, en su token `accordion-item.panel.text`: más claro que el título, y en gris al deshabilitar (CDS-T76) |
