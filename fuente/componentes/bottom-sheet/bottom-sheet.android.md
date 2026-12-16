---
# BORRADOR (16/11/2026). Lo propio de Android; el contrato común está en bottom-sheet.contrato.json y la guía en bottom-sheet.guia.md.
component: bottom-sheet
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: BottomSheetDialogFragment de Material Components para Android (tema Material 3), con un layout propio del DS
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 16/11/2026
    base: ModalBottomSheet de Material 3 para Compose, con el asa y la cabecera del DS
---

# BottomSheet · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (BottomSheetDialogFragment) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz | `Modifier.testTag` del contenido de la hoja |
| `data.title` | Texto del título del layout del DS | Parámetro `title` de `DsBottomSheet` |
| `bindings.open` | `show()` y `dismiss()` del `BottomSheetDialogFragment` | Se pinta mientras `open` es `true`; `onDismissRequest` avisa de que la persona la cierra |
| `config.dismissible` | `isCancelable`, `behavior.isDraggable`, el asa y la cruz de cerrar | `sheetState` con `confirmValueChange`, `ModalBottomSheetProperties(shouldDismissOnBackPress)`, el asa y la cruz, por confirmar |
| `accessibility.label` | `contentDescription` de la raíz cuando no hay título | `Modifier.semantics { paneTitle = … }` cuando no hay título |
| `accessibility.closeLabel` | `contentDescription` del IconButton de cerrar | `label` del `DsIconButton` de cerrar |
| `events.onClose` | `onCancel` del `BottomSheetDialogFragment` | `onDismissRequest`, que `DsBottomSheet` pasa a `onClose` |

## Solo en esta plataforma

- **Una sola altura.** XML: `behavior.skipCollapsed = true` y `state = STATE_EXPANDED`, con la hoja en `WRAP_CONTENT`. Compose: `rememberModalBottomSheetState(skipPartiallyExpanded = true)`. La hoja no pasa por la media pantalla de Material 3.
- **El tope de arriba** es `bottom-sheet.top-margin`: en XML, `behavior.maxHeight` es el alto de la ventana menos ese tope; en Compose, `Modifier.heightIn(max = …)` en el contenido de la hoja, por confirmar.
- **Sin `dismissible`**, la hoja no se arrastra: `behavior.isDraggable = false` en XML, y en Compose `confirmValueChange` rechaza el estado `Hidden`.

## Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área táctil, 48 × 48 dp, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button `lg`.
- El asa no se pulsa: no tiene área táctil propia. La hoja se arrastra desde toda la cabecera.
- El texto escala en sp con el tamaño de fuente del sistema; la hoja crece en alto hasta su tope y entonces solo se desplaza el contenido.

## Reglas de la plataforma

- Los colores, el radio, el borde y la sombra salen de los tokens `bottom-sheet.*`; el velo, de `bottom-sheet.scrim.bg`, en `scrimColor` (Compose) y sustituyendo al atenuado de la ventana (XML).
- El asa es la del DS, con `bottom-sheet.handle.*`: en Compose se pasa en `dragHandle`, y en XML, una vista propia en el layout en lugar de `BottomSheetDragHandleView`, que se anuncia como botón. Se marca como no importante para la accesibilidad.
- La hoja ocupa el ancho de la pantalla hasta `bottom-sheet.max-width`, centrada en horizontal (`sheetMaxWidth` en Compose, por confirmar).
- El relleno de abajo suma la zona segura de la barra de navegación del sistema (`WindowInsets.navigationBars`), y las acciones se quedan encima del teclado cuando hay un campo en el contenido.
- El botón y el gesto de volver cierran la hoja con `config.dismissible`, y no hacen nada sin él.
- Con las animaciones del sistema desactivadas, la hoja aparece sin desplazarse.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Al abrirse, TalkBack anuncia la ventana con su título y pone el foco en el título; lo de detrás no se alcanza.
- Deslizar recorre título, cerrar, contenido y acciones; doble toque activa.
- Cerrar con un toque hace lo mismo que arrastrar la hoja hacia abajo (WCAG 2.5.7).
- Con teclado físico: Tab recorre lo de dentro y Escape cierra con `config.dismissible`.

**Lector de pantalla**

- El título es el nombre de la ventana (`paneTitle` en Compose, el título del diálogo en XML) y se marca como encabezado.
- El asa no se anuncia.
- Al cerrarse, el foco vuelve a la vista que la abrió.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Título de la ventana.
- Descripción de contenido de cerrar.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`bottom-sheet.scrim.bg.default` → `@color/bottom_sheet_scrim_bg_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```kotlin
DsBottomSheetFragment.nuevo(
    title = getString(R.string.filtrar),
    dismissible = true,
).apply {
    contenido = { contenedor -> layoutInflater.inflate(R.layout.filtros_plp, contenedor, true) }
    acciones(primaria = getString(R.string.ver_resultados), secundaria = getString(R.string.cancelar))
    alPulsarPrimaria = { aplicarFiltros() }
}.show(parentFragmentManager, "plp-filters-sheet")
```

### XML · Hoja

```kotlin
class DsBottomSheetFragment : BottomSheetDialogFragment(R.layout.ds_bottom_sheet) {
    override fun onStart() {
        super.onStart()
        val dismissible = requireArguments().getBoolean("dismissible", true)
        isCancelable = dismissible
        dialog?.window?.setDimAmount(0f)                                       // el velo es bottom-sheet.scrim.bg, no el atenuado del sistema
        (dialog as BottomSheetDialog).behavior.apply {
            skipCollapsed = true                                               // una sola altura
            state = BottomSheetBehavior.STATE_EXPANDED
            isDraggable = dismissible
            maxHeight = resources.displayMetrics.heightPixels - resources.getDimensionPixelSize(R.dimen.bottom_sheet_top_margin)
        }
    }
}
```

### Jetpack Compose · Uso

```kotlin
if (abierta) DsBottomSheet(
    title = "Filtrar",
    onClose = { abierta = false },
    actions = {
        DsButton("Ver resultados", onPress = { aplicarFiltros() }, size = DsButtonSize.Lg, modifier = Modifier.fillMaxWidth())
        DsButton("Cancelar", onPress = { abierta = false }, variant = DsButtonVariant.Secondary, size = DsButtonSize.Lg, modifier = Modifier.fillMaxWidth())
    },
) {
    FiltrosPlp()
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsBottomSheet(
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    dismissible: Boolean = true,
    label: String? = null,
    closeLabel: String = "Cerrar",
    actions: @Composable ColumnScope.() -> Unit = {},
    content: @Composable ColumnScope.() -> Unit,
) {
    val estado = rememberModalBottomSheetState(
        skipPartiallyExpanded = true,                                          // una sola altura
        confirmValueChange = { dismissible || it != SheetValue.Hidden },
    )
    ModalBottomSheet(
        onDismissRequest = onClose,
        sheetState = estado,
        sheetMaxWidth = DsTokens.BottomSheetMaxWidth,
        shape = RoundedCornerShape(topStart = DsTokens.BottomSheetRadius, topEnd = DsTokens.BottomSheetRadius),
        containerColor = DsTokens.BottomSheetBgDefault,
        scrimColor = DsTokens.BottomSheetScrimBgDefault,                             // bottom-sheet.scrim.bg
        dragHandle = if (dismissible) ({ DsAsa() }) else null,                 // bottom-sheet.handle.*, sin semántica de botón
        properties = ModalBottomSheetProperties(shouldDismissOnBackPress = dismissible),
        modifier = modifier.border(DsTokens.BottomSheetBorderWidth, DsTokens.BottomSheetBorderDefault, RoundedCornerShape(topStart = DsTokens.BottomSheetRadius, topEnd = DsTokens.BottomSheetRadius))
            .semantics { paneTitle = title ?: label.orEmpty() },
    ) {
        Column(Modifier.padding(horizontal = DsTokens.BottomSheetPaddingHorizontal)
            .padding(top = if (dismissible) 0.dp else DsTokens.BottomSheetPaddingTopWithoutHandle, bottom = DsTokens.BottomSheetPaddingBottom) // con asa, el de arriba lo pone DsAsa
            .windowInsetsPadding(WindowInsets.navigationBars), verticalArrangement = Arrangement.spacedBy(DsTokens.BottomSheetGap)) {
            Cabecera(title, dismissible, closeLabel, onClose)                  // título (encabezado) y DsIconButton tertiary-neutral md
            Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()), content = content)
            Column(verticalArrangement = Arrangement.spacedBy(DsTokens.BottomSheetActionsGap), content = actions)
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 16/11/2026 | Beta | Primera versión, desde el BottomSheet de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.4.0 | 16/12/2026 | Beta | Sin asa, el relleno de arriba es `bottom-sheet.padding-top-without-handle` (CDS-T76) |
