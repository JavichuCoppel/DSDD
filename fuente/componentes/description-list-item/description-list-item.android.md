---
# BORRADOR (20/11/2026). Lo propio de Android; el contrato común está en description-list-item.contrato.json y la guía en description-list-item.guia.md.
component: description-list-item
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Vista propia DsDescriptionListItemView, un ConstraintLayout con dos TextView y el DsPriceView, DsLinkView o DsIconButtonView del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Row propia con dos Text de igual peso, y el DsPrice, DsLink o DsIconButton del DS
---

# DescriptionListItem · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` (por confirmar) | `Modifier.testTag` |
| `data.term` | `app:term` | Parámetro `term: String` |
| `data.value` | `app:value` | Parámetro `value: String?` |
| `data.amount` | `app:amount` (entero) | Parámetro `amount: Int?`, que recibe el `DsPrice` |
| `data.linkLabel` | `app:linkLabel` | Parámetro `linkLabel: String?` |
| `data.actionIcon` | `app:actionIcon` (un drawable de la librería del DS) | Parámetro `actionIcon: DsIcon?` |
| `config.size` | El `descriptionListSize` de la lista | El `size` de la lista |
| `config.orientation` | El `orientation` de la lista | El `orientation` de la lista: `Row` en horizontal, `Column` en vertical |
| `config.valueAlign` | El `valueAlign` de la lista | El `valueAlign` de la lista: `TextAlign.End` en el valor |
| `config.valueType` | `app:valueType` (`text`, `price`) | Implícito: con `amount` es un importe (por confirmar si se prefiere un parámetro) |
| `config.action` | `app:action` (`none`, `link`, `icon_button`) | Parámetro `action: DescriptionListAction` |
| `config.emphasized` | `app:emphasized` | Parámetro `emphasized: Boolean` |
| `config.negative` | `app:negative`, que pasa a `app:priceNegative` del `DsPriceView` | Parámetro `negative: Boolean`, que pasa a `negative` del `DsPrice` |
| `accessibility.actionLabel` | `contentDescription` del `DsIconButtonView` | Parámetro `actionLabel: String?`, el `contentDescription` del `DsIconButton` |
| `events.onActionPress` | `setOnActionPressListener` | Parámetro `onActionPress: (() -> Unit)?` |

## Área táctil y texto

- La fila no se pulsa: lo que se pulsa es su Link o su IconButton, cada uno con el área de su componente.
- Área táctil del Link y del IconButton: 48 × 48 dp como mínimo cada uno (`minimumInteractiveComponentSize`).
- Una fila con acción mide al menos el alto de esa área, para que las áreas de dos filas vecinas no se pisen.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema; la fila crece hacia abajo y el valor no se corta.

## Reglas de la plataforma

- **Compose:** en horizontal, una `Row` con el término y el valor en `Modifier.weight(1f)` cada uno, y la acción al final con su ancho; en vertical, una `Column`.
- `Modifier.semantics(mergeDescendants = true)` sobre el término y el valor, juntos, y la acción fuera: TalkBack lee «Marca, Adidas» como un elemento y el Link o el IconButton como otro.
- **El Link es `lg`**, el único tamaño del Link de las apps; su `contentDescription` añade el término: «Cambiar, dirección de entrega».
- **XML:** `DsDescriptionListItemView`, un `ConstraintLayout` con la misma estructura.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila es texto: el término y el valor, fundidos en un elemento con `mergeDescendants = true`. El Link y el IconButton, fuera de él, llevan el suyo (`Role.Button` en el IconButton; el Link, el de su componente).
- TalkBack lee la fila destacada igual que las demás: la negrita no se anuncia, y el término («Total») ya lo dice.

## Código

> **Ejemplos de referencia, sin compilar.**

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsDescriptionListItem(
    term: String,
    modifier: Modifier = Modifier,
    value: String? = null,
    amount: Int? = null,
    action: DescriptionListAction = DescriptionListAction.None,
    linkLabel: String? = null,
    actionIcon: DsIcon? = null,
    actionLabel: String? = null,
    emphasized: Boolean = false,
    negative: Boolean = false,
    onActionPress: (() -> Unit)? = null,
) {
    val l = LocalDescriptionListLayout.current
    val peso = if (emphasized) DsTokens.DescriptionListItemEmphasizedFontWeight else DsTokens.DescriptionListItemFontWeight
    Row(modifier.fillMaxWidth().padding(vertical = l.size.paddingVertical), verticalAlignment = Alignment.Top,
        horizontalArrangement = Arrangement.spacedBy(DsTokens.DescriptionListItemColumnGap)) {
        Row(Modifier.weight(2f).semantics(mergeDescendants = true) {}) {
            Text(term, Modifier.weight(1f), fontWeight = peso,
                color = if (emphasized) DsTokens.DescriptionListItemEmphasizedTextDefault else DsTokens.DescriptionListItemTermTextDefault)
            Box(Modifier.weight(1f), contentAlignment = if (l.valueAlign == DescriptionListValueAlign.End) Alignment.TopEnd else Alignment.TopStart) {
                if (amount != null) Row(horizontalArrangement = Arrangement.spacedBy(DsTokens.PriceGap), verticalAlignment = Alignment.Bottom) {
                    DsPrice(value = amount, negative = negative, size = if (emphasized) PriceSize.Md else PriceSize.Sm)
                    value?.let { Text(it, fontWeight = peso, color = DsTokens.DescriptionListItemValueTextDefault) }   // el periodo de un abono
                }
                else Text(value.orEmpty(), fontWeight = peso, color = DsTokens.DescriptionListItemValueTextDefault)
            }
        }
        when (action) {
            DescriptionListAction.Link -> DsLink(linkLabel!!, size = LinkSize.Lg, onPress = { onActionPress?.invoke() },
                modifier = Modifier.semantics { contentDescription = "$linkLabel, ${term.lowercase()}" })
            DescriptionListAction.IconButton -> DsIconButton(icon = actionIcon!!, contentDescription = actionLabel!!,
                variant = IconButtonVariant.TertiaryNeutral, size = IconButtonSize.Sm, onPress = { onActionPress?.invoke() })
            DescriptionListAction.None -> Unit
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión |
