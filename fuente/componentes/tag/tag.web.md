---
# Actualizado 12/12/2026. Lo propio de web; el contrato común está en tag.contrato.json y la guía en tag.guia.md.
component: tag
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 12/12/2026
    base: DsTag de @coppel/dsdd/componentes, sobre Tag de Chakra UI v3 con asChild (<button> nativo) y la receta dsddTag
---

# Tag · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTag` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `Tag.Root` (que renderiza como `<button>`) |
| `data.icon` | `icon` (ReactNode; `Tag.StartElement` antes de la etiqueta, con `aria-hidden`) |
| `data.swatch` | `swatch` (string CSS de color; círculo en `Tag.StartElement` con `aria-hidden`) |
| `data.swatchImage` | `swatchImage` (URL; mismo círculo con `background-image`, decorativo; mientras carga muestra `tag.swatch.placeholder`) |
| `data.label` | `label` (string; `Tag.Label`) |
| `data.count` | `count` (number; aparece inline en `Tag.Label` entre paréntesis: «Rojo (35)») |
| `bindings.selected` | `selected` (modo controlado) · `defaultSelected` (modo no controlado) |
| `config.size` | `size` (receta dsddTag: `'sm'`, `'md'`; por defecto `'md'`) |
| `config.removable` | `removable`: activa la X (`Tag.EndElement` con `aria-hidden`) y el `aria-label` automático; desactiva `selected` y `onSelectedChange` |
| `state.disabled` | `disabled` del `<button>` |
| `accessibility.label` | `aria-label`: sobrescribe el `aria-label` automático (en removable, el autogenerado es `removeLabel + label`) |
| `accessibility.removeLabel` | `removeLabel` (string; por defecto `'Quitar'`): se antepone al `label` para formar el `aria-label` del tag eliminable |
| `events.onSelectedChange` | `onSelectedChange(selected: boolean)` |
| `events.onRemove` | `onRemove()` · también se dispara con `Delete` o `Backspace` cuando el tag tiene el foco |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultSelected` | `boolean` | `false` | Modo no controlado: el componente gestiona el estado interno. |

## Área táctil y texto

- **Área de pulsación:** el Tag entero, con 24 × 24 px como mínimo WCAG 2.5.8. Los dos tamaños (`sm`: `tag.size.sm.height`; `md`: `tag.size.md.height`) superan ese mínimo.
- La X de un Tag con `removable` no tiene área propia: está dentro del `<button>`.
- La etiqueta va en una línea y el Tag crece a lo ancho. Si el texto aumenta con el zoom del navegador, el Tag crece con él.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `tag.*`; nunca un color suelto en el componente. El color de `data.swatch` y la imagen de `data.swatchImage` son lo único que llega como dato.
- La muestra con imagen es un `<span>` con la imagen de fondo, no un `<img>`: mientras carga, o si la URL falla, se ve su `background-color`, `tag.swatch.placeholder`, y nunca el icono de imagen rota del navegador.
- Con `disabled`, la receta aplica a las dos muestras la opacidad `tag.swatch.disabled-opacity` mediante selector de ancestro `[data-dsdd-tag]:disabled &`.
- Los estados hover y active usan `:not(:disabled)` para no solaparse con el estado deshabilitado.
- El foco visible es un contorno del grosor `tag.focus-ring.width`, separado `tag.focus-ring.offset`, solo con `:focus-visible`.
- Varios Tags van en un `Wrap` (o `Flex` con `flexWrap`) con `gap` igual a `tag.group-gap`.
- Un grupo de Tags que se marcan lleva una etiqueta de grupo con `role="group"` y `aria-labelledby`.
- **Tag.Root usa `asChild`** porque `Tag.Root` de Chakra es un `<div>` sin zag. `asChild` permite renderizar un `<button>` nativo que trae teclado (`Space`, `Enter`), foco y `aria-pressed` sin necesidad de reimplementarlos.
- `swatch` y `swatchImage` se excluyen mutuamente: si llegan las dos, solo se pinta `swatch`. El icono (`icon`) queda excluido cuando se pinta cualquiera de las dos muestras o cuando el tag está seleccionado (la marca lo sustituye).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `button`

**Interacción con teclado**

- Tab llega a cada Tag; Shift+Tab, al anterior.
- Espacio o Intro marcan y desmarcan un Tag que se marca (`aria-pressed`).
- Intro, Espacio, Suprimir o Retroceso quitan un Tag con `removable`. Al quitarlo, el foco debe pasar al Tag siguiente o al anterior si era el último: **este movimiento de foco es responsabilidad del componente padre**, ya que `DsTag` es un elemento atómico que no conoce su posición en la lista.

**Lector de pantalla**

- Un Tag que se marca se anuncia como botón de alternar: «Rojo 35, botón de alternar, seleccionado».
- Uno con `removable` se anuncia por su `aria-label`: «Quitar Plateado, botón».
- La marca, el icono, las dos muestras y la X llevan `aria-hidden`: la etiqueta ya lo dice.
- Si se proporciona `accessibility.label` junto a `removable`, ese valor sobrescribe el `aria-label` autogenerado.

**Atributos ARIA**

- `aria-pressed` en el `<button>` de un Tag que se marca.
- `aria-label` en el de uno que se quita (autogenerado o por `accessibility.label`).

## Código

### Proveedor

```
import { DsProvider } from '@coppel/dsdd/componentes'

export function Providers({ children }) {
  return <DsProvider>{children}</DsProvider>
}
```

### Uso

```
import { DsTag } from '@coppel/dsdd/componentes'
import { Wrap } from '@chakra-ui/react'

<Wrap gap="var(--tag-group-gap)" role="group" aria-labelledby="titulo-color">
  {colores.map((c) => (
    <DsTag key={c.id} label={c.nombre} swatch={c.hex} count={c.total}
      selected={elegidos.includes(c.id)} onSelectedChange={(v) => marcar(c.id, v)}
      data-testid={'filter-color-' + c.id} />
  ))}
</Wrap>

<DsTag label="Floral" swatchImage={estampados.floral.url} count={12}
  selected={floral} onSelectedChange={setFloral} />

<DsTag label="Últimos 30 días" removable onRemove={() => quitar('periodo')} />
```

### Tamaños

```
<DsTag size="sm" label="Pequeño" />
<DsTag size="md" label="Mediano" />
```

### Con icono

```
// Los iconos llegan como ReactNode (CDS-T16 pendiente)
import { MiIcono } from './iconos'

<DsTag label="Oferta" icon={<MiIcono />} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Tag (Chips) de producción, con la API del contrato |
| 0.2.0 | 15/11/2026 | Beta | La muestra admite también una imagen (`data.swatchImage`), decorativa, con su relleno de espera; las dos muestras se atenúan deshabilitadas |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 12/12/2026 | Beta | El componente React del paquete, `DsTag` de `@coppel/dsdd/componentes` (CDS-T116 F5): receta dsddTag con 5 slots, `Tag.Root asChild` sobre `<button>` con `aria-pressed`, modo controlado y no controlado, `Suprimir`/`Retroceso` para eliminables, y el movimiento de foco tras eliminar como responsabilidad del padre |
| 0.4.1 | 13/12/2026 | Beta | El SegmentedButton en la frontera de la Definición de la guía, contrato 0.3.3 (CDS-T126). Sin cambios en esta plataforma |
