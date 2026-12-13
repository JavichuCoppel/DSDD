---
# BORRADOR (13/12/2026). Lo propio de web; el contrato común está en segmented-button-item.contrato.json y la guía en segmented-button-item.guia.md.
component: segmented-button-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/12/2026
    base: SegmentGroup.Item de Chakra UI v3, con ItemText o el icono del DS y su ItemHiddenInput
---

# SegmentedButtonItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Item` |
| `data.value` | `value` de `SegmentGroup.Item` |
| `data.icon` | Un `DsIcon` con `aria-hidden="true"` dentro del segmento, en lugar de `SegmentGroup.ItemText` |
| `data.label` | El texto de `SegmentGroup.ItemText`; con icono, el `aria-label` del segmento |
| `data.detail` | Un `span` dentro de `SegmentGroup.ItemText`, debajo de la etiqueta, para que se anuncie con ella (por confirmar) |
| `state.selected` | Lo pone el `SegmentGroup.Root` con su `value`: `data-state="checked"` y `aria-checked` en el elegido |
| `state.disabled` | `disabled` de `SegmentGroup.Item` |
| `accessibility.hint` | `aria-describedby` con el id del texto que lo explica |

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

> **Ejemplo de referencia, sin compilar.**

### Chakra UI · Segmento deshabilitado

```tsx
<SegmentGroup.Item value="24" disabled aria-describedby="plazo-maximo" data-testid="credit-term-24">
  <SegmentGroup.ItemText>24 meses</SegmentGroup.ItemText>
  <SegmentGroup.ItemHiddenInput />
</SegmentGroup.Item>
<p id="plazo-maximo">El plazo de 24 meses es para compras de más de $5,000.</p>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126), con el SegmentedButton |
