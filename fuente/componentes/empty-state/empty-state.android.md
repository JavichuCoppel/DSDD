---
# BORRADOR (20/11/2026). Lo propio de Android; el contrato común está en empty-state.contrato.json y la guía en empty-state.guia.md.
component: empty-state
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Vista propia del DS (DsEmptyStateView), un LinearLayout vertical con MaterialButton para las acciones
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 20/11/2026
    base: Composable propio del DS (DsEmptyState), una Column con DsButton para las acciones; Material 3 no tiene un estado vacío
---

# EmptyState · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de `DsEmptyStateView` | `Modifier.testTag` de `DsEmptyState` |
| `data.illustration` | Atributo `app:illustration`, un drawable vectorial de la biblioteca | Parámetro `illustration: Painter` |
| `data.title` | Atributo `app:title` | Parámetro `title` |
| `data.description` | Atributo `app:description` | Parámetro `description` |
| `data.primaryActionLabel` | Atributo `app:primaryActionLabel` | Parámetro `primaryActionLabel` |
| `data.secondaryActionLabel` | Atributo `app:secondaryActionLabel` | Parámetro `secondaryActionLabel` |
| `config.size` | Atributo `app:size`: `sm` o `lg` | Parámetro `size: DsEmptyStateSize` |
| `accessibility.headingLevel` | Sin equivalente: Android no tiene niveles de encabezado; el título lleva `accessibilityHeading` | Sin equivalente: el título lleva `Modifier.semantics { heading() }` |
| `events.onPrimaryActionPress` | `setOnPrimaryActionClickListener` | Parámetro `onPrimaryActionPress` |
| `events.onSecondaryActionPress` | `setOnSecondaryActionClickListener` | Parámetro `onSecondaryActionPress` |

## Solo en esta plataforma

- En una pantalla, el `lg` se centra en el espacio que queda entre la barra superior y la barra de navegación, y se desplaza con el contenido si no cabe (pantalla horizontal, letra grande).
- Si las dos acciones no caben en una fila, se apilan a todo el ancho, con la principal arriba.

## Área táctil y texto

- La acción principal es un Button primary `md` en `lg` y `sm` en `sm`: su área táctil es la del Button, 48 × 48 dp como mínimo, aunque el botón se vea más pequeño.
- La acción secundaria es un Button secondary de la misma talla, con la misma área táctil que la principal.
- Los textos crecen con el tamaño de letra del sistema (sp) y bajan las acciones con ellos.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `empty-state.*`, y los de las acciones, de los del Button.
- El spot y el icono son drawables vectoriales de la biblioteca del DSDD: la línea toma `empty-state.illustration.icon.default` y el círculo, `empty-state.illustration.accent`, para que cambien con el tema.
- La ilustración no se anuncia: `importantForAccessibility="no"` en XML y `contentDescription = null` en Compose.

## Accesibilidad

- **Rol:** el bloque es una región de anuncio: `accessibilityLiveRegion="polite"` en XML y `Modifier.semantics { liveRegion = LiveRegionMode.Polite }` en Compose, el equivalente del `status` del contrato (por confirmar con TalkBack que se anuncia al aparecer).
- El título es un encabezado (`accessibilityHeading` en XML, `heading()` en Compose), para que TalkBack lo encuentre navegando por encabezados.
- El foco no se mueve al aparecer. Si la persona quitó lo último que había, el foco de accesibilidad va al título.
- Las acciones son Button: se llega con el gesto de deslizar y se activan con doble toque.

## Código

> **Ejemplos de referencia, sin compilar.**

### XML · Uso

```
<com.coppel.ds.DsEmptyStateView
    android:id="@+id/carritoVacio"
    android:tag="cart-empty-state"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    app:size="lg"
    app:illustration="@drawable/spot_carrito"
    app:title="Tu carrito está vacío"
    app:description="Agrega productos y aquí los verás antes de pagar"
    app:primaryActionLabel="Ver productos" />
```

### Jetpack Compose · Uso

```
DsEmptyState(
    modifier = Modifier.testTag("orders-empty-state"),
    size = DsEmptyStateSize.Lg,
    illustration = painterResource(R.drawable.spot_error),
    title = "No pudimos cargar tus pedidos",
    description = "Inténtalo de nuevo en unos minutos",
    primaryActionLabel = "Reintentar",
    onPrimaryActionPress = { viewModel.cargarPedidos() },
)
```

### Jetpack Compose · Componente

```
@Composable
fun DsEmptyState(
    title: String,
    modifier: Modifier = Modifier,
    size: DsEmptyStateSize = DsEmptyStateSize.Lg,
    illustration: Painter? = null,
    description: String? = null,
    primaryActionLabel: String? = null,
    onPrimaryActionPress: () -> Unit = {},
    secondaryActionLabel: String? = null,
    onSecondaryActionPress: () -> Unit = {},
) {
    val t = EmptyStateTokens.size(size)   // empty-state.size.<talla>.*
    val talla = if (size == DsEmptyStateSize.Lg) DsButtonSize.Md else DsButtonSize.Sm
    Column(
        modifier = modifier
            .widthIn(max = t.maxWidth)
            .padding(vertical = t.paddingVertical, horizontal = t.paddingHorizontal)
            .semantics { liveRegion = LiveRegionMode.Polite },
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        if (illustration != null) {
            Icon(illustration, contentDescription = null, tint = EmptyStateTokens.illustrationIcon, modifier = Modifier.size(t.illustrationSize))
            Spacer(Modifier.height(t.illustrationGap))
        }
        Text(title, style = t.titleTypography, color = EmptyStateTokens.titleText, textAlign = TextAlign.Center,
            modifier = Modifier.semantics { heading() })
        if (description != null) {
            Spacer(Modifier.height(t.textGap))
            Text(description, style = t.descriptionTypography, color = EmptyStateTokens.descriptionText, textAlign = TextAlign.Center)
        }
        if (primaryActionLabel != null) {
            Spacer(Modifier.height(t.actionsGap))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(t.actionGap, Alignment.CenterHorizontally),
                verticalArrangement = Arrangement.spacedBy(t.actionGap)) {
                DsButton(primaryActionLabel, onClick = onPrimaryActionPress, variant = DsButtonVariant.Primary, size = talla)
                if (secondaryActionLabel != null) {
                    DsButton(secondaryActionLabel, onClick = onSecondaryActionPress, variant = DsButtonVariant.Secondary, size = talla)
                }
            }
        }
    }
}
```

El spot lleva dos colores: con `Icon` y `tint` se pintaría entero de uno. Cómo se pasa el del círculo (`empty-state.illustration.accent`) a un drawable de dos colores queda por confirmar con desarrollo: un `Image` con el drawable que ya lleva sus dos colores de tema es la otra opción.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 20/11/2026 | Beta | Primera versión, desde el inventario del Empty State de Web de producción |
