---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en counter-badge.contrato.json y la guía en counter-badge.guia.md.
component: counter-badge
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: BadgeDrawable de Material Components, con BadgeUtils.attachBadgeDrawable sobre la vista del icono
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: BadgedBox y Badge de Material 3 para Compose, con los colores y medidas del DS
---

# CounterBadge · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del icono anclado (por confirmar) | `Modifier.testTag` del `BadgedBox` |
| `data.count` | `BadgeDrawable.number` | Parámetro `count: Int` |
| `config.variant` | `number` con `BadgeDrawable.number`; `dot` con `clearNumber()` | Parámetro `variant: CounterBadgeVariant`; `dot` es un `Badge()` sin contenido |
| `config.placement` | `anchored`: `BadgeDrawable` sobre el icono; `inline`: un `TextView` con el fondo de píldora detrás del texto de la pestaña (por confirmar: `BadgeDrawable` no se coloca en línea) | Parámetro `placement: CounterBadgePlacement`; `inline` es un `Badge` dentro de una `Row`, detrás del `Text`, sin `BadgedBox` |
| `config.max` | `BadgeDrawable.maxNumber` (por confirmar: Material cuenta en dígitos, `maxCharacterCount`, en versiones anteriores) | Parámetro `max: Int = 99` |
| `accessibility.label` | `setContentDescriptionQuantityStringsResource` del `BadgeDrawable`, que se lee con el icono anclado | `Modifier.semantics(mergeDescendants = true) { stateDescription = … }` en el `BadgedBox`: TalkBack lo lee detrás del nombre del ancla (por confirmar frente a `contentDescription`) |

## Solo en esta plataforma

- **Compose:** `BadgedBox(badge = { … }) { anchor }`. El ancla es el contenido; el `Badge` lleva el color, el tamaño y la cifra de los tokens `counter-badge.*`. La colocación de Material 3 se sustituye por la de los tokens `offset-x` y `offset-y` (`Modifier.offset`), por confirmar que no se suman.
- **XML:** `BadgeDrawable.create(context)` con `setBadgeGravity(BadgeDrawable.TOP_END)`, `horizontalOffset` y `verticalOffset` de los tokens, y `BadgeUtils.attachBadgeDrawable(badge, iconView)`. Los colores, con `backgroundColor` y `badgeTextColor`.
- En una `BottomNavigationView`, `getOrCreateBadge(itemId)` da el mismo `BadgeDrawable`.
- **En línea** (`inline`), los colores son `counter-badge.inline.bg.default` y `counter-badge.inline.text.default`, no los de aviso, y no hay desplazamiento: va centrado en el alto de la etiqueta.

## Área táctil y texto

- No se pulsa: no tiene área táctil ni `clickable`. Se pulsa el ancla, con su área.
- **Texto escalable:** la cifra va en sp y crece con el tamaño de fuente del sistema, en una línea.

## Reglas de la plataforma

- Los colores y medidas salen de los tokens `counter-badge.*`; nunca el `errorContainer` de Material ni un color suelto.
- Con `count` igual a 0, `isVisible = false` en XML y sin `Badge` en Compose.
- Por encima de `max`, la cifra es el máximo con «+»: `BadgeDrawable` lo hace solo; en Compose, `if (count > max) "$max+" else "$count"`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: forma parte del ancla

**TalkBack**

- Lee el ancla con la cifra: «Carrito, 3 productos, botón». La cifra del `Badge` no se lee aparte: en Compose, `Modifier.clearAndSetSemantics {}` en el `Badge`; en XML, `BadgeDrawable` no se anuncia solo.
- `setContentDescriptionNumberless`, `setContentDescriptionQuantityStringsResource` y `setContentDescriptionExceedsMaxBadgeNumberStringResource` de `BadgeDrawable` dan el singular, el plural y el «más de 99» en XML; en Compose, `pluralStringResource`.
- No anuncia los cambios: sin `liveRegion`.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`counter-badge.number.bg.default` → `DsTokens.CounterBadgeNumberBgDefault`).

### Jetpack Compose · Uso

```kotlin
DsCounterBadge(count = 3, accessibilityLabel = pluralStringResource(R.plurals.cart_products, 3, 3), modifier = Modifier.testTag("header-cart-count")) {
    DsIconButton(icon = DsIcons.Cart, label = "Carrito", onClick = abrirCarrito)
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsCounterBadge(
    count: Int,
    accessibilityLabel: String,
    modifier: Modifier = Modifier,
    variant: CounterBadgeVariant = CounterBadgeVariant.Number,
    max: Int = 99,
    anchor: @Composable () -> Unit,
) {
    if (count <= 0) { anchor(); return }
    BadgedBox(
        modifier = modifier.semantics(mergeDescendants = true) { stateDescription = accessibilityLabel },
        badge = {
            Badge(
                modifier = Modifier.clearAndSetSemantics {},
                containerColor = DsTokens.CounterBadgeNumberBgDefault,
                contentColor = DsTokens.CounterBadgeNumberTextDefault,
            ) { if (variant == CounterBadgeVariant.Number) Text(if (count > max) "$max+" else "$count", style = DsTypography.CounterBadge) }
        },
    ) { anchor() }
}
```

### XML · Uso

```kotlin
val badge = BadgeDrawable.create(context).apply {
    number = 3
    maxNumber = 99
    badgeGravity = BadgeDrawable.TOP_END
    backgroundColor = ContextCompat.getColor(context, R.color.counter_badge_number_bg_default)
    badgeTextColor = ContextCompat.getColor(context, R.color.counter_badge_number_text_default)
    setContentDescriptionQuantityStringsResource(R.plurals.cart_products)
}
BadgeUtils.attachBadgeDrawable(badge, cartIconView)
```

Por confirmar con desarrollo: si `stateDescription` o `contentDescription` es mejor en Compose para que TalkBack diga «Carrito, 3 productos» con el nombre del botón delante.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el Badge de Android de producción (`Size=Large` y `Size=Small`), con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | En línea detrás de una etiqueta (`config.placement` `inline`, parámetro `placement`), con la píldora neutra `counter-badge.inline.*`, para el Tab (CDS-T54) |
