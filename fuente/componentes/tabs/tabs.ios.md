---
# BORRADOR (29/11/2026). Lo propio de iOS; el contrato común está en tabs.contrato.json y la guía en tabs.guia.md.
component: tabs
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSTabs), una UIScrollView horizontal con una UIStackView de DSTab y la línea divisoria, con los colores y medidas de los tokens (por confirmar con desarrollo)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSTabs), un ScrollView horizontal con un HStack de DSTab y la línea divisoria, con los colores y medidas de los tokens (por confirmar con desarrollo)
---

# Tabs · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `DSTabs` | `.accessibilityIdentifier` |
| `bindings.value` | Propiedad `value: String`; la pestaña elegida se calcula de ella | Parámetro `selection: Binding<String>` |
| `config.fullWidth` | Propiedad `fullWidth: Bool`: la `UIStackView` con `distribution = .fillEqually` y del ancho de la vista | Parámetro `fullWidth: Bool`: cada `DSTab` con `.frame(maxWidth: .infinity)` |
| `accessibility.label` | `accessibilityLabel` del `DSTabs` | `.accessibilityLabel` |
| `events.onValueChange` | Cierre `onValueChange: (String) -> Void`, o `UIControl.Event.valueChanged` | El `Binding` de `selection`, o `.onChange(of: selection)` |

## Solo en esta plataforma

- **Es la misma pestaña de marca que en Android y en Web** (decisión del responsable del DSDD, 29/11/2026): la fila de pestañas con la línea del indicador debajo de la elegida, el contador en línea y los colores y medidas de `tabs.*` y `tab.*`, en Coppel Light y en Coppel Dark. No es el control segmentado del sistema: producción ya usa en iOS una pestaña propia igual a la de Android.
- **De dos a cinco pestañas que se desplazan** y nunca se recortan, como en Android: sin `config.fullWidth`, cada pestaña mide lo que su texto y la fila se desplaza con el dedo si no caben; con él, se reparten el ancho y, si no caben, la fila se desplaza igual.
- **Al elegir una pestaña que estaba fuera**, la fila se desplaza hasta enseñarla entera en `tabs.scroll-duration` con `tabs.scroll-easing` (`scrollRectToVisible` o `ScrollViewReader.scrollTo`); sin movimiento si la persona tiene activado Reducir movimiento (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion`).
- Deslizar la vista con el dedo para cambiar de pestaña (`UIPageViewController`, o `TabView` con `.tabViewStyle(.page)`) es opcional y lo decide la pantalla: no cambia el contrato. Si se usa, cambiar de pestaña al deslizar emite `onValueChange` igual.

## Área táctil y texto

- Cada pestaña: su área táctil, la pestaña entera, con `tab.height` de alto; nunca menos de 44 × 44 pt. Las pestañas van seguidas, con `tabs.gap` entre ellas, y sus áreas no se pisan.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`); la pestaña crece con ella y la fila se desplaza. Nunca se recorta: una línea, sin `lineBreakMode = .byTruncatingTail` ni `.truncationMode`.

## Reglas de la plataforma

- No se usa `UISegmentedControl` ni `Picker` con `pickerStyle(.segmented)` o `.menu`: el Tabs es el del DSDD, igual que en Android.
- Va arriba de la vista que cambia, debajo de la barra de navegación, nunca dentro de ella.
- Los colores y medidas salen de los tokens `tabs.*` y `tab.*`, y los del contador, de `counter-badge.inline.*`; nunca el `tintColor` de la app ni un color del sistema.
- La línea divisoria es una vista de `tabs.border-width` de alto en `tabs.border`; el indicador de la elegida, una de `tab.indicator-height` en `tab.selected.indicator.default`, que se desliza a la pestaña elegida en `tab.transition-duration`, sin movimiento con Reducir movimiento.
- Sin pestañas deshabilitadas (`isEnabled = false`, `.disabled`): si una vista no tiene nada, lo dice la vista.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tablist`. La fila lleva el rasgo `.tabBar` (`UIAccessibilityTraits.tabBar`; en SwiftUI, `.accessibilityElement(children: .contain)` con `.accessibilityAddTraits(.isTabBar)`, por confirmar en la versión mínima de la app), y cada pestaña es un botón con el rasgo `.selected` en la elegida.

**VoiceOver**

- Lee el nombre de la fila (`accessibility.label`) al entrar, y cada pestaña con su etiqueta, su contador si lo hay, «pestaña», «seleccionada» si lo está y su posición («2 de 3»): el rasgo `.tabBar` de la fila es el que hace que diga «pestaña» y la posición.
- Doble toque elige la pestaña. Al elegirla, el foco no salta a la vista: la persona sigue en la fila, y el rasgo `.selected` anuncia el cambio.
- Si las pestañas cambian mientras se ve la pantalla, se avisa con `UIAccessibility.post(notification: .layoutChanged, argument:)`.
- Con teclado externo, Tab y las flechas pasan de una pestaña a otra y Espacio la elige.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores y medidas salen de los tokens (`tab.selected.indicator.default` → `DsTokens.tabSelectedIndicatorDefault`).

### SwiftUI · Ficha de producto

```swift
DSTabs(selection: $vista, accessibilityLabel: "Información del producto") {
    DSTab(value: "description", label: "Descripción")
    DSTab(value: "specs", label: "Especificaciones")
    DSTab(value: "reviews", label: "Opiniones", count: 128, countLabel: "128 opiniones")
}
.accessibilityIdentifier("product-detail-tabs")
```

### UIKit · Pedidos por estado, cinco vistas que se desplazan

```swift
let estados = DSTabs(items: [
    DSTab(value: "in-progress", label: "En curso", count: 2, countLabel: "2 pedidos en curso"),
    DSTab(value: "to-pick-up", label: "Por recoger"),
    DSTab(value: "delivered", label: "Entregados"),
    DSTab(value: "returns", label: "Devoluciones"),
    DSTab(value: "cancelled", label: "Cancelados"),
])
estados.value = "in-progress"
estados.accessibilityLabel = "Mis pedidos"
estados.accessibilityIdentifier = "orders-tabs"
estados.onValueChange = { mostrar($0) }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el TabList de iOS de producción como inventario de casos: es el control segmentado del sistema, de dos a cuatro segmentos y sin contador, y con más de cuatro vistas, el selector de menú (decisión del responsable del DSDD) |
| 0.2.0 | 29/11/2026 | Beta | El Tabs de iOS es de marca, igual que el de Android (decisión del responsable del DSDD): la fila de pestañas con el indicador, el contador en línea y los tokens `tabs.*` y `tab.*`, de dos a cinco pestañas que se desplazan. Se retiran el control segmentado y el selector de menú |
| 0.2.1 | 13/12/2026 | Beta | El SegmentedButton, en «Cuándo no usarlo» como forma de elegir un valor, en la guía y el contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
| 0.2.2 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
