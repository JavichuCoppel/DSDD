---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en tooltip.contrato.json y la guía en tooltip.guia.md.
component: tooltip
platform: ios
technologies:
  uikit:
    name: UIKit
    status: planned
    version: 0.2.0
    updated: 15/11/2026
    base: UIToolTipInteraction, solo con puntero (iPad y Mac)
  swiftui:
    name: SwiftUI
    status: planned
    version: 0.2.0
    updated: 15/11/2026
    base: Modificador help, solo con puntero (iPad y Mac)
---

# Tooltip · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del control | `.accessibilityIdentifier` del control |
| `data.text` | `defaultToolTip` de `UIToolTipInteraction` (por confirmar) | Texto de `.help` |
| `bindings.open` | Sin equivalente: lo abre el sistema (por confirmar) | Sin equivalente: lo abre el sistema (por confirmar) |
| `config.placement` | Sin equivalente: el sistema lo coloca (por confirmar) | Sin equivalente: el sistema lo coloca (por confirmar) |
| `config.align` | Sin equivalente: el sistema lo coloca (por confirmar) | Sin equivalente: el sistema lo coloca (por confirmar) |
| `config.showArrow` | Sin equivalente: el sistema decide (por confirmar) | Sin equivalente: el sistema decide (por confirmar) |
| `events.onOpenChange` | Delegado de `UIToolTipInteraction` (por confirmar) | Sin equivalente (por confirmar) |

## Solo en esta plataforma

- En iPhone no hay cursor ni tooltip nativo. Hoy el componente queda en `planned`: el nombre de un botón de solo icono va en su `accessibilityLabel`, y lo que haga falta explicar, en la pantalla.
- En iPad con puntero y en Mac, `.help` enseña el tooltip del sistema, sin los tokens del DS.

## Área táctil y texto

- El tooltip no tiene nada que se pulse: el área es la del control que lo abre, y no baja de 44 × 44 pt.
- El texto sigue Dynamic Type.

## Reglas de la plataforma

- Si se construye uno propio, los colores y las medidas salen de los tokens `tooltip.*`.
- No se construye uno propio que se abra con una pulsación larga sin que lo decida el equipo (`openQuestions` del contrato).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol propio en iOS: el tooltip del sistema es visual.

**VoiceOver**

- El control lleva su nombre en `accessibilityLabel`: VoiceOver no lee el tooltip, así que el nombre no puede depender de él.

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### UIKit · Uso

```swift
let botonVoz = UIButton(type: .system)
botonVoz.accessibilityLabel = "Realiza tus búsquedas por voz"
botonVoz.addInteraction(UIToolTipInteraction(defaultToolTip: "Realiza tus búsquedas por voz"))
```

### SwiftUI · Uso

```swift
Button(action: buscarPorVoz) { iconoMicrofono }
    .accessibilityLabel("Realiza tus búsquedas por voz")
    .help("Realiza tus búsquedas por voz")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Planificado | Primera versión: sin tooltip propio en iOS |
| 0.2.0 | 15/11/2026 | Planificado | El contrato gana `config.align` y `config.showArrow`: en iOS siguen sin equivalente |
| 0.4.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
