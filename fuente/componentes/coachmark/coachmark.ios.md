---
component: coachmark
platform: ios
technologies:
  swiftui:
    name: SwiftUI
    status: planned
    version: 0.1.0
    updated: 15/11/2026
    base: TipKit (iOS 17+) o UIKit personalizado
---

# Coachmark · iOS

## Cómo se llama cada parte del contrato

| Contrato | SwiftUI / TipKit (iOS 17+) |
|---|---|
| `componentId` | por confirmar |
| `data.totalSteps` | por confirmar |
| `data.title` | `title` de `Tip` / `Text` en `popoverTip` |
| `data.description` | `message` de `Tip` / `Text` secundario |
| `bindings.open` | `isPresented` / reglas de `Tip` |
| `bindings.currentStep` | por confirmar (TipKit no gestiona pasos) |
| `config.placement` | `arrowEdge` en `popoverTip` (top, bottom, leading, trailing) |
| `config.align` | por confirmar |
| `accessibility.label` | `accessibilityLabel` |
| `accessibility.stepLabel` | `accessibilityValue` del contador |
| `accessibility.closeLabel` | `accessibilityLabel` del botón de cerrar |
| `events.onOpenChange` | `onDismiss` / `tip.invalidate(reason:)` |
| `events.onStepChange` | por confirmar |

## Solo en esta plataforma

- **Pendiente de decisión.** El estado `planned` refleja que la implementación iOS necesita resolver una pregunta de plataforma antes de comenzar (ver `openQuestions` del contrato).
- **TipKit (iOS 17+):** `popoverTip` resuelve el anclaje y la flecha de forma nativa. No gestiona pasos: se necesita una capa adicional que mantenga `currentStep` y componga el contenido del `Tip`.
- **iOS < 17:** se necesita una implementación UIKit propia con `UIPopoverPresentationController` o una vista `UIView` flotante con flecha dibujada en `CAShapeLayer`. Esto es un trabajo significativo; de ahí el `planned`.
- El botón volver (gesto de deslizamiento) cierra el coachmark y emite `onOpenChange(false)`.

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `md` (`icon-button.size.md.*`) y amplía su área de toque, 44 × 44 pt, sin crecer visualmente.
- Anterior es un Button `md`: mide menos de alto y amplía su área de toque, 44 pt de alto como mínimo, sin crecer.
- Siguiente es un Button `md`, como Anterior: su área de toque, 44 pt de alto como mínimo.
- El texto respeta Dynamic Type (escala con el ajuste del sistema); sin unidades fijas en puntos.

## Reglas de la plataforma

- El coachmark no bloquea la interacción con la pantalla de fondo (`isModal: false` en la hoja de presentación).
- En iPhone, si el elemento señalado está cerca del borde, la tarjeta hace flip automático.

## Accesibilidad

- El elemento raíz lleva `accessibilityViewIsModal = false` (el contenido de fondo sigue siendo accesible con VoiceOver).
- El foco de VoiceOver va al botón principal («Siguiente», o «Entendido» en el último paso) al mostrarse.
- El contador lleva `accessibilityValue` para que VoiceOver anuncie el paso.
- El gesto de rotor «Escape» (Z) cierra el coachmark.

## Código

```swift
// por confirmar — pendiente de decisión sobre versión mínima iOS
// Opción TipKit (iOS 17+):
struct FiltersTip: Tip {
    var title: Text { Text("Filtros avanzados") }
    var message: Text? { Text("Desde aquí puedes filtrar por talla, color y precio.") }
}
// Ver openQuestions del contrato para la decisión pendiente.
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Planned | Primera propuesta del componente |
| 0.2.0 | 16/11/2026 | Planned | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
