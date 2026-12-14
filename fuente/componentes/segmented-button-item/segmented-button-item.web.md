---
# IMPLEMENTADO (14/12/2026). Lo propio de web; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 14/12/2026
    base: DsSegmentedButton.Item de @coppel/dsdd/componentes, sobre SegmentGroup.Item de Chakra UI v3, con ItemText o el icono del DS y su ItemHiddenInput
---

# SegmentedButtonItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Item` |
| `data.value` | `value` de `SegmentGroup.Item` |
| `data.icon` | Prop `icon`, un elemento (como en el resto de componentes del DS), dentro de un `span` con `aria-hidden="true"` en `SegmentGroup.ItemText`; con icono, `data.label` va en `VisuallyHidden` como nombre accesible |
| `data.label` | El texto de `SegmentGroup.ItemText`; con icono, envuelto en `VisuallyHidden` para que sea el nombre accesible |
| `data.detail` | Un `span` con `data-dsdd-sb-detail` dentro de `SegmentGroup.ItemText`, debajo de la etiqueta, con sus propios tokens de fuente |
| `state.selected` | Lo pone el `SegmentGroup.Root` con su `value`: `data-state="checked"` y `aria-checked` en el elegido |
| `state.disabled` | `disabled` de `SegmentGroup.Item` |
| `accessibility.hint` | Prop `hint`: el DS la pinta oculta y la enlaza con `aria-describedby` |

## Área táctil y texto

- El segmento entero: su área táctil, del alto del carril del SegmentedButton menos su relleno y su borde; nunca menos de 24 × 24 px.
- La etiqueta y el detalle crecen con el tamaño de letra del navegador y pasan a la segunda línea dentro de su segmento si no caben; nunca `text-overflow: ellipsis`.

## Reglas de la plataforma

- Solo dentro de un `SegmentGroup.Root` con la receta del DS.
- Deshabilitado, sin `pointer-events` ni foco, y con el texto que lo explica en la pantalla.
- Los colores salen de los tokens `segmented-button-item.*`; las medidas, de `segmented-button.*`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`, con su `input type="radio"` oculto y `aria-checked`.
- Se anuncia «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 4»; uno de icono, por su `aria-label`.
- El anillo de foco va por fuera del segmento (`outline-offset` de `segmented-button-item.focus-ring.offset`), en el aire del carril, solo con `:focus-visible`.

## Código

### Segmento deshabilitado, con su motivo

El motivo va en `hint`: el DS lo enlaza al segmento con `aria-describedby` para que el lector de pantalla lo anuncie.

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

<DsSegmentedButton.Item
  value="24"
  label="24 meses"
  disabled
  hint="El plazo de 24 meses es para compras de más de $5,000."
  data-testid="credit-term-24"
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web como DsSegmentedButton.Item, receta en segmented-button.mjs, guía actualizada (CDS-T116 F5, tanda T3) |
