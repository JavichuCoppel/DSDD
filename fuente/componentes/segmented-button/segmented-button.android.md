---
# BORRADOR (13/12/2026). Lo propio de Android; el contrato común está en segmented-button.contrato.json y la guía en segmented-button.guia.md.
component: segmented-button
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: RadioGroup horizontal del framework con un RadioButton sin círculo por segmento, y el fondo y los colores de los tokens (por confirmar con desarrollo)
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.3.0
    updated: 14/12/2026
    base: Vista propia del DSDD (DsSegmentedButton), un Row con Modifier.selectableGroup y un segmento seleccionable por opción, con los colores y medidas de los tokens; no el SegmentedButton de Material 3
---

# SegmentedButton · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del `RadioGroup` (por confirmar) | `Modifier.testTag` |
| `bindings.value` | El `RadioButton` marcado (`check`), con el `data.value` de cada segmento en su `tag` | Parámetro `value` |
| `config.type` | Atributo `app:dsType` del estilo `Widget.DSDD.SegmentedButton` (`text`, `detail`, `icon`, `image`; por confirmar); con `text` y `detail`, el icono de cada segmento va delante de la etiqueta | Parámetro `type`, `DsSegmentedButtonType.Text`, `.Detail`, `.Icon` o `.Image`; con `Text` y `Detail`, el `icon` de cada `DsSegmentedButtonItem` va delante de la etiqueta |
| `config.fullWidth` | `android:layout_width="match_parent"` y `android:layout_weight="1"` en cada segmento | Parámetro `fullWidth`: `Modifier.fillMaxWidth()` en la fila y `Modifier.weight(1f)` en cada segmento |
| `config.emphasized` | Atributo `app:dsEmphasized` (por confirmar) | Parámetro `emphasized`. Con `type` `Image` no se aplica: se pinta sin énfasis y se avisa en el log (por confirmar) |
| `accessibility.label` | `contentDescription` del `RadioGroup` (por confirmar que TalkBack lo lee al entrar) | `Modifier.semantics { contentDescription = … }` en la fila |
| `events.onValueChange` | `OnCheckedChangeListener` del `RadioGroup`, con el `tag` del segmento | Parámetro `onValueChange: (String) -> Unit` |

## Área táctil y texto

- Cada segmento: su área táctil, de 48 × 48 dp como mínimo.
- Con `config.type` `text`, `icon` o `image`, el segmento se ve de 30 dp de alto (`segmented-button.height`, 40, menos dos veces el relleno, 4, y dos veces el borde, 1), o de 46,4 con la etiqueta en dos líneas: el área crece hacia arriba y hacia abajo sin que crezca el control (`Modifier.minimumInteractiveComponentSize()`), y en ancho el segmento ya la cubre. Con `detail`, el segmento mide 47,8 (66 con la etiqueta en dos líneas; medido el 14/12/2026 con `sonda-cabe.mjs`), así que con una línea el área también crece hasta 48. Las áreas de dos segmentos vecinos no se pisan: van seguidos, sin hueco y sin solaparse.
- **La etiqueta en dos líneas:** si no cabe, se parte entre palabras (`Text` con `textAlign = TextAlign.Center`, `softWrap = true`, `Hyphens.None` y sin `maxLines`; en XML, `android:gravity="center"` y `android:hyphenationFrequency="none"`, por confirmar). El segmento crece con `segmented-button.padding-vertical` arriba y abajo, y todos se igualan al más alto: `Modifier.height(IntrinsicSize.Max)` en la fila y `fillMaxHeight()` en cada segmento. El icono de delante, centrado en el alto de la etiqueta (`Alignment.CenterVertically`). Con `image`, la imagen va centrada, de `segmented-button.image.height` de alto y como mucho el ancho del segmento sin su relleno (`ContentScale.Fit`): si no cabe, se reduce entera. Con `detail`, la etiqueta se parte igual y el detalle también, solo entre palabras.
- **Texto escalable (`fontScale`):** la etiqueta y el detalle, en sp, crecen con el tamaño de fuente del sistema; el segmento crece con ellos y, si no caben en una línea, pasan a la siguiente, solo entre palabras, sin `TextOverflow.Ellipsis` ni guiones (`Hyphens.None`). Ninguna palabra se parte ni se sale: cada segmento mide como mínimo su ancho intrínseco mínimo, el de su palabra más larga (`Modifier.width(IntrinsicSize.Min)` como suelo), y todos miden lo que el más ancho también cuando no caben (un `Layout` propio que da a cada segmento el mayor `minIntrinsicWidth` del grupo; por confirmar). Si entonces el carril no cabe, va en su propio desplazamiento horizontal (`Modifier.horizontalScroll(rememberScrollState())`; en XML, `HorizontalScrollView`), nunca la pantalla, y el segmento que recibe el foco (teclado o TalkBack) se trae a la vista (`BringIntoViewRequester` con `onFocusChanged`; por confirmar). La fila nunca se parte.

## Reglas de la plataforma

- No se usa el `SegmentedButton` de Material 3 (`SingleChoiceSegmentedButtonRow`) ni el `MaterialButtonToggleGroup` tal cual: el componente es de marca, igual que en iOS.
- El efecto de pulsación es el sombreado `segmented-button-item.unselected.bg.active`, no la onda de Material.
- La caja del elegido se desliza de un segmento a otro con `segmented-button.transition-duration` (`animateDpAsState` sobre su posición); sin movimiento si la persona ha quitado las animaciones del sistema.
- Los colores salen de los tokens `segmented-button.*` y `segmented-button-item.*`; nunca el `primary` del tema de Material.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** la fila es un grupo seleccionable (`Modifier.selectableGroup()`), y cada segmento, `Role.RadioButton` con `selected` en la semántica del elegido.

**TalkBack**

- Lee el nombre del grupo al entrar, y cada segmento con su etiqueta y su detalle, «botón de opción», «seleccionado» si lo está y su posición («2 de 3»).
- Un segmento de icono o de imagen se lee por su `data.label` (`contentDescription` del segmento; el icono o la imagen, con `contentDescription = null`).
- Con un icono delante de la etiqueta, el segmento se lee por su etiqueta y su detalle: el icono, con `contentDescription = null`.
- Doble toque elige el segmento, y el foco se queda en él.
- Con teclado físico o D-pad, las flechas pasan de un segmento a otro y Espacio o Intro lo eligen.

## Código

> **Ejemplos de referencia, sin compilar.** Los colores y medidas salen de los tokens (`segmented-button-item.selected.border.default` → `DsTokens.SegmentedButtonItemSelectedBorderDefault`).

### Compose · Plazo, con texto de detalle

```kotlin
val plazos = listOf(Triple("6", "6 meses", "$2,400 al mes"), Triple("12", "12 meses", "$1,250 al mes"), Triple("18", "18 meses", "$870 al mes"))
DsSegmentedButton(
    value = plazo,
    onValueChange = { plazo = it },
    accessibilityLabel = "Plazo",
    type = DsSegmentedButtonType.Detail,
    fullWidth = true,
    modifier = Modifier.testTag("credit-term"),
) {
    plazos.forEach { (valor, etiqueta, detalle) -> DsSegmentedButtonItem(value = valor, label = etiqueta, detail = detalle) }
}
```

### Compose · Monto del abono, con énfasis primario

```kotlin
DsSegmentedButton(value = monto, onValueChange = { monto = it }, accessibilityLabel = "Monto del abono", emphasized = true) {
    listOf("200" to "$200", "500" to "$500", "1000" to "$1,000").forEach { (valor, etiqueta) -> DsSegmentedButtonItem(value = valor, label = etiqueta) }
}
```

### Compose · Entrega, con un icono delante

```kotlin
DsSegmentedButton(value = entrega, onValueChange = { entrega = it }, accessibilityLabel = "Entrega", type = DsSegmentedButtonType.Detail, fullWidth = true) {
    DsSegmentedButtonItem(value = "home", label = "A domicilio", detail = "Llega mañana", icon = DsIcons.Home)
    DsSegmentedButtonItem(value = "store", label = "En tienda", detail = "Recoge hoy", icon = DsIcons.Store)
}
```

### Compose · Medio de pago, solo con imágenes

```kotlin
DsSegmentedButton(value = pago, onValueChange = { pago = it }, accessibilityLabel = "Medio de pago", type = DsSegmentedButtonType.Image, fullWidth = true) {
    DsSegmentedButtonItem(value = "coppel", label = "Crédito Coppel", image = DsLogos.CoppelPrimaryBlue, imageOnDark = DsLogos.CoppelPrimaryWhite)
    DsSegmentedButtonItem(value = "card", label = "Tarjeta", image = DsPayment.MetodosDePago)
}
```

### XML · Entrega

```xml
<RadioGroup
    android:id="@+id/delivery"
    android:orientation="horizontal"
    android:contentDescription="Entrega"
    android:background="@drawable/ds_segmented_button_bg">
    <RadioButton android:tag="home" android:text="A domicilio" android:button="@null"
        android:background="@drawable/ds_segmented_button_item_bg"
        android:textColor="@color/segmented_button_item_text" />
    <RadioButton android:tag="store" android:text="En tienda" android:button="@null"
        android:background="@drawable/ds_segmented_button_item_bg"
        android:textColor="@color/segmented_button_item_text" />
</RadioGroup>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
| 0.2.0 | 14/12/2026 | Beta | Contrato 0.2.0: un icono o un logotipo delante de la etiqueta con `config.type` `text` o `detail`, solo con dos segmentos; la etiqueta en dos líneas, entre palabras, si no cabe; tokens `segmented-button.leading.*`, `segmented-button.logo.height` y `segmented-button.padding-vertical` |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: `config.type` `image`, solo la imagen (`data.image` y su versión para fondo oscuro, `data.imageOnDark`), con dos o tres segmentos; se retira el logotipo delante de la etiqueta (`logo`); token `segmented-button.image.height` en lugar de `segmented-button.logo.height`. Sin énfasis primario con la imagen (constraint del contrato, 15/12/2026): su versión para fondo oscuro, solo en Coppel Dark |
