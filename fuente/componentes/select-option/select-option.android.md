---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en select-option.contrato.json y la guía en select-option.guia.md.
component: select-option
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: DropdownMenuItem con los colores y el alto del DS
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 13/11/2026
    base: Elemento del adaptador del ExposedDropdownMenu con un estilo propio del DS (por confirmar)
---

# SelectOption · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.value` | El valor de la opción en `DsSelectOption` |
| `data.label` | `text` de `DropdownMenuItem` |
| `config.size` | El `size` del Select |
| `state.selected` | `trailingIcon` con el icono `check`, en `select-option.check.icon` (deshabilitada, `select-option.check.icon-disabled`), y la etiqueta en seminegrita cuando su valor es el del Select |
| `state.disabled` | `enabled = false` |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |

## Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo; las opciones se apilan sin hueco.
- **Texto escalable:** las tallas van en `sp`; la fila crece en alto.

## Reglas de la plataforma

- Solo dentro del `ExposedDropdownMenu` del Select.
- Fondo con el `InteractionSource`: `select-option.bg.hover` con el foco del teclado y `select-option.bg.active` al pulsar.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** elemento de menú

**TalkBack**

- Lee el texto de la opción y, la elegida, «seleccionado» (`Modifier.semantics { selected = true }`).

## Código

### Básico

```
DsSelectOption(value = "nl", label = "Nuevo León")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta de /dsdd. Sustituye al `Menu list item` de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 17/11/2026 | Beta | En iOS, not-applicable: las opciones las pinta el sistema |
