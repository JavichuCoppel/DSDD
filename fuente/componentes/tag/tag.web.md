---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en tag.contrato.json y la guía en tag.guia.md.
component: tag
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Tag de Chakra UI v3 con una receta propia del DS, pintado sobre un button nativo (asChild)
---

# Tag · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.icon` | `Tag.StartElement`, con el icono de la biblioteca del DSDD |
| `data.swatch` | `Tag.StartElement` con un círculo que pinta el color en `background` |
| `data.swatchImage` | `Tag.StartElement` con el mismo círculo, que pinta la imagen en `background-image` con `background-size: cover` |
| `data.label` | `Tag.Label` |
| `data.count` | Prop `count` de `DsTag`, que pinta el número entre paréntesis dentro de `Tag.Label` |
| `bindings.selected` | Prop `selected`, que cambia con `onSelectedChange`; en el `button`, `aria-pressed` |
| `config.size` | `size` de la receta del DS (`sm`, `md`) |
| `config.removable` | Prop `removable`: pinta la X en `Tag.EndElement`, con `aria-hidden`, y el `button` emite `onRemove` |
| `state.disabled` | `disabled` del `button` |
| `accessibility.label` | `aria-label` del `button` |
| `accessibility.removeLabel` | Prefijo del `aria-label` de un Tag con `removable` («Quitar Plateado») |
| `events.onSelectedChange` | `onClick` del `button`, con `!selected` |
| `events.onRemove` | `onClick` del `button` con `removable`, y `onKeyDown` con Suprimir o Retroceso |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `asChild` | `boolean` | `true` | El Tag de Chakra es un `span`; aquí pinta un `button`, para que se enfoque y se pulse. |

## Área táctil y texto

- **Área de pulsación:** el Tag entero, 24 × 24 px como mínimo (WCAG 2.5.8). Los dos tamaños lo superan, así que el área es la propia píldora.
- La X de un Tag con `removable` no tiene área propia: está dentro del `button`.
- La etiqueta va en una línea y el Tag crece a lo ancho. Si el texto aumenta con el zoom del navegador, el Tag crece con él.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `tag.*`; nunca un color suelto en el componente. El color de `data.swatch` y la imagen de `data.swatchImage` son lo único que llega como dato.
- La muestra con imagen es un `span` con la imagen de fondo, no un `img`: mientras carga, o si la URL falla, se ve su `background-color`, `tag.swatch.placeholder`, y nunca el icono de imagen rota del navegador.
- Con `disabled`, la receta pone a las dos muestras la opacidad `tag.swatch.disabled-opacity`.
- El foco visible es un contorno del grosor `tag.focus-ring.width`, separado `tag.focus-ring.offset`, solo con `:focus-visible`.
- Varios Tags van en un `Wrap` (o `Flex` con `flexWrap`) con `gap` igual a `tag.group-gap`.
- Un grupo de Tags que se marcan lleva una etiqueta de grupo, como el título «Color» del panel de filtros, con `role="group"` y `aria-labelledby`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button`

**Interacción con teclado**

- Tab llega a cada Tag; Shift+Tab, al anterior.
- Espacio o Intro marcan y desmarcan un Tag que se marca.
- Intro, Espacio, Suprimir o Retroceso quitan un Tag con `removable`. Al quitarlo, el foco pasa al Tag siguiente, o al anterior si era el último (por confirmar con Desarrollo).

**Lector de pantalla**

- Un Tag que se marca se anuncia como botón de alternar: «Negro, 35, botón de alternar, seleccionado».
- Uno con `removable` se anuncia por su `aria-label`: «Quitar Plateado, botón».
- La marca, el icono, las dos muestras y la X llevan `aria-hidden`: la etiqueta ya lo dice. La muestra con imagen no lleva `alt`, porque no es un `img`.

**Atributos ARIA**

- `aria-pressed` en el `button` de un Tag que se marca.
- `aria-label` en el de uno que se quita.

## Código

> **Ejemplos de referencia, sin compilar.** `ds-tag-muestra-imagen` lleva en la receta `background-size: cover`, `background-position: center` y `background-color` de `tag.swatch.placeholder`. La receta y el nombre del elemento que pinta `Tag.Root` con `asChild` están por confirmar.

### Uso

```
<Wrap gap="var(--tag-group-gap)" role="group" aria-labelledby="titulo-color">
  {colores.map((c) => (
    <DsTag key={c.id} label={c.nombre} swatch={c.hex} count={c.total}
      selected={elegidos.includes(c.id)} onSelectedChange={(v) => marcar(c.id, v)} data-testid={'filter-color-' + c.id} />
  ))}
</Wrap>

<DsTag label="Floral" swatchImage={estampados.floral.url} count={12} selected={floral} onSelectedChange={setFloral} />

<DsTag label="Últimos 30 días" removable onRemove={() => quitar('periodo')} />
```

### Componente

```
import { Tag } from '@chakra-ui/react'
// Iconos check y close de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE
import { IconCheck, IconClose } from './iconos'

export function DsTag({ label, icon: Icono, swatch, swatchImage, count, selected = false, size = 'md', removable = false,
  disabled = false, removeLabel = 'Quitar', onSelectedChange, onRemove, ...resto }) {
  const nombre = removable ? `${removeLabel} ${label}` : resto['aria-label']
  const pulsar = () => (removable ? onRemove?.() : onSelectedChange?.(!selected))
  const teclas = (e) => { if (removable && (e.key === 'Delete' || e.key === 'Backspace')) onRemove?.() }
  return (
    <Tag.Root asChild size={size} data-selected={selected || undefined} {...resto}>
      <button type="button" disabled={disabled} aria-pressed={removable ? undefined : selected}
        aria-label={nombre} onClick={pulsar} onKeyDown={teclas}>
        {selected && !removable && <Tag.StartElement><IconCheck aria-hidden /></Tag.StartElement>}
        {!selected && Icono && !swatch && !swatchImage && <Tag.StartElement><Icono aria-hidden /></Tag.StartElement>}
        {swatch && <Tag.StartElement><span className="ds-tag-muestra" style={{ background: swatch }} aria-hidden /></Tag.StartElement>}
        {swatchImage && !swatch && <Tag.StartElement><span className="ds-tag-muestra ds-tag-muestra-imagen" style={{ backgroundImage: `url(${JSON.stringify(swatchImage)})` }} aria-hidden /></Tag.StartElement>}
        <Tag.Label>{label}{count !== undefined && ` (${count})`}</Tag.Label>
        {removable && <Tag.EndElement><IconClose aria-hidden /></Tag.EndElement>}
      </button>
    </Tag.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Tag (Chips) de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | La muestra admite también una imagen (`data.swatchImage`), decorativa, con su relleno de espera; las dos muestras se atenúan deshabilitadas |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
