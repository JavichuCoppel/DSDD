---
# IMPLEMENTADO (14/12/2026). Lo propio de web; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 14/12/2026
    base: DsSegmentedButton.Item de @coppel/dsdd/componentes, sobre SegmentGroup.Item de Chakra UI v3, con ItemText o el icono del DS y su ItemHiddenInput
---

# SegmentedButtonItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Item` |
| `data.value` | `value` de `SegmentGroup.Item` |
| `data.icon` | Prop `icon`, un elemento (como en el resto de componentes del DS), dentro de un `span` con `aria-hidden="true"` en `SegmentGroup.ItemText`. Con `type` `icon`, solo, y `data.label` va en `VisuallyHidden` como nombre accesible; con `type` `text` o `detail`, delante de la etiqueta, de `segmented-button.leading.icon-size` y a `segmented-button.leading.gap`. Con `image` a la vez, el DS no lo pinta |
| `data.image` | Prop `image`, un elemento (el SVG de la librería con sus colores, o un `img` con `alt=""`), solo con `type` `image`, dentro de un `span` con `aria-hidden="true"` en `SegmentGroup.ItemText`, de `segmented-button.image.height` de alto, ancho automático y `max-width: 100%` del segmento: si es más ancha, se reduce entera, sin recortarse ni deformarse. `data.label` va en `VisuallyHidden` y en el `aria-label` del `input` como nombre accesible. Deshabilitado, con `opacity` de `segmented-button-item.image.disabled-opacity`. Con otro `type`, el DS no la pinta |
| `data.imageOnDark` | Prop `imageOnDark`, un elemento como `image`: el DS lo pinta en su lugar en Coppel Dark (`.dark`), en todos los segmentos. Sin ella, pinta `image` en todas partes |
| `data.label` | El texto de `SegmentGroup.ItemText`, también con un icono delante, partido en dos líneas entre palabras si no cabe; con `type` `icon` o `image`, envuelto en `VisuallyHidden` para que sea el nombre accesible |
| `data.detail` | Un `span` con `data-dsdd-sb-detail` dentro de `SegmentGroup.ItemText`, debajo de la etiqueta, con sus propios tokens de fuente |
| `state.selected` | Lo pone el `SegmentGroup.Root` con su `value`: `data-state="checked"` y `aria-checked` en el elegido |
| `state.disabled` | `disabled` de `SegmentGroup.Item` |
| `accessibility.hint` | Prop `hint`: el DS la pinta oculta y la enlaza con `aria-describedby` |

## Área táctil y texto

- El segmento entero: su área táctil, del alto del carril del SegmentedButton menos su relleno y su borde; nunca menos de 24 × 24 px.
- La etiqueta que no cabe en una línea se parte en dos, entre palabras y centrada (`white-space: normal`, `text-align: center`, sin `hyphens`, `overflow-wrap: normal`); el detalle, igual. La etiqueta y el detalle crecen con el tamaño de letra del navegador y pasan a la segunda línea dentro de su segmento si no caben; nunca `text-overflow: ellipsis`.

## Reglas de la plataforma

- Solo dentro de un `SegmentGroup.Root` con la receta del DS.
- Deshabilitado, sin `pointer-events` ni foco, y con el texto que lo explica en la pantalla.
- Los colores salen de los tokens `segmented-button-item.*`; las medidas, de `segmented-button.*`.
- La imagen no se tiñe: sin `fill` ni `color` del estado. Se cambia de versión (`imageOnDark`), no de color, y nunca se recorta ni se deforma.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`, con su `input type="radio"` oculto y `aria-checked`.
- Se anuncia «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 3»; uno de icono o de imagen, por su `data.label`.
- El icono de delante de la etiqueta y la imagen llevan `aria-hidden="true"`: el segmento se anuncia por su etiqueta.
- El anillo de foco va por fuera del segmento (`outline-offset` de `segmented-button-item.focus-ring.offset`), en el aire del carril, solo con `:focus-visible`.

## Código

### Segmento deshabilitado, con su motivo

El motivo va en `hint`: el DS lo enlaza al segmento con `aria-describedby` para que el lector de pantalla lo anuncie.

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

<DsSegmentedButton.Item
  value="18"
  label="18 meses"
  disabled
  hint="El plazo de 18 meses es para compras de más de $5,000."
  data-testid="credit-term-24"
/>
```

### Medio de pago, solo con el logo de Coppel

```tsx
<DsSegmentedButton.Item value="coppel" label="Crédito Coppel" image={<LogoCoppel version="primary" color="blue" />} imageOnDark={<LogoCoppel version="primary" color="white" />} data-testid="payment-coppel" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web como DsSegmentedButton.Item, receta en segmented-button.mjs, guía actualizada (CDS-T116 F5, tanda T3) |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.2.0: `icon` también delante de la etiqueta con `type` `text` o `detail`, y la prop nueva `logo`, excluyente con `icon`; la etiqueta, en dos líneas entre palabras si no cabe |
| 0.4.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: props `image` e `imageOnDark`, solo con `type` `image`; se retira `logo`; token `segmented-button-item.image.disabled-opacity` en lugar de `segmented-button-item.logo.disabled-opacity`. Sin énfasis primario con la imagen (constraint del contrato, 15/12/2026): su versión para fondo oscuro, solo en Coppel Dark |
