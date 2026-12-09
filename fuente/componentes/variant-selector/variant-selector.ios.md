---
# BORRADOR (23/11/2026). Lo propio de iOS; el contrato común está en variant-selector.contrato.json y la guía en variant-selector.guia.md.
component: variant-selector
platform: ios
technologies:
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 23/11/2026
    base: Grupo propio en un layout que pasa a la línea siguiente, con accessibilityElement(children: .contain) y un DsVariantSelectorOption por opción
---

# VariantSelector · iOS

## Cómo se llama cada parte del contrato

| Contrato | SwiftUI |
|---|---|
| `componentId` | `.accessibilityIdentifier` en el grupo |
| `data.label` | Parámetro `label`, que es el `.accessibilityLabel` del grupo |
| `data.helperText` | Parámetro `helperText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetro `selection: Binding<String?>` |
| `config.type` | Parámetro `type`, que se pasa a cada `DsVariantSelectorOption` |
| `config.required` | Parámetro `required` (por confirmar) |
| `state.invalid` | Parámetro `invalid` |
| `state.disabled` | `.disabled(true)` |
| `accessibility.label` | `.accessibilityLabel` en el grupo |
| `accessibility.hint` | `.accessibilityHint` |
| `events.onValueChange` | `.onChange(of: selection)` del `Binding` |

## Área táctil y texto

- **Área táctil:** cada opción entera, la de su VariantSelectorOption, con 44 × 44 pt como mínimo; la opción mide más que eso, así que el área no sobresale.
- Las opciones se separan `variant-selector.gap.<tipo>` en las dos direcciones: sus áreas no se pisan tampoco entre filas.
- **Texto escalable:** con Dynamic Type, las opciones crecen con el texto y pasan a la línea siguiente.

## Reglas de la plataforma

- El grupo es un `Layout` propio que coloca las opciones en filas y pasa a la siguiente cuando no caben (por confirmar el nombre), con `variant-selector.gap.<tipo>` como separación. No es un `ScrollView` horizontal: nada se desplaza.
- El grupo lleva `.accessibilityElement(children: .contain)` y la leyenda como `.accessibilityLabel`, para que VoiceOver diga en qué grupo está.
- Los colores salen de los tokens `variant-selector.*` y `variant-selector-option.*`: nunca un color suelto.
- Cada opción sabe si es la elegida comparando su valor con `selection`, y al pulsarla lo cambia; la agotada no.
- Al elegir en otro grupo (el color), la lista de este no cambia: las variantes que no existen en esa combinación pasan a `soldOut`, tachadas en su sitio. Si todas quedan tachadas, la ficha explica que no hay existencias; el grupo no lleva «Avísame cuando haya» ni ninguna otra acción.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** contenedor de accesibilidad con la leyenda, y cada opción con los rasgos `.isButton` y, la elegida, `.isSelected`

**Interacción con teclado y VoiceOver**

- VoiceOver lee la leyenda, cada opción con su nombre, su precio, «agotada» si lo está y si está seleccionada, y el texto de ayuda o de error.
- Con teclado completo, Tab y las flechas pasan entre opciones y saltan las agotadas, y Espacio elige.

**Semántica**

- El error se anuncia con `AccessibilityNotification.Announcement` al intentar continuar sin elegir (por confirmar).

## Código

### Básico

```
@State private var size: String?

DsVariantSelector(type: .text, label: "Talla", selection: $size) {
    DsVariantSelectorOption(value: "25", label: "25", price: 899)
    DsVariantSelectorOption(value: "26", label: "26", price: 699, previousPrice: 899)
    DsVariantSelectorOption(value: "27", label: "27", price: 899, soldOut: true)
}
.accessibilityIdentifier("product-size")
```

### Color

```
DsVariantSelector(type: .swatch, label: "Color", selection: $color) {
    DsVariantSelectorOption(value: "azul-marino", label: "Azul marino", swatch: "#1F2A44")
    DsVariantSelectorOption(value: "rosa", label: "Rosa", swatch: "#F4C6CC")
}
```

### Error

```
DsVariantSelector(label: "Talla", selection: $size, required: true, invalid: true, errorText: "Elige una talla para agregar al carrito") { … }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 23/11/2026 | Beta | Propuesta desde el SizeChip y el ColorSelector de producción, con la API del contrato |
