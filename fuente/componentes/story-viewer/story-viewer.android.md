---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de Android; el contrato común está en story-viewer.contrato.json y la guía en story-viewer.guia.md.
component: story-viewer
platform: android
technologies:
  xml:
    name: XML (Views)
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: DialogFragment a pantalla completa (DsStoryViewerFragment) con el avance dibujado por el DS, por confirmar con desarrollo
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: Dialog con DialogProperties(usePlatformDefaultWidth = false) y un Column con las dos franjas, por confirmar con desarrollo
---

# StoryViewer · Android

## Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de la vista raíz del fragmento | `Modifier.testTag` de `DsStoryViewer` |
| `data.total` | Propiedad `total` del `DsStoryProgressView` | Parámetro `total` |
| `data.title` | Texto del `TextView` del título y `paneTitle` de la ventana | Parámetro `title`, también `paneTitle` |
| `data.actionLabel` | Texto del `DsButton` de la franja de abajo; sin él, la franja se oculta | Parámetro `actionLabel` |
| `bindings.story` | Propiedad `story`, desde 1 | Parámetro `story` |
| `bindings.paused` | Propiedad `paused` | Parámetro `paused` |
| `config.duration` | Propiedad `duration`, en milisegundos | Parámetro `duration`, en milisegundos |
| `accessibility.closeLabel` | `contentDescription` del `DsIconButton` de cerrar | `label` del `DsIconButton` de cerrar |
| `accessibility.pauseLabel` | `contentDescription` del `DsIconButton` de pausa mientras avanza | `label` del `DsIconButton` de pausa mientras avanza |
| `accessibility.resumeLabel` | `contentDescription` del mismo `DsIconButton` detenido | `label` del mismo `DsIconButton` detenido |
| `accessibility.previousLabel` | `contentDescription` de la zona anterior, con `AccessibilityAction` de pulsar | `Modifier.semantics { contentDescription = …; role = Role.Button }` de la zona anterior |
| `accessibility.nextLabel` | `contentDescription` de la zona siguiente | `Modifier.semantics { contentDescription = …; role = Role.Button }` de la zona siguiente |
| `events.onStoryChange` | `setOnStoryChangeListener` | `onStoryChange` |
| `events.onPausedChange` | `setOnPausedChangeListener` | `onPausedChange` |
| `events.onNextGroup` | `setOnNextGroupListener` | `onNextGroup` |
| `events.onPreviousGroup` | `setOnPreviousGroupListener` | `onPreviousGroup` |
| `events.onAction` | `setOnActionListener` | `onAction` |
| `events.onClose` | `setOnCloseListener`, también con volver del sistema (`OnBackPressedCallback`) | `onClose`, también con `BackHandler` |

## Solo en esta plataforma

- **Zonas seguras.** El visor ocupa la ventana entera (`WindowCompat.setDecorFitsSystemWindows(false)`) y respeta las barras del sistema con
  `WindowInsets.safeDrawing`: las franjas nunca quedan debajo de la barra de estado ni de la de gestos.
- **Volver.** El gesto o el botón de volver cierran el visor (`onClose`), no la pantalla de detrás.

## Área táctil y texto

- La pausa es un IconButton `lg`: su área táctil, 48 × 48 dp.
- Cerrar es un IconButton `lg`: su área táctil, 48 × 48 dp.
- La acción es un Button `lg` a todo el ancho: su área táctil, 48 dp de alto como mínimo.
- Anterior es el tercio izquierdo de la historia: su área táctil, todo ese tercio, nunca menos de 48 × 48 dp.
- Siguiente son los dos tercios derechos de la historia: su área táctil, todo ese espacio, nunca menos de 48 × 48 dp.
- Las zonas anterior y siguiente acaban donde empiezan las franjas: no pisan la pausa, cerrar ni la acción.
- El título escala con el tamaño de fuente del sistema y se corta con puntos suspensivos en una línea; el nombre completo lo lee TalkBack.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `story-viewer.*` exportados al tema del DS; nunca un valor suelto.
- La pausa y cerrar son `DsIconButton` `tertiary-neutral` `lg`; la pausa, sin `toggleable`, cambia de icono (pause o play) y de nombre con `paused`, sin `stateDescription` de activado. La acción es un `DsButton` `primary` `lg`.
- El avance lo dibuja el DS (`DsStoryProgressView`): no es un `LinearProgressIndicator` por tramo. El tramo que avanza se llena con un
  `ValueAnimator` lineal (`story-viewer.progress.easing`) en `duration` milisegundos o en lo que dura el vídeo.
- Con «Quitar animaciones» (`ANIMATOR_DURATION_SCALE` a 0) o con TalkBack activo (`AccessibilityManager.isTouchExplorationEnabled`), el visor se abre detenido y las historias cambian sin fundido.
- El avance se detiene mientras se mantiene el dedo sobre la historia, mientras carga y cuando la pantalla deja de verse (`Lifecycle` en `STOPPED`), sin cambiar `paused`.
- Deslizar a los lados cambia de grupo y deslizar hacia abajo cierra: son atajos, siempre con su alternativa de un toque.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ventana de diálogo con `paneTitle` (el nombre del grupo).

**TalkBack**

- Al abrirse, anuncia el nombre del grupo y la historia («Historia 2 de 5») con su texto alternativo.
- Al cambiar de historia con anterior o siguiente, anuncia la nueva (`liveRegion` educado). Mientras avanza solo no anuncia nada: con TalkBack activo no avanza solo.
- El avance no se anuncia tramo a tramo: `clearAndSetSemantics {}` en el `DsStoryProgressView`.

**Orden del foco**

- Pausa, cerrar, anterior, siguiente y la acción. Con teclado externo, flecha izquierda y derecha cambian de historia y Escape cierra.

## Código

> **Ejemplos de referencia, sin compilar.**

### Jetpack Compose · Uso

```
DsStoryViewer(
    total = grupo.historias.size,
    title = grupo.nombre,
    actionLabel = historia.accion,
    story = historiaActual,
    onStoryChange = { historiaActual = it; vistas.marcar(grupo.id, it) },
    paused = detenido,
    onPausedChange = { detenido = it },
    onNextGroup = { abrirSiguiente() },
    onPreviousGroup = { abrirAnterior() },
    onAction = { abrir(historia.destino) },
    onClose = { grupoAbierto = "" },
    modifier = Modifier.testTag("home-stories-viewer"),
) {
    AsyncImage(model = historia.imagen, contentDescription = historia.textoAlternativo, contentScale = ContentScale.Crop)
}
```

### Jetpack Compose · Componente

```
@Composable
fun DsStoryViewer(
    total: Int, title: String, story: Int, onStoryChange: (Int) -> Unit,
    paused: Boolean, onPausedChange: (Boolean) -> Unit,
    onNextGroup: () -> Unit, onPreviousGroup: () -> Unit, onClose: () -> Unit,
    actionLabel: String? = null, onAction: () -> Unit = {}, duration: Long = 6000,
    modifier: Modifier = Modifier, content: @Composable () -> Unit,
) {
    val t = DsTheme.storyViewer
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false)) {
        Column(modifier.fillMaxSize().background(t.bg).windowInsetsPadding(WindowInsets.safeDrawing).padding(horizontal = t.paddingHorizontal)) {
            DsStoryProgress(total = total, current = story, duration = duration, running = !paused, onEnd = { if (story < total) onStoryChange(story + 1) else onNextGroup() })
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(title, Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                DsIconButton(variant = Tertiaryneutral, size = Lg, icon = if (paused) DsIcons.Play else DsIcons.Pause,
                    label = if (paused) "Reanudar" else "Pausar", onPress = { onPausedChange(!paused) })
                DsIconButton(variant = Tertiaryneutral, size = Lg, icon = DsIcons.Close, label = "Cerrar", onPress = onClose)
            }
            Box(Modifier.weight(1f).clip(RoundedCornerShape(t.content.radius))) {
                content()
                // Zonas: el tercio izquierdo vuelve (o onPreviousGroup en la primera) y el resto avanza (o onNextGroup en la última)
            }
            actionLabel?.let { DsButton(variant = Primary, size = Lg, label = it, onPress = onAction, modifier = Modifier.fillMaxWidth()) }
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión: el visor no existía en producción |
