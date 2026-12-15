---
# Lo propio de web; el contrato común está en radio.contrato.json y la guía en radio.guia.md.
component: radio
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.1
    updated: 15/12/2026
    base: DsRadioGroup.Radio de @coppel/dsdd/componentes, sobre RadioGroup.Item de Chakra UI v3 (RadioGroup.Item, RadioGroup.ItemHiddenInput, RadioGroup.ItemContext, RadioGroup.ItemText), con la receta del DS y sin RadioGroup.ItemIndicator ni RadioGroup.ItemControl
---

# Radio · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsRadioGroup.Radio` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Item` |
| `data.value` | `value` en `RadioGroup.Item` |
| `data.label` | `RadioGroup.ItemText` (el texto del item es el nombre accesible del radio) |
| `data.helperText` | `<span aria-hidden id>` bajo la etiqueta; enlazado en `aria-describedby` del input oculto para el lector, oculto al árbol de accesibilidad del label para no contaminar el nombre de la opción |
| `config.size` | Viene del contexto del `DsRadioGroup` padre; afecta control, punto, fuente y separación vía la receta del DS |
| `state.checked` | Lo calcula Zag: `itemState.checked = (groupValue === item.value)`. El DOM del input nativo refleja `input.checked` |
| `state.invalid` | Viene del grupo vía Zag: `itemState.invalid` es cierto si lo es el `invalid` del item o el del grupo. El input recibe `aria-invalid` automáticamente |
| `state.disabled` | `disabled` en `RadioGroup.Item`; Zag lo combina con el `disabled` del grupo. El input recibe `disabled` nativo |
| `accessibility.label` | `aria-label` en `RadioGroup.ItemHiddenInput`; reemplaza al nombre calculado desde `RadioGroup.ItemText` |
| `accessibility.hint` | `hint` → `<span hidden id>` enlazado en el `aria-describedby` del input oculto, detrás del texto de ayuda |

## Solo en esta plataforma

No hay propiedades solo-web adicionales.

## Área táctil y texto

- **Área de pulsación:** la fila entera del `RadioGroup.Item` (un `<label>`), con 24 × 24 px mínimo (WCAG 2.5.8).
- El control se alinea con el inicio del bloque de texto (`align-items: flex-start`).

## Reglas de la plataforma

- Solo como `DsRadioGroup.Radio` dentro de un `DsRadioGroup`.
- Los colores salen de la receta del DS con tokens `radio.*`; nunca un color suelto.
- El estado `invalid` del item puede venir del grupo (`state.invalid` del RadioGroup) o del item individual (`state.invalid` del Radio).
- Cuando `disabled` y `invalid` coinciden, el visual `disabled` suprime el de `invalid` (`:not([data-disabled])` en la receta).
- El control circular se dibuja como un `<span>` con la receta del DS (slot `control`), no con `RadioGroup.ItemControl` ni con `RadioGroup.ItemIndicator`. El estado visual se lee de `RadioGroup.ItemContext` y se aplica como atributos de datos al span (`data-state`, `data-disabled`, `data-invalid`, `data-hover`, `data-active`, `data-focus-visible`).
- El punto interior es un `<span>` adicional (slot `dot`) que escala de 0 a 1 con `transform: scale()` al marcarse, en la duración `radio.transition-duration`. Con `prefers-reduced-motion: reduce`, la duración es 0.
- El halo se implementa como `box-shadow` del control, con spread = `(halo - box) / 2`, para no afectar al flujo. Se muestra en hover y en active; desaparece con `data-disabled`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio` (en el input nativo oculto, que es el elemento accesible)

**Lector de pantalla**

- El nombre accesible es el texto de `RadioGroup.ItemText` (el contenido del `<label>`), o `accessibility.label` si se proporciona.
- El texto de ayuda (`data.helperText`) se anuncia por `aria-describedby` en el input, y lleva `aria-hidden="true"` en el DOM para que no entre en el nombre del label.
- El input no recibe `aria-checked` explícito: es nativo `type="radio"` y el navegador gestiona su estado anunciado. Los lectores de pantalla lo anuncian como «marcado» o «sin marcar» a partir de `input.checked`.

**Atributos ARIA**

- `aria-invalid` lo propaga Zag al input oculto a partir de `itemState.invalid`.
- `aria-describedby` en el input oculto apunta al helper text del radio (si lo hay).
- El input nativo recibe `required`, `disabled` y `checked` como propiedades estándar, no como atributos ARIA adicionales.

## Código

```jsx
import { DsRadioGroup } from '@coppel/dsdd/componentes'

<DsRadioGroup.Radio
  value="express"
  label="Express"
  helperText="Entrega en 24 horas"
  data-testid="checkout-delivery-express"
/>
```

```jsx
{/* Deshabilitada */}
<DsRadioGroup.Radio value="tienda" label="Recogida en tienda" disabled />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioButton v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | Parte del RadioGroup (`partOf`): sin página ni spec propias, su API va en las del grupo |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 12/12/2026 | Beta | Componente implementado como DsRadioGroup.Radio; descripción real de control visual, halo, dot y atributos ARIA |
| 0.4.1 | 15/12/2026 | Beta | La tabla y los ejemplos nombran el componente del paquete (`DsRadioGroup.Radio` de `@coppel/dsdd/componentes`) |
