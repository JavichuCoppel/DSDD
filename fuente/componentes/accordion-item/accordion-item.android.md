---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en accordion-item.contrato.json y la guía en accordion-item.guia.md.
component: accordion-item
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Row clickable propia del DS para la cabecera y AnimatedVisibility para el panel
---

# AccordionItem · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en la sección |
| `data.value` | Parámetro `value` |
| `data.title` | Parámetro `title` |
| `config.size` | Lo pasa el `DsAccordion` |
| `state.open` | Lo calcula el `DsAccordion`: `value in abiertas` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |

## Área táctil y texto

- **Área táctil:** la cabecera entera, de lado a lado, y nunca menos de 48 × 48 dp (`minimumInteractiveComponentSize`).
- **Texto escalable:** el título, en sp, crece hacia abajo; el icono se queda arriba.

## Reglas de la plataforma

- La cabecera es una `Row` con `Modifier.clickable(role = Role.Button)` y su indicación de pulsado con `accordion-item.header.bg.active`.
- El panel entra y sale con `AnimatedVisibility` en `accordion-item.transition-duration`; el icono gira con `animateFloatAsState`. Con las animaciones del sistema desactivadas, cambian al momento.
- El anillo de foco de teclado se dibuja por dentro de la cabecera.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Button`, con `heading()`

**Semántica**

- `Modifier.semantics { heading(); stateDescription = … }`, con «Expandido» o «Contraído», y las acciones `expand` y `collapse` (por confirmar). El estado no se repite en `contentDescription`: el nombre es el título.
- El icono va sin `contentDescription`.

## Código

> **Ejemplos de referencia, sin compilar.**

### Jetpack Compose · Componente

```kotlin
@Composable
fun AccordionScope.DsAccordionItem(
    value: String,
    title: String,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    content: @Composable () -> Unit,
) {
    val abierta = value in abiertas
    val medidas = Size.accordionItem.de(size) // la talla la fija el DsAccordion (AccordionScope)
    val giro by animateFloatAsState(if (abierta) 180f else 0f, tween(Motion.accordionItem.transitionDuration))
    Column(modifier) {
        Row(
            Modifier
                .fillMaxWidth()
                .heightIn(min = medidas.minHeight)
                .clickable(enabled = enabled && this@DsAccordionItem.enabled, role = Role.Button) { alternar(value) }
                .semantics { heading(); stateDescription = if (abierta) "Expandido" else "Contraído" }
                .padding(horizontal = medidas.paddingHorizontal, vertical = medidas.paddingVertical),
            verticalAlignment = Alignment.Top,
        ) {
            DsText(title, Modifier.weight(1f), style = AccordionItemTokens.title(size), color = AccordionItemTokens.headerText(enabled))
            Icon(DsIcons.ChevronDown, contentDescription = null, Modifier.size(medidas.iconSize).rotate(giro), tint = AccordionItemTokens.headerIcon(enabled))
        }
        AnimatedVisibility(abierta) { Box(Modifier.padding(start = medidas.paddingHorizontal, end = medidas.paddingHorizontal, bottom = medidas.panelPaddingBottom)) {
            CompositionLocalProvider(LocalContentColor provides AccordionItemTokens.panelText(enabled)) { content() } // los componentes de dentro conservan su color
        } }
        HorizontalDivider(thickness = Size.accordion.borderWidth, color = AccordionTokens.border)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto del panel, en su token `accordion-item.panel.text`: más claro que el título, y en gris al deshabilitar (CDS-T76) |
