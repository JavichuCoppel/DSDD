---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en search-field.contrato.json y la guía en search-field.guia.md.
component: search-field
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Field de Chakra UI v3 (Field.Root y Field.Label) con InputGroup e Input type="search", dentro de un form role="search", envuelto en DsSearchField con una receta propia del DS
---

# SearchField · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el `input` |
| `data.label` | `Field.Label`; con `labelHidden`, dentro de `VisuallyHidden` |
| `data.placeholder` | `placeholder` |
| `data.submitText` | Texto del `button type="submit"` del DS |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS) |
| `config.labelHidden` | Propiedad `labelHidden` del DS, que envuelve la etiqueta en `VisuallyHidden` |
| `config.showSubmitButton` | Propiedad `showSubmitButton` del DS, que pinta el botón en `endElement` |
| `state.disabled` | `disabled` en `Field.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `accessibility.clearLabel` | `aria-label` del botón de borrar |
| `events.onValueChange` | `onChange`, que recibe el evento: el DS entrega `e.target.value` |
| `events.onSubmit` | `onSubmit` del `form`, con el texto sin espacios a los lados (por confirmar) |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | `q` | El parámetro que envía el formulario en la URL de resultados. Compose y SwiftUI no envían formularios. |
| `action` | `string` | — | La URL de resultados, si la búsqueda navega sin JavaScript. |

## Estados

`:hover`, `:focus-within` y `data-disabled` cambian los tokens `search-field.box.*`. El foco se pinta en la caja con `:focus-within`, de modo que pulsar el botón de borrar no lo quita del campo. Se quita la cruz propia del navegador (`::-webkit-search-cancel-button`): el botón de borrar es el del DS.

## Área táctil y texto

- **Área de pulsación:** toda la caja pone el foco en el `input`.
- El botón de borrar tiene un área de 24 × 24 px como mínimo, el de WCAG 2.5.8; el sombreado mide `search-field.size.<tamaño>.action`.
- El botón de buscar es un Button primary de la talla de la caja: ocupa su alto, `search-field.size.<tamaño>.height`, tapando el borde en su tramo, y su área no baja de 24 × 24 px.
- El texto escrito no baja de `font-size.body.lg` en `md` y `lg`: por debajo, Safari de iOS amplía la página al enfocar. `sm` es solo para escritorio.
- Con la letra del navegador ampliada, la caja crece en alto y el texto del botón de buscar no se corta.

## Temas

Los colores salen de los tokens `search-field.*`, que cambian con el tema (Coppel Light y Coppel Dark). Nada de colores sueltos en la receta.

## Reglas de la plataforma

- El DS pinta un `form` con `role="search"` y `aria-label` igual a `data.label`: es el punto de referencia de búsqueda de la página. Si hay dos buscadores en la misma página, cada `data.label` es distinto.
- `input type="search"` con `enterKeyHint="search"`, para que el teclado del móvil diga «Buscar».
- Escape vacía el campo y emite `onValueChange` con «»; si ya está vacío, no hace nada.
- Intro con el texto vacío no envía: el DS cancela el `submit`.
- Las sugerencias no son parte de este componente: con una lista enganchada, el `input` pasa a `role="combobox"` con `aria-expanded` y `aria-controls`, y eso lo pone la lista (por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `searchbox` (el de `input type="search"`), dentro de un `form` con `role="search"`

**Interacción con teclado**

- Tab llega al campo y, después, al botón de borrar y al de buscar.
- Intro busca; Escape vacía el campo.
- Intro o Espacio activan los botones.

**Lector de pantalla**

- Lee «Buscar productos, campo de búsqueda» y el valor, también con la etiqueta oculta.
- El punto de referencia «búsqueda» lleva al campo desde la lista de regiones de la página.

**Atributos ARIA**

- `aria-label` en el `form` y en el botón de borrar, y `aria-describedby` hacia el texto de `accessibility.hint` si lo hay.

## Código

### Básico

```
import { DsSearchField } from '@coppel/dsdd'

const [q, setQ] = useState('')

<DsSearchField
  label="Buscar productos"
  placeholder="Busca tus productos"
  value={q}
  onChange={(e) => setQ(e.target.value)}
  onSubmit={(texto) => router.push(`/buscar?q=${encodeURIComponent(texto)}`)}
  data-testid="header-search"
/>
```

### Con botón de buscar

```
<DsSearchField
  label="Buscar productos"
  placeholder="Busca tus productos"
  size="lg"
  showSubmitButton
  value={q}
  onChange={(e) => setQ(e.target.value)}
  onSubmit={buscar}
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.InputSearch` y `Search-v2` de producción; la lista de sugerencias pasa a otro componente |
| 0.2.0 | 16/11/2026 | Beta | El botón de buscar es un Button primary encajado (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
