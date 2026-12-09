---
# BORRADOR (14/11/2026). Lo propio de iOS; el contrato común está en breadcrumb.contrato.json y la guía en breadcrumb.guia.md.
# Planificado: en un iPhone la jerarquía se recorre con volver, en la barra de navegación. Esto dice cómo se construiría en un iPad.
component: breadcrumb
platform: ios
technologies:
  uikit:
    name: UIKit
    status: planned
    version: 0.1.0
    updated: 14/11/2026
    base: Un UIStackView horizontal con un DSLink por nivel (por confirmar)
  swiftui:
    name: SwiftUI
    status: planned
    version: 0.1.0
    updated: 14/11/2026
    base: DSBreadcrumb, un HStack (o un Layout que pasa de línea) con un Link por nivel (por confirmar)
---

# Breadcrumb · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` del contenedor | `.accessibilityIdentifier` del contenedor |
| `data.currentLabel` | `UILabel` final, con el rasgo `.staticText` | Último `Text`, sin acción |
| `config.size` | La vista del DS aplica el mismo tamaño a cada `DSLink` | Parámetro `size` de `DSBreadcrumb`, que pasa a cada `Link` |
| `accessibility.label` | `accessibilityLabel` del contenedor, con `accessibilityContainerType = .semanticGroup` | `.accessibilityElement(children: .contain)` y `.accessibilityLabel` |

## Área táctil y texto

- Cada nivel es un Link: su área táctil, 44 × 44 pt como mínimo, la de las Human Interface Guidelines (ver el Link).
- Los niveles de una fila se separan con el separador y `breadcrumb.gap`, y crecen hasta su área sin pisarse; si no caben, pasan a la fila siguiente.
- El texto sigue Tipo dinámico.

## Reglas de la plataforma

- **Planificado.** En un iPhone no se usa: la pantalla madre se alcanza con volver, en la barra de navegación, como piden las Human Interface Guidelines. Se construiría solo para un iPad con varios niveles de catálogo.
- Los colores y las medidas salen de los tokens `breadcrumb.*` y `link.*`; nunca un color suelto ni el `tint` del sistema.
- La página actual no es pulsable y los separadores no reciben el foco.

## Accesibilidad

- **Nivel WCAG:** AA · **Lector de pantalla:** VoiceOver

**Lector de pantalla**

- VoiceOver anuncia el grupo con su nombre, y dentro cada nivel con el rasgo `.link`.
- La página actual se anuncia como texto, con el valor «actual» (`accessibilityValue`, por confirmar).
- Los separadores son decorativos: `accessibilityHidden(true)`.

## Código

> **Ejemplos de referencia, sin compilar.** Planificado: la API puede cambiar cuando se construya.

### SwiftUI · Uso

```swift
DSBreadcrumb(
    levels: [.init("Inicio", destination: inicioURL), .init("Hombres", destination: hombresURL)],
    currentLabel: "Tenis"
)
.accessibilityIdentifier("plp-breadcrumb")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Planificado | Cómo se construiría en un iPad; en un iPhone no se usa |
| 0.3.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 08/12/2026 | Planificado | Sin icono de inicio, como el contrato (guía, decisión del 08/12/2026) |
