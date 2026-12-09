---
# BORRADOR (25/11/2026). Lo propio de Android; el contrato común está en top-bar.contrato.json y la guía en top-bar.guia.md.
component: top-bar
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 25/11/2026
    base: MaterialToolbar dentro de un AppBarLayout, con la segunda fila como vista propia y colores por token
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 25/11/2026
    base: TopAppBar y LargeTopAppBar de Material 3, con la segunda fila como Composable propio y colores por token
---

# TopBar · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.title` | `app:title` de la `MaterialToolbar`; en `large`, el título de la `CollapsingToolbarLayout` | Parámetro `title: String` |
| `data.locationLabel` | Texto de la fila `DsTopBarLocation` (por confirmar) | Parámetro `locationLabel: String = "Entrega en:"` |
| `data.location` | Texto de la fila `DsTopBarLocation` (por confirmar) | Parámetro `location: String?`; con `null` no hay fila |
| `config.variant` | `app:dsVariant` del `DsTopBar` (por confirmar) | Parámetro `variant: DsTopBarVariant` (`Default`, `Large`, `Home`, `Search`) |
| `config.showBack` | `navigationIcon` de la `MaterialToolbar`, o ninguno | Parámetro `showBack: Boolean = true`, que pinta el `navigationIcon` |
| `config.showSearch` | `app:dsShowSearch`: añade la fila del `DsSearchField` (por confirmar) | Parámetro `search: (@Composable () -> Unit)?`: el `DsSearchField` de la segunda fila |
| `accessibility.backLabel` | `navigationContentDescription` | `contentDescription` del `DsIconButton` de volver |
| `accessibility.locationHint` | `AccessibilityDelegate` con la acción de clic «Cambia la ciudad de entrega» | `Modifier.semantics { onClick(label = locationHint) { … } }` |
| `events.onBack` | `setNavigationOnClickListener` | Parámetro `onBack: () -> Unit` |
| `events.onLocationPress` | `setOnClickListener` de la fila de la ciudad | Parámetro `onLocationPress: () -> Unit` |

Las acciones son el `actions: @Composable RowScope.() -> Unit` de Compose y los `MenuItem` con `actionLayout` (un `DsIconButton`) de
XML: cada una lleva su propio `data.label`, y el carrito su `DsCounterBadge`.

## Solo en esta plataforma

- **Pantalla de borde a borde:** el fondo de la barra sube por detrás de la barra de estado, y su contenido queda debajo de ella: en Compose, `windowInsets = TopAppBarDefaults.windowInsets`; en XML, `android:fitsSystemWindows` en el `AppBarLayout`.
- **La segunda fila** (el buscador y la ciudad) no la tiene `TopAppBar`: va en una columna debajo, dentro del mismo contenedor y con el mismo fondo, para que la barra y la segunda fila se lean como una sola pieza.

## Convenciones de navegación

- **Alineación del título:** al principio de la barra, detrás de volver: el título de la barra superior de Material 3 (`TopAppBar`, no `CenterAlignedTopAppBar`).
- **Volver:** solo la flecha, un IconButton `tertiary-neutral` `lg` con `arrow-left`, al principio de la barra, que emite `onBack`. El gesto de volver y el botón del sistema hacen lo mismo y los gestiona la navegación de la app (`BackHandler`, `OnBackPressedDispatcher`).
- **Título grande:** en `large`, el `LargeTopAppBar` de Material 3: el título grande debajo de la barra, que se pliega al título de la barra al hacer scroll (`TopAppBarDefaults.exitUntilCollapsedScrollBehavior`) y vuelve al subir del todo.
- **Menú de acciones:** no tiene: de una a tres acciones a la vista y sin el menú de tres puntos (`overflow`). Lo que no cabe va en la pantalla.

## Variantes

- **`default`:** `TopAppBar` con volver, el título y las acciones.
- **`large`:** `LargeTopAppBar`, o en XML una `CollapsingToolbarLayout` con `style="?attr/collapsingToolbarLayoutLargeStyle"`.
- **`home`:** `TopAppBar` con el logo (`DsLogo.Coppel`, del alto `top-bar.logo.height`) en el sitio del título y sin volver. Con el tema oscuro, su versión blanca.
- **`search`:** `TopAppBar` con volver, el `DsSearchField` enfocado como título (`Modifier.weight(1f)`) y el carrito; el teclado se abre al entrar.

## Área táctil y texto

- **Volver:** su área táctil, 48 × 48 dp, la del IconButton `lg`.
- **Cada acción:** su área táctil, 48 × 48 dp, la del IconButton `lg`; el CounterBadge no la cambia.
- **Ciudad de entrega:** su área táctil es la fila entera, de todo el ancho y de alto `top-bar.location.min-height`, con 48 × 48 dp como mínimo.
- **El buscador:** el área de su caja, la del SearchField `lg`.
- **Texto escalable:** el título y la ciudad, en sp, crecen con el tamaño de fuente del sistema. El título se queda en una línea y se corta con puntos suspensivos; la ciudad pasa a dos líneas y su fila crece.

## Reglas de la plataforma

- Los colores salen de los tokens `top-bar.*`: en Compose, `TopAppBarDefaults.topAppBarColors(containerColor = top-bar.bg.default, scrolledContainerColor = top-bar.bg.default, titleContentColor = top-bar.title.text.default)`, sin cambio de color al hacer scroll y con la línea divisoria dibujada abajo; en XML, `app:liftOnScroll="false"`, `elevation` a cero y la línea como `MaterialDivider`.
- La fila de la barra mide el IconButton `lg` más `top-bar.padding-vertical` arriba y abajo: en Compose, `expandedHeight` sale de esos tokens y no del valor de Material.
- Volver y las acciones son `DsIconButton` `tertiary-neutral` `lg`, y el carrito, un `DsCounterBadge` sobre su `DsIconButton`: no se usan los `IconButton` de Material sin tokens.
- La barra no se oculta al hacer scroll: siempre a la vista.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `banner`. Android no tiene ese rol: la barra es un contenedor con `Modifier.semantics { isTraversalGroup = true }` para que se lea entera antes que la pantalla, y el título o el logo lleva `heading()`.

**TalkBack**

- Lee volver («Atrás, botón»), el título o «Coppel» como encabezado, Buscar, las demás acciones y, al final, la ciudad («Entrega en: Culiacán, Sinaloa, botón») con su acción «Cambia la ciudad de entrega».
- El orden se fija con `traversalIndex` cuando el buscador va en la segunda fila: Buscar se lee antes que el carrito aunque esté debajo.
- El carrito lee su nombre y la cantidad juntos («Carrito, 3 productos»), con la frase del CounterBadge; vacío, «Carrito vacío», el `data.label` de su IconButton.
- Doble toque activa. Con teclado externo, Tab pasa entre volver, las acciones, el buscador y la ciudad, e Intro activa.

## Código

### XML · Pantalla interior

```
<com.google.android.material.appbar.AppBarLayout
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:fitsSystemWindows="true"
    app:liftOnScroll="false">

    <com.google.android.material.appbar.MaterialToolbar
        android:id="@+id/topBar"
        android:tag="topbar-department"
        app:title="Hogar y muebles"
        app:navigationIcon="@drawable/ds_arrow_left"
        app:navigationContentDescription="Atrás"
        app:menu="@menu/top_bar_interior" />
</com.google.android.material.appbar.AppBarLayout>
```

```
topBar.setNavigationOnClickListener { findNavController().navigateUp() }
```

### Jetpack Compose · Inicio

```
DsTopBar(
    variant = DsTopBarVariant.Home,
    showBack = false,
    search = {
        DsSearchField(
            value = consulta,
            onValueChange = { consulta = it },
            onSubmit = { buscar(it) },
            label = "Buscar productos",
            placeholder = "Busca tus productos",
            size = DsSearchFieldSize.Lg,
            modifier = Modifier.testTag("topbar-home-search"),
        )
    },
    location = "Culiacán, Sinaloa",
    onLocationPress = { abrirCiudades() },
    actions = {
        DsCounterBadge(count = carrito.size, label = cantidadCarrito(carrito.size)) {
            DsIconButton(icon = DsIcons.Cart, label = "Carrito", size = DsIconButtonSize.Lg, onPress = { abrirCarrito() })
        }
    },
    modifier = Modifier.testTag("topbar-home"),
)
```

### Jetpack Compose · Pantalla interior con título grande

```
DsTopBar(
    variant = DsTopBarVariant.Large,
    title = "Hogar y muebles",
    onBack = { navController.navigateUp() },
    scrollBehavior = TopAppBarDefaults.exitUntilCollapsedScrollBehavior(),
    actions = {
        DsIconButton(icon = DsIcons.LoupeSearch, label = "Buscar", size = DsIconButtonSize.Lg, onPress = { abrirBusqueda() })
        DsCounterBadge(count = 3, label = "3 productos") {
            DsIconButton(icon = DsIcons.Cart, label = "Carrito", size = DsIconButtonSize.Lg, onPress = { abrirCarrito() })
        }
    },
    modifier = Modifier.testTag("topbar-department"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 25/11/2026 | Beta | Primera versión, propuesta de /dsdd. Sustituye a la TopBar de producción (`156:2216`) |
