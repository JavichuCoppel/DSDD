---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en number-field.contrato.json y la guía en number-field.guia.md.
component: number-field
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: BasicTextField numérico entre dos IconButton, dentro de la caja del DS (etiqueta encima y textos debajo), con colores y medidas por token
  xml:
    name: XML
    status: planned
---

# NumberField · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `data.warningText` | Parámetro `warningText` |
| `data.errorText` | Parámetro `errorText` |
| `bindings.value` | Parámetros `value: Int` y `onValueChange` |
| `config.size` | Parámetro `size` |
| `config.buttons` | Solo `sides`: con `end` cada flecha mide la mitad del alto y no llega al área táctil |
| `config.removable` | Parámetro `removable` |
| `config.min` · `config.max` · `config.step` | Parámetros `min`, `max` y `step` |
| `state.warning` | Parámetro `warning` |
| `state.invalid` | Parámetro `isError` |
| `state.readOnly` | Parámetro `readOnly` |
| `state.disabled` | Parámetro `enabled = false` |
| `accessibility.hint` | `Modifier.semantics { stateDescription }` (por confirmar) |
| `accessibility.decrementLabel` · `accessibility.incrementLabel` · `accessibility.removeLabel` | `contentDescription` de cada botón y nombre de cada acción de accesibilidad |
| `events.onValueChange` | Lambda `onValueChange: (Int) -> Unit` |
| `events.onRemove` | Lambda `onRemove: () -> Unit` |

## Solo en esta plataforma

Nada: todo lo de Android está en el contrato común.

## Variantes

Sin variantes. Las apps usan `lg`.

## Estados

El color de la caja sale de `number-field.box.*` según `enabled`, `readOnly`, `warning`, `isError` y el foco del texto. El botón de menos se apaga cuando `value == min` (o pasa a eliminar con `removable`), y el de más cuando `value == max`.

## Área táctil y texto

- **Área táctil:** cada botón mide `number-field.size.lg.action` y su área táctil, 48 × 48 dp.
- El valor está entre los dos botones; las tres áreas no se pisan.
- **Texto escalable:** las tallas van en `sp`. Con la letra grande del sistema, la caja crece en alto y la etiqueta pasa a varias líneas; nunca se corta.

## Temas

Los colores salen de los tokens `number-field.*` del tema activo (Coppel Light o Coppel Dark).

## Reglas de la plataforma

- `KeyboardOptions(keyboardType = KeyboardType.Number)`, para el teclado numérico.
- Los botones no reciben el foco del teclado (`focusProperties { canFocus = false }`): el campo lleva las acciones de aumentar y disminuir.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** campo de texto ajustable (`Modifier.semantics { setProgress }` y acciones personalizadas; por confirmar)

**Interacción con teclado**

- Con teclado físico, flecha arriba y abajo suman y restan `config.step` (por confirmar).

**Lector de pantalla**

- TalkBack lee la etiqueta, la cantidad y el texto de ayuda, de aviso o de error, y ofrece las acciones «Aumentar» y «Disminuir» (o «Eliminar» en el mínimo con `removable`) sin mover el foco.
- El aviso y el error se anuncian al aparecer (`liveRegion`).

## Código

### Básico

```
var piezas by remember { mutableIntStateOf(1) }

DsNumberField(
    label = "Cantidad",
    value = piezas,
    onValueChange = { piezas = it },
    min = 1,
    max = 50,
    helperText = "Máximo 50 piezas",
    size = DsFieldSize.Lg,
    modifier = Modifier.testTag("cart-quantity")
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.2.0 | 14/11/2026 | Beta | `config.buttons` (en las apps, solo `sides`) y `config.max` por defecto 50 |
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al NumberField de producción |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
