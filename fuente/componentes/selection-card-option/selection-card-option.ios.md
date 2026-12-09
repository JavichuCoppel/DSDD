---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en selection-card-option.contrato.json y la guía en selection-card-option.guia.md.
component: selection-card-option
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: UIControl propio, con el indicador dibujado con CAShapeLayer
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Button con un ButtonStyle propio del DS, dentro de un DSSelectionCard
---

# SelectionCardOption · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value` | Parámetro `value` (o `.tag`) |
| `data.icon` | Propiedad `icon`, un icono de la librería del DS | Parámetro `icon` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.description` | Propiedad `descriptionText` | Parámetro `description` |
| `config.size` | El `size` del `DSSelectionCard` | El `size` del `DSSelectionCard` |
| `config.layout` | El `layout` del `DSSelectionCard` | El `layout` del `DSSelectionCard` |
| `state.selected` | Propiedad `isSelected`, que pone el grupo | Lo calcula el grupo: el `value` de la tarjeta es el de `selection` |
| `state.invalid` | El `isInvalid` del `DSSelectionCard` | El `isInvalid` del `DSSelectionCard` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |

## Área táctil y texto

- **Área táctil:** la tarjeta entera, con 44 × 44 pt como mínimo.
- **Texto escalable:** Tipo dinámico, el título y la descripción escalan con el ajuste del sistema. La tarjeta crece hacia abajo y el indicador se queda arriba a la derecha.

## Reglas de la plataforma

- Solo dentro de un `DSSelectionCard`. `descriptionText` y no `description`, porque `description` ya existe en `NSObject`.
- Los colores salen de los tokens `selection-card-option.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- El indicador y su punto son círculos dibujados (`CAShapeLayer` en UIKit, `Circle` en SwiftUI). No se usa un SF Symbol ni un icono de la librería.
- El borde de la elegida es más grueso hacia dentro (`strokeBorder` en SwiftUI): el contenido no se mueve.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radio`. Se anuncia como botón con el rasgo `.isSelected` cuando es la elegida, como el Radio.

**VoiceOver**

- Doble toque para elegir la tarjeta. Espacio con teclado externo.
- Lee el título y la descripción en un solo elemento (`accessibilityElement(children: .combine)`), y el estado. El icono no se lee.

## Código

### UIKit · Básico

```
let nomina = DSSelectionCardOption(value: "nomina", label: "Nómina")
nomina.icon = DSIcon.userProfile
nomina.descriptionText = "Descripción de la opción"
nomina.accessibilityIdentifier = "credit-type-nomina"
```

### SwiftUI · Básico

```
DSSelectionCardOption("Nómina", value: "nomina", icon: .userProfile, description: "Descripción de la opción")
    .accessibilityIdentifier("credit-type-nomina")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
