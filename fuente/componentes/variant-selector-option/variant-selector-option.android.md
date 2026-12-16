---
# BORRADOR (23/11/2026). Lo propio de Android; el contrato común está en variant-selector-option.contrato.json y la guía en variant-selector-option.guia.md.
component: variant-selector-option
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Box con Modifier.selectable y Role.RadioButton, con colores por token y el DsPrice del DS
---

# VariantSelectorOption · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.value` | Parámetro `value` |
| `data.swatch` | Parámetro `swatch: Color`, el relleno del círculo |
| `data.swatchImage` | Parámetro `swatchImage: String`, la dirección de la imagen, que se pinta recortada (`ContentScale.Crop`) dentro del círculo, sin `contentDescription` (por confirmar el cargador de imágenes) |
| `data.label` | Parámetro `label`; con `Swatch`, `Modifier.semantics { contentDescription = label }` |
| `data.price` | `value` del `DsPrice(size = PriceSize.Sm)` dentro de la opción |
| `data.previousPrice` | `previousValue` del `DsPrice`, que pasa a `PriceVariant.Sale` |
| `config.type` | El `type` del `DsVariantSelector` |
| `state.selected` | `selected` de `Modifier.selectable`: el `value` es el del grupo |
| `state.soldOut` | Parámetro `soldOut`: `enabled = false` en `Modifier.selectable` y `stateDescription = "Agotada"` |
| `state.invalid` | El `invalid` del grupo |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |

## Área táctil y texto

- **Área táctil:** la opción entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`); la caja y el área de la muestra miden eso como mínimo, así que el área no sale de la opción ni entra en la vecina.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La caja crece con el nombre y el precio.

## Reglas de la plataforma

- Solo dentro de un `DsVariantSelector`.
- `Modifier.selectable(selected, enabled, role = Role.RadioButton, onClick)` en toda la opción.
- Los colores salen de los tokens `variant-selector-option.*`, y el precio es el `DsPrice` con los suyos; el color de la muestra es un dato.
- El tachado se dibuja con `Modifier.drawWithContent`, primero el borde y después la línea. En la caja va por detrás del nombre y de «Agotada», que llevan un contorno del color del fondo; en la muestra, encima.
- La muestra con imagen se recorta en círculo (`Modifier.clip(CircleShape)`) y, mientras carga o si falla, enseña el relleno de espera.
- Una variante que no existe en la combinación elegida en otro grupo lleva `soldOut = true`, como una agotada: la lista de opciones no cambia.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.RadioButton`

**Interacción con teclado y TalkBack**

- TalkBack lee el nombre, el precio, «Agotada» si lo está y «seleccionado» o «no seleccionado». Una agotada no recibe el foco del teclado; TalkBack la lee al recorrer la pantalla.

**Semántica**

- La muestra y el tachado no tienen `contentDescription` propia: el nombre de la opción ya lo dice.

## Código

### Básico

```
DsVariantSelectorOption(value = "26", label = "26", price = 699, previousPrice = 899)
```

### Agotada

```
DsVariantSelectorOption(value = "27", label = "27", price = 899, soldOut = true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
