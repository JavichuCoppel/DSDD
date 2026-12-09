---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en radio-group.contrato.json y la guía en radio-group.guia.md.
component: radio-group
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: RadioGroup de Chakra UI v3 (RadioGroup.Root, RadioGroup.Label y RadioGroup.Item), con una receta propia del DS
---

# RadioGroup · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Root` |
| `data.label` | `RadioGroup.Label` |
| `data.helperText` | Texto debajo de las opciones, enlazado con `aria-describedby` (por confirmar) |
| `data.errorText` | Texto debajo de las opciones, enlazado con `aria-describedby` (por confirmar) |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS), que se aplica a todos los `RadioGroup.Item` |
| `config.orientation` | `orientation` |
| `config.labelHidden` | `RadioGroup.Label` con la clase de solo lectores de pantalla |
| `config.required` | `required` (por confirmar) |
| `state.invalid` | `invalid` (por confirmar) |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange`, que recibe `{ value }` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` | `string` | — | El nombre del campo que envía el formulario HTML. Compose y SwiftUI no envían formularios. |

## Área táctil y texto

- **Área de pulsación:** cada opción, la fila entera de su `RadioGroup.Item`, con 24 × 24 px como mínimo, el de WCAG 2.5.8. El control no crece.
- La leyenda, las etiquetas y los textos crecen hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `radio-group.*` y `radio.*`; nunca un color suelto.
- La separación entre opciones es `radio-group.gap.vertical` o `radio-group.gap.horizontal`, según `orientation`.
- Un `RadioGroup.Item` siempre va dentro de un `RadioGroup.Root`: Chakra no lo permite fuera.
- El valor de cada opción es el `value` de su `RadioGroup.Item`, y el del grupo, el `value` de `RadioGroup.Root`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`

**Interacción con teclado**

- Tab entra en el grupo por la opción marcada, o por la primera si no hay ninguna. Tab sale del grupo.
- Flechas arriba y abajo, o izquierda y derecha, para pasar a la opción siguiente o anterior y elegirla. Saltan las deshabilitadas.
- Espacio elige la opción con foco si no está marcada.

**Lector de pantalla**

- Se anuncia como grupo de radios con su leyenda, y cada opción con su posición («2 de 3») y su estado.
- El texto de ayuda y el de error se leen con el grupo, por `aria-describedby`.

**Atributos ARIA**

- `role="radiogroup"` y `aria-labelledby` hacia la leyenda (los pone Chakra).
- `aria-orientation` según `orientation`.
- `aria-invalid` y `aria-describedby` con `state.invalid`.

## Código

### Básico

```
import { RadioGroup } from '@chakra-ui/react'

const [value, setValue] = useState(null)

<RadioGroup.Root value={value} onValueChange={(e) => setValue(e.value)} data-testid="checkout-delivery">
  <RadioGroup.Label>Forma de entrega</RadioGroup.Label>
  <RadioGroup.Item value="home">…</RadioGroup.Item>
  <RadioGroup.Item value="store">…</RadioGroup.Item>
</RadioGroup.Root>
```

### Orientación y tamaño

```
<RadioGroup.Root orientation="horizontal" size="sm">…</RadioGroup.Root>
```

### Estados

```
<RadioGroup.Root invalid required>…</RadioGroup.Root>
<RadioGroup.Root disabled>…</RadioGroup.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioGroup v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
