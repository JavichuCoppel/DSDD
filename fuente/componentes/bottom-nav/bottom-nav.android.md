---
# BORRADOR (16/11/2026). Lo propio de Android; el contrato común está en bottom-nav.contrato.json y la guía en bottom-nav.guia.md.
component: bottom-nav
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: BottomNavigationView de Material Components, con un menú de destinos y colores por token
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: NavigationBar de Material 3, con un DsBottomNavItem por destino
---

# BottomNav · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `bindings.value` | `selectedItemId`: el id del `MenuItem` del destino elegido | Parámetro `value`, con el estado elevado a quien usa la barra |
| `accessibility.label` | `contentDescription` de la barra | `Modifier.semantics { contentDescription = … }` |
| `events.onValueChange` | `setOnItemSelectedListener` | Parámetro `onValueChange: (String) -> Unit` |
| `events.onReselect` | `setOnItemReselectedListener` | Parámetro `onReselect: (String) -> Unit` |

## Solo en esta plataforma

- **Zona segura:** la barra se dibuja hasta el borde de abajo, detrás de la barra de navegación del sistema (pantalla de borde a borde), y sus destinos quedan encima de ella: en Compose, `windowInsets = NavigationBarDefaults.windowInsets`; en XML, el `BottomNavigationView` ya aplica el relleno de la zona segura.

## Convenciones de navegación

- **Alineación del título:** no tiene título: es la barra de destinos de abajo, y el título de la pantalla es del TopBar.
- **Volver:** el gesto o el botón de volver del sistema vuelve atrás dentro de la sección y, en la primera pantalla de una sección que no es Inicio, lleva a Inicio. Pulsar el destino elegido vuelve a la primera pantalla de su sección y sube el scroll (`onReselect`). Lo gestiona quien usa la barra con su navegación (Navigation Compose o el `NavController`).
- **Título grande:** no tiene.
- **Menú de acciones:** no tiene: de tres a cinco destinos, todos a la vista y sin «Más».

## Área táctil y texto

- **Área táctil:** cada destino, su columna entera, del ancho que le toca en la barra y del alto de la barra, con 48 × 48 dp como mínimo.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema. Si no cabe en una línea, pasa a dos y la barra crece: nunca se recorta con puntos suspensivos.

## Reglas de la plataforma

- Los colores salen de los tokens `bottom-nav.*` y `bottom-nav-item.*`: en Compose, `NavigationBarDefaults` con `containerColor = bottom-nav.bg`, `tonalElevation` a cero y la línea divisoria dibujada arriba; en XML, `itemIconTint` e `itemTextColor` con un `ColorStateList` por estado, `itemActiveIndicatorStyle` con `bottom-nav-item.selected.indicator.bg` y `bottom-nav-item.radius`, y `elevation` a cero.
- Las etiquetas se ven siempre, en todos los destinos: `alwaysShowLabel = true` en Compose y `labelVisibilityMode = labeled` en XML.
- Los destinos son de tres a cinco. `BottomNavigationView` no admite más de cinco y lanza una excepción con el sexto.
- La barra se oculta en los flujos que necesitan la pantalla entera; no se oculta al hacer scroll.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tablist`. Compose y Views no tienen un rol de grupo de pestañas para la barra: se anuncia como un contenedor con su `contentDescription`, y cada destino lleva `Role.Tab` y su estado.

**TalkBack**

- Lee cada destino con su etiqueta, su estado («seleccionado») y su posición («2 de 5»); el CounterBadge, detrás de la etiqueta.
- Doble toque activa el destino. Con teclado externo, Tab y las flechas pasan entre destinos e Intro activa.

## Código

### XML · Barra con cinco destinos

```
<com.google.android.material.bottomnavigation.BottomNavigationView
    android:id="@+id/bottomNav"
    android:tag="app-bottom-nav"
    android:contentDescription="Navegación principal"
    app:menu="@menu/bottom_nav"
    app:labelVisibilityMode="labeled"
    app:itemIconTint="@color/bottom_nav_item_indicator_icon"
    app:itemTextColor="@color/bottom_nav_item_label_text"
    app:itemActiveIndicatorStyle="@style/Ds.BottomNavItem.Indicator" />
```

```
bottomNav.setOnItemSelectedListener { item -> abrirSeccion(item.itemId); true }
bottomNav.setOnItemReselectedListener { item -> volverAlPrincipio(item.itemId) }
```

### Jetpack Compose · Barra con cinco destinos

```
DsBottomNav(
    value = seccion,
    onValueChange = { seccion = it },
    onReselect = { volverAlPrincipio(it) },
    modifier = Modifier.testTag("app-bottom-nav"),
) {
    DsBottomNavItem(value = "home", icon = DsIcons.Home, label = "Inicio")
    DsBottomNavItem(value = "store", icon = DsIcons.MosaicView, label = "Tienda")
    DsBottomNavItem(value = "credit", icon = DsIcons.CreditCoppelLogo, label = "Mi crédito")
    DsBottomNavItem(value = "account", icon = DsIcons.UserProfile, label = "Mi cuenta", count = 2, countLabel = "2 avisos nuevos")
    DsBottomNavItem(value = "menu", icon = DsIcons.HamburguerMenu, label = "Menú")
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, propuesta de /dsdd |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.2.2 | 15/12/2026 | Beta | La píldora del destino elegido, en `surface.selected`, con el icono y la etiqueta en azul (CDS-T76). Cambian los tokens, no el código |
