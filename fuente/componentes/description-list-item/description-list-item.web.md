---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en description-list-item.contrato.json y la guía en description-list-item.guia.md.
component: description-list-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 19/12/2026
    base: DsDescriptionList.Item de @coppel/dsdd/componentes, sobre DataList.Item, DataList.ItemLabel y DataList.ItemValue de Chakra UI v3, con DsPrice, DsLink, DsIconButton y DsDivider
---

# DescriptionListItem · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsDescriptionList.Item` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `div` de la fila (`DataList.Item`) |
| `data.term` | `term`, en `DataList.ItemLabel` (el `<dt>`) |
| `data.value` | `value`, en `DataList.ItemValue` (el `<dd>`); con `valueType="price"`, el texto que sigue al importe |
| `data.amount` | `amount`: el `value` del `DsPrice` que va dentro de `DataList.ItemValue` |
| `data.linkLabel` | `linkLabel`: el texto del `DsLink`, seguido del término en un texto solo para lectores (`VisuallyHidden`) |
| `data.actionIcon` | `actionIcon`: el icono del `DsIconButton`, como elemento |
| `config.size` | El `size` de la `DsDescriptionList`: no es prop de la fila |
| `config.orientation` | El `orientation` de la `DsDescriptionList`: no es prop de la fila |
| `config.valueAlign` | El `valueAlign` de la `DsDescriptionList`: no es prop de la fila |
| `config.valueType` | `valueType` (`text`, `price`): qué va dentro de `DataList.ItemValue` |
| `config.action` | `action` (`none`, `link`, `icon-button`): la acción va en un segundo `<dd>`, como la Summary list de GOV.UK |
| `config.emphasized` | `emphasized`: `description-list-item.emphasized.font-weight` y `.text.default` en el término y el valor, y el `DsPrice` en `md` |
| `config.negative` | `negative`, que pasa a `negative` del `DsPrice` |
| `accessibility.actionLabel` | `actionLabel`: el `aria-label` del `DsIconButton` |
| `events.onActionPress` | `onActionPress()`, al pulsar el `DsLink` o el `DsIconButton` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `linkHref` | `string` | — | El destino del enlace. El contrato no lo tiene, y en web un enlace sin `href` no es un enlace: sin `linkHref`, el `DsLink` lleva `#`, no navega y solo emite `onActionPress`. |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa es su Link o su IconButton, cada uno con el área de su componente.
- Área táctil del Link y del IconButton: 24 × 24 px como mínimo cada uno (WCAG 2.5.8).
- El texto crece si aumenta el tamaño de letra del navegador, y la fila con él: el valor pasa a la línea siguiente.

## Reglas de la plataforma

- Un `<div>` (`DataList.Item`) agrupa el `<dt>` y sus `<dd>`: lo admite HTML dentro de un `<dl>`.
- **El Link lleva el término oculto a la vista**: `Cambiar<VisuallyHidden> dirección de entrega</VisuallyHidden>`. Su nombre accesible
  es «Cambiar dirección de entrega» y se distingue de los demás «Cambiar» de la lista.
- El Price, el Link y el IconButton son `DsPrice` regular (`sm`, o `md` en la fila destacada), `DsLink` `md` y `DsIconButton` `tertiary-neutral` `sm` (regla 31): se pintan con sus tokens, y la fila no les da color ni tamaño.
- **Las restricciones del contrato, en la consola:** cada tipo de valor y cada acción sin su dato avisan, y la acción sin su texto o sin su nombre accesible no se pinta; `negative` con `valueType="text"` avisa y no cambia nada; un término de más de seis palabras o un enlace de más de dos (`maxWords`), también. Fuera de una `DsDescriptionList`, la fila avisa y no se pinta.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila es texto, sin rol en su `<div>`; dentro, el `<dt>` (term) y el `<dd>` (definition) nativos. La acción va en otro `<dd>`, con el rol de su componente (enlace o botón).
- Tab va al Link o al IconButton de la fila; Intro activa el Link, e Intro o Espacio el IconButton.

## Código

### Con acción

```tsx
import { DsDescriptionList } from '@coppel/dsdd/componentes'

<DsDescriptionList title="Pedido 4521" data-testid="order-detail">
  <DsDescriptionList.Item term="Número de pedido" value="4521-889" action="icon-button"
    actionIcon={<IconoCopiar />} actionLabel="Copiar número de pedido" onActionPress={copiar} data-testid="order-detail-number" />
  <DsDescriptionList.Item term="Factura" value="Disponible" action="link" linkLabel="Ver factura" linkHref="/pedidos/4521/factura" />
</DsDescriptionList>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión |
| 0.2.0 | 19/12/2026 | Beta | El componente React del paquete, `DsDescriptionList.Item` de `@coppel/dsdd/componentes` (CDS-T116 F5): el `DsPrice`, el `DsLink` (con el término para el lector) y el `DsIconButton` del paquete, `linkHref` solo en web y las restricciones avisadas en la consola |
