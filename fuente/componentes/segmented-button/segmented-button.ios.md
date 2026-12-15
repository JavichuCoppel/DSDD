---
# BORRADOR (13/12/2026). Lo propio de iOS; el contrato común está en segmented-button.contrato.json y la guía en segmented-button.guia.md.
component: segmented-button
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButton), un UIControl con una UIStackView horizontal de segmentos y la caja del elegido, con los colores y medidas de los tokens (por confirmar con desarrollo)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DSSegmentedButton), un HStack de segmentos con la caja del elegido, con los colores y medidas de los tokens (por confirmar con desarrollo)
---

# SegmentedButton · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `bindings.value` | Propiedad `value` | `selection: Binding<String>` |
| `config.type` | Propiedad `type` (`.text`, `.detail`, `.icon`, `.image`); con `.text` y `.detail`, el icono de cada segmento va delante de la etiqueta | Parámetro `type` (`.text`, `.detail`, `.icon`, `.image`); con `.text` y `.detail`, el `icon` de cada `DSSegmentedButtonItem` va delante de la etiqueta |
| `config.fullWidth` | Propiedad `fullWidth`: la pila con `distribution = .fillEqually` y el ancho del contenedor | Parámetro `fullWidth`: `.frame(maxWidth: .infinity)` en cada segmento |
| `config.emphasized` | Propiedad `emphasized` | Parámetro `emphasized`. Con `.image` no se aplica: se pinta sin énfasis y se avisa en el log (por confirmar) |
| `accessibility.label` | `accessibilityLabel` del grupo | `.accessibilityLabel` del grupo |
| `events.onValueChange` | `onValueChange: (String) -> Void`, o `.valueChanged` del `UIControl` | El cambio de `selection` (`.onChange(of:)`) |

## Área táctil y texto

- Cada segmento: su área táctil, de 44 × 44 pt como mínimo.
- Con `config.type` `text`, `icon` o `image`, el segmento se ve de 30 pt de alto (`segmented-button.height`, 40, menos dos veces el relleno, 4, y dos veces el borde, 1), o de 46,4 con la etiqueta en dos líneas: el área crece hacia arriba y hacia abajo sin que crezca el control (`point(inside:with:)` en UIKit, `.contentShape` en SwiftUI), y en ancho el segmento ya la cubre. Con `detail`, el segmento ya mide más de 44. Las áreas de dos segmentos vecinos no se pisan.
- **La etiqueta en dos líneas:** si no cabe, se parte entre palabras (UIKit: `numberOfLines = 0`, `lineBreakMode = .byWordWrapping` y `textAlignment = .center`; SwiftUI: `.multilineTextAlignment(.center)` y `.fixedSize(horizontal: false, vertical: true)`, sin `.lineLimit(1)`). El segmento crece con `segmented-button.padding-vertical` arriba y abajo, y todos se igualan al más alto: en SwiftUI, `.frame(maxHeight: .infinity)` en cada segmento y `.fixedSize(horizontal: false, vertical: true)` en la fila; en UIKit, `UIStackView` con `alignment = .fill`. El icono de delante, centrado en el alto de la etiqueta. Con `.image`, la imagen va centrada, de `segmented-button.image.height` de alto y como mucho el ancho del segmento sin su relleno (`.scaledToFit()`, `contentMode = .scaleAspectFit`): si no cabe, se reduce entera. Con `detail`, la etiqueta se parte igual y el detalle también, solo entre palabras.
- **Dynamic Type:** la etiqueta y el detalle crecen con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`); el segmento crece con ellos y, si no caben, pasan a la línea siguiente, solo entre palabras, sin recortar ni guiones (sin `hyphenationFactor`). Ninguna palabra se parte ni se sale: cada segmento mide como mínimo lo que su palabra más larga (`.fixedSize(horizontal: true, vertical: false)` sobre la palabra como suelo, o el `intrinsicContentSize` mínimo en UIKit; por confirmar), y todos miden lo que el más ancho también cuando no caben (un `Layout` propio que da a cada segmento el ancho del mayor; en UIKit, `UIStackView` con `distribution = .fillEqually`; por confirmar). Si entonces el carril no cabe, va en su propio desplazamiento horizontal (`ScrollView(.horizontal)`; en UIKit, `UIScrollView`), nunca la pantalla, y el segmento que recibe el foco (teclado o VoiceOver) se trae a la vista (`ScrollViewReader.scrollTo` con `@FocusState`; `scrollRectToVisible` en UIKit). La fila nunca se parte.

## Reglas de la plataforma

- No se usa `UISegmentedControl` ni `Picker` con `pickerStyle(.segmented)`: el componente es de marca, igual que en Android (criterio del responsable del DSDD del 29/11/2026), y el control del sistema también se usa para cambiar de vista, que aquí es del Tabs.
- Los colores y medidas salen de los tokens `segmented-button.*` y `segmented-button-item.*`; nunca el `tintColor` de la app ni un color del sistema.
- La caja del elegido se desliza al segmento elegido en `segmented-button.transition-duration` (`matchedGeometryEffect` en SwiftUI), sin movimiento con Reducir movimiento.
- Nunca dentro de la barra de navegación.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** iOS no tiene rol de grupo de radios. El grupo es un contenedor (`.accessibilityElement(children: .contain)`, `accessibilityContainerType = .semanticGroup`) con su nombre, y cada segmento es un botón con el rasgo `.selected` en el elegido y su posición en `accessibilityValue` («2 de 3»; por confirmar el texto con desarrollo).

**VoiceOver**

- Lee el nombre del grupo al entrar, y cada segmento con su etiqueta y su detalle, «botón», «seleccionado» si lo está y su posición.
- Un segmento de icono o de imagen se lee por su `data.label`: el icono o la imagen no son accesibles por sí solos.
- Con un icono delante de la etiqueta, el segmento se lee por su etiqueta y su detalle: el icono no es accesible.
- Doble toque elige el segmento. El foco se queda en él, y el rasgo `.selected` anuncia el cambio.
- Con teclado externo, las flechas pasan de un segmento a otro y Espacio lo elige.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores y medidas salen de los tokens (`segmented-button-item.selected.border.default` → `DSTokens.segmentedButtonItemSelectedBorderDefault`).

### SwiftUI · Plazo, con texto de detalle

```swift
DSSegmentedButton(selection: $plazo, accessibilityLabel: "Plazo", type: .detail, fullWidth: true) {
    DSSegmentedButtonItem(value: "6", label: "6 meses", detail: "$2,400 al mes")
    DSSegmentedButtonItem(value: "12", label: "12 meses", detail: "$1,250 al mes")
    DSSegmentedButtonItem(value: "18", label: "18 meses", detail: "$870 al mes")
}
.accessibilityIdentifier("credit-term")
```

### SwiftUI · Entrega, con un icono delante

```swift
DSSegmentedButton(selection: $entrega, accessibilityLabel: "Entrega", type: .detail, fullWidth: true) {
    DSSegmentedButtonItem(value: "home", icon: .home, label: "A domicilio", detail: "Llega mañana")
    DSSegmentedButtonItem(value: "store", icon: .store, label: "En tienda", detail: "Recoge hoy")
}
.accessibilityIdentifier("delivery")
```

### SwiftUI · Medio de pago, solo con imágenes

```swift
DSSegmentedButton(selection: $pago, accessibilityLabel: "Medio de pago", type: .image, fullWidth: true) {
    DSSegmentedButtonItem(value: "coppel", image: .coppelPrimaryBlue, imageOnDark: .coppelPrimaryWhite, label: "Crédito Coppel")
    DSSegmentedButtonItem(value: "card", image: .metodosDePago, label: "Tarjeta")
}
.accessibilityIdentifier("payment")
```

### UIKit · Entrega, solo con iconos

```swift
let entrega = DSSegmentedButton(type: .icon, items: [
    DSSegmentedButtonItem(value: "home", icon: .home, label: "A domicilio"),
    DSSegmentedButtonItem(value: "store", icon: .store, label: "En tienda"),
])
entrega.value = "home"
entrega.accessibilityLabel = "Entrega"
entrega.accessibilityIdentifier = "delivery"
entrega.onValueChange = { guardar($0) }
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
| 0.2.0 | 14/12/2026 | Beta | Contrato 0.2.0: un icono o un logotipo delante de la etiqueta con `config.type` `text` o `detail`, solo con dos segmentos; la etiqueta en dos líneas, entre palabras, si no cabe; tokens `segmented-button.leading.*`, `segmented-button.logo.height` y `segmented-button.padding-vertical` |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: `config.type` `image`, solo la imagen (`data.image` y su versión para fondo oscuro, `data.imageOnDark`), con dos o tres segmentos; se retira el logotipo delante de la etiqueta (`logo`); token `segmented-button.image.height` en lugar de `segmented-button.logo.height`. Sin énfasis primario con la imagen (constraint del contrato, 15/12/2026): su versión para fondo oscuro, solo en Coppel Dark |
