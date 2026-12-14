---
# BORRADOR (23/11/2026). Lo propio de web; el contrato común está en variant-selector.contrato.json y la guía en variant-selector.guia.md.
component: variant-selector
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 14/12/2026
    base: DsVariantSelector de @coppel/dsdd/componentes, sobre RadioGroup.Root de Chakra UI v3 (role radiogroup), con DsVariantSelector.Option por opción y la receta dsddVariantSelector
---

# VariantSelector · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsVariantSelector` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `RadioGroup.Root` |
| `data.label` | `RadioGroup.Label`, con `aria-labelledby` del grupo apuntando solo a él |
| `data.helperText` | Texto de ayuda debajo de las opciones, con `aria-describedby` desde el grupo |
| `data.errorText` | Texto de error en el lugar de la ayuda, con `aria-describedby` y `aria-invalid` |
| `bindings.value` | `value` + `onValueChange` del `RadioGroup.Root` (controlado) |
| `config.type` | Prop `type` del `DsVariantSelector`, que se pasa a cada `DsVariantSelector.Option` |
| `config.required` | `required` del `RadioGroup.Root`; propaga `aria-required` al grupo y `required` a cada `input` |
| `state.invalid` | `invalid` del `RadioGroup.Root`; propaga `aria-invalid` y cambia los tokens de borde y fondo del DS |
| `state.disabled` | `disabled` del `RadioGroup.Root` |
| `accessibility.label` | `aria-label` en el `RadioGroup.Root` |
| `accessibility.hint` | `aria-describedby`, hacia un texto de la pantalla |
| `events.onValueChange` | `onValueChange={(v) => …}`, con la cadena del `value` elegido (no `{ value }`) |

## Área táctil y texto

- **Área de pulsación:** cada opción entera, la de su VariantSelectorOption, con 24 × 24 px como mínimo, el de WCAG 2.5.8; su caja ya lo supera.
- Las opciones se separan `variant-selector.gap.<tipo>` y sus áreas no se pisan.
- Con el texto del navegador al 200 %, las opciones pasan a la línea siguiente (`flex-wrap: wrap`) y nada se desplaza en horizontal (WCAG 1.4.10).

## Reglas de la plataforma

- El grupo es un `RadioGroup.Root` con `orientation="horizontal"` y sus opciones en un contenedor `display: flex; flex-wrap: wrap`, con `gap` de `variant-selector.gap.<tipo>`.
- La elegida junto a la leyenda la escribe el componente con el `label` de la opción cuyo `value` es el del grupo: en un `<span>` dentro del bloque de la leyenda pero fuera del elemento al que apunta `aria-labelledby`.
- Los colores salen de la receta del DS, que lee los tokens `variant-selector.*` y `variant-selector-option.*`; nunca un color suelto.
- Al enviar sin elegir, el formulario pone `invalid` y mueve el foco a la primera opción que se puede elegir.
- Al elegir en otro grupo (el color), la lista de este no cambia: las variantes que no existen en esa combinación pasan a `soldOut`, tachadas en su sitio. Si todas quedan tachadas, la ficha explica que no hay existencias; el grupo no lleva «Avísame cuando haya» ni ninguna otra acción.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`

**Interacción con teclado**

- Tab entra por la opción elegida, o por la primera que se puede elegir, y sale del grupo. Las flechas izquierda y derecha (y arriba y abajo) mueven el foco y eligen; saltan las agotadas y las deshabilitadas, que llevan `disabled` en su `input`.

**Lector de pantalla**

- El grupo se anuncia con la leyenda; cada opción, como radio, con su nombre, su precio, «agotada» si lo está y su posición.

**Atributos ARIA**

- `role="radiogroup"` y `aria-labelledby` los pone Chakra en el `RadioGroup.Root`; `aria-invalid` y `aria-describedby`, el componente.

## Código

### Básico

```
const [size, setSize] = useState<string | null>(null)

<DsVariantSelector
  type="text"
  label="Talla"
  value={size}
  onValueChange={(v) => setSize(v)}
  data-testid="product-size"
>
  <DsVariantSelector.Option value="25" label="25" price={899} />
  <DsVariantSelector.Option value="26" label="26" price={699} previousPrice={899} />
  <DsVariantSelector.Option value="27" label="27" price={899} soldOut />
</DsVariantSelector>
```

### Color

```
<DsVariantSelector type="swatch" label="Color" value={color} onValueChange={(v) => setColor(v)}>
  <DsVariantSelector.Option value="azul-marino" label="Azul marino" swatch="#1F2A44" />
  <DsVariantSelector.Option value="rosa" label="Rosa" swatch="#F4C6CC" />
</DsVariantSelector>
```

### Error

```
<DsVariantSelector label="Talla" value={null} required invalid errorText="Elige una talla para agregar al carrito" onValueChange={…}>…</DsVariantSelector>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
| 0.2.0 | 14/12/2026 | Beta | Componente implementado (DsVariantSelector + DsVariantSelector.Option con slotRecipe dsddVariantSelector); «por confirmar» resueltos; firma de onValueChange corregida a string plano |
