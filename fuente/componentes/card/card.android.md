---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en card.contrato.json y la guía en card.guia.md.
component: card
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: OutlinedCard y ElevatedCard de Material 3 para Compose, con los colores, la forma y la sombra de los tokens del DS
---

# Card · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `config.variant` | Parámetro `variant: CardVariant`: `OutlinedCard` o `ElevatedCard` |
| `config.padding` | Parámetro `padding: CardPadding` |
| `config.pressable` | Hay `onClick`: la sobrecarga de `OutlinedCard` con `onClick` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `events.onPress` | `onClick` |

## Área táctil y texto

- **Área táctil:** toda la tarjeta, y nunca menos de 48 × 48 dp, el mínimo de Material.
- **Texto escalable:** la tarjeta no tiene alto fijo y crece con el tamaño de fuente del sistema.

## Reglas de la plataforma

- Los tres huecos son tres parámetros `@Composable`: `header`, `content` y `actions`, en una `Column` con `Arrangement.spacedBy` de `card.gap.<relleno>`.
- Los colores, el radio, el relleno y la sombra salen de los tokens `card.*`; nunca un valor suelto. `CardDefaults.outlinedCardBorder` se sustituye por `BorderStroke(card.border-width, …)` con el color del estado.
- Con `onClick`, la tarjeta es un botón: `Role.Button`, con `mergeDescendants` para que TalkBack lea el título y el contenido como un solo elemento. Sin `onClick` no es enfocable.
- El efecto de pulsado de Material (`ripple`) se quita: el estado se ve en el borde, como en web y en iOS.
- **Una lista de filas ListItem en el cuerpo va a sangre** con `Modifier.cardBleed()`. Compose no admite relleno negativo (`Modifier.padding` lo rechaza), así que es un `Modifier.layout` que mide la lista con el ancho de la tarjeta más dos veces `card.padding.<relleno>` y la coloca desplazada lo mismo a la izquierda. `DsCard` da ese relleno con `LocalCardPadding`. Las filas van en una `Column` (una lista corta, sin `LazyColumn` dentro del desplazamiento de la pantalla), con `collectionInfo` para que TalkBack cuente las filas, y cada `DsListItem` con el `size` igual al de la tarjeta. Nada más del cuerpo va a sangre.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno sin `onClick`; `Role.Button` con él

**TalkBack**

- Con `onClick`, lee la tarjeta como un botón con su título y su contenido, y «Toca dos veces para activar».
- Sin `onClick`, recorre el contenido en orden y se para en las acciones.
- Con `enabled = false`, «desactivado».

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`card.outline.border.default` → `DsTokens.CardOutlineBorderDefault`).

### Jetpack Compose · Uso

```kotlin
DsCard(header = { Text("Método de pago", style = DsTypography.Subheader2) }, actions = { DsButton(label = "Cambiar", variant = ButtonVariant.Secondary, onPress = cambiar) }) {
    Text("Tarjeta Coppel terminada en 4521")
}

DsCard(onPress = { abrirPedido(4521) }, header = { Text("Pedido 4521") }, modifier = Modifier.testTag("order-card")) {
    Text("Llega el jueves 20 de noviembre")
}

DsCard(header = { Text("Ayuda con tu pedido", style = DsTypography.Subheader2) }, modifier = Modifier.testTag("help-card")) {
    Text("Ten a la mano tu número de pedido")
    Column(Modifier.cardBleed().semantics { collectionInfo = CollectionInfo(rowCount = 1, columnCount = 1) }) {
        DsListItem(label = "Escribir por WhatsApp", description = "800 000 0000", size = ListItemSize.Md, leading = ListItemLeading.Icon,
            leadingIcon = DsIcons.Whatsapp, trailing = ListItemTrailing.Chevron, onPress = { abrirWhatsApp() })
    }
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsCard(
    modifier: Modifier = Modifier,
    variant: CardVariant = CardVariant.Outline,
    padding: CardPadding = CardPadding.Md,
    onPress: (() -> Unit)? = null,
    enabled: Boolean = true,
    header: (@Composable () -> Unit)? = null,
    actions: (@Composable () -> Unit)? = null,
    content: @Composable () -> Unit,
) {
    val cuerpo: @Composable ColumnScope.() -> Unit = {
        CompositionLocalProvider(LocalCardPadding provides padding.relleno) {
            Column(Modifier.padding(padding.relleno), verticalArrangement = Arrangement.spacedBy(padding.separacion)) {
                header?.invoke(); content(); if (onPress == null) actions?.invoke()
            }
        }
    }
    val forma = RoundedCornerShape(DsTokens.CardRadius)
    when {
        onPress != null -> OutlinedCard(onClick = onPress, enabled = enabled, shape = forma, border = bordeDeEstado(enabled),
            modifier = modifier.semantics(mergeDescendants = true) {}.alpha(if (enabled) 1f else DsTokens.CardDisabledOpacity), content = cuerpo)
        variant == CardVariant.Elevated -> ElevatedCard(shape = forma, colors = CardDefaults.elevatedCardColors(containerColor = DsTokens.CardElevatedBgDefault), modifier = modifier, content = cuerpo)
        else -> OutlinedCard(shape = forma, border = BorderStroke(DsTokens.CardBorderWidth, DsTokens.CardOutlineBorderDefault), modifier = modifier, content = cuerpo)
    }
}

/** El relleno de la tarjeta que contiene al composable: lo pone DsCard. */
val LocalCardPadding = staticCompositionLocalOf { 0.dp }

/** Una lista de filas ListItem a sangre: se sale del relleno de la tarjeta por los dos lados. */
fun Modifier.cardBleed(): Modifier = composed {
    val relleno = LocalCardPadding.current
    layout { medible, restricciones ->
        val extra = relleno.roundToPx()
        val pieza = medible.measure(restricciones.offset(horizontal = 2 * extra))
        layout(pieza.width - 2 * extra, pieza.height) { pieza.place(-extra, 0) }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Una lista de filas ListItem en el cuerpo va a sangre, con el tamaño de fila igual al relleno (CDS-T111) |
