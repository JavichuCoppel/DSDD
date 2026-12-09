---
# BORRADOR (08/12/2026, CDS-T61). Lo propio de iOS; el contrato común está en story-viewer.contrato.json y la guía en story-viewer.guia.md.
component: story-viewer
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: UIViewController presentado con modalPresentationStyle .fullScreen (DsStoryViewerController), con el avance dibujado por el DS, por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 08/12/2026
    base: Vista en fullScreenCover con un VStack de las dos franjas, por confirmar con desarrollo
---

# StoryViewer · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` de la vista raíz | `.accessibilityIdentifier` de `DsStoryViewer` |
| `data.total` | Propiedad `total` de `DsStoryProgressView` | Parámetro `total` |
| `data.title` | Texto del `UILabel` del título, con el rasgo `.header` | Parámetro `title`, un `Text` con `.accessibilityAddTraits(.isHeader)` |
| `data.actionLabel` | Título del `DsButton` de la franja de abajo; sin él, la franja se oculta | Parámetro `actionLabel` |
| `bindings.story` | Propiedad `story`, desde 1 | `Binding<Int>` `story` |
| `bindings.paused` | Propiedad `isPaused` | `Binding<Bool>` `paused` |
| `config.duration` | Propiedad `duration`, en milisegundos | Parámetro `duration`, en milisegundos |
| `accessibility.closeLabel` | `accessibilityLabel` del `DsIconButton` de cerrar | `label` del `DsIconButton` de cerrar |
| `accessibility.pauseLabel` | `accessibilityLabel` del `DsIconButton` de pausa mientras avanza | `label` del `DsIconButton` de pausa mientras avanza |
| `accessibility.resumeLabel` | `accessibilityLabel` del mismo `DsIconButton` detenido, sin el rasgo `.selected` | `label` del mismo `DsIconButton` detenido |
| `accessibility.previousLabel` | `accessibilityLabel` de la zona anterior, con el rasgo `.button` | `.accessibilityLabel` de la zona anterior, con `.isButton` |
| `accessibility.nextLabel` | `accessibilityLabel` de la zona siguiente, con el rasgo `.button` | `.accessibilityLabel` de la zona siguiente, con `.isButton` |
| `events.onStoryChange` | Cierre `onStoryChange` | `.onChange(of: story)` |
| `events.onPausedChange` | Cierre `onPausedChange` | `.onChange(of: paused)` |
| `events.onNextGroup` | Cierre `onNextGroup` | Cierre `onNextGroup` |
| `events.onPreviousGroup` | Cierre `onPreviousGroup` | Cierre `onPreviousGroup` |
| `events.onAction` | Cierre `onAction` | Cierre `onAction` |
| `events.onClose` | Cierre `onClose`, también con `accessibilityPerformEscape` | Cierre `onClose`, también con `.accessibilityAction(.escape)` |

## Solo en esta plataforma

- **Zonas seguras.** Las franjas van dentro de `safeAreaLayoutGuide` (`.safeAreaPadding` en SwiftUI): nunca debajo de la isla dinámica, la
  barra de estado ni el indicador de inicio.
- **Cerrar con el gesto.** Deslizar hacia abajo cierra el visor; con VoiceOver, el gesto de escape (dos dedos en Z) también.

## Área táctil y texto

- La pausa es un IconButton `lg`: su área táctil, 44 × 44 pt como mínimo.
- Cerrar es un IconButton `lg`: su área táctil, 44 × 44 pt como mínimo.
- La acción es un Button `lg` a todo el ancho: su área táctil, 44 pt de alto como mínimo.
- Anterior es el tercio izquierdo de la historia: su área táctil, todo ese tercio, nunca menos de 44 × 44 pt.
- Siguiente son los dos tercios derechos de la historia: su área táctil, todo ese espacio, nunca menos de 44 × 44 pt.
- Las zonas anterior y siguiente acaban donde empiezan las franjas: no pisan la pausa, cerrar ni la acción.
- El título crece con Dynamic Type y se corta en una línea; el nombre completo lo lee VoiceOver.

## Reglas de la plataforma

- Los colores, las medidas y el movimiento salen de los tokens `story-viewer.*` exportados al tema del DS; nunca un valor suelto.
- La pausa y cerrar son `DsIconButton` `tertiary-neutral` `lg`; la pausa, sin `toggleable`, cambia de icono (pause o play) y de nombre con `paused`, sin el rasgo `.selected`. La acción es un `DsButton` `primary` `lg`.
- El avance lo dibuja el DS (`DsStoryProgressView`), no un `UIProgressView` por tramo. El tramo que avanza se llena en línea recta
  (`story-viewer.progress.easing`) en `duration` milisegundos o en lo que dura el vídeo.
- Con «Reducir movimiento» (`UIAccessibility.isReduceMotionEnabled`) o con VoiceOver activo (`UIAccessibility.isVoiceOverRunning`), el visor se abre detenido y las historias cambian sin fundido.
- El avance se detiene mientras se mantiene el dedo sobre la historia, mientras carga y cuando la app pasa a segundo plano (`scenePhase` distinto de `.active`), sin cambiar `paused`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** vista modal (`accessibilityViewIsModal = true`) a pantalla completa.

**VoiceOver**

- Al abrirse, el foco va al título del grupo; cada historia se anuncia con su posición («Historia 2 de 5») y su texto alternativo.
- Al cambiar de historia con anterior o siguiente, se anuncia la nueva (`UIAccessibility.post(notification: .layoutChanged, …)`).
- El avance no se anuncia tramo a tramo (`.accessibilityHidden(true)`).

**Orden del foco**

- Título, pausa, cerrar, anterior, siguiente y la acción. Con teclado externo, flecha izquierda y derecha cambian de historia y Escape cierra.

## Código

> **Ejemplos de referencia, sin compilar.**

### SwiftUI · Uso

```
DsStoryViewer(
    total: grupo.historias.count, title: grupo.nombre, actionLabel: historia.accion,
    story: $historiaActual, paused: $detenido,
    onNextGroup: abrirSiguiente, onPreviousGroup: abrirAnterior,
    onAction: { abrir(historia.destino) }, onClose: { grupoAbierto = "" }
) {
    AsyncImage(url: historia.imagen) { $0.resizable().scaledToFill() } placeholder: { DsTheme.storyViewer.content.bg }
        .accessibilityLabel(historia.textoAlternativo)
}
.accessibilityIdentifier("home-stories-viewer")
```

### SwiftUI · Componente

```
struct DsStoryViewer<Content: View>: View {
    let total: Int; let title: String; var actionLabel: String? = nil
    @Binding var story: Int; @Binding var paused: Bool
    var duration: Int = 6000
    var onNextGroup: () -> Void; var onPreviousGroup: () -> Void; var onAction: () -> Void = {}; var onClose: () -> Void
    @ViewBuilder var content: Content

    var body: some View {
        let t = DsTheme.storyViewer
        VStack(spacing: t.contentGap) {
            DsStoryProgress(total: total, current: story, duration: duration, running: !paused) {
                if story < total { story += 1 } else { onNextGroup() }
            }
            HStack {
                Text(title).lineLimit(1).accessibilityAddTraits(.isHeader)
                Spacer()
                DsIconButton(.tertiaryNeutral, .lg, icon: paused ? .play : .pause, label: paused ? "Reanudar" : "Pausar") { paused.toggle() }
                DsIconButton(.tertiaryNeutral, .lg, icon: .close, label: "Cerrar", action: onClose)
            }
            content
                .clipShape(RoundedRectangle(cornerRadius: t.content.radius))
                // Zonas: el tercio izquierdo vuelve (o onPreviousGroup en la primera) y el resto avanza (o onNextGroup en la última)
            if let actionLabel { DsButton(.primary, .lg, label: actionLabel, action: onAction).frame(maxWidth: .infinity) }
        }
        .padding(.horizontal, t.paddingHorizontal)
        .background(t.bg)
        .accessibilityAction(.escape, onClose)
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión: el visor no existía en producción |
