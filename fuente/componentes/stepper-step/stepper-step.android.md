---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en stepper-step.contrato.json y la guía en stepper-step.guia.md.
component: stepper-step
platform: android
technologies:
  xml:
    name: XML
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Vista propia del DS, hija de DsStepperView
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Composable propio del DS, DsStepperStep, dentro de DsStepper
---

# StepperStep · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` de cada paso | `Modifier.testTag` de cada paso |
| `data.icon` | `app:stepIcons`, un icono del DS por paso | Parámetro `icon` de `step()` |
| `data.label` | `app:stepLabels`, un texto por paso | Parámetro `label` de `step()` |
| `data.description` | `app:stepDescriptions`, un texto por paso | Parámetro `description` de `step()` |
| `config.size` | El `app:stepperSize` del Stepper | El `size` del Stepper |
| `state.status` | Lo calcula `DsStepperView` desde `currentStep` | Lo calcula `DsStepper` desde `currentStep` |
| `state.progress` | Lo pone `DsStepperView` desde `setStepProgress` | Parámetro `progress: Int?`, que pone `DsStepper` |

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción escalan con el tamaño de letra del sistema, en sp.

## Reglas de la plataforma

- El indicador es un círculo dibujado con los tokens; la marca y el icono, vectores de la librería del DS (`ic_check`).
- El conector se dibuja con `stepper-step.connector-width`; el último paso no lo lleva.
- El avance (`progress`) se dibuja sobre el conector: un tramo de `stepper-step.current.progress` del largo del porcentaje y un punto de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** elemento de lista (`CollectionItemInfo`)

**TalkBack**

- Cada paso se lee de una vez, con `mergeDescendants`: etiqueta, descripción y `stateDescription` («completado», «paso actual», «pendiente»; con avance, «paso actual, en curso, 50%»).
- El indicador y el conector van con `clearAndSetSemantics {}` o `importantForAccessibility="no"`: no se leen.

## Código

> **Ejemplo de referencia, sin compilar.**

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsStepperStep(paso: Paso, indice: Int, total: Int, estado: StepStatus, size: StepperSize, orientation: Orientation, modifier: Modifier = Modifier, progress: Int? = null) {
    val colores = estado.colores // stepper-step.complete.*, current.* o pending.*
    Column(modifier.semantics(mergeDescendants = true) {
        stateDescription = when (estado) { StepStatus.Complete -> "completado"; StepStatus.Current -> if (progress != null) "paso actual, en curso, $progress %" else "paso actual"; StepStatus.Pending -> "pendiente" }
        collectionItemInfo = CollectionItemInfo(rowIndex = indice, rowSpan = 1, columnIndex = 0, columnSpan = 1)
    }) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier.size(size.box).clip(CircleShape).background(colores.bg)
                    .border(DsTokens.StepperStepBorderWidth, colores.border, CircleShape).clearAndSetSemantics {},
                contentAlignment = Alignment.Center,
            ) {
                when {
                    estado == StepStatus.Complete -> Icon(DsIcons.Check, null, tint = colores.icon, modifier = Modifier.size(size.icon))
                    paso.icon != null -> Icon(paso.icon, null, tint = colores.icon, modifier = Modifier.size(size.icon))
                    else -> Text("${indice + 1}", color = colores.text, style = size.numberStyle)
                }
            }
            if (indice < total - 1 && orientation == Orientation.Horizontal) HorizontalDivider(
                Modifier.weight(1f).padding(start = DsTokens.StepperGapHorizontal), // al otro lado, el spacedBy de la fila
                thickness = DsTokens.StepperStepConnectorWidth, color = colores.connector,
            )
            // Con avance, el tramo de stepper-step.current.progress y su punto se dibujan encima del conector (DsStepperAvance)
        }
        Text(paso.label, color = colores.label, style = size.labelStyle, fontWeight = if (estado == StepStatus.Current) DsTokens.StepperStepCurrentFontWeight else DsTokens.StepperStepFontWeight)
        paso.description?.let { Text(it, color = DsTokens.StepperStepDescriptionTextDefault, style = size.descriptionStyle) }
    }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd |
| 0.2.0 | 15/11/2026 | Beta | Avance dentro del paso (`state.progress`), solo en el paso actual |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Nombre en seminegrita en todos los pasos, descripción en normal y el mismo hueco a los dos lados del conector (CDS-T76) |
