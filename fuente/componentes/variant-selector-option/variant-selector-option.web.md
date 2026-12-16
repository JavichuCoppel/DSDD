---
# BORRADOR (23/11/2026). Lo propio de web; el contrato común está en variant-selector-option.contrato.json y la guía en variant-selector-option.guia.md.
component: variant-selector-option
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 14/12/2026
    base: DsVariantSelector.Option de @coppel/dsdd/componentes, sobre RadioGroup.Item de Chakra UI v3 sin su control redondo (con RadioGroup.ItemHiddenInput, RadioGroup.ItemText y RadioGroup.ItemContext), con la receta dsddVariantSelector y DsPrice del DS
---

# VariantSelectorOption · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsVariantSelector.Option` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Item` |
| `data.value` | `value` |
| `data.swatch` | Color de fondo del círculo de la muestra, con `aria-hidden` |
| `data.swatchImage` | `background-image` del mismo círculo, con `background-size: cover` y el relleno de espera debajo, con `aria-hidden` |
| `data.label` | `RadioGroup.ItemText`; con `swatch`, oculto a la vista y leído |
| `data.price` | `value` del `DsPrice size="sm"` dentro de la opción |
| `data.previousPrice` | `previousValue` del `DsPrice`, que pasa a `variant="sale"` |
| `config.type` | El `type` del `DsVariantSelector` |
| `state.selected` | Lo calcula Chakra: el `value` del `RadioGroup.Item` es el del `RadioGroup.Root` |
| `state.soldOut` | `disabled` en el `RadioGroup.Item`, con «agotada» en un texto oculto dentro de la etiqueta y el tachado con `aria-hidden` |
| `state.invalid` | El `invalid` del `DsVariantSelector` padre, propagado por contexto; cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` en el `RadioGroup.Item` |
| `accessibility.label` | `aria-label` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |

## Área táctil y texto

- **Área de pulsación:** la opción entera, `RadioGroup.Item` como `<label>`, con 24 × 24 px como mínimo, el de WCAG 2.5.8; la caja y el área de la muestra lo superan.
- El nombre y el precio crecen si aumenta el tamaño de letra del navegador; la caja crece con ellos.

## Reglas de la plataforma

- Solo dentro del `RadioGroup.Root` de un `DsVariantSelector`.
- Los colores salen de la receta del DS, que lee los tokens `variant-selector-option.*`; el precio es el `DsPrice` del DS, con sus tokens. Nunca un color suelto, salvo el de `data.swatch`, que es un dato.
- El borde de la elegida es más grueso hacia dentro: el grosor de más se resta del relleno, para que el contenido no se mueva.
- El anillo de la muestra es un `box-shadow` doble: primero el color de la superficie de `variant-selector-option.swatch-ring-offset`, y después el anillo.
- El tachado es un `linear-gradient` en diagonal o un SVG con `aria-hidden` y sin recibir eventos (`pointer-events: none`). En la caja va por detrás del nombre y de «Agotada», que llevan un contorno del color del fondo (`paint-order: stroke fill`); en la muestra, encima.
- La muestra con imagen no es un `<img>` con texto alternativo: es el fondo del círculo, decorativo, porque el nombre ya está en la etiqueta. Si la imagen no llega, se queda el relleno de espera.
- Una variante que no existe en la combinación elegida en otro grupo lleva `soldOut`, como una agotada: la lista de opciones no cambia.
- El foco visible es un contorno alrededor de la caja o del anillo, del grosor `variant-selector-option.focus-ring-width`, separado `variant-selector-option.focus-ring-offset`, y solo con teclado (`:focus-visible` sobre el `input`).
- Dentro del `RadioGroup.Item` no va ningún enlace, botón ni control.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`

**Interacción con teclado**

- El teclado es del grupo: las flechas pasan de una opción a otra y la eligen. Una agotada lleva `disabled` en su `input`: no recibe el foco.

**Lector de pantalla**

- Se anuncia como radio, con su nombre, su precio (el texto oculto del Price), «agotada» si lo está, su posición en el grupo y su estado.

**Atributos ARIA**

- `aria-checked` lo pone Chakra en el `input` de tipo radio. La muestra y el tachado, con `aria-hidden`.

## Código

### Básico

```
import { DsVariantSelector } from '@coppel/dsdd/componentes'

<DsVariantSelector type="text" label="Talla" value={size} onValueChange={(v) => setSize(v)}>
  <DsVariantSelector.Option value="26" label="26" price={699} previousPrice={899} data-testid="product-size-26" />
  <DsVariantSelector.Option value="27" label="27" price={899} soldOut />
</DsVariantSelector>
```

### Con muestra de color

```
<DsVariantSelector type="swatch" label="Color" value={color} onValueChange={(v) => setColor(v)}>
  <DsVariantSelector.Option value="azul-marino" label="Azul marino" swatch="#1F2A44" />
  <DsVariantSelector.Option value="negro" label="Negro" swatch="#1A1A1A" soldOut />
</DsVariantSelector>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
| 0.2.0 | 14/12/2026 | Beta | Componente implementado como DsVariantSelector.Option; ejemplos actualizados a la API del DS; «por confirmar» resueltos |
