---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en search-field.contrato.json y la guía en search-field.guia.md.
component: search-field
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: BasicTextField con el decorationBox del TextField del DS (lupa, caja y botones), ImeAction.Search y colores y medidas por token
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 15/11/2026
    base: TextInputLayout de Material Components con imeOptions actionSearch y un estilo propio del DS (por confirmar)
---

# SearchField · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label`: en un `Text` encima de la caja o, con `labelHidden`, solo en `Modifier.semantics { contentDescription }` |
| `data.placeholder` | Parámetro `placeholder` |
| `data.submitText` | Parámetro `submitText` |
| `bindings.value` | `value` y `onValueChange` (state hoisting) |
| `config.size` | Parámetro `size` |
| `config.labelHidden` | Parámetro `labelHidden` |
| `config.showSubmitButton` | Parámetro `showSubmitButton` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `accessibility.clearLabel` | `contentDescription` del botón de borrar |
| `events.onValueChange` | `onValueChange: (String) -> Unit` |
| `events.onSubmit` | `onSubmit: (String) -> Unit`, desde `KeyboardActions(onSearch = …)` y el botón de buscar |

## Variantes

Sin variantes. En las apps se usa `config.size` `lg` y, normalmente, sin botón de buscar: la tecla Buscar del teclado envía.

## Estados

`InteractionSource` da el foco de la caja y el pulsado de los botones; los tokens `search-field.box.*` cambian con `enabled`. No hay hover en táctil.

## Área táctil y texto

- **Área táctil:** la caja entera pone el foco en el texto; con `lg` mide `search-field.size.lg.height` de alto y su área táctil, 48 × 48 dp.
- El botón de borrar mide `search-field.size.<tamaño>.action` y su área táctil, 48 × 48 dp, dentro de la caja.
- El botón de buscar es un Button primary de la talla de la caja: ocupa su alto, tapando el borde en su tramo, y su área táctil, 48 × 48 dp; no se pisa con la del botón de borrar.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, la caja crece en alto; el texto escrito se desplaza en horizontal y nunca se corta en vertical.

## Temas

Los colores salen de los tokens `search-field.*` como colores del tema del DS (Coppel Light y Coppel Dark).

## Reglas de la plataforma

- `singleLine = true` y `KeyboardOptions(imeAction = ImeAction.Search)`: la tecla del teclado dice «Buscar» y llama a `onSubmit`.
- Se usa `BasicTextField`, no el `SearchBar` de Material 3: ese es un patrón de pantalla completa con su propia lista de resultados, y aquí la lista va aparte.
- Atrás con el teclado abierto cierra el teclado, no vacía el campo.
- Las sugerencias no son parte de este componente: van en una lista aparte, debajo del campo.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `searchbox`. Compose no tiene un rol de búsqueda: el campo es editable y su `contentDescription` lleva el nombre, como «Buscar productos» (por confirmar)

**TalkBack**

- Lee la etiqueta aunque esté oculta, el valor o el placeholder, y «Editar cuadro de texto».
- El botón de borrar anuncia «Borrar búsqueda», y el de buscar, «Buscar».

## Código

### Básico

```
var busqueda by rememberSaveable { mutableStateOf("") }

DsSearchField(
    label = "Buscar productos",
    placeholder = "Busca tus productos",
    value = busqueda,
    onValueChange = { busqueda = it },
    onSubmit = { texto -> viewModel.buscar(texto) },
    size = DsSearchFieldSize.Lg,
    modifier = Modifier.testTag("header-search"),
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta de /dsdd. Sustituye al `_SearchField` de la TopBar de producción |
| 0.2.0 | 16/11/2026 | Beta | El botón de buscar es un Button primary encajado (regla 31) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
