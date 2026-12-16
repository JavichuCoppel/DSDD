---
# BORRADOR (23/11/2026). Lo propio de iOS; el contrato común está en variant-selector-option.contrato.json y la guía en variant-selector-option.guia.md.
component: variant-selector-option
platform: ios
technologies:
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Button con estilo propio y los rasgos de accesibilidad .isButton e .isSelected, con colores por token y el DsPrice del DS
---

# VariantSelectorOption · iOS

## Cómo se llama cada parte del contrato

| Contrato | SwiftUI |
|---|---|
| `componentId` | `.accessibilityIdentifier` |
| `data.value` | Parámetro `value` |
| `data.swatch` | Parámetro `swatch: Color`, el relleno del círculo |
| `data.swatchImage` | Parámetro `swatchImage: URL`, la imagen recortada (`.scaledToFill()`) dentro del círculo con `.clipShape(Circle())`, y `.accessibilityHidden(true)` (por confirmar el cargador: `AsyncImage`) |
| `data.label` | Parámetro `label`; con `.swatch`, solo `.accessibilityLabel` |
| `data.price` | `value` del `DsPrice(size: .sm)` dentro de la opción |
| `data.previousPrice` | `previousValue` del `DsPrice`, que pasa a `.sale` |
| `config.type` | El `type` del `DsVariantSelector` |
| `state.selected` | `.accessibilityAddTraits(.isSelected)` cuando su `value` es la `selection` del grupo |
| `state.soldOut` | Parámetro `soldOut`: `.disabled(true)` y `.accessibilityValue("Agotada")` |
| `state.invalid` | El `invalid` del grupo |
| `state.disabled` | `.disabled(true)` |
| `accessibility.label` | `.accessibilityLabel` |
| `accessibility.hint` | `.accessibilityHint` |

## Área táctil y texto

- **Área táctil:** la opción entera, con 44 × 44 pt como mínimo; la caja y el área de la muestra lo superan, así que el área no sale de la opción ni entra en la vecina.
- **Texto escalable:** con Dynamic Type, la caja crece con el nombre y el precio.

## Reglas de la plataforma

- Solo dentro de un `DsVariantSelector`.
- Cada opción es un `Button` con `.contentShape(Rectangle())` en toda la opción. El rasgo `.isButton` lo pone el `Button`; se usa con `.isSelected` porque SwiftUI no tiene rasgo de radio, como el RadioGroup de esta fuente.
- Los colores salen de los tokens `variant-selector-option.*`, y el precio es el `DsPrice` con los suyos; el color de la muestra es un dato.
- El tachado es un `Path` con `.accessibilityHidden(true)`. En la caja va por detrás del nombre y de «Agotada», que llevan un contorno del color del fondo; en la muestra, en `.overlay`.
- La muestra con imagen, mientras carga o si falla, enseña el relleno de espera.
- Una variante que no existe en la combinación elegida en otro grupo lleva `soldOut: true`, como una agotada: la lista de opciones no cambia.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** botón con `.isSelected` en la elegida

**Interacción con teclado y VoiceOver**

- VoiceOver lee el nombre, el precio, «Agotada» si lo está y «seleccionado» en la elegida. Una agotada, deshabilitada, no recibe el foco del teclado; VoiceOver la lee como «atenuado».

**Semántica**

- La muestra y el tachado van con `.accessibilityHidden(true)`: el nombre de la opción ya lo dice.

## Código

### Básico

```
DsVariantSelectorOption(value: "26", label: "26", price: 699, previousPrice: 899)
```

### Agotada

```
DsVariantSelectorOption(value: "27", label: "27", price: 899, soldOut: true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
