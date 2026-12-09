---
# BORRADOR (28/11/2026, CDS-T58). Lo propio de iOS; el contrato común está en countdown.contrato.json y la guía en countdown.guia.md.
component: countdown
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 28/11/2026
    base: Vista propia, DSCountdownView, sobre UIStackView con UILabel, y la pausa como DSIconButton; por confirmar con desarrollo
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 28/11/2026
    base: Vista propia, DSCountdown, sobre TimelineView, con Text y DSIconButton para la pausa; por confirmar con desarrollo
---

# Countdown · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier(_:)` |
| `data.endsAt` | `endsAt: Date`, que la vista lee de un texto ISO 8601 con `ISO8601DateFormatter` | `endsAt: Date` |
| `data.label` | `label` | `label` |
| `data.endedText` | `endedText` | `endedText` |
| `bindings.paused` | `isPaused` | `paused: Binding<Bool>` |
| `config.variant` | `variant` (`.boxed`, `.inline`) | `variant` |
| `config.size` | `size` (`.md`, `.lg`) | `size` |
| `config.seconds` | `seconds` (`.lastHour`, `.always`, `.never`) | `seconds` |
| `config.pausable` | `isPausable` | `pausable` |
| `accessibility.pauseLabel` | `accessibilityLabel` del `DSIconButton` de la pausa mientras la cuenta se actualiza | `pauseLabel` |
| `accessibility.resumeLabel` | `accessibilityLabel` del `DSIconButton` de la pausa mientras está detenida | `resumeLabel` |
| `events.onPausedChange` | `onPausedChange` | el cambio de `paused` |
| `events.onEnd` | `onEnd` | `onEnd` |

## Variantes

| Variante | UIKit | SwiftUI |
|---|---|---|
| `boxed` | `UIStackView` vertical con la etiqueta y una fila de cajas que pasa a vertical con los tamaños de letra de accesibilidad | `VStack` con la etiqueta y un `ViewThatFits` entre una fila de cajas y dos filas; las cajas comparten ancho con un `Grid` |
| `inline` | Un `UILabel` con `NSAttributedString` (las cifras en `countdown.inline.value-font-weight`) y la pausa detrás | Un `Text` concatenado y la pausa detrás |

## Área táctil y texto

- La pausa es un IconButton `sm`: su área táctil, 44 × 44 pt.
- Lo demás no se pulsa y no tiene área.
- Las cifras usan `monospacedDigit()`, para que la cuenta no baile al cambiar.
- El texto sigue Dynamic Type; las cajas crecen con él y, con los tamaños de accesibilidad, pasan a dos filas sin partir una unidad.

## Reglas de la plataforma

- Los colores, las tipografías y las medidas salen del tema del DS, que lee los tokens `countdown.*`; la pausa, de los del IconButton.
- En SwiftUI la cuenta se pinta con `TimelineView(.periodic(from:by:))` cada segundo; con `paused`, se congela el último instante pintado. En UIKit, un `Timer` en el bucle principal, en el modo `.common`, para que siga al hacer scroll.
- El tiempo que falta es `endsAt` menos `Date.now` en cada tic, nunca un contador que resta.
- `onEnd` se emite una vez al llegar a `endsAt`, aunque la cuenta esté detenida.
- Las cifras cambian sin transición (sin `contentTransition(.numericText())`), también con Reducir movimiento.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** temporizador: un elemento con el rasgo `updatesFrequently` y `accessibilityLabel` con la cuenta en palabras.

**VoiceOver**

- La cuenta se lee como un solo elemento (`accessibilityElement(children: .ignore)`), con la etiqueta y el tiempo en palabras («Termina en
  2 días, 8 horas y 24 minutos»). El rasgo `updatesFrequently` evita que VoiceOver lea cada cambio, y la etiqueta se reescribe una vez por minuto.
- `endedText` se anuncia una vez con `AccessibilityNotification.Announcement` (SwiftUI) o `UIAccessibility.post(notification: .announcement)` (UIKit).
- La pausa se anuncia como botón con el nombre de lo que hará, que cambia al pulsarla: «Pausar la cuenta regresiva» o «Reanudar la cuenta regresiva». No es un botón de alternar: sin el rasgo `.isSelected`.

**Orden del foco**

- La cuenta y después la pausa.

## Código

> **Ejemplos de referencia, sin compilar.**

### UIKit · Uso

```
let cuenta = DSCountdownView()
cuenta.label = "Termina en"
cuenta.endsAt = ISO8601DateFormatter().date(from: "2026-12-01T23:59:00-06:00")!
cuenta.endedText = "La oferta terminó"
cuenta.onEnd = { [weak self] in self?.ocultarComprar() }
cuenta.accessibilityIdentifier = "hot-sale-countdown"
```

### SwiftUI · Uso

```
DSCountdown(label: "Termina en", endsAt: finDeOferta, endedText: "La oferta terminó",
            paused: $pausada, onEnd: { ofertaVigente = false })
    .accessibilityIdentifier("hot-sale-countdown")
```

### SwiftUI · Componente

```
struct DSCountdown: View {
    let label: String
    let endsAt: Date
    var endedText: String? = nil
    var variant: CountdownVariant = .boxed
    var size: CountdownSize = .md
    var seconds: CountdownSeconds = .lastHour
    var pausable = true
    @Binding var paused: Bool
    var onEnd: () -> Void = {}
    var pauseLabel = "Pausar la cuenta regresiva"
    var resumeLabel = "Reanudar la cuenta regresiva"
    @State private var congelado = Date.now

    var body: some View {
        // Cada segundo: con last-hour, los segundos aparecen al entrar en la última hora. Lo que no cambia, SwiftUI no lo vuelve a pintar
        TimelineView(.periodic(from: .now, by: 1)) { contexto in
            let ahora = paused ? congelado : contexto.date
            let falta = max(0, endsAt.timeIntervalSince(ahora))
            if falta == 0, let endedText {
                Text(endedText)
            } else {
                let unidades = Cuenta.partes(falta, seconds: seconds)
                HStack(alignment: .bottom) {
                    VStack(alignment: .leading) {
                        Text(label)
                        FilaDeCajas(unidades: unidades, variant: variant, size: size)
                    }
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel("\(label) \(Cuenta.enPalabras(unidades))")
                    .accessibilityAddTraits(.updatesFrequently)
                    if pausable {
                        DSIconButton(icon: paused ? .play : .pause, label: paused ? resumeLabel : pauseLabel,
                                     variant: .tertiaryNeutral, size: .sm) { congelado = .now; paused.toggle() }
                    }
                }
            }
        }
        .task(id: endsAt) {
            try? await Task.sleep(for: .seconds(max(0, endsAt.timeIntervalSinceNow)))
            if let endedText { AccessibilityNotification.Announcement(endedText).post() }
            onEnd()
        }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 28/11/2026 | Beta | Primera versión, desde el Timer de iOS y el BodyCountDown de iOS Retail México (en trabajo) |
