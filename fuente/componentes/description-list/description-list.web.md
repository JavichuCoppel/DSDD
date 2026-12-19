---
# IMPLEMENTADO (19/12/2026). Lo propio de web; el contrato común está en description-list.contrato.json y la guía en description-list.guia.md.
component: description-list
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 19/12/2026
    base: DsDescriptionList de @coppel/dsdd/componentes, sobre el DataList de Chakra UI v3 (un dl nativo) con una receta propia del DS, y DsDivider como separador
---

# DescriptionList · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsDescriptionList` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en el `dl` |
| `data.title` | `title`: un encabezado (`h3` por defecto, `titleAs` lo cambia) con `id`, y `aria-labelledby` en el `dl`. Vacío, ni encabezado ni `aria-labelledby` |
| `config.size` | `size` (receta del DS: `sm`, `md`): el relleno `description-list-item.size.<tamaño>.padding-vertical` de todas sus filas |
| `config.orientation` | `orientation` (`horizontal`, `vertical`), que pasa a `DataList.Root` y a todas sus filas |
| `config.valueAlign` | `valueAlign` (`start`, `end`): con `end`, el valor (también el `DsPrice`) al final de su columna. Solo en horizontal |
| `config.divider` | `divider` (`true` por defecto): un `DsDivider` subtle al pie de cada fila salvo la última |
| Las filas | `DsDescriptionList.Item`, como hijos directos (ver `description-list-item.web.md`) |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `titleAs` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p'` | `'h3'` | El nivel del encabezado depende de la página en que va la lista, y el contrato no lo tiene: quien la usa pone el que toque (`p` si no debe entrar en el índice de encabezados). |

- **El `dl` es nativo**: `DataList.Root` es un `<dl>`, cada `DataList.Item` un `<div>` que agrupa su `<dt>` y sus `<dd>` (lo admite HTML), `DataList.ItemLabel` el `<dt>` y `DataList.ItemValue` el `<dd>`. No se le añade `role`: un `role="list"` encima del `dl` le quitaría su semántica.
- **El separador ES un `DsDivider`** subtle, horizontal y sin sangría (regla 31), sin tokens propios. Un separador no puede ser hijo de un `<dl>` ni del `<div>` de la fila, así que va dentro del último `<dd>` de cada fila salvo la última, colocado en el borde inferior de la fila (`position: absolute` sobre la fila) y con `aria-hidden="true"`: la línea es decorativa, y la separación ya la dicen el término y el valor.
- En horizontal, cada fila es una rejilla de dos columnas iguales y, si lleva acción, una tercera del ancho de la acción.
- **No pasa sola a vertical en una pantalla estrecha** (antes, «por confirmar el punto de corte»): `orientation` es una decisión del contrato, y una lista que cambiara de forma por su cuenta contradiría lo que quien la usa eligió. En una pantalla estrecha, quien la usa pasa `orientation="vertical"`; el valor, mientras tanto, crece hacia abajo y no se corta.
- **Las restricciones del contrato, en la consola:** con `orientation="vertical"` y `valueAlign`, avisa y deja el valor al principio; un título de más de cinco palabras (`maxWords`), también.

## Reglas de la plataforma

- `DataList` de Chakra UI v3, sin su receta ni su `variant` (`subtle`, `bold`): el sistema parte de `defaultBaseConfig` y la receta del DS (`dsddDescriptionList`) pinta la lista y sus filas. El color del término y del valor sale de `description-list-item.term.text` y `description-list-item.value.text`.
- El título no es parte del `dl`: va antes, como encabezado, y el `dl` lo cita con `aria-labelledby`.
- Las filas se pintan en el orden de los datos; `valueAlign` cambia la alineación, no el orden del DOM.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el del `<dl>` nativo, sin `role` añadido.
- El `<dl>` se expone como lista sin `role` añadido; cada término es su `<dt>` (rol term) y cada valor, su `<dd>` (rol definition), y el `<div>` de la fila no lleva rol.
- Con `data.title`, la lista se nombra por su encabezado (`aria-labelledby`).
- Tab no se detiene en la lista: va de un Link o IconButton de las filas al siguiente.

## Código

### Uso

```tsx
import { DsDescriptionList } from '@coppel/dsdd/componentes'

<DsDescriptionList title="Resumen de compra" size="sm" valueAlign="end" divider={false} data-testid="checkout-summary">
  <DsDescriptionList.Item term="Subtotal" valueType="price" amount={5300} />
  <DsDescriptionList.Item term="Descuento" valueType="price" amount={500} negative />
  <DsDescriptionList.Item term="Envío" value="Gratis" />
  <DsDescriptionList.Item term="Total" valueType="price" amount={4800} emphasized />
</DsDescriptionList>
```

### Datos de entrega, en vertical

```tsx
import { DsDescriptionList } from '@coppel/dsdd/componentes'

<DsDescriptionList title="Datos de entrega" titleAs="h2" orientation="vertical" data-testid="order-delivery">
  <DsDescriptionList.Item term="Dirección de entrega" value="Av. Constitución 2050, Col. Centro, Monterrey, N. L."
    action="link" linkLabel="Cambiar" linkHref="/mi-cuenta/direcciones" />
  <DsDescriptionList.Item term="Fecha de entrega" value="17 de agosto de 2026" />
</DsDescriptionList>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario de la «Table» de las apps de producción y la tabla de especificaciones de Coppel.com |
| 0.2.0 | 19/12/2026 | Beta | El componente React del paquete, `DsDescriptionList` de `@coppel/dsdd/componentes` con sus filas `DsDescriptionList.Item` (CDS-T116 F5): el `dl` nativo nombrado por su título, el separador como `DsDivider` dentro del último `dd`, `titleAs` solo en web y sin paso automático a vertical |
