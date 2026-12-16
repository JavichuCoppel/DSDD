---
# BORRADOR (16/11/2026). Lo propio de iOS; el contrato común está en list-item.contrato.json y la guía en list-item.guia.md.
component: list-item
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: UICollectionViewListCell con UIListContentConfiguration, con los colores, los textos y los márgenes de los tokens del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: Fila propia de List (un HStack), con el Toggle del DS y los tokens del DS
---

# ListItem · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la celda | `.accessibilityIdentifier(…)` |
| `data.leadingIcon` | `image` de `UIListContentConfiguration` (un icono de la librería del DS) | Parámetro `leadingIcon: DsIcon?` |
| `data.overline` | `UILabel` propio encima del texto (por confirmar) | Parámetro `overline` |
| `data.label` | `text` de `UIListContentConfiguration` | Parámetro `label` |
| `data.description` | `secondaryText` de `UIListContentConfiguration` | Parámetro `description` |
| `data.trailingText` | `UICellAccessory.label(text:)` | Parámetro `trailingText` |
| `bindings.checked` | `isOn` del `DsSwitch` o `isChecked` del `DsCheckbox`, en un `UICellAccessory.customView` | `Binding<Bool>` del `Toggle` |
| `config.size` | `listItemSize` (`.sm`, `.md`, `.lg`) en `DsListItemCell` | Parámetro `size: ListItemSize` |
| `config.leading` | `leading` (`.none`, `.icon`, `.avatar`, `.image`), con la vista en un `UICellAccessory.customView` a la izquierda | Parámetro `leading: ListItemLeading`, con la vista en un `@ViewBuilder` |
| `config.trailing` | `trailing` (`.none`, `.chevron`, `.checkbox`, `.switch`) | Parámetro `trailing: ListItemTrailing` |
| `config.divider` | `separatorConfiguration` de la lista (por confirmar) | `.listRowSeparator(.visible)` y su color del Divider |
| `state.disabled` | `isUserInteractionEnabled = false` y `.disabled` en el contenido | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` de la celda | `.accessibilityLabel(…)` |
| `events.onPress` | `collectionView(_:didSelectItemAt:)` | Parámetro `onPress`, como `Button` o `NavigationLink` |
| `events.onCheckedChange` | `addAction(_:for: .valueChanged)` del control | El `set` del `Binding<Bool>` |

## Solo en esta plataforma

- **La lista es un `UICollectionView` con su configuración de lista (UIKit) o un `List` (SwiftUI)**, en estilo `.plain`: la fila no pinta el marco. El estilo `.insetGrouped` de iOS, con sus esquinas, es el marco de una Card, y se elige en la pantalla, no en la fila.
- **La flecha es la del DS, no el `disclosureIndicator` del sistema:** así se ve igual en las tres plataformas. Con `NavigationLink`, se oculta la del sistema.
- **No hay hover:** con puntero (iPad, que Coppel no usa) se vería el pulsado.

## Área táctil y texto

- **Área táctil:** la fila entera, con 44 × 44 pt como mínimo; el alto mínimo de la fila (`list-item.size.<tamaño>.height`) ya lo supera. La casilla y el interruptor no tienen área propia: se pulsa la fila, y las filas de una lista se apilan sin hueco.
- **Texto escalable:** Tipo dinámico, el título y los textos escalan con el ajuste del sistema y la fila crece hacia abajo.

## Reglas de la plataforma

- **Con la flecha,** la fila entera es un `Button` (o un `NavigationLink`) con estilo propio que pinta el pulsado con `list-item.bg.active`; la flecha, con `.accessibilityHidden(true)`.
- **Con casilla o interruptor,** la fila entera es un `Toggle` con el estilo del `DsCheckbox` o del `DsSwitch`: tocar en cualquier punto lo cambia, y su etiqueta es el título. En UIKit, `didSelectItemAt` cambia el control, que no recibe toques propios.
- Los colores, los márgenes y los textos salen de los tokens `list-item.*`. El Avatar, la Image, el Checkbox, el Switch y el Divider del DS van con su propio tamaño.
- `.accessibilityElement(children: .combine)` en la fila: VoiceOver la lee como un solo elemento.
- **El Switch, siempre `.lg`:** con `trailing: .switch`, el estilo del `DsSwitch` va en `.lg` en los tres tamaños de la fila, porque las apps solo usan esa talla del Switch (`switch.ios.md`). Su carril, `switch.size.lg.height`, cabe en lo que deja libre una fila `sm` o `md`. El Avatar y el Checkbox toman el tamaño de la fila.
- **Dentro de una `DSCard`,** las filas van en un `VStack` con `.cardBleed()` (`card.ios.md`), y cada una con el `size` igual al de la tarjeta: es lo mismo que el estilo `.insetGrouped`, con las filas hasta el borde de su marco.

## Accesibilidad

- **Nivel WCAG:** AA · **Rasgos:** ninguno sin acción; `.isButton` con la flecha; el del `Toggle` con el control.

**VoiceOver**

- Lee la fila de una vez: título, descripción y texto superior; con el control, «botón de activación, activado» o «casilla, marcada».
- Con la flecha, «botón»; un doble toque abre su pantalla.
- Con `.disabled(true)`, «atenuado».

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres salen de los tokens (`list-item.bg.hover` → `DsTokens.listItemBgHover`).

### SwiftUI · Uso

```swift
List {
    DsListItem(label: "Mis pedidos", description: "Revisa el estado de tus compras", leading: .icon, leadingIcon: .cart,
               trailing: .chevron, divider: true) { abrirPedidos() }
        .accessibilityIdentifier("account-menu-orders")
    DsListItem(label: "Notificaciones", leading: .icon, leadingIcon: .notifications, trailing: .switch, checked: $avisos)
}
.listStyle(.plain)
```

### SwiftUI · Componente

```swift
struct DsListItem<Leading: View>: View {
    var label: String
    var overline: String? = nil
    var description: String? = nil
    var trailingText: String? = nil
    var size: ListItemSize = .md
    var leading: ListItemLeading = .none
    var leadingIcon: DsIcon? = nil
    var trailing: ListItemTrailing = .none
    var checked: Binding<Bool> = .constant(false)
    var divider = false
    @ViewBuilder var leadingContent: () -> Leading = { EmptyView() }
    var onPress: () -> Void = {}

    private var textos: some View {
        VStack(alignment: .leading, spacing: 0) {
            if let overline { Text(overline).font(size.superior).foregroundStyle(DsTokens.listItemSecondaryTextDefault) }
            Text(label).font(size.titulo).foregroundStyle(DsTokens.listItemTextDefault)
            if let description { Text(description).font(size.secundario).foregroundStyle(DsTokens.listItemSecondaryTextDefault) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var fila: some View {
        HStack(spacing: size.separacion) {
            if leading == .icon, let leadingIcon { leadingIcon.image.frame(width: size.icono, height: size.icono).accessibilityHidden(true) }
            else if leading != .none { leadingContent().accessibilityHidden(true) }
            textos
            if let trailingText, trailing == .none || trailing == .chevron { Text(trailingText).font(size.secundario).foregroundStyle(DsTokens.listItemSecondaryTextDefault) }
            if trailing == .chevron { DsIcon.chevronRight.image.frame(width: size.icono, height: size.icono).accessibilityHidden(true) }
        }
        .padding(.horizontal, size.rellenoHorizontal).padding(.vertical, size.rellenoVertical)
        .frame(minHeight: size.altoMinimo)
    }

    var body: some View {
        Group {
            switch trailing {
            case .chevron: Button(action: onPress) { fila }.buttonStyle(DsListItemPressStyle())
            case .checkbox: Toggle(isOn: checked) { fila }.toggleStyle(DsCheckboxRowStyle(size: size.control))
            case .switch: Toggle(isOn: checked) { fila }.toggleStyle(DsSwitchRowStyle(size: .lg))
            case .none: fila
            }
        }
        .listRowInsets(EdgeInsets()).listRowBackground(DsTokens.listItemBgDefault)
        .listRowSeparator(divider ? .visible : .hidden)
        .accessibilityElement(children: .combine)
    }
}
```

### UIKit · Uso

```swift
var contenido = UIListContentConfiguration.cell()
contenido.text = "Mis pedidos"
contenido.secondaryText = "Revisa el estado de tus compras"
contenido.image = DsIcon.cart.image
DsListItemStyle.aplicar(&contenido, size: .md)
celda.contentConfiguration = contenido
celda.accessories = [.customView(configuration: DsListItemStyle.flecha)]
celda.accessibilityIdentifier = "account-menu-orders"
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Dentro de una Card, la lista va a sangre y la fila toma el tamaño del relleno de la tarjeta (CDS-T111) |
| 0.4.0 | 16/12/2026 | Beta | El texto superior, más pequeño y en seminegrita, para distinguirlo de la descripción (CDS-T76) |
