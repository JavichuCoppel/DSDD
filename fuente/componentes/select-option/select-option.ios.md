---
# BORRADOR (29/11/2026). Lo propio de iOS; el contrato común está en select-option.contrato.json y la guía en select-option.guia.md.
component: select-option
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 29/11/2026
    base: Celda propia del DSDD (DSSelectOptionCell, una UICollectionViewListCell) con la etiqueta y el icono check, dentro de la lista del DSSelect (por confirmar con desarrollo)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSSelectOption), un Button con un HStack de la etiqueta y el icono check, dentro de la lista del DSSelect (por confirmar con desarrollo)
---

# SelectOption · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la celda | `.accessibilityIdentifier` |
| `data.value` | El valor de la opción en `DSSelectOption` | Parámetro `value` de `DSSelectOption` |
| `data.label` | El `UILabel` de la celda, con el texto de `DSSelectOption` | Parámetro `label` |
| `config.size` | El `size` del `DSSelect` | El `size` del `DSSelect` |
| `state.selected` | Lo pone el `DSSelect`: su valor es el `selectedValue`. La celda enseña el icono `check` y la etiqueta en seminegrita | Lo calcula el `DSSelect`: su `value` es el de la `selection` |
| `state.disabled` | `isEnabled` de `DSSelectOption` en `false`: la celda no se puede elegir (`collectionView(_:shouldSelectItemAt:)` devuelve `false`) | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` de la celda | `.accessibilityHint` |

## Área táctil y texto

- **Área táctil:** la fila entera, con `select-option.size.lg.height` de alto y el ancho de la lista; nunca menos de 44 × 44 pt. Las opciones se apilan sin hueco, así que sus áreas no se pisan.
- **Dynamic Type:** la etiqueta crece con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`) y la fila crece en alto con ella; con letra muy grande la etiqueta pasa a dos líneas en lugar de recortarse.

## Reglas de la plataforma

- Solo dentro de la lista del `DSSelect`: no es un `UIAction` de un `UIMenu`, ni una fila de un `Picker` o de una `UIPickerView`.
- Los colores, medidas y tipografía salen de los tokens `select-option.*`; nunca el `tintColor` de la app, el resaltado gris de la celda del sistema ni su marca de verificación (`accessoryType = .checkmark`, `UICellAccessory.checkmark`).
- Al pulsar, el fondo pasa a `select-option.bg.active`; con el foco de un teclado externo en iPad, a `select-option.bg.hover` con el anillo de `select-option.focus-ring.color` por dentro, y en iPad con puntero, el sombreado del cursor es también `select-option.bg.hover` (`UIPointerInteraction` o `.hoverEffect`, por confirmar).
- La elegida lleva el icono `check` de la librería al final, en `select-option.check.icon` (deshabilitada, `select-option.check.icon-disabled`), y la etiqueta en `select-option.selected-font-weight`: no depende solo del color.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** opción de una lista. Un botón (`.button`) con el rasgo `.selected` solo en la elegida; la etiqueta y el check forman un solo elemento, y el check no se lee aparte.
- La deshabilitada lleva el rasgo `.notEnabled` (UIKit) o `.disabled(true)` (SwiftUI): VoiceOver la lee como «atenuada».

**VoiceOver**

- Lee el texto de la opción, «seleccionado» si es la elegida y su posición en la lista («3 de 12»). La posición no la dice VoiceOver solo en una lista propia: va en el `accessibilityValue` de la celda (por confirmar con VoiceOver y con desarrollo).
- Doble toque la elige y cierra la lista.

## Código

> **Ejemplo de referencia, sin compilar.**

### SwiftUI · Opción

```swift
DSSelectOption(value: "nl", label: "Nuevo León")
    .accessibilityIdentifier("checkout-delivery-state-nl")
```

### UIKit · Opción

```swift
let nuevoLeon = DSSelectOption(value: "nl", label: "Nuevo León")
nuevoLeon.accessibilityIdentifier = "checkout-delivery-state-nl"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 29/11/2026 | Beta | Primera versión: la opción de marca de la lista del Select de iOS, igual que la de Android (decisión del responsable del DSDD). Hasta hoy el SelectOption no aplicaba en iOS porque las opciones eran el menú del sistema |
