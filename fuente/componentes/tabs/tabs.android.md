---
# BORRADOR (20/11/2026). Lo propio de Android; el contrato común está en tabs.contrato.json y la guía en tabs.guia.md.
component: tabs
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: TabLayout de Material Components, con tabMode fixed o scrollable y los colores de los tokens
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: PrimaryTabRow y PrimaryScrollableTabRow de Material 3, con el indicador y los colores de los tokens
---

# Tabs · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del `TabLayout` (por confirmar) | `Modifier.testTag` |
| `bindings.value` | La pestaña elegida (`selectTab`), con su `data.value` en el `tag` de cada `TabLayout.Tab` | Parámetro `value`; `selectedTabIndex` del `TabRow` se calcula de él |
| `config.fullWidth` | `app:tabMode="fixed"` y `app:tabGravity="fill"`; sin él, `app:tabMode="scrollable"` y `app:tabGravity="start"` | `PrimaryTabRow` con él; `PrimaryScrollableTabRow` sin él (con `edgePadding` 0) |
| `accessibility.label` | `contentDescription` del `TabLayout` (por confirmar que TalkBack lo lee al entrar) | `Modifier.semantics { contentDescription = … }` en la fila |
| `events.onValueChange` | `OnTabSelectedListener.onTabSelected`, con el `tag` de la pestaña | Parámetro `onValueChange: (String) -> Unit` |

## Solo en esta plataforma

- Con `config.fullWidth` y más pestañas de las que caben, se pasa a la fila desplazable: el texto no se recorta (en XML, `app:tabMaxWidth` a cero para que no lo corte).
- Deslizar la vista con el dedo para cambiar de pestaña (`ViewPager2` con `TabLayoutMediator`, o `HorizontalPager` en Compose) es opcional y lo decide la pantalla: no cambia el contrato. Si se usa, cambiar de pestaña al deslizar emite `onValueChange` igual.

## Área táctil y texto

- Cada pestaña: su área táctil, la pestaña entera, con `tab.height` de alto; nunca menos de 48 × 48 dp.
- **Texto escalable:** la etiqueta, en sp, crece con el tamaño de fuente del sistema; la pestaña crece con ella y la fila se desplaza. Nunca se recorta (`maxLines = 1` sin `TextOverflow.Ellipsis`).

## Reglas de la plataforma

- El indicador es el de Material 3 con los tokens del DSDD: `TabRowDefaults.PrimaryIndicator` con el color `tab.selected.indicator.default` y el grosor `tab.indicator-height`, o `app:tabIndicatorColor` y `app:tabIndicatorHeight` en XML.
- La línea divisoria es `HorizontalDivider` en `tabs.border`, o `app:tabIndicatorFullWidth="true"` con el fondo de la fila en XML (por confirmar).
- El efecto de pulsación es el sombreado `tab.<situación>.bg.active`, no la onda de Material de su color por defecto.
- Los colores salen de los tokens `tabs.*` y `tab.*`; nunca el `primary` del tema de Material.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila de pestañas de Material 3, con `Role.Tab` en cada pestaña.

**TalkBack**

- Lee cada pestaña con su etiqueta, el contador si lo hay, «pestaña», «seleccionada» si lo está y «1 de 3».
- Al elegir una pestaña, el foco no salta a la vista: la persona sigue en la fila.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores y medidas salen de los tokens (`tab.selected.indicator.default` → `DsTokens.TabSelectedIndicatorDefault`).

### Compose · Ficha de producto

```kotlin
val vistas = listOf("description" to "Descripción", "specs" to "Especificaciones", "reviews" to "Opiniones")
DsTabs(
    value = vista,
    onValueChange = { vista = it },
    accessibilityLabel = "Información del producto",
    modifier = Modifier.testTag("product-detail-tabs"),
) {
    vistas.forEach { (valor, etiqueta) ->
        DsTab(value = valor, label = etiqueta, count = if (valor == "reviews") 128 else 0, countLabel = "128 opiniones")
    }
}
```

### XML · Fila de pestañas

```xml
<com.google.android.material.tabs.TabLayout
    android:id="@+id/productDetailTabs"
    android:contentDescription="Información del producto"
    app:tabMode="scrollable"
    app:tabGravity="start"
    app:tabMaxWidth="0dp"
    app:tabIndicatorColor="@color/tab_selected_indicator_default"
    app:tabIndicatorHeight="@dimen/tab_indicator_height"
    app:tabTextColor="@color/tab_text" />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el TabList de Android de producción como inventario de casos: hasta cinco pestañas que se desplazan, sin el límite de dos de la V1.1 |
| 0.1.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.1.2 | 13/12/2026 | Beta | El SegmentedButton, en «Cuándo no usarlo» como forma de elegir un valor, en la guía y el contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
| 0.1.3 | 15/12/2026 | Beta | La etiqueta de la pestaña elegida, en `text.selected` (CDS-T76). Cambia el token, no el código |
