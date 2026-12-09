---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en switch.contrato.json y la guía en switch.guia.md.
component: switch
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: UIControl propio, con el carril y el pulgar dibujados con CAShapeLayer
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Toggle con un ToggleStyle propio del DS
---

# Switch · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Etiqueta del `Toggle` |
| `data.helperText` | Propiedad `helperText` | Parámetro `helperText` |
| `bindings.checked` | `isOn`, con `sendActions(for: .valueChanged)` | `isOn: Binding<Bool>` |
| `config.size` | Propiedad `size`; las apps usan `.lg` | Parámetro `size`; las apps usan `.lg` |
| `config.labelHidden` | Propiedad `labelHidden`: la etiqueta pasa a `accessibilityLabel` | `.labelsHidden()` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.label` | `accessibilityLabel` | `.accessibilityLabel` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onCheckedChange` | `addTarget(_:action:for: .valueChanged)` | El `Binding` de `isOn`, o `.onChange(of:)` |

## Área táctil y texto

- **Área táctil:** la fila entera, con 44 × 44 pt como mínimo. El carril no crece: crece la fila, que mide lo que su área, con la etiqueta y el carril centrados en ella. Así, varios interruptores apilados en una lista no pisan sus áreas.
- En una lista de ajustes, la fila ocupa el ancho de su contenedor: la etiqueta al principio y el carril al final, como en Ajustes de iOS.
- **Texto escalable:** Tipo dinámico, la etiqueta y el texto de ayuda escalan con el ajuste del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `switch.*`, como colores dinámicos que cambian con el tema: nunca un color suelto.
- No se usa `UISwitch`: su tamaño es fijo y no admite el contorno del carril apagado. El carril y el pulgar se dibujan con `CAShapeLayer` en UIKit y con `Capsule` y `Circle` en SwiftUI.
- Con «Reducir movimiento», el pulgar cambia de lado sin desplazarse.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `switch`. SwiftUI conserva la semántica del `Toggle` con un estilo propio (por confirmar). En UIKit, el control propio declara el rasgo `.toggleButton` (iOS 17) y su `accessibilityValue`.

**VoiceOver**

- Lee la etiqueta, el rol («Interruptor»), el valor («activado» o «desactivado») y el texto de ayuda, y añade la pista «Toca 2 veces para alternar».
- Doble toque para activar o desactivar. Espacio con teclado externo.
- Al alternar, VoiceOver anuncia el valor nuevo.

## Código

### UIKit · Básico

```
let notifications = DSSwitch()
notifications.label = "Notificaciones"
notifications.size = .lg
notifications.accessibilityIdentifier = "settings-notifications"
notifications.addTarget(self, action: #selector(notificationsChanged), for: .valueChanged)
```

### SwiftUI · Básico

```
@State private var notifications = true

Toggle("Notificaciones", isOn: $notifications)
    .toggleStyle(DSSwitchStyle(size: .lg, helperText: "Avisos de tus pedidos y pagos"))
    .accessibilityIdentifier("settings-notifications")
```

### SwiftUI · Estados

```
Toggle("Modo oscuro", isOn: $darkMode)
    .toggleStyle(DSSwitchStyle(size: .lg))
Toggle("Inicio de sesión con huella", isOn: $biometrics)
    .toggleStyle(DSSwitchStyle(size: .lg))
    .disabled(true)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Switch de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
