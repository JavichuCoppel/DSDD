---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en tabs.contrato.json y la guía en tabs.guia.md.
component: tabs
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsTabs de @coppel/dsdd/componentes, sobre Tabs de Chakra UI v3 (Root, List, Trigger, Indicator y Content) con la receta del DS en lugar de sus variantes
---

# Tabs · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTabs` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` (en el `Tabs.Root`) |
| `bindings.value` | `value` (controlado) o `defaultValue` (sin controlar). Si no es el `value` de ninguna pestaña, o no llega, se elige la primera y se avisa en la consola: siempre hay una elegida |
| `config.fullWidth` | `fullWidth`: la receta del DS reparte el ancho a partes iguales (`flex: 1 1 0`). Solo si caben así todas: el componente mide la pestaña más ancha y, si esa por el número de pestañas no cabe en la fila, la fila queda como sin `fullWidth` (cada pestaña lo que su texto, y se desplaza si no caben) |
| `accessibility.label` | `aria-label`, en la fila (`role="tablist"`); o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange`, que recibe el `value` nuevo (no el objeto de Chakra). No se llama al pulsar la pestaña que ya está elegida |
| `anatomy.items` | Los hijos `DsTabs.Tab`, en el orden en que se leen las vistas |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| Activación | `activationMode`: `automatic` o `manual` | `automatic` | Con el teclado, las flechas eligen la pestaña al llegar (`automatic`); si la vista tarda en cargar, solo mueven el foco y la elige Intro o Espacio (`manual`), como pide el patrón de WAI-ARIA APG. En las apps no hay flechas. |
| Vistas | `DsTabs.Panel` con el `value` de su pestaña | — | Cada vista, con `role="tabpanel"` y el nombre de su pestaña. Van detrás de las pestañas, como hijas de `DsTabs`. Una pestaña sin su `DsTabs.Panel` no lleva `aria-controls`, para no apuntar a un id que no existe. |
| Vista en la dirección | Parámetro de la dirección (`?vista=opiniones`) | — | Para volver con el botón del navegador o compartir la vista. Lo lleva quien usa el componente: el Tabs solo recibe el `value`. |

## Área táctil y texto

- Cada pestaña: su área táctil, la pestaña entera, con `tab.height` de alto como mínimo; nunca menos de 24 × 24 px.
- Las áreas no se pisan: las pestañas van seguidas, con `tabs.gap` entre ellas.
- El texto crece si aumenta el tamaño de letra del navegador; la pestaña crece con él y la fila se desplaza si no cabe. Nunca `text-overflow: ellipsis`.

## Reglas de la plataforma

- Marcado (lo pone Chakra): `role="tablist"` en la fila, `role="tab"` con `aria-selected` en cada pestaña, `aria-controls` hacia su vista si tiene `DsTabs.Panel`, y `role="tabpanel"` con `aria-labelledby` en cada vista.
- La fila es `Tabs.List` con `overflow-x: auto` y la barra de desplazamiento oculta. Al elegir una pestaña que está fuera, la fila (y solo ella, nunca la página) se desplaza hasta enseñarla entera en `tabs.scroll-duration` con la curva `tabs.scroll-easing` (el componente los lee de dos variables que la receta deja en la fila: el desplazamiento suave del navegador no admite una duración); sin movimiento con `prefers-reduced-motion`.
- La línea divisoria de todo el ancho, en `tabs.border` y de `tabs.border-width`, es una sombra interior de la fila: la línea del indicador se pinta encima.
- La línea del indicador es `Tabs.Indicator`: queda bajo la pestaña elegida y con su ancho (Chakra mide la pestaña y la receta usa esa medida), y se desliza a la nueva en `tab.transition-duration`; sin movimiento con `prefers-reduced-motion`. En el cursor y al pulsar la elegida toma `tab.selected.indicator.hover` y `.active`.
- Sin pestañas no se pinta nada, y se avisa en la consola. Si ninguna pestaña tiene etiqueta (ni `data.label` ni `aria-label`), se pinta y se avisa: el lector de pantalla no sabe qué vista abre cada una.
- Los colores y las medidas salen de los tokens `tabs.*` y `tab.*`, y los del contador, de la receta del `DsCounterBadge`; nunca el `colorPalette` de Chakra.
- No se usan las variantes `line`, `enclosed`, `outline`, `plain` ni `subtle` de Chakra, ni sus tamaños, ni `fitted`: el DSDD tiene un estilo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tablist`, con `aria-label` o `aria-labelledby`.

**Interacción con teclado**

- Tab entra en la fila por la pestaña elegida (las demás llevan `tabindex="-1"`) y la siguiente pulsación va a la vista.
- Flecha izquierda y derecha: la pestaña anterior y la siguiente, en círculo. Inicio y Fin: la primera y la última.
- Con `activationMode="manual"`, las flechas solo mueven el foco, e Intro o Espacio eligen la pestaña con foco.

**Lector de pantalla**

- Se anuncia «Información del producto, lista de pestañas», y cada pestaña, «Opiniones 128 opiniones, pestaña, seleccionada, 3 de 3».
- La vista se anuncia con el nombre de su pestaña.

**Atributos ARIA**

- `aria-label` o `aria-labelledby` en la fila.
- `aria-selected`, `aria-controls` (con vista) y `tabindex` en cada pestaña.
- `aria-labelledby` en cada `DsTabs.Panel`.

## Código

### Ficha de producto

```tsx
import { DsTabs } from '@coppel/dsdd/componentes'

<DsTabs value={vista} onValueChange={setVista} aria-label="Información del producto" data-testid="product-detail-tabs">
  <DsTabs.Tab value="description" label="Descripción" data-testid="product-detail-tab-description" />
  <DsTabs.Tab value="specs" label="Especificaciones" />
  <DsTabs.Tab value="reviews" label="Opiniones" count={128} countLabel="128 opiniones" data-testid="product-detail-tab-reviews" />
  <DsTabs.Panel value="description">…</DsTabs.Panel>
  <DsTabs.Panel value="specs">…</DsTabs.Panel>
  <DsTabs.Panel value="reviews">…</DsTabs.Panel>
</DsTabs>
```

### Sin controlar, en el teléfono y con vistas que tardan en cargar

```tsx
<DsTabs defaultValue="en-curso" fullWidth activationMode="manual" aria-labelledby="titulo-pedidos">
  <DsTabs.Tab value="en-curso" label="En curso" count={2} countLabel="2 pedidos" />
  <DsTabs.Tab value="entregados" label="Entregados" />
  <DsTabs.Panel value="en-curso">…</DsTabs.Panel>
  <DsTabs.Panel value="entregados">…</DsTabs.Panel>
</DsTabs>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde los Tabs de Web de producción como inventario de casos: un estilo, sin variantes ni tamaños, y cada pestaña un Tab |
| 0.1.1 | 13/12/2026 | Beta | El SegmentedButton, en «Cuándo no usarlo» como forma de elegir un valor, en la guía y el contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete: `DsTabs`, con `DsTabs.Tab` y `DsTabs.Panel`, sobre los Tabs de Chakra con la receta del DS (CDS-T116 F5, tanda T4). `fullWidth` es de la receta, no el `fitted` de Chakra, y solo reparte cuando caben todas iguales; `onValueChange` recibe el `value`; un `value` que no es de ninguna pestaña elige la primera. La vista en la dirección deja de estar «por confirmar»: es cosa de quien usa el componente, que solo pasa el `value` |
| 0.2.1 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
