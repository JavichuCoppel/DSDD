---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en select.contrato.json y la guía en select.guia.md.
component: select
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsSelect de @coppel/dsdd/componentes, sobre Select de Chakra UI v3 (combobox de solo selección) con receta propia del DS
---

# Select · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSelect` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `Select.Trigger` |
| `data.label` | `Select.Label` |
| `data.placeholder` | `placeholder` de `Select.ValueText` |
| `data.helperText` | `Field.HelperText` |
| `data.errorText` | `Field.ErrorText`, con el icono de error delante |
| `bindings.value` | `value` de `Select.Root`, que es una lista de un elemento: el DS entrega y recibe un texto |
| `bindings.open` | `open` de `Select.Root` |
| `config.size` | `size` (receta del DS) |
| `config.required` | `required` en `Field.Root`, con `Field.RequiredIndicator` |
| `state.invalid` | `invalid` en `Field.Root` |
| `state.readOnly` | `readOnly` en `DsSelect` (Chakra no lo soporta de forma nativa; el DS lo bloquea con guardas en `onValueChange` y `onOpenChange`, y añade `data-readonly` en `Field.Root` para los tokens de color) |
| `state.disabled` | `disabled` en `Select.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange`, que recibe `{ value }`: el DS entrega `value[0]` |
| `events.onOpenChange` | `onOpenChange`, que recibe `{ open }` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | Lo que envía el formulario HTML, con `Select.HiddenSelect`. Compose y SwiftUI no envían formularios. |

## Variantes

Sin variantes: la receta del DS pinta los tres tamaños con `select.size.*`, y las opciones con `select-option.size.*`.

## Estados

`:hover` y los atributos `data-focus`, `data-state="open"`, `data-invalid`, `data-readonly` y `data-disabled` de Chakra cambian los tokens `select.box.*`. El chevron gira con `data-state="open"`.

## Área táctil y texto

- **Área de pulsación:** toda la caja (`Select.Trigger`, del alto de `select.size.<tamaño>.height`) y cada opción de la lista (del alto de `select-option.size.<tamaño>.height`), siempre por encima de 24 × 24 px.
- El texto de la caja no baja de `font-size.body.lg` en `md` y `lg`. `sm` es solo para escritorio.

## Temas

Los colores salen de los tokens `select.*` y `select-option.*`, que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- La lista va en `Select.Positioner` dentro de un `Portal`, con `select.list.layer`, para que no la recorte un contenedor con `overflow`.
- La lista mide el ancho de la caja y enseña hasta seis opciones; desde ahí, `overflow-y: auto`.
- Si no cabe debajo, se abre encima: el posicionador de Chakra lo hace solo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `combobox` de solo selección, con `listbox` y `option` (patrón de WAI-ARIA)

**Interacción con teclado**

- Intro, Espacio o flecha abajo abren la lista; las flechas recorren las opciones; Intro elige y cierra; Escape cierra; Tab sale.
- Una letra salta a la primera opción que empieza por ella.

**Lector de pantalla**

- Lee la etiqueta, «obligatorio» si lo es, la opción elegida, si está abierto o cerrado, y la ayuda o el error, por `aria-describedby`.
- El foco se queda en la caja; la opción activa se anuncia con `aria-activedescendant`.

## Código

### Básico

```
import { DsSelect } from '@coppel/dsdd/componentes'

const [estado, setEstado] = useState('')

<DsSelect
  label="Estado de entrega"
  placeholder="Elige un estado"
  value={estado}
  onValueChange={setEstado}
  data-testid="checkout-delivery-state"
>
  <DsSelect.Option value="nl" label="Nuevo León" />
  <DsSelect.Option value="jal" label="Jalisco" />
  <DsSelect.Option value="cdmx" label="Ciudad de México" disabled />
</DsSelect>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `Select` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 17/11/2026 | Beta | Sin cambios en esta plataforma: el SelectOption de iOS pasa a not-applicable |
| 0.2.2 | 13/12/2026 | Beta | El SegmentedButton en la Definición y en la regla del número de opciones de la guía, contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
| 0.3.0 | 14/12/2026 | Beta | Componente React `DsSelect` implementado (CDS-T116 F5, T3): `DsSelect.Option` como hijo, `createListCollection` del contrato, Portal con herencia de tema, `readOnly` bloqueado con guardas, validación en `focusout` con `relatedTarget` |
