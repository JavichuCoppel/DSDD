---
# BORRADOR (29/11/2026). Lo propio de iOS; el contrato común está en tab.contrato.json y la guía en tab.guia.md.
component: tab
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSTab, un UIControl) con la etiqueta, el DSCounterBadge en línea y el indicador (por confirmar con desarrollo)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSTab), un Button con un HStack de la etiqueta y el DSCounterBadge en línea, y el indicador debajo (por confirmar con desarrollo)
---

# Tab · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `DSTab` | `.accessibilityIdentifier` |
| `data.value` | Propiedad `value: String` | Parámetro `value` |
| `data.label` | Propiedad `label`, el `UILabel` de la pestaña | Parámetro `label` |
| `data.count` | Propiedad `count: Int`, que pinta el `DSCounterBadge` con `placement = .inline` | Parámetro `count`, que pinta el `DSCounterBadge` con `placement: .inline` |
| `state.selected` | `isSelected` del `DSTab`: lo pone la fila | Lo calcula el `DSTabs`: su `value` es el de la `selection` |
| `accessibility.label` | `accessibilityLabel` del `DSTab` | `.accessibilityLabel` |
| `accessibility.countLabel` | `accessibilityValue` del `DSTab` | `.accessibilityValue` |

## Área táctil y texto

- La pestaña entera: su área táctil, con `tab.height` de alto; nunca menos de 44 × 44 pt.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema, en una línea y sin recortar; el contador crece con ella.

## Reglas de la plataforma

- Solo dentro de un `DSTabs`.
- El contador es el `DSCounterBadge` del DSDD en línea, detrás de la etiqueta y a `tab.gap` de ella, con `max` 999: no el `badgeValue` de la barra de pestañas del sistema.
- En iPad con puntero, el sombreado del cursor es `tab.<situación>.bg.hover` (`.hoverEffect` o `UIPointerInteraction`, por confirmar); al pulsar, `tab.<situación>.bg.active`, nunca el resaltado del sistema.
- Sin `isEnabled = false` ni `.disabled`: el contrato no tiene pestaña deshabilitada.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tab`. Un botón (`.button`) con el rasgo `.selected` solo en la elegida, dentro de la fila con el rasgo `.tabBar`; la etiqueta y el contador forman un solo elemento.

**VoiceOver**

- Lee la etiqueta, el `accessibility.countLabel` del contador si lo hay, «pestaña», «seleccionada» si lo está y su posición («2 de 3»).
- La cifra del contador no se lee aparte: va en el `accessibilityValue` de la pestaña, y el `DSCounterBadge` queda fuera (`isAccessibilityElement = false`, `.accessibilityHidden(true)`).

## Código

> **Ejemplo de referencia, sin compilar.**

### SwiftUI · Pestaña con contador

```swift
DSTab(value: "reviews", label: "Opiniones", count: 128, countLabel: "128 opiniones")
    .accessibilityIdentifier("product-detail-tab-reviews")
```

### UIKit · Pestaña con contador

```swift
let opiniones = DSTab(value: "reviews", label: "Opiniones")
opiniones.count = 128
opiniones.accessibilityValue = "128 opiniones"
opiniones.accessibilityIdentifier = "product-detail-tab-reviews"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 29/11/2026 | Beta | Primera versión: la pestaña de marca del Tabs de iOS, igual que la de Android, con el CounterBadge en línea (decisión del responsable del DSDD). Hasta hoy el Tab no aplicaba en iOS porque la pestaña era un segmento del control del sistema |
| 0.1.1 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
