---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en accordion.contrato.json y la guía en accordion.guia.md.
component: accordion
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Column propia del DS con un DsAccordionItem por sección; Compose no tiene un acordeón en Material 3
---

# Accordion · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en el `Column` |
| `bindings.value` | Parámetro `value: List<String>` (state hoisting) |
| `config.size` | Parámetro `size`, que se pasa a cada `DsAccordionItem` |
| `config.multiple` | Parámetro `multiple` |
| `state.disabled` | `enabled = false` (Compose lo invierte), que se pasa a cada sección |
| `accessibility.headingLevel` | Sin nivel en Android: cada cabecera lleva `Modifier.semantics { heading() }`, y TalkBack no distingue niveles |
| `events.onValueChange` | Parámetro `onValueChange: (List<String>) -> Unit` |

## Área táctil y texto

- **Área táctil:** cada cabecera responde en toda su fila, y su área nunca baja de 48 × 48 dp (`minimumInteractiveComponentSize`). En `lg`, el tamaño de las apps, la cabecera mide su área.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. El título crece hacia abajo y la cabecera con él.

## Reglas de la plataforma

- El Accordion es un `Column`: cada sección pide abrirse o cerrarse al pulsarla, y el `Column` calcula la lista nueva (sin `multiple`, abrir una cierra la otra) y llama a `onValueChange`.
- Los colores y las medidas salen de los tokens `accordion.*` y `accordion-item.*`: nunca un color suelto.
- El separador es un `HorizontalDivider` debajo de cada sección, con `accordion.border.default` y `accordion.border-width`.
- `lg` por defecto en la app.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** el `Column` no lleva rol; cada cabecera, `Role.Button` con `heading()`.

**TalkBack**

- Cada cabecera se lee con su título, «encabezado», y su estado, «expandido» o «contraído».
- Con teclado, Tab y las flechas pasan entre cabeceras, e Intro o Espacio abren y cierran.

## Código

> **Ejemplos de referencia, sin compilar.**

### Jetpack Compose · Uso

```kotlin
var abiertas by rememberSaveable { mutableStateOf(listOf<String>()) }

DsAccordion(
    value = abiertas,
    onValueChange = { abiertas = it },
    modifier = Modifier.testTag("coppel-pay-faq"),
) {
    DsAccordionItem(value = "what-is", title = "¿Qué es Coppel Pay?") { DsText("Coppel Pay es la forma de pagar a plazos…") }
    DsAccordionItem(value = "who", title = "¿Quién puede comprar con Coppel Pay?") { /* … */ }
}
```

### Jetpack Compose · Componente

```kotlin
@Composable
fun DsAccordion(
    value: List<String>,
    onValueChange: (List<String>) -> Unit,
    modifier: Modifier = Modifier,
    size: AccordionSize = AccordionSize.Lg,
    multiple: Boolean = false,
    enabled: Boolean = true,
    content: @Composable AccordionScope.() -> Unit,
) {
    val alternar: (String) -> Unit = { v ->
        onValueChange(
            when {
                v in value -> value - v
                multiple -> value + v
                else -> listOf(v)
            }
        )
    }
    Column(modifier) { AccordionScope(value, alternar, size, enabled).content() }
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 16/12/2026 | Beta | El texto de las secciones, más claro que el título (CDS-T76) |
