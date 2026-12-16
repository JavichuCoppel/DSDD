---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en stepper.contrato.json y la guía en stepper.guia.md.
component: stepper
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, DsStepperView (Material Components no tiene indicador de pasos)
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Composable propio del DS, DsStepper, sobre Row y Column (Material 3 no tiene indicador de pasos)
---

# Stepper · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `config.size` | `app:stepperSize` (`sm`, `md`) | Parámetro `size` |
| `config.orientation` | `android:orientation` | Parámetro `orientation`: `Row` o `Column` |
| `state.currentStep` | `setCurrentStep(n)`, desde 1 | Parámetro `currentStep`, desde 1 |
| `state.stepProgress` | `setStepProgress(n)`, de 1 a 99, o `null` sin avance (por confirmar) | Parámetro `stepProgress: Int?` |
| `accessibility.label` | `contentDescription` del contenedor | Parámetro `accessibilityLabel`, que va a `semantics { contentDescription }` |

## Solo en esta plataforma

- Ni Material Components ni Material 3 traen un indicador de pasos: los dos son componentes propios del DS. El `Stepper` de otras bibliotecas que suma y resta un número es el NumberField, no este.

## Área táctil y texto

- No se pulsa: no tiene área táctil ni ripple.
- La etiqueta y la descripción escalan con el tamaño de letra del sistema, en sp; en fila, la etiqueta pasa a dos líneas antes que salirse de su columna.

## Reglas de la plataforma

- En las apps, `config.size` `sm` en una tarjeta y `md` a lo ancho de la pantalla.
- Con 5 o 6 pasos, `orientation` vertical: en fila no caben en el ancho de un teléfono (la guía da la cuenta).
- Los colores y las medidas salen de los tokens `stepper.*` y `stepper-step.*`: `@color/stepper_step_current_bg_default` en XML y `DsTokens.StepperStepCurrentBgDefault` en Compose.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** lista (`CollectionInfo`)

**TalkBack**

- El contenedor lleva `CollectionInfo` con el número de pasos, y cada paso, `CollectionItemInfo` con su posición: TalkBack dice «Pago, paso actual, 2 de 3» (por confirmar en XML).
- No es enfocable como control: no tiene `onClick` ni `focusable`.
- Con avance, el actual lo dice en su `stateDescription`: «Pago, paso actual, en curso, 50%».

## Código

> **Ejemplos de referencia, sin compilar.** Cada ficha enseña solo los de su tecnología.

### XML · Uso

```xml
<mx.coppel.dsdd.DsStepperView
    android:id="@+id/checkout_steps"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="checkout-steps"
    android:orientation="horizontal"
    android:contentDescription="Pasos de la compra"
    app:stepperSize="md"
    app:currentStep="2"
    app:stepLabels="@array/checkout_steps" />
```

### Jetpack Compose · Uso

```kotlin
DsStepper(currentStep = 2, accessibilityLabel = "Pasos de la compra", modifier = Modifier.testTag("checkout-steps")) {
    step(label = "Entrega")
    step(label = "Pago")
    step(label = "Confirmación")
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsStepper(
    currentStep: Int,
    accessibilityLabel: String,
    stepProgress: Int? = null,
    modifier: Modifier = Modifier,
    size: StepperSize = StepperSize.Md,
    orientation: Orientation = Orientation.Horizontal,
    content: StepperScope.() -> Unit,
) {
    val pasos = StepperScope().apply(content).pasos
    val semantica = modifier.semantics {
        contentDescription = accessibilityLabel
        collectionInfo = CollectionInfo(rowCount = pasos.size, columnCount = 1)
    }
    val estado = { i: Int -> if (i + 1 < currentStep) StepStatus.Complete else if (i + 1 == currentStep) StepStatus.Current else StepStatus.Pending }
    if (orientation == Orientation.Horizontal) Row(semantica.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(DsTokens.StepperGapHorizontal)) {
        pasos.forEachIndexed { i, p -> DsStepperStep(p, i, pasos.size, estado(i), size, orientation, Modifier.weight(1f), progress = if (i + 1 == currentStep) stepProgress else null) }
    } else Column(semantica) {
        pasos.forEachIndexed { i, p -> DsStepperStep(p, i, pasos.size, estado(i), size, orientation, progress = if (i + 1 == currentStep) stepProgress else null) }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al Stepper de producción (verde, de 2 a 5 pasos) |
| 0.2.0 | 15/11/2026 | Beta | De 2 a 6 pasos y avance dentro del paso actual (`state.stepProgress`) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | `stepper.gap.horizontal` pasa a 12 y es el hueco a cada lado del conector (CDS-T76) |
