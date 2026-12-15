---
# Lo propio de web; el contrato común está en radio-group.contrato.json y la guía en radio-group.guia.md.
component: radio-group
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.2
    updated: 15/12/2026
    base: DsRadioGroup de @coppel/dsdd/componentes, sobre RadioGroup de Chakra UI v3 (RadioGroup.Root, RadioGroup.Label, RadioGroup.Item, RadioGroup.ItemHiddenInput, RadioGroup.ItemContext, RadioGroup.ItemText), con la receta del DS y DsRadioGroup.Radio como parte hijo
---

# RadioGroup · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsRadioGroup` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Root` |
| `data.label` | `RadioGroup.Label` (leyenda del grupo; con `config.labelHidden`, en `VisuallyHidden`) |
| `data.helperText` | `<span>` con `id` enlazado en `aria-describedby` del Root; solo visible si no hay error |
| `data.errorText` | `<span data-dsdd-radio-error>` con `id` enlazado en `aria-describedby` del Root; solo visible con error |
| `bindings.value` | `value` en modo controlado; `defaultValue` para modo no controlado |
| `config.size` | `size` (receta del DS vía `useSlotRecipe`), heredado en contexto por cada DsRadioGroup.Radio |
| `config.orientation` | `orientation` en `RadioGroup.Root` y en la receta del DS para el flex del contenedor |
| `config.labelHidden` | `VisuallyHidden` alrededor de `RadioGroup.Label` |
| `config.required` | `required` en `RadioGroup.Root`; Zag lo propaga a cada input oculto |
| `state.invalid` | `invalid` en `RadioGroup.Root`; Zag lo propaga en `itemState.invalid` a cada item |
| `state.disabled` | `disabled` en `RadioGroup.Root`; Zag lo propaga en `itemState.disabled` a cada item |
| `accessibility.label` | `aria-label` en `RadioGroup.Root`; complementa a `aria-labelledby` que apunta a la leyenda |
| `accessibility.hint` | `hint` → `<span hidden id>` enlazado en `aria-describedby` del Root |
| `events.onValueChange` | `onValueChange` recibe `details.value` (string del radio elegido); no se emite si el valor ya está seleccionado ni si el grupo está deshabilitado |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `defaultValue` | `string` | — | Valor inicial para el modo no controlado. Compose y SwiftUI no tienen este patrón. |
| `name` | `string` | — | Nombre del grupo en el formulario HTML nativo. Compose y SwiftUI no envían formularios. |
| `children` | `ReactNode` | — | Los radios del grupo, como `DsRadioGroup.Radio`. Solo en React. |

## Área táctil y texto

- **Área de pulsación:** cada opción es una fila entera (`RadioGroup.Item` como `<label>`), con 24 × 24 px como mínimo (WCAG 2.5.8). El control visual no crece; el halo se expande mediante `box-shadow`.
- La leyenda, las etiquetas y los textos de ayuda crecen hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `radio-group.*` y `radio.*`; nunca un color suelto.
- La separación entre opciones es `radio-group.gap.vertical` (orientación vertical) o `radio-group.gap.horizontal` (horizontal).
- El estado `invalid` en el grupo aplica `itemState.invalid = true` a todas las opciones vía el contexto de Zag.
- Cuando `disabled = true` y también hay `invalid`, el estado `disabled` suprime el visual de error (`:not([data-disabled])` en la receta).
- La validación al enviar se activa automáticamente: el evento nativo `invalid` del input oculto (cuando el formulario se envía con el grupo vacío y `required`) pone el estado interno `intentado`, lo que activa el error si no se ha elegido ninguna opción.
- `accessibility.label` como `aria-label` en el Root convive con el `aria-labelledby` que añade Zag apuntando a la leyenda. Según el estándar ARIA, `aria-labelledby` tiene precedencia; `aria-label` actúa como valor alternativo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup` (lo pone Zag en el Root)

**Interacción con teclado (Zag gestiona el tabindex itinerante)**

- Tab entra por la opción marcada, o por la primera si no hay ninguna. Tab sale del grupo en un único paso.
- Flechas arriba/izquierda y abajo/derecha pasan de una opción a la siguiente o anterior y la eligen. Saltan las opciones deshabilitadas.
- Espacio elige la opción con foco si no estaba marcada (el navegador no la desmarca).

**Lector de pantalla**

- Se anuncia como grupo de radios con su leyenda (`aria-labelledby` hacia `RadioGroup.Label`).
- Cada opción se anuncia con su posición («2 de 3»), su estado (marcado o sin marcar) y su etiqueta.
- El texto de ayuda del grupo y el de error se leen al entrar en el grupo, por `aria-describedby` en el Root.
- El texto de ayuda de cada opción se lee al enfocarla, por `aria-describedby` en el input oculto. Se marca como `aria-hidden` en el DOM visible para que no forme parte del nombre de la opción.

**Atributos ARIA**

- `role="radiogroup"`, `aria-labelledby`, `aria-orientation`, `aria-required` y `aria-disabled` los pone Zag en el Root.
- `aria-invalid` y `aria-disabled` los pone Zag también en cada input oculto a partir de `itemState`.
- `aria-describedby` en el Root enlaza el helper, el error y la pista accesible (los que apliquen).

## Código

### Básico

```jsx
import { DsRadioGroup } from '@coppel/dsdd/componentes'

<DsRadioGroup
  label="Método de envío"
  defaultValue="estandar"
  onValueChange={(v) => console.log(v)}
  data-testid="checkout-delivery"
>
  <DsRadioGroup.Radio value="estandar" label="Estándar" helperText="Entrega en 3-5 días" />
  <DsRadioGroup.Radio value="express" label="Express" />
  <DsRadioGroup.Radio value="tienda" label="Recogida en tienda" disabled />
</DsRadioGroup>
```

### Modo controlado con error

```jsx
const [envio, setEnvio] = useState('')

<DsRadioGroup
  label="Método de envío"
  value={envio}
  onValueChange={setEnvio}
  invalid={enviado && !envio}
  errorText="Selecciona un método de envío"
  required
>
  <DsRadioGroup.Radio value="estandar" label="Estándar" />
  <DsRadioGroup.Radio value="express" label="Express" />
</DsRadioGroup>
```

### Orientación horizontal y tamaño pequeño

```jsx
<DsRadioGroup orientation="horizontal" size="sm" label="Urgencia">
  <DsRadioGroup.Radio value="normal" label="Normal" />
  <DsRadioGroup.Radio value="urgente" label="Urgente" />
</DsRadioGroup>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioGroup v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 12/12/2026 | Beta | Componente implementado (DsRadioGroup + DsRadioGroup.Radio); receta, historias y cobertura completas |
| 0.3.1 | 13/12/2026 | Beta | La frontera con el SegmentedButton en «Cuándo no usarlo» y el contrato 0.2.4 (CDS-T126). Sin cambios en esta plataforma |
| 0.3.2 | 15/12/2026 | Beta | La tabla y los ejemplos nombran el componente del paquete (`DsRadioGroup` de `@coppel/dsdd/componentes`) |
