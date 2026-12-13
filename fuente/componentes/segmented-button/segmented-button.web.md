---
# BORRADOR (13/12/2026). Lo propio de web; el contrato común está en segmented-button.contrato.json y la guía en segmented-button.guia.md.
component: segmented-button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText e ItemHiddenInput), con la receta del DS en lugar de sus tamaños y colores
---

# SegmentedButton · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Root` |
| `bindings.value` | `value` de `SegmentGroup.Root` (controlado) |
| `config.type` | Variante `type` de la receta del DS (`text`, `detail`, `icon`); el contenido de cada `SegmentGroup.Item` la sigue (por confirmar) |
| `config.fullWidth` | Ancho completo del `SegmentGroup.Root` y `flex: 1` en cada `SegmentGroup.Item`, por la receta del DS (por confirmar) |
| `config.emphasized` | Variante `emphasized` de la receta del DS: el `SegmentGroup.Indicator` con el relleno `segmented-button-item.emphasized.*` |
| `accessibility.label` | `aria-label` de `SegmentGroup.Root`, o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange` de `SegmentGroup.Root`, que recibe `{ value }`: se pasa `details.value` |

## Área táctil y texto

- Cada segmento: su área táctil, el segmento entero, del alto del carril (`segmented-button.height`) menos dos veces su relleno (`segmented-button.padding`) y su borde; nunca menos de 24 × 24 px.
- Las áreas no se pisan: los segmentos van seguidos, con `segmented-button.gap` entre ellos.
- El texto crece si aumenta el tamaño de letra del navegador; el segmento crece con él y, si la etiqueta o el detalle no caben en una línea, pasan a la segunda dentro de su segmento. Nunca `text-overflow: ellipsis` ni `flex-wrap` en la fila.

## Reglas de la plataforma

- Marcado (lo pone Chakra, sobre el grupo de radios de Ark UI; por confirmar en la versión del paquete): `role="radiogroup"` en `SegmentGroup.Root`, un `input type="radio"` oculto en cada segmento (`SegmentGroup.ItemHiddenInput`) y `aria-checked` en el elegido.
- La caja del elegido es `SegmentGroup.Indicator`, con el fondo y el borde de `segmented-button-item.selected.*` (o el relleno de `segmented-button-item.emphasized.*`), y se desliza al segmento elegido en `segmented-button.transition-duration` con `segmented-button.transition-easing`; sin movimiento con `prefers-reduced-motion`.
- El carril es el `SegmentGroup.Root`, con el fondo, el borde y las esquinas de `segmented-button.*`.
- Los colores y las medidas salen de los tokens `segmented-button.*` y `segmented-button-item.*`; nunca el `colorPalette` ni los tamaños de Chakra.
- Si elegir lleva a otra página o cambia lo que se ve, no es un SegmentedButton: son enlaces o un Tabs.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`, con `aria-label` o `aria-labelledby`.

**Interacción con teclado**

- Tab entra en el grupo por el segmento elegido (los demás llevan `tabindex="-1"`) y la siguiente pulsación sale del grupo.
- Flecha izquierda y derecha (y arriba y abajo): el segmento anterior y el siguiente, en círculo, y lo eligen al llegar. Saltan los deshabilitados.
- Espacio elige el segmento con foco si no lo está.

**Lector de pantalla**

- Se anuncia «Plazo, grupo de opciones», y cada segmento, «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4».
- Un segmento de icono se anuncia por su `data.label`: el icono lleva `aria-hidden="true"`.

## Código

> **Ejemplos de referencia, sin compilar.** La receta lee los tokens `segmented-button.*` y `segmented-button-item.*` del tema del DS. Los nombres de Chakra UI v3 son los de su documentación; lo marcado «por confirmar», sin comprobar.

### Chakra UI · Plazo, con texto de detalle

```tsx
import { SegmentGroup } from '@chakra-ui/react'

const plazos = [['6', '6 meses', '$2,400 al mes'], ['12', '12 meses', '$1,250 al mes'], ['18', '18 meses', '$870 al mes'], ['24', '24 meses', '$680 al mes']]

<SegmentGroup.Root value={plazo} onValueChange={(d) => setPlazo(d.value)} aria-label="Plazo" data-testid="credit-term" type="detail">
  <SegmentGroup.Indicator />
  {plazos.map(([valor, etiqueta, detalle]) => (
    <SegmentGroup.Item key={valor} value={valor} data-testid={`credit-term-${valor}`}>
      <SegmentGroup.ItemText>{etiqueta}<span className="ds-segmented-detail">{detalle}</span></SegmentGroup.ItemText>
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  ))}
</SegmentGroup.Root>
```

### Chakra UI · Entrega, solo con iconos

```tsx
<SegmentGroup.Root value={entrega} onValueChange={(d) => setEntrega(d.value)} aria-label="Entrega" data-testid="delivery" type="icon">
  <SegmentGroup.Indicator />
  <SegmentGroup.Item value="home" aria-label="A domicilio">
    <DsIcon name="home" aria-hidden="true" />
    <SegmentGroup.ItemHiddenInput />
  </SegmentGroup.Item>
  <SegmentGroup.Item value="store" aria-label="En tienda">
    <DsIcon name="store" aria-hidden="true" />
    <SegmentGroup.ItemHiddenInput />
  </SegmentGroup.Item>
</SegmentGroup.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
