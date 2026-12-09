---
# BORRADOR (15/11/2026). Lo propio de iOS; el contrato común está en search-field.contrato.json y la guía en search-field.guia.md.
component: search-field
platform: ios
technologies:
  uikit:
    name: UIKit
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: UIView propia del DS con un UITextField (returnKeyType .search) y la lupa y el botón de borrar del DS
  swiftui:
    name: SwiftUI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Vista propia del DS con TextField, .submitLabel(.search) y .onSubmit, con el estilo del TextField del DS
---

# SearchField · iOS

## Cómo se llama cada parte del contrato

| Contrato | UIKit | SwiftUI |
|---|---|---|
| `componentId` | `accessibilityIdentifier` | `.accessibilityIdentifier` |
| `data.label` | Propiedad `label` | Parámetro `label` |
| `data.placeholder` | `placeholder` | `prompt` |
| `data.submitText` | Propiedad `submitText` | Parámetro `submitText` |
| `bindings.value` | `text`, con `.editingChanged` | `text: Binding<String>` |
| `config.size` | Propiedad `size` | Parámetro `size` |
| `config.labelHidden` | Propiedad `isLabelHidden` | Parámetro `isLabelHidden` |
| `config.showSubmitButton` | Propiedad `showsSubmitButton` | Parámetro `showsSubmitButton` |
| `state.disabled` | `isEnabled = false` (UIKit lo invierte) | `.disabled(true)` |
| `accessibility.hint` | `accessibilityHint` | `.accessibilityHint` |
| `accessibility.clearLabel` | `accessibilityLabel` del botón de borrar | `.accessibilityLabel` del botón de borrar |
| `events.onValueChange` | `addTarget(_:action:for: .editingChanged)` | El `Binding`, o `.onChange(of:)` |
| `events.onSubmit` | `textFieldShouldReturn(_:)` del delegado, y el botón de buscar | `.onSubmit`, y el botón de buscar |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `showsCancelButton` | `Bool` | `false` | El botón «Cancelar» a la derecha del campo, que vacía la búsqueda y cierra el teclado, como el `_SearchField_Old` de producción y la barra de búsqueda del sistema. Android y web no lo usan. Su texto, `search-field.cancel.text.*`. |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg` y, normalmente, sin botón de buscar: la tecla Buscar del teclado envía.

## Estados

El foco es el de `@FocusState` en SwiftUI y `isFirstResponder` en UIKit. Los tokens `search-field.box.*` cambian con `isEnabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `lg` mide `search-field.size.lg.height` de alto y su área táctil, 44 × 44 pt.
- El botón de borrar mide `search-field.size.<tamaño>.action` y su área táctil, 44 × 44 pt, dentro de la caja.
- El botón de buscar es un Button primary de la talla de la caja: ocupa su alto, tapando el borde en su tramo, y su área táctil, 44 × 44 pt; no se pisa con la del botón de borrar.
- El botón «Cancelar» de `showsCancelButton`, fuera de la caja, tiene su área táctil, 44 × 44 pt.
- **Texto escalable:** Tipo dinámico. La caja crece en alto y el texto escrito se desplaza en horizontal; nunca se corta en vertical.

## Temas

Los colores salen de los tokens `search-field.*` como colores dinámicos que cambian con el tema (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- Un `TextField` de una línea con `.submitLabel(.search)` (`returnKeyType = .search` en UIKit): la tecla del teclado dice «Buscar» y llama a `onSubmit`.
- No se usa `.searchable`: es un modificador de navegación, que pone la búsqueda en la barra del `NavigationStack` y no deja colocarla en otro sitio ni aplicarle los tokens. Tampoco `UISearchBar`, por la misma razón.
- `.autocorrectionDisabled()` y sin mayúscula inicial automática: un nombre de producto o un modelo no se corrigen.
- Las sugerencias no son parte de este componente: van en una lista aparte, debajo del campo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `searchbox`, con el rasgo `.isSearchField` (`UIAccessibilityTraits.searchField` en UIKit)

**VoiceOver**

- Lee la etiqueta aunque esté oculta, el valor o el placeholder y «campo de búsqueda», como pide la documentación de la TopBar: el campo anuncia el placeholder y que se puede editar.
- El botón de borrar anuncia «Borrar búsqueda», y el de buscar, «Buscar».

## Código

### Básico

```
@State private var busqueda = ""

DSSearchField("Buscar productos", text: $busqueda)
    .prompt("Busca tus productos")
    .size(.lg)
    .onSubmit { buscar(busqueda) }
    .accessibilityIdentifier("header-search")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye al `_SearchField` y al `_SearchField_Old` de la TopBar de producción |
| 0.2.0 | 16/11/2026 | Beta | El botón de buscar es un Button primary encajado (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
