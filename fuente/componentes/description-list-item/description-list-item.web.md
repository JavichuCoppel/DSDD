---
# BORRADOR (20/11/2026). Lo propio de web; el contrato común está en description-list-item.contrato.json y la guía en description-list-item.guia.md.
component: description-list-item
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: DataList.Item, DataList.ItemLabel y DataList.ItemValue de Chakra UI v3, dentro de la DescriptionList del DS
---

# DescriptionListItem · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `DataList.Item` |
| `data.term` | Contenido de `DataList.ItemLabel` (el `<dt>`) |
| `data.value` | Contenido de `DataList.ItemValue` (el `<dd>`) |
| `data.amount` | Prop `value` del `DsPrice` que va dentro de `DataList.ItemValue` |
| `data.linkLabel` | Contenido del `DsLink`, seguido del término en un texto solo para lectores (`VisuallyHidden`) |
| `data.actionIcon` | Prop `icon` del `DsIconButton` |
| `config.size` | El `size` de la DescriptionList |
| `config.orientation` | El `orientation` de `DataList.Root` |
| `config.valueAlign` | El `valueAlign` de la DescriptionList |
| `config.valueType` | Prop `valueType` (`text`, `price`): qué va dentro de `DataList.ItemValue` |
| `config.action` | Prop `action` (`none`, `link`, `icon-button`): la acción va en un segundo `<dd>`, como la Summary list de GOV.UK |
| `config.emphasized` | Prop `emphasized`: `fontWeight` de `description-list-item.emphasized.font-weight` en el término y el valor, y el `DsPrice` en `md` |
| `config.negative` | Prop `negative`, que pasa a `negative` del `DsPrice` |
| `accessibility.actionLabel` | `aria-label` del `DsIconButton` |
| `events.onActionPress` | `onClick` del `DsLink` o del `DsIconButton` |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa es su Link o su IconButton, cada uno con el área de su componente.
- Área táctil del Link y del IconButton: 24 × 24 px como mínimo cada uno (WCAG 2.5.8).
- El texto crece si aumenta el tamaño de letra del navegador, y la fila con él: el valor pasa a la línea siguiente.

## Reglas de la plataforma

- Un `<div>` (`DataList.Item`) agrupa el `<dt>` y sus `<dd>`: lo admite HTML dentro de un `<dl>`.
- **El Link lleva el término oculto a la vista**: `Cambiar<VisuallyHidden> dirección de entrega</VisuallyHidden>`. Su nombre accesible
  es «Cambiar dirección de entrega» y se distingue de los demás «Cambiar» de la lista.
- El Price, el Link y el IconButton se pintan con sus tokens: la fila no les da color ni tamaño.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila es texto, sin rol en su `<div>`; dentro, el `<dt>` (term) y el `<dd>` (definition) nativos. La acción va en otro `<dd>`, con el rol de su componente (enlace o botón).
- Tab va al Link o al IconButton de la fila; Intro activa el Link, e Intro o Espacio el IconButton.

## Código

> **Ejemplos de referencia, sin compilar.**

### Chakra UI · Componente

```tsx
export function DsDescriptionListItem({ term, value, amount, valueType = 'text', action = 'none', linkLabel, actionIcon, actionLabel, emphasized = false, negative = false,
  size = 'md', valueAlign = 'start', onActionPress, ...rest }: DsDescriptionListItemProps) {
  const peso = emphasized ? 'var(--description-list-item-emphasized-font-weight)' : 'var(--description-list-item-font-weight)'
  return (
    <DataList.Item py={`var(--description-list-item-size-${size}-padding-vertical)`} columnGap="var(--description-list-item-column-gap)" {...rest}>
      <DataList.ItemLabel fontWeight={peso} color={emphasized ? 'var(--description-list-item-emphasized-text-default)' : 'var(--description-list-item-term-text-default)'}>{term}</DataList.ItemLabel>
      <DataList.ItemValue fontWeight={peso} textAlign={valueAlign} color="var(--description-list-item-value-text-default)">
        {valueType === 'price' ? <><DsPrice value={amount!} negative={negative} size={emphasized ? 'md' : 'sm'} />{value && ` ${value}`}</> : value}
      </DataList.ItemValue>
      {action === 'link' && <dd><DsLink size="md" onClick={onActionPress}>{linkLabel}<VisuallyHidden> {term.toLowerCase()}</VisuallyHidden></DsLink></dd>}
      {action === 'icon-button' && <dd><DsIconButton variant="tertiary-neutral" size="sm" icon={actionIcon!} aria-label={actionLabel!} onClick={onActionPress} /></dd>}
    </DataList.Item>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión |
