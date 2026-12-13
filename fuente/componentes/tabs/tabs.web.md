---
# BORRADOR (20/11/2026). Lo propio de web; el contrato común está en tabs.contrato.json y la guía en tabs.guia.md.
component: tabs
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Tabs de Chakra UI v3 (Root, List, Trigger, Indicator y Content), con la receta del DS en lugar de sus variantes line, enclosed y las redondeadas
---

# Tabs · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Tabs.Root` |
| `bindings.value` | `value` de `Tabs.Root` (controlado) |
| `config.fullWidth` | `fitted` de `Tabs.Root` |
| `accessibility.label` | `aria-label` de `Tabs.List`, o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange` de `Tabs.Root`, que recibe `{ value }`: se pasa `details.value` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Activación | `activationMode`: `automatic` o `manual` | `automatic` | Con el teclado, las flechas eligen la pestaña al llegar (`automatic`); si la vista tarda en cargar, solo mueven el foco y la elige Intro o Espacio (`manual`), como pide el patrón de WAI-ARIA APG. En las apps no hay flechas. |
| Vista en la dirección | Parámetro de la dirección (`?vista=opiniones`), por confirmar | — | Para volver con el botón del navegador o compartir la vista. Lo lleva quien usa el componente: el Tabs solo recibe el `value`. |

## Área táctil y texto

- Cada pestaña: su área táctil, la pestaña entera, con `tab.height` de alto; nunca menos de 24 × 24 px.
- Las áreas no se pisan: las pestañas van seguidas, con `tabs.gap` entre ellas.
- El texto crece si aumenta el tamaño de letra del navegador; la pestaña crece con él y la fila se desplaza si no cabe. Nunca `text-overflow: ellipsis`.

## Reglas de la plataforma

- Marcado (lo pone Chakra): `role="tablist"` en la fila, `role="tab"` con `aria-selected` y `aria-controls` en cada pestaña, y `role="tabpanel"` con `aria-labelledby` en cada vista.
- La fila desplazable es `Tabs.List` con `overflow-x: auto` y la barra de desplazamiento oculta; al elegir una pestaña, `scrollIntoView({ inline: 'nearest' })` con `tabs.scroll-duration`, sin movimiento con `prefers-reduced-motion`.
- La línea del indicador es `Tabs.Indicator`, que se desliza a la pestaña elegida en `tab.transition-duration`; sin movimiento con `prefers-reduced-motion`.
- Los colores y las medidas salen de los tokens `tabs.*` y `tab.*`, y los del contador, de `counter-badge.inline.*`; nunca el `colorPalette` de Chakra.
- No se usan las variantes `enclosed`, `outline`, `plain` ni `subtle` de Chakra, ni sus tamaños: el DSDD tiene un estilo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tablist`, con `aria-label` o `aria-labelledby`.

**Interacción con teclado**

- Tab entra en la fila por la pestaña elegida (las demás llevan `tabindex="-1"`) y la siguiente pulsación va a la vista.
- Flecha izquierda y derecha: la pestaña anterior y la siguiente, en círculo. Inicio y Fin: la primera y la última.
- Con `activationMode="manual"`, Intro o Espacio eligen la pestaña con foco.

**Lector de pantalla**

- Se anuncia «Información del producto, lista de pestañas», y cada pestaña, «Opiniones, 128 opiniones, pestaña, seleccionada, 3 de 3».
- La vista se anuncia con el nombre de su pestaña.

**Atributos ARIA**

- `aria-label` o `aria-labelledby` en `Tabs.List`.
- `aria-selected`, `aria-controls` y `tabindex` en cada `Tabs.Trigger`.
- `aria-labelledby` en cada `Tabs.Content`.

## Código

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `tabs.*`, `tab.*` y `counter-badge.inline.*` del tema del DS. Los nombres de Chakra UI v3 son los de su documentación; lo marcado «por confirmar», sin comprobar.

### Chakra UI · Ficha de producto

```tsx
import { Tabs } from '@chakra-ui/react'
import { DsCounterBadge } from '@coppel/dsdd' // el CounterBadge del DS

<Tabs.Root value={vista} onValueChange={(d) => setVista(d.value)} data-testid="product-detail-tabs">
  <Tabs.List aria-label="Información del producto">
    <Tabs.Trigger value="description" data-testid="product-detail-tab-description">Descripción</Tabs.Trigger>
    <Tabs.Trigger value="specs">Especificaciones</Tabs.Trigger>
    <Tabs.Trigger value="reviews">
      Opiniones <DsCounterBadge placement="inline" count={128} max={999} accessibilityLabel="128 opiniones" />
    </Tabs.Trigger>
    <Tabs.Indicator />
  </Tabs.List>
  <Tabs.Content value="description">…</Tabs.Content>
  <Tabs.Content value="specs">…</Tabs.Content>
  <Tabs.Content value="reviews">…</Tabs.Content>
</Tabs.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde los Tabs de Web de producción como inventario de casos: un estilo, sin variantes ni tamaños, y cada pestaña un Tab |
| 0.1.1 | 13/12/2026 | Beta | El SegmentedButton, en «Cuándo no usarlo» como forma de elegir un valor, en la guía y el contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
