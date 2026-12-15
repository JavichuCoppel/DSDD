---
# IMPLEMENTADO (14/12/2026). Lo propio de web; el contrato común está en segmented-button.contrato.json y la guía en segmented-button.guia.md.
component: segmented-button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsSegmentedButton de @coppel/dsdd/componentes, sobre SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText e ItemHiddenInput) con la receta del DS en lugar de sus tamaños y colores
---

# SegmentedButton · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Root` |
| `bindings.value` | `value` de `SegmentGroup.Root` (controlado) |
| `config.type` | Variante `type` de la receta del DS (`text`, `detail`, `icon`); determina qué pinta cada `DsSegmentedButton.Item`: etiqueta, etiqueta + detalle, o icono con `VisuallyHidden`. Con `text` y `detail`, el `icon` o el `logo` de cada `Item` va delante de la etiqueta |
| `config.fullWidth` | Variante `fullWidth` de la receta: `display: flex; width: 100%` en `Root` y `flex: 1` en cada `Item` |
| `config.emphasized` | Variante `emphasized` de la receta del DS: el `SegmentGroup.Indicator` con el relleno `segmented-button-item.emphasized.*` |
| `accessibility.label` | `aria-label` de `SegmentGroup.Root`, o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange(valor)`, con la cadena del `value` elegido: el DS desempaqueta el `{ value }` de `SegmentGroup.Root` |

## Área táctil y texto

- Cada segmento: su área táctil, el segmento entero, del alto del carril (`segmented-button.height`) menos dos veces su relleno (`segmented-button.padding`) y su borde, o más con la etiqueta en dos líneas; nunca menos de 24 × 24 px.
- Las áreas no se pisan: los segmentos van seguidos, con `segmented-button.gap` entre ellos.
- La etiqueta que no cabe se parte en dos líneas, entre palabras: `white-space: normal`, `text-align: center`, sin `hyphens`, y `overflow-wrap: anywhere` como red de seguridad: si una palabra no cabe sola, se parte antes que recortarse o salirse del carril (la guía manda acortar esa etiqueta). El segmento lleva `min-height` (el alto del carril menos su relleno y su borde) en lugar de un alto fijo y `padding-block` de `segmented-button.padding-vertical`, y la rejilla de segmentos estira todos al más alto (`align-items: stretch`), así que el carril crece con ellos. El icono o el logotipo de delante, centrado en el alto de la etiqueta (`align-items: center`). Con `type` `detail`, la etiqueta se parte igual y el detalle sigue en una línea debajo.
- El texto crece si aumenta el tamaño de letra del navegador; el segmento crece con él y, si la etiqueta o el detalle no caben en una línea, pasan a la segunda dentro de su segmento. Nunca `text-overflow: ellipsis` ni `flex-wrap` en la fila.

## Reglas de la plataforma

- Marcado (lo pone Chakra, sobre el grupo de radios de Ark UI): `role="radiogroup"` en `SegmentGroup.Root`, un `input type="radio"` oculto en cada segmento (`SegmentGroup.ItemHiddenInput`) y `data-state="checked"` en el elegido.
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
- Con un icono o un logotipo delante de la etiqueta, el segmento se anuncia por su etiqueta y su detalle: lo de delante lleva `aria-hidden="true"`.

## Código

### Plazo, con texto de detalle

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

const plazos = [['6', '6 meses', '$2,400 al mes'], ['12', '12 meses', '$1,250 al mes'], ['18', '18 meses', '$870 al mes'], ['24', '24 meses', '$680 al mes']]

<DsSegmentedButton type="detail" aria-label="Plazo" value={plazo} onValueChange={setPlazo} data-testid="credit-term">
  {plazos.map(([valor, etiqueta, detalle]) => (
    <DsSegmentedButton.Item key={valor} value={valor} label={etiqueta} detail={detalle} data-testid={`credit-term-${valor}`} />
  ))}
</DsSegmentedButton>
```

### Entrega, solo con iconos

El icono llega como elemento, de la biblioteca de iconos del DS (la subruta de iconos llega con CDS-T16); el `label` sigue siendo el nombre accesible de cada segmento.

```tsx
<DsSegmentedButton type="icon" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" icon={<IconHome />} />
  <DsSegmentedButton.Item value="store" label="En tienda" icon={<IconStore />} />
</DsSegmentedButton>
```

### Entrega, con un icono y un logotipo delante

Con `type` `text` o `detail`, el `icon` va delante de la etiqueta, y el `logo` en su sitio: uno u otro en cada segmento, y en todos.
Los dos llegan como elemento, un SVG de `[DSDD] Icons, Spots & Assets`; el logotipo, en su versión compacta y con sus colores, y con
las dos versiones (`onLight` y `onDark`): el DS pinta la de fondo oscuro sobre el relleno de marca y en Coppel Dark.

```tsx
<DsSegmentedButton type="detail" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" detail="Llega mañana" icon={<IconHome />} data-testid="delivery-home" />
  <DsSegmentedButton.Item value="store" label="En tienda" detail="Recoge hoy" logo={{ onLight: <LogoCoppel version="secondary" color="blue" />, onDark: <LogoCoppel version="secondary" color="white" /> }} data-testid="delivery-store" />
</DsSegmentedButton>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web: DsSegmentedButton.jsx, receta segmented-button.mjs, historias, cobertura y guía actualizada (CDS-T116 F5, tanda T3) |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.2.0: un icono o un logotipo delante de la etiqueta con `type` `text` o `detail` (props `icon` y `logo` de `DsSegmentedButton.Item`), solo con dos segmentos; la etiqueta en dos líneas, entre palabras, si no cabe; tokens `segmented-button.leading.*`, `segmented-button.logo.height` y `segmented-button.padding-vertical` |
