---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en selection-card.contrato.json y la guía en selection-card.guia.md.
component: selection-card
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: DsSelectionCard de @coppel/dsdd/componentes, sobre RadioCard de Chakra UI v3 (RadioCard.Root, RadioCard.Label y RadioCard.Item), con la receta dsddSelectionCard
---

# SelectionCard · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSelectionCard` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `DsSelectionCard` |
| `data.label` | Prop `label` de `DsSelectionCard`; `RadioCard.Label` internamente |
| `data.helperText` | Prop `helperText`; texto debajo de las tarjetas, enlazado con `aria-describedby` |
| `data.errorText` | Prop `errorText`; texto de error en el lugar de la ayuda, con `aria-describedby` |
| `bindings.value` | `value` (modo controlado) |
| `config.size` | `size` (receta del DS), que se propaga a todos los `RadioCard.Item` |
| `config.orientation` | `orientation`; controla la dirección `flex` del contenedor de tarjetas (`row` o `column`) y `aria-orientation` |
| `config.layout` | `layout`; controla la disposición interna de cada tarjeta: `inline` = icono y texto en fila, `stacked` = icono sobre el texto |
| `config.labelHidden` | `labelHidden`; aplica la clase visualmente-oculto a `RadioCard.Label` |
| `config.required` | `required`; propaga `aria-required` al grupo y `required` a cada `input` |
| `state.invalid` | `invalid`; propaga `aria-invalid` al grupo y cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange(value: string)`; recibe la cadena del `value` elegido (no `{ value }`) |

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
import { DsSelectionCard } from '@coppel/dsdd/componentes'

const [value, setValue] = useState(null)

<DsSelectionCard
  label="Ingresos mensuales"
  value={value}
  onValueChange={(v) => setValue(v)}
  data-testid="credit-monthly-income"
>
  <DsSelectionCard.Option value="under-10k" label="Menos de $10 000" />
  <DsSelectionCard.Option value="10k-20k" label="$10 000–$20 000" />
</DsSelectionCard>
```

### Orientación, colocación y tamaño

```
<DsSelectionCard orientation="horizontal" layout="inline" size="sm" label="…">
  …
</DsSelectionCard>
```

### Estados

```
<DsSelectionCard label="…" invalid required errorText="Elige una opción">…</DsSelectionCard>
<DsSelectionCard label="…" disabled>…</DsSelectionCard>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de Android e iOS de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 14/12/2026 | Beta | Componente implementado (DsSelectionCard + DsSelectionCard.Option con slotRecipe dsddSelectionCard); ejemplos actualizados a la API del DS; «por confirmar» resueltos |
