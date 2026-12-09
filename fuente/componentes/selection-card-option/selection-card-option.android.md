---
# BORRADOR (15/11/2026). Lo propio de Android; el contrato común está en selection-card-option.contrato.json y la guía en selection-card-option.guia.md.
component: selection-card-option
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Surface con Modifier.selectable y Role.RadioButton, con el indicador dibujado con Canvas y colores por token
---

# SelectionCardOption · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en la tarjeta |
| `data.value` | Parámetro `value` |
| `data.icon` | Parámetro `icon`, un icono de la librería del DS |
| `data.label` | Parámetro `label` |
| `data.description` | Parámetro `description` |
| `config.size` | El `size` del `DsSelectionCard` |
| `config.layout` | El `layout` del `DsSelectionCard`: `Row` para `inline` y `Column` centrada para `stacked` |
| `state.selected` | `selected`: su valor es el `value` del grupo |
| `state.invalid` | El `invalid` del `DsSelectionCard` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |

## Área táctil y texto

- **Área táctil:** la tarjeta entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`): si su contenido queda más bajo, en `sm` sin descripción, la tarjeta crece hasta el mínimo con el contenido centrado.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La tarjeta crece hacia abajo y el indicador se queda arriba a la derecha.

## Reglas de la plataforma

- Solo dentro de un `DsSelectionCard`.
- `Modifier.selectable(selected, onClick, role = Role.RadioButton)` va en la `Surface` de la tarjeta, que es el único destino de toque.
- Los colores salen de los tokens `selection-card-option.*`: nunca un color suelto.
- El indicador es un círculo con borde y un punto, dibujados con `Canvas` o con `RadioButton` de Material 3 con `onClick = null` (por confirmar). No se usa un icono.
- El borde de la elegida es más grueso hacia dentro (`BorderStroke` dentro de la forma): el contenido no se mueve.
- La onda de pulsación (`ripple`) se recorta a la forma de la tarjeta, con `selection-card-option.radius`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.RadioButton`

**Interacción con teclado y TalkBack**

- Doble toque, o Espacio con teclado, para elegir la tarjeta.
- TalkBack lee el título, la descripción y el estado. El icono lleva `contentDescription = null`.

**Semántica**

- `Modifier.selectable` en la tarjeta, con `mergeDescendants`, para que se anuncie como un solo elemento.
- La posición en el grupo, con `CollectionItemInfo`, para que TalkBack lea «2 de 4» (por confirmar).

## Código

### Básico

```
DsSelectionCardOption(
    value = "nomina",
    icon = DsIcons.UserProfile,
    label = "Nómina",
    description = "Descripción de la opción",
    modifier = Modifier.testTag("credit-type-nomina"),
)
```

### Deshabilitada

```
DsSelectionCardOption(value = "consumo", label = "Consumo", enabled = false)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el ToggleButton de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
