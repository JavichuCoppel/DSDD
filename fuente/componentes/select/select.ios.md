---
# BORRADOR (13/11/2026; la lista, de marca desde el 29/11/2026). Lo propio de iOS; el contrato común está en select.contrato.json y la guía en select.guia.md.
component: select
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.2.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSSelect, un UIControl) con la etiqueta, la caja y el texto de ayuda, y la lista de marca en una capa propia anclada debajo de la caja, con una UICollectionView de DSSelectOptionCell (por confirmar con desarrollo)
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.2.0
    updated: 29/11/2026
    base: Vista propia del DSDD (DSSelect) con la etiqueta, la caja y el texto de ayuda, y la lista de marca en un overlay anclado debajo de la caja, con un ScrollView de DSSelectOption (por confirmar con desarrollo)
---

# Select · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.placeholder` | Propiedad `placeholder`, el texto de la caja sin elegida | Parámetro `placeholder` |
| `data.helperText` · `data.errorText` | Propiedades `helperText` y `errorText` | Parámetros `helperText` y `errorText` |
| `bindings.value` | `selectedValue`, con la acción `.valueChanged` | `selection: Binding<String>` |
| `bindings.open` | `isOpen`, con la acción `.editingDidBegin` al abrir y `.editingDidEnd` al cerrar (por confirmar) | `isOpen: Binding<Bool>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.required` | Propiedad `isRequired` | Parámetro `isRequired` |
| `state.invalid` | Propiedad `isInvalid` | Parámetro `isInvalid` |
| `state.readOnly` | Propiedad `isReadOnly`: la caja recibe el foco y no abre la lista | Parámetro `isReadOnly` |
| `state.disabled` | `isEnabled = false` | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `events.onValueChange` | La acción `.valueChanged` del `DSSelect` | El `Binding` de `selection`, o `.onChange(of:)` |
| `events.onOpenChange` | Las acciones `.editingDidBegin` y `.editingDidEnd` (por confirmar) | El `Binding` de `isOpen`, o `.onChange(of:)` |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg`, y las opciones de la lista toman el mismo.

## Estados

Los tokens `select.box.*` cambian con `isInvalid`, `isReadOnly`, `isEnabled` y la lista abierta: abierta, la caja toma el borde de foco y el chevron gira. Las opciones cambian con sus propios estados (`select-option.ios.md`). No hay hover en táctil; en iPad con puntero, el de la caja es `select.box.border.hover`.

## Área táctil y texto

- **Área táctil de la caja:** la caja entera abre y cierra la lista, con 44 × 44 pt como mínimo.
- **Área táctil de cada opción:** la fila entera, con 44 × 44 pt como mínimo (`select-option.ios.md`). Las opciones se apilan sin hueco y la lista queda a `select.list.gap` de la caja, así que ninguna área pisa a otra.
- **Dynamic Type:** la etiqueta, el valor, la ayuda y las opciones crecen con el tamaño de texto del sistema (`UIFontMetrics`, o `.font` con `relativeTo:`); la caja y las filas crecen en alto.

## Temas

Los colores de la caja y de la lista salen de los tokens `select.*` y `select-option.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark). La lista no usa el material ni el fondo del sistema.

## Reglas de la plataforma

- La lista es de marca, igual que en Android: una capa propia anclada debajo de la caja, del ancho de la caja, con el fondo `select.list.bg`, el borde `select.list.border` de `select.list.border-width`, el radio `select.list.radius`, la sombra `select.list.shadow` y `select.list.padding-vertical` arriba y abajo. Va por encima del contenido de la pantalla (`select.list.layer`) y no la recorta el contenedor de la caja.
- Enseña hasta seis opciones y desplaza el resto. Si no cabe debajo de la caja, se abre encima.
- Aparece y se cierra en `select.transition-duration` con `select.transition-easing`, igual que el giro del chevron; con Reducir movimiento (`UIAccessibility.isReduceMotionEnabled`, `accessibilityReduceMotion`), sin desplazamiento ni giro animado.
- Se cierra al elegir, al pulsar fuera de la lista y con el gesto de escape de VoiceOver.
- No se usa el menú del sistema (`UIMenu`, `Picker` con `pickerStyle(.menu)`), ni una hoja de acciones (`UIAlertController` con `.actionSheet`, `confirmationDialog`), ni un popover que el sistema adapte a hoja en el iPhone: el Select es el del DSDD, igual que en Android.
- La rueda (`UIPickerView`) no se usa para elegir una opción, ni el `Picker` con `pickerStyle(.wheel)`: queda para fechas y horas.
- Cada opción es un SelectOption (`select-option.ios.md`).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** campo de selección. La caja es un botón (`.button`) cuyo valor (`accessibilityValue`) es la opción elegida, o el placeholder sin ninguna.

**VoiceOver**

- Lee la etiqueta, «obligatorio» si lo es, la opción elegida, «botón», si la lista está abierta o cerrada («contraído» o «desplegado», en el `accessibilityValue`; por confirmar con VoiceOver) y la ayuda o el error.
- Al abrir, el foco pasa a la opción elegida, o a la primera si no hay ninguna (`UIAccessibility.post(notification: .screenChanged, argument:)`). La lista es modal (`accessibilityViewIsModal = true`, `.accessibilityAddTraits(.isModal)`): el foco no sale de ella mientras está abierta.
- Cada opción se anuncia con su texto, «seleccionado» si es la elegida y su posición («3 de 12»), como dice `select-option.ios.md`.
- El gesto de escape (`accessibilityPerformEscape()`, `.accessibilityAction(.escape)`) cierra sin elegir. Al cerrar, el foco vuelve a la caja (`UIAccessibility.post(notification: .layoutChanged, argument:)`).
- Con teclado externo en iPad, Espacio o Intro abren la lista, las flechas recorren las opciones, Intro elige y cierra, y Escape cierra sin elegir.

## Código

> **Ejemplo de referencia, sin compilar.**

### SwiftUI · Básico

```swift
@State private var estado = ""

DSSelect("Estado de entrega", selection: $estado, options: [
    DSSelectOption(value: "nl", label: "Nuevo León"),
    DSSelectOption(value: "jal", label: "Jalisco"),
])
.placeholder("Elige un estado")
.size(.lg)
.accessibilityIdentifier("checkout-delivery-state")
```

### UIKit · Básico

```swift
let estado = DSSelect(label: "Estado de entrega")
estado.placeholder = "Elige un estado"
estado.options = [
    DSSelectOption(value: "nl", label: "Nuevo León"),
    DSSelectOption(value: "jal", label: "Jalisco"),
]
estado.size = .lg
estado.accessibilityIdentifier = "checkout-delivery-state"
estado.addTarget(self, action: #selector(estadoCambiado), for: .valueChanged)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `SelectField` y al `Picker` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 17/11/2026 | Beta | Las opciones de iOS, del sistema: su correspondencia pasa a select.ios.md |
| 0.3.0 | 29/11/2026 | Beta | La lista, de marca como en Android, con sus tokens y sus opciones SelectOption (decisión del responsable del DSDD): deja de ser el menú del sistema |
| 0.3.1 | 13/12/2026 | Beta | El SegmentedButton en la Definición y en la regla del número de opciones de la guía, contrato 0.3.1 (CDS-T126). Sin cambios en esta plataforma |
