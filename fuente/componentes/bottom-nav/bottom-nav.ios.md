---
# BORRADOR (16/11/2026). Lo propio de iOS; el contrato común está en bottom-nav.contrato.json y la guía en bottom-nav.guia.md.
component: bottom-nav
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: UITabBarController con UITabBarAppearance por token
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: TabView con un Tab por destino y la apariencia de la barra por token
---

# BottomNav · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del `tabBar` | `.accessibilityIdentifier` |
| `bindings.value` | `selectedIndex`, traducido al `value` de cada destino | `selection: Binding<String>` |
| `accessibility.label` | `accessibilityLabel` del `tabBar` | `.accessibilityLabel` |
| `events.onValueChange` | `tabBarController(_:didSelect:)` del delegado, cuando cambia el destino | El `Binding` de `selection`, o `.onChange(of:)` |
| `events.onReselect` | `tabBarController(_:shouldSelect:)` con el destino ya elegido | Un `Binding` propio que detecta el valor repetido (por confirmar) |

## Solo en esta plataforma

- **Zona segura:** la barra se alarga por debajo, detrás del indicador de inicio, y sus destinos quedan encima de la zona segura: lo hace la propia barra de pestañas del sistema.
- **iOS 26 y posteriores:** la barra de pestañas del sistema flota y pinta su propia cápsula detrás del destino elegido. Lo que se construye es la píldora del DSDD (`bottom-nav-item.selected.indicator.bg`, con su icono encima), porque acompaña al icono y a la etiqueta en las señales del destino elegido que promete el contrato. La norma 1.3.0 lo decide: por plataforma cambian las convenciones, que son de comportamiento, y el aspecto sale de los tokens, igual en Android e iOS. La píldora se queda; si iOS 26 no deja pintarla sobre su barra, la barra se construye propia, y eso se confirma con desarrollo (CDS-T2).

## Convenciones de navegación

- **Alineación del título:** no tiene título: es la barra de destinos de abajo, y el título de la pantalla es del TopBar.
- **Volver:** entre destinos no hay volver: cada uno conserva su pila. Dentro de ella, deslizar desde el borde izquierdo vuelve atrás. Pulsar el destino elegido devuelve su `UINavigationController` a la raíz y, si ya está en ella, sube el scroll arriba (`onReselect`), como espera la persona en iOS.
- **Título grande:** no tiene; si la pantalla lo lleva, es del TopBar.
- **Menú de acciones:** no tiene: de tres a cinco destinos; con más, el sistema añade «Más», que la guía no admite.

## Área táctil y texto

- **Área táctil:** cada destino, su columna entera, del ancho que le toca en la barra y del alto de la barra, con 44 × 44 pt como mínimo.
- **Texto escalable:** la barra de pestañas no crece con el Tipo dinámico. Con los tamaños de accesibilidad, mantener pulsado un destino enseña su icono y su etiqueta grandes (el visor de contenido grande, `largeContentTitle`), como en las apps del sistema.

## Reglas de la plataforma

- Los colores salen de los tokens `bottom-nav.*` y `bottom-nav-item.*` en una `UITabBarAppearance`: `backgroundColor`, `shadowColor` para la línea divisoria, y en `stackedLayoutAppearance`, `normal` y `selected`, el color del icono y el de la etiqueta y su fuente con `bottom-nav-item.font-size` y el peso de cada situación. En SwiftUI, la misma apariencia se fija al arrancar y `.tint` lleva el color de acción.
- Las etiquetas se ven siempre, en todos los destinos.
- Los destinos son de tres a cinco: con más, la barra del sistema añade «Más» por su cuenta, que la guía no admite.
- La barra se oculta en los flujos que necesitan la pantalla entera (`hidesBottomBarWhenPushed`, `.toolbar(.hidden, for: .tabBar)`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tablist`. La barra lleva el rasgo `.tabBar`, y cada destino, el de botón con `.isSelected` en el elegido.

**VoiceOver**

- Lee cada destino con su etiqueta, «pestaña», su estado y su posición («2 de 5»); el CounterBadge, detrás de la etiqueta.
- Doble toque activa el destino. Con teclado externo, Tab y las flechas pasan entre destinos y Espacio activa.

## Código

### UIKit · Barra con cinco destinos

```
let tabs = DSBottomNavController(items: [
    DSBottomNavItem(value: "home", icon: .home, label: "Inicio"),
    DSBottomNavItem(value: "store", icon: .mosaicView, label: "Tienda"),
    DSBottomNavItem(value: "credit", icon: .creditCoppelLogo, label: "Mi crédito"),
    DSBottomNavItem(value: "account", icon: .userProfile, label: "Mi cuenta", count: 2, countLabel: "2 avisos nuevos"),
    DSBottomNavItem(value: "menu", icon: .hamburguerMenu, label: "Menú"),
])
tabs.tabBar.accessibilityIdentifier = "app-bottom-nav"
tabs.onValueChange = { abrirSeccion($0) }
tabs.onReselect = { volverAlPrincipio($0) }
```

### SwiftUI · Barra con cinco destinos

```
DSBottomNav(selection: $seccion, onReselect: { volverAlPrincipio($0) }) {
    DSBottomNavItem(value: "home", icon: .home, label: "Inicio") { InicioView() }
    DSBottomNavItem(value: "store", icon: .mosaicView, label: "Tienda") { TiendaView() }
    DSBottomNavItem(value: "credit", icon: .creditCoppelLogo, label: "Mi crédito") { CreditoView() }
    DSBottomNavItem(value: "account", icon: .userProfile, label: "Mi cuenta", count: 2, countLabel: "2 avisos nuevos") { CuentaView() }
    DSBottomNavItem(value: "menu", icon: .hamburguerMenu, label: "Menú") { MenuView() }
}
.accessibilityIdentifier("app-bottom-nav")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | La píldora del destino elegido, en `surface.selected`, con el icono y la etiqueta en azul (CDS-T76). Cambian los tokens, no el código |
