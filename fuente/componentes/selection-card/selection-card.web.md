---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en selection-card.contrato.json y la guía en selection-card.guia.md.
component: selection-card
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: RadioCard de Chakra UI v3 (RadioCard.Root, RadioCard.Label y RadioCard.Item), con una receta propia del DS
---

# SelectionCard · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `RadioCard.Root` |
| `data.label` | `RadioCard.Label` |
| `data.helperText` | Texto debajo de las tarjetas, enlazado con `aria-describedby` (por confirmar) |
| `data.errorText` | Texto debajo de las tarjetas, enlazado con `aria-describedby` (por confirmar) |
| `bindings.value` | `value` |
| `config.size` | `size` (receta del DS), que se aplica a todos los `RadioCard.Item` |
| `config.orientation` | `orientation`, con las tarjetas en una rejilla de columnas iguales en `horizontal` (por confirmar) |
| `config.layout` | `orientation` de cada `RadioCard.Item`: `horizontal` para `inline` y `vertical` para `stacked`, con `align` `start` o `center` (por confirmar) |
| `config.labelHidden` | `RadioCard.Label` con la clase de solo lectores de pantalla |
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

- **Área de pulsación:** cada tarjeta entera, con 24 × 24 px como mínimo, el de WCAG 2.5.8. La tarjeta ya es mayor por su relleno: su área es la que se ve.
- Entre dos tarjetas queda `selection-card.gap.<orientación>`: sus áreas no se pisan.
- La leyenda, los títulos y las descripciones crecen hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `selection-card.*` y `selection-card-option.*`; nunca un color suelto.
- La separación entre tarjetas es `selection-card.gap.vertical` o `selection-card.gap.horizontal`, según `orientation`. En fila, las tarjetas van en una rejilla de columnas del mismo ancho, que pasa a la línea siguiente cuando no caben.
- Un `RadioCard.Item` siempre va dentro de un `RadioCard.Root`: Chakra no lo permite fuera.
- El valor de cada tarjeta es el `value` de su `RadioCard.Item`, y el del grupo, el `value` de `RadioCard.Root`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`

**Interacción con teclado**

- Tab entra en el grupo por la tarjeta elegida, o por la primera si no hay ninguna. Tab sale del grupo.
- Flechas arriba y abajo, o izquierda y derecha, para pasar a la tarjeta siguiente o anterior y elegirla. Saltan las deshabilitadas.
- Espacio elige la tarjeta con foco si no está elegida.

**Lector de pantalla**

- Se anuncia como grupo de radios con su leyenda, y cada tarjeta con su título, su descripción, su posición («2 de 4») y su estado.
- El texto de ayuda y el de error se leen con el grupo, por `aria-describedby`.

**Atributos ARIA**

- `role="radiogroup"` y `aria-labelledby` hacia la leyenda (los pone Chakra sobre un `input type="radio"` por tarjeta).
- `aria-orientation` según `orientation`.
- `aria-invalid` y `aria-describedby` con `state.invalid`.

## Código

### Básico

```
import { RadioCard } from '@chakra-ui/react'

const [value, setValue] = useState(null)

<RadioCard.Root value={value} onValueChange={(e) => setValue(e.value)} data-testid="credit-monthly-income">
  <RadioCard.Label>Ingresos mensuales</RadioCard.Label>
  <RadioCard.Item value="under-10k">…</RadioCard.Item>
  <RadioCard.Item value="10k-20k">…</RadioCard.Item>
</RadioCard.Root>
```

### Orientación, colocación y tamaño

```
<RadioCard.Root orientation="horizontal" size="sm">…</RadioCard.Root>
```

### Estados

```
<RadioCard.Root invalid required>…</RadioCard.Root>
<RadioCard.Root disabled>…</RadioCard.Root>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de Android e iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
