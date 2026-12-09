---
# BORRADOR (13/11/2026). Lo propio de Android; el contrato común está en radio.contrato.json y la guía en radio.guia.md.
component: radio
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 13/11/2026
    base: RadioButton de Material 3 dentro de una fila con Modifier.selectable, con colores por token
---

# Radio · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en la fila |
| `data.value` | Parámetro `value` |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `config.size` | El `size` del `DsRadioGroup` |
| `state.checked` | `selected`: su valor es el `value` del grupo |
| `state.invalid` | El `invalid` del `DsRadioGroup` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { stateDescription = … }` (por confirmar) |

## Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). El control no crece: crece la fila, que mide lo que su área, con el control y la etiqueta centrados en ella.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Solo dentro de un `DsRadioGroup`.
- `Modifier.selectable(selected, onClick, role = Role.RadioButton)` va en la fila, y el `RadioButton` interior lleva `onClick = null` para que no haya dos destinos de toque.
- Los colores salen de los tokens `radio.*`, que se pasan a `RadioButtonDefaults.colors`: nunca un color suelto.
- El punto lo dibuja el propio `RadioButton`: crece y se encoge al elegir, con la duración `radio.transition-duration`, como el radio de producción. No se usa un icono.
- El halo es el indicador de pulsación de la fila, recortado a un círculo de diámetro `radio.size.<tamaño>.halo` centrado en el control (por confirmar).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.RadioButton`

**Interacción con teclado y TalkBack**

- Doble toque, o Espacio con teclado, para elegir la opción.
- TalkBack lee la etiqueta, el estado y el texto de ayuda.

**Semántica**

- `Modifier.selectable` en la fila, para que se anuncie como un solo elemento.
- La posición en el grupo, con `CollectionItemInfo` (`rowIndex` y el total del `DsRadioGroup`), para que TalkBack lea «2 de 3» (por confirmar). Producción ya lo hacía con `itemIndex` e `itemTotal`.

## Código

### Básico

```
DsRadio(
    value = "home",
    label = "Envío a domicilio",
    helperText = "Llega en 3 a 5 días",
    modifier = Modifier.testTag("checkout-delivery-home"),
)
```

### Deshabilitada

```
DsRadio(value = "express", label = "Envío exprés", enabled = false)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Propuesta desde el RadioButton v2.0.0 de producción, con la API del contrato |
| 0.2.0 | 13/11/2026 | Beta | Parte del RadioGroup (`partOf`): sin página ni spec propias, su API va en las del grupo |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
