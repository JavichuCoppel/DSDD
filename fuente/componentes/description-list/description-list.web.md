---
# BORRADOR (20/11/2026). Lo propio de web; el contrato común está en description-list.contrato.json y la guía en description-list.guia.md.
component: description-list
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: DataList de Chakra UI v3 (un dl nativo), con los colores, la tipografía y el relleno de los tokens del DS
---

# DescriptionList · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `DataList.Root` |
| `data.title` | Un encabezado del nivel que toque en la página, con `id`, y `aria-labelledby` en `DataList.Root` |
| `config.size` | Prop `size` del componente del DS (`sm`, `md`), que da el relleno de `description-list-item.size.<tamaño>.padding-vertical` a cada `DataList.Item` |
| `config.orientation` | Prop `orientation` de `DataList.Root` (`horizontal`, `vertical`) |
| `config.valueAlign` | Prop `valueAlign` del componente del DS: con `end`, `textAlign="end"` en cada `DataList.ItemValue` (por confirmar en la receta) |
| `config.divider` | Prop `divider` del componente del DS: el borde inferior de cada `DataList.Item` salvo el último, con los tokens del Divider subtle (`divider.subtle.border.default`, `divider.border-width`) |

## Solo en esta plataforma

- **El `dl` es nativo**: `DataList.Root` es un `<dl>`, cada `DataList.Item` un `<div>` que agrupa su `<dt>` y sus `<dd>` (lo admite HTML), `DataList.ItemLabel` el `<dt>` y `DataList.ItemValue` el `<dd>`. No se le añade `role`: un `role="list"` encima del `dl` le quitaría su semántica.
- **El separador es el Divider pintado como borde**: un `<hr>` no puede ir dentro de un `<dl>`, así que cada `DataList.Item` salvo el último lleva debajo un borde con los tokens del Divider subtle, sin tokens propios (regla 31).
- En horizontal, cada fila es una rejilla de dos columnas iguales y, si lleva acción, una tercera del ancho de la acción. Por debajo del ancho de dos columnas legibles, la lista pasa sola a vertical (por confirmar el punto de corte con desarrollo).

## Reglas de la plataforma

- `DataList` de Chakra UI v3, sin su `variant` (`subtle`, `bold`): el color del término y del valor sale de `description-list-item.term.text` y `description-list-item.value.text`.
- El título no es parte del `dl`: va antes, como encabezado, y el `dl` lo cita con `aria-labelledby`.
- Las filas se pintan en el orden de los datos; `valueAlign` cambia la alineación, no el orden del DOM.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el del `<dl>` nativo, sin `role` añadido.
- El `<dl>` se expone como lista sin `role` añadido; cada término es su `<dt>` (rol term) y cada valor, su `<dd>` (rol definition), y el `<div>` de la fila no lleva rol.
- Con `data.title`, la lista se nombra por su encabezado (`aria-labelledby`).
- Tab no se detiene en la lista: va de un Link o IconButton de las filas al siguiente.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`description-list-item.term.text.default` → `var(--description-list-item-term-text-default)`).

### Chakra UI · Uso

```tsx
<DsDescriptionList title="Resumen de compra" size="sm" valueAlign="end" data-testid="checkout-summary">
  <DsDescriptionListItem term="Subtotal" valueType="price" amount={5300} />
  <DsDescriptionListItem term="Descuento" valueType="price" amount={500} negative />
  <DsDescriptionListItem term="Envío" value="Gratis" />
  <DsDescriptionListItem term="Total" valueType="price" amount={4800} emphasized />
</DsDescriptionList>
```

### Chakra UI · Componente

```tsx
export function DsDescriptionList({ title, size = 'md', orientation = 'horizontal', valueAlign = 'start', divider = true, children, ...rest }: DsDescriptionListProps) {
  const id = useId()
  const filas = Children.toArray(children)
  return (
    <Stack gap="var(--description-list-gap)">
      {title && <Heading as="h3" id={id} fontSize="var(--description-list-title-font-size)" fontWeight="var(--description-list-title-font-weight)" color="var(--description-list-title-text-default)">{title}</Heading>}
      <DataList.Root orientation={orientation} aria-labelledby={title ? id : undefined} {...rest}>
        {filas.map((fila, i) => cloneElement(fila as ReactElement, {
          key: i, size, orientation, valueAlign,
          // El Divider subtle, como borde: un <hr> no puede ir dentro de un <dl>
          borderBottom: divider && i < filas.length - 1 ? 'var(--divider-border-width) solid var(--divider-subtle-border-default)' : undefined,
        }))}
      </DataList.Root>
    </Stack>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario de la «Table» de las apps de producción y la tabla de especificaciones de Coppel.com |
