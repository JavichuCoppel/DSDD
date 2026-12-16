---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en modal.contrato.json y la guía en modal.guia.md.
component: modal
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: DialogFragment con un layout propio del DS (Material Components para Android, tema Material 3)
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Dialog de Compose (androidx.compose.ui.window) con una Surface propia del DS
---

# Modal · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (DialogFragment) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz | `Modifier.testTag` en la `Surface` |
| `data.title` | Texto del título del layout del DS | Parámetro `title` de `DsModal` |
| `data.description` | Texto de la descripción del layout del DS | Parámetro `description` |
| `bindings.open` | `show()` y `dismiss()` del `DialogFragment` | Se pinta mientras `open` es `true`; `onDismissRequest` avisa de que la persona lo cierra |
| `config.variant` | Argumento `variant`, que pinta el icono del tipo | Parámetro `variant` |
| `config.size` | Argumento `size`, que limita el ancho de la caja | Parámetro `size`, con `widthIn(max = …)` |
| `config.dismissible` | `isCancelable`, más la cruz de cerrar | `DialogProperties(dismissOnBackPress, dismissOnClickOutside)` y la cruz de cerrar |
| `accessibility.label` | `contentDescription` de la raíz cuando no hay título | `Modifier.semantics { contentDescription = … }` |
| `accessibility.urgent` | Sin rol propio en Android: TalkBack anuncia la ventana con su título, por confirmar | Sin rol propio en Android: `paneTitle` con el título, por confirmar |
| `accessibility.closeLabel` | `contentDescription` del IconButton de cerrar | `label` del `DsIconButton` de cerrar |
| `events.onClose` | `onCancel` del `DialogFragment` | `onDismissRequest`, que `DsModal` pasa a `onClose` |

## Variantes

| Variante | XML | Jetpack Compose |
|---|---|---|
| `default` | Caja con `modal.default.*`, sin icono | `Surface` con `modal.default.*`, sin icono |
| `info` · `success` · `warning` · `error` | Caja con `modal.<variante>.*` y el icono del tipo delante del título | `Surface` con `modal.<variante>.*` y el icono del tipo delante del título |

## Área táctil y texto

- Cerrar es un IconButton `md`: se ve más pequeño y su área táctil, 48 × 48 dp, la amplía sin crecer.
- Los Button de las acciones tienen su propia área, la del Button.
- El texto escala en sp con el tamaño de fuente del sistema; la caja crece en alto y solo el contenido se desplaza.

## Reglas de la plataforma

- Los colores, el radio y la sombra salen de los tokens `modal.*`; el velo, de `modal.scrim.bg`, sustituyendo al atenuado de la ventana de Android.
- La caja ocupa el ancho de la pantalla menos `modal.margin` a cada lado, hasta `modal.size.<talla>.max-width`; sin el ancho por defecto de la plataforma (`usePlatformDefaultWidth = false`).
- Las acciones van apiladas, a todo el ancho y con el `primary` arriba, salvo que dos quepan en fila en una tablet.
- El botón y el gesto de volver cierran el modal con `config.dismissible`, y no hacen nada sin él.
- Con las animaciones del sistema desactivadas, la caja aparece sin desplazarse.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Al abrirse, TalkBack anuncia el título de la ventana y pone el foco dentro; lo de detrás no se alcanza.
- Deslizar recorre título, descripción, contenido, acciones y cerrar; doble toque activa.
- Con teclado físico: Tab recorre lo de dentro y Escape cierra con `config.dismissible`.

**Lector de pantalla**

- El título es el nombre de la ventana (`paneTitle` en Compose, el título del diálogo en XML).
- Al cerrarse, el foco vuelve a la vista que lo abrió.
- Cerrar se anuncia con `accessibility.closeLabel` y «botón».

**Propiedades de accesibilidad**

- Título de la ventana.
- Descripción de contenido de cerrar.

## Código

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`modal.scrim.bg.default` → `@color/modal_scrim_bg_default`). Cada ficha enseña solo los de su tecnología.

### XML · Uso

```kotlin
DsModalFragment.nuevo(
    title = getString(R.string.eliminar_producto_titulo),
    description = getString(R.string.eliminar_producto_texto),
    size = DsModalSize.Sm,
    dismissible = true,
).apply {
    acciones(secundaria = getString(R.string.cancelar), primaria = getString(R.string.si_eliminar), primariaPeligrosa = true)
    alPulsarPrimaria = { eliminar() }
}.show(parentFragmentManager, "cart-remove-confirm")
```

### XML · Ventana

```kotlin
class DsModalFragment : DialogFragment(R.layout.ds_modal) {
    override fun onStart() {
        super.onStart()
        dialog?.window?.apply {
            setBackgroundDrawable(ColorDrawable(Color.TRANSPARENT))          // la caja pinta su propio fondo
            setDimAmount(0f)                                                  // el velo es modal.scrim.bg, no el atenuado del sistema
            setLayout(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
        }
        isCancelable = requireArguments().getBoolean("dismissible", true)
    }
}
```

### Jetpack Compose · Uso

```kotlin
if (abierto) DsModal(
    title = "¿Quieres eliminar este producto?",
    description = "Se quitará de tu carrito.",
    size = DsModalSize.Sm,
    onClose = { abierto = false },
    actions = {
        DsButton("Sí, eliminar", onPress = { eliminar() }, variant = DsButtonVariant.Danger, modifier = Modifier.fillMaxWidth())
        DsButton("Cancelar", onPress = { abierto = false }, variant = DsButtonVariant.Secondary, modifier = Modifier.fillMaxWidth())
    },
)
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsModal(
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    description: String? = null,
    variant: DsModalVariant = DsModalVariant.Default,
    size: DsModalSize = DsModalSize.Md,
    dismissible: Boolean = true,
    label: String? = null,
    closeLabel: String = "Cerrar",
    actions: @Composable ColumnScope.() -> Unit = {},
    content: @Composable ColumnScope.() -> Unit = {},
) {
    Dialog(
        onDismissRequest = { if (dismissible) onClose() },
        properties = DialogProperties(dismissOnBackPress = dismissible, dismissOnClickOutside = dismissible, usePlatformDefaultWidth = false),
    ) {
        Box(Modifier.fillMaxSize().background(DsTokens.ModalScrimBgDefault), contentAlignment = Alignment.Center) {   // modal.scrim.bg
            Surface(
                shape = RoundedCornerShape(DsTokens.ModalRadius), color = variant.bg, shadowElevation = DsTokens.ModalShadow,
                border = BorderStroke(DsTokens.ModalBorderWidth, variant.border),   // modal.<variante>.border: separa la caja del velo en Dark
                modifier = modifier.padding(DsTokens.ModalMargin).widthIn(min = DsTokens.ModalMinWidth, max = size.maxWidth)
                    .semantics { paneTitle = title ?: label.orEmpty() },
            ) {
                Column(Modifier.padding(DsTokens.ModalPadding), verticalArrangement = Arrangement.spacedBy(DsTokens.ModalGap)) {
                    Cabecera(title, variant, dismissible, closeLabel, onClose)       // icono, título y DsIconButton de cerrar
                    Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState())) {
                        description?.let { Text(it, style = DsType.bodyMd, color = DsTokens.ModalDescriptionTextDefault) }
                        content()
                    }
                    Column(verticalArrangement = Arrangement.spacedBy(DsTokens.ModalActionsGap), content = actions)
                }
            }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el Modal y el Dialog de producción |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 09/12/2026 | Beta | Nombres de token del código de ejemplo, los que genera `herramientas/tokens` (CDS-T116, F3) |
| 0.6.0 | 16/12/2026 | Beta | La descripción, en su token `modal.description.text`, más clara que el título (CDS-T76) |
