---
# Implementado (12/12/2026). Lo propio de web; el contrato común está en checkbox-group.contrato.json y la guía en checkbox-group.guia.md.
component: checkbox-group
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 12/12/2026
    base: DsCheckboxGroup de @coppel/dsdd/componentes
---

# CheckboxGroup · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en el contenedor del grupo |
| `data.label` | `Fieldset.Legend` del `Fieldset.Root` que es el contenedor del grupo |
| `data.selectAllLabel` | La etiqueta del `Checkbox.Root` de la casilla madre |
| `data.helperText` | `<span>` debajo de las opciones, enlazado con `aria-describedby` al fieldset |
| `data.errorText` | `<span>` debajo de las opciones, enlazado con `aria-describedby` al fieldset; solo visible con `state.invalid` sin `state.disabled` |
| `bindings.value` | `value` de `CheckboxGroup`, un array de textos |
| `config.size` | `size` (receta del DS), que se aplica a todos los `Checkbox.Root` |
| `config.orientation` | Dirección del contenedor de las opciones (`Stack` en columna o en fila) |
| `config.labelHidden` | `Fieldset.Legend` con la clase de solo lectores de pantalla |
| `config.selectAll` | Un `Checkbox.Root` encima de las opciones, con `checked` calculado: `true`, `false` o `"indeterminate"` |
| `config.required` | `required` en `Fieldset.Root` |
| `state.invalid` | `invalid` en `Fieldset.Root` |
| `state.disabled` | `disabled` en `Fieldset.Root` y en `CheckboxGroup` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange`, que recibe el array nuevo |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | El nombre del campo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Área táctil y texto

- **Área de pulsación:** cada opción, la fila entera de su `Checkbox.Root`, con 24 × 24 px como mínimo, el de WCAG 2.5.8. La casilla no crece.
- La leyenda, las etiquetas y los textos crecen hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `checkbox-group.*` y `checkbox.*`; nunca un color suelto.
- La separación entre opciones es `checkbox-group.gap.vertical` o `checkbox-group.gap.horizontal`, según la orientación.
- El valor de cada opción es el `value` de su `Checkbox.Root`, y el del grupo, el array `value` de `CheckboxGroup`.
- La casilla madre no está en el array: su estado se calcula de él.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `group`

**Interacción con teclado**

- Tab pasa de una casilla a la siguiente, la madre incluida, y salta las deshabilitadas.
- Espacio marca o desmarca la casilla con foco. En la madre, marca o desmarca todas.

**Lector de pantalla**

- Se anuncia como grupo con su leyenda, por el `fieldset`, y cada casilla con su estado.
- La casilla madre a medias se anuncia como mixta (`aria-checked="mixed"`).
- El texto de ayuda y el de error se leen con el grupo, por `aria-describedby`.

**Atributos ARIA**

- `fieldset` y `legend`, o `role="group"` con `aria-labelledby` hacia la leyenda.
- `aria-checked="mixed"` en la casilla madre a medias (lo pone Chakra con `checked="indeterminate"`).
- `aria-invalid` y `aria-describedby` con `state.invalid`.

## Código

### Básico

```
import { DsCheckbox, DsCheckboxGroup } from '@coppel/dsdd/componentes'

const [value, setValue] = useState([])

<DsCheckboxGroup
  label="Días de entrega"
  value={value}
  onValueChange={setValue}
  helperText="Se entregará en los días marcados"
  errorText="Marca al menos un día para continuar"
  required
  data-testid="filters-weekdays"
>
  <DsCheckbox value="lunes" label="Lunes" />
  <DsCheckbox value="martes" label="Martes" />
  <DsCheckbox value="miercoles" label="Miércoles" />
</DsCheckboxGroup>
```

### Con casilla madre

```
<DsCheckboxGroup
  label="Días de entrega"
  value={value}
  onValueChange={setValue}
  selectAll
  selectAllLabel="Todos los días"
>
  <DsCheckbox value="lunes" label="Lunes" />
  <DsCheckbox value="martes" label="Martes" />
  <DsCheckbox value="miercoles" label="Miércoles" />
</DsCheckboxGroup>
```

### Estados

```
<DsCheckboxGroup invalid required label="…">…</DsCheckboxGroup>
<DsCheckboxGroup disabled label="…">…</DsCheckboxGroup>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde las demos de grupo del Checkbox v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 12/12/2026 | Beta | Implementado en React como DsCheckboxGroup de @coppel/dsdd/componentes; pieza, historia y cobertura completas |
