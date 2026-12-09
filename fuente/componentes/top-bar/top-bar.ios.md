---
# BORRADOR (25/11/2026). Lo propio de iOS; el contrato común está en top-bar.contrato.json y la guía en top-bar.guia.md.
component: top-bar
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 25/11/2026
    base: UINavigationBar de un UINavigationController con UINavigationBarAppearance por token, y la segunda fila como vista propia
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 25/11/2026
    base: .toolbar dentro de un NavigationStack, con la apariencia de la barra por token y la segunda fila como vista propia
---

# TopBar · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la barra | `.accessibilityIdentifier` |
| `data.title` | `navigationItem.title` | `.navigationTitle` |
| `data.locationLabel` | Texto de la fila `DSTopBarLocationView` (por confirmar) | Parámetro `locationLabel: String = "Entrega en:"` |
| `data.location` | Texto de la fila `DSTopBarLocationView` (por confirmar) | Parámetro `location: String?`; con `nil` no hay fila |
| `config.variant` | `DSTopBar.Variant` del controlador (por confirmar) | Parámetro `variant: DSTopBarVariant` (`.default`, `.large`, `.home`, `.search`) |
| `config.showBack` | `navigationItem.hidesBackButton`, invertido | `.navigationBarBackButtonHidden(!showBack)` |
| `config.showSearch` | La fila del `DSSearchField` debajo de la barra (por confirmar) | Parámetro `search: (() -> some View)?` |
| `accessibility.backLabel` | Lo pone el sistema: el título de la pantalla anterior o «Atrás» | Lo pone el sistema |
| `accessibility.locationHint` | `accessibilityHint` de la fila de la ciudad | `.accessibilityHint` |
| `events.onBack` | `navigationController(_:didShow:animated:)` del delegado, al volver (por confirmar) | `.onDisappear` de la pantalla, o el `path` del `NavigationStack` (por confirmar) |
| `events.onLocationPress` | Acción de la fila de la ciudad | Parámetro `onLocationPress: () -> Void` |

Las acciones son `UIBarButtonItem` con `customView` (un `DSIconButton`) en UIKit, y `ToolbarItem(placement: .topBarTrailing)` en
SwiftUI: cada una lleva su propio `data.label`, y el carrito su `DSCounterBadge`.

## Solo en esta plataforma

- **Volver lo pone el sistema.** El botón de volver es el de `UINavigationBar`, con su chevrón y su texto, y deslizar desde el borde izquierdo también vuelve. El DSDD solo le da sus colores, con la apariencia de la barra.
- **El alto de la fila.** La fila de la barra mide el IconButton `lg` más `top-bar.padding-vertical` arriba y abajo, igual que en Android, y `UINavigationBar` tiene su propio alto, que no se cambia con la apariencia. Si no se puede ajustar, la barra se construye propia, conservando el volver y el deslizar del sistema: lo confirma el equipo de desarrollo (por confirmar, como la píldora del BottomNav en iOS 26).
- **La segunda fila** (el buscador y la ciudad) no es parte de `UINavigationBar`: va debajo, con el mismo fondo, como una vista propia. No se usan `.searchable` ni `UISearchController`, que ponen su propio buscador (lo dice el documento del SearchField).
- **Zona segura:** el fondo de la barra sube por detrás de la barra de estado y de la isla dinámica, y su contenido queda debajo de ellas.

## Convenciones de navegación

- **Alineación del título:** centrado en la barra, entre volver y las acciones, como el título de `UINavigationBar` (`navigationBarTitleDisplayMode(.inline)`). Si no cabe, se corta con puntos suspensivos.
- **Volver:** el botón del sistema, con el chevrón y el texto: el título de la pantalla anterior o «Atrás». Deslizar desde el borde izquierdo también vuelve.
- **Título grande:** en `large`, el título grande del sistema (`prefersLargeTitles`, `navigationBarTitleDisplayMode(.large)`), alineado al principio debajo de la barra, que se pliega al título centrado al hacer scroll y vuelve al subir del todo.
- **Menú de acciones:** no tiene: de una a tres acciones a la vista y sin el botón «…» con menú. Lo que no cabe va en la pantalla.

## Variantes

- **`default`:** la barra del sistema con volver, el título centrado y las acciones.
- **`large`:** `prefersLargeTitles` en la pantalla.
- **`home`:** el logo (`DSLogo.coppel`, del alto `top-bar.logo.height`; con el tema oscuro, su versión blanca) al principio de la barra y sin volver: `titleView` lo centraría, así que va como `leftBarButtonItem` con vista propia en UIKit y como `ToolbarItem(placement: .topBarLeading)` en SwiftUI (por confirmar).
- **`search`:** volver, el `DSSearchField` enfocado como `titleView` con `showsCancelButton`, y el carrito; el teclado se abre al entrar. El `titleView` lleva `top-bar.title.padding-horizontal` delante, para que la caja no quede pegada al texto de volver; si `UINavigationBar` ya deja su propio margen, el equipo de desarrollo confirma si se suman (por confirmar).

## Área táctil y texto

- **Volver:** su área táctil es la del botón del sistema, de 44 × 44 pt como mínimo.
- **Cada acción:** su área táctil, 44 × 44 pt como mínimo: la del IconButton `lg`, que la supera; el CounterBadge no la cambia.
- **Ciudad de entrega:** su área táctil es la fila entera, de todo el ancho y de alto `top-bar.location.min-height`, con 44 × 44 pt como mínimo.
- **El buscador:** el área de su caja, la del SearchField `lg`, y «Cancelar», la suya.
- **Tipo dinámico:** el título y la ciudad crecen con el tamaño de texto del sistema. El título se queda en una línea y se corta con puntos suspensivos; con los tamaños de accesibilidad, mantener pulsado un botón de la barra enseña su icono y su nombre grandes (el visor de contenido grande, `largeContentTitle`). La ciudad pasa a dos líneas y su fila crece.

## Reglas de la plataforma

- Los colores salen de los tokens `top-bar.*` en una `UINavigationBarAppearance` con `configureWithOpaqueBackground()`: `backgroundColor` con `top-bar.bg.default`, `shadowColor` con `top-bar.border.default` para la línea divisoria, `titleTextAttributes` y `largeTitleTextAttributes` con `top-bar.title.text.default` y las tipografías `top-bar.title.typography` y `top-bar.large-title.typography`. La misma apariencia en `standardAppearance` y en `scrollEdgeAppearance`, para que la barra no cambie al hacer scroll.
- El color del botón de volver es el de las acciones, con el `tintColor` de la barra del color del icono del IconButton `tertiary-neutral`.
- En SwiftUI, la apariencia se fija al arrancar, y `.toolbarBackground` y `.toolbarColorScheme` no se usan sueltos.
- La barra no se oculta al hacer scroll (`hidesBarsOnSwipe` a `false`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `banner`. iOS no tiene ese rol: el título o el logo llevan el rasgo `.isHeader` (`accessibilityAddTraits(.isHeader)`), y el logo se anuncia «Coppel».

**VoiceOver**

- Lee volver, el título o «Coppel» como encabezado, Buscar, las demás acciones y, al final, la ciudad («Entrega en: Culiacán, Sinaloa, botón») con su pista «Cambia la ciudad de entrega».
- Con el buscador en la segunda fila, el orden se fija a mano (`accessibilityElements` del contenedor, o `.accessibilitySortPriority` en SwiftUI): Buscar se lee antes que el carrito aunque esté debajo.
- El carrito lee su nombre y la cantidad juntos («Carrito, 3 productos»), con la frase del CounterBadge; vacío, «Carrito vacío», el `data.label` de su IconButton.
- Doble toque activa. Con teclado externo, Tab pasa entre las partes que se pulsan y Espacio activa.

## Código

### UIKit · Inicio

```
let barra = DSTopBar(variant: .home)
barra.search = DSSearchField(label: "Buscar productos", placeholder: "Busca tus productos", size: .lg)
barra.search?.accessibilityIdentifier = "topbar-home-search"
barra.location = "Culiacán, Sinaloa"
barra.onLocationPress = { [weak self] in self?.abrirCiudades() }
barra.actions = [
    DSCounterBadge(count: carrito.count, label: cantidadCarrito(carrito.count),
                   anchor: DSIconButton(icon: .cart, label: "Carrito", size: .lg) { [weak self] in self?.abrirCarrito() }),
]
barra.accessibilityIdentifier = "topbar-home"
barra.apply(to: self)
```

### SwiftUI · Pantalla interior

```
DepartamentoView()
    .dsTopBar(
        variant: .default,
        title: "Hogar y muebles",
        actions: {
            DSIconButton(icon: .loupeSearch, label: "Buscar", size: .lg) { abrirBusqueda() }
            DSCounterBadge(count: 3, label: "3 productos") {
                DSIconButton(icon: .cart, label: "Carrito", size: .lg) { abrirCarrito() }
            }
        }
    )
    .accessibilityIdentifier("topbar-department")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, propuesta de /dsdd. Sustituye a la TopBar de producción (`284:12089`) |
