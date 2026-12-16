---
component: coachmark
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Popup / Tooltip (Material 3, personalizado)
---

# Coachmark · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | por confirmar |
| `data.totalSteps` | parámetro `totalSteps: Int` |
| `data.title` | parámetro `title: String` |
| `data.description` | parámetro `description: String?` |
| `bindings.open` | `expanded: Boolean` |
| `bindings.currentStep` | `currentStep: Int` |
| `config.placement` | `TooltipAnchorPosition` (por confirmar: top, bottom, start, end) |
| `config.align` | por confirmar |
| `accessibility.label` | `Modifier.semantics { contentDescription = "…" }` |
| `accessibility.stepLabel` | `Modifier.semantics { stateDescription = "Paso 2 de 5" }` |
| `accessibility.closeLabel` | `contentDescription` del `IconButton` de cerrar |
| `events.onOpenChange` | `onDismissRequest: () -> Unit` |
| `events.onStepChange` | `onStepChange: (Int) -> Unit` |

## Solo en esta plataforma

- Material 3 no ofrece un componente «coachmark» con pasos: se construye sobre `Popup` o `TooltipBox` personalizado.
- La flecha se dibuja con `Canvas` usando los tokens `coachmark.arrow.fill` y `coachmark.arrow.border` resueltos a `Color`.
- En Android 12+ el sistema puede mostrar su propio highlight sobre el elemento señalado; el Coachmark del DS no lo integra en esta versión.

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `md` (`icon-button.size.md.*`) y amplía su área táctil, 48 × 48 dp, sin crecer visualmente.
- Anterior es un Button `md`: mide menos de alto y amplía su área táctil, 48 dp de alto como mínimo, sin crecer.
- Siguiente es un Button `md`, como Anterior: su área táctil, 48 dp de alto como mínimo.
- El texto escala con `sp` y la preferencia de tamaño del sistema; sin valores fijos en `sp`.

## Temas

El tema oscuro (Coppel Dark) se activa con `DynamicTheme` o sobreescribiendo los tokens de color en el `MaterialTheme` local. Los tokens del Coachmark se pasan como parámetros `Color` resueltos al instanciar el componente.

## Reglas de la plataforma

- El coachmark se posiciona con `Popup` o con el sistema de anclas de `TooltipBox`; el flip automático lo gestiona la API de posicionamiento.
- En pantallas compactas el coachmark ocupa el ancho disponible menos el margen de `coachmark.padding`.
- El gesto de «volver» (Back) cierra el coachmark y emite `onOpenChange(false)`.

## Accesibilidad

- El elemento raíz lleva `Role.Dialog` y `contentDescription` con el título.
- El lector de pantalla (TalkBack) anuncia el cambio de paso a través de `stateDescription` en el contador.
- El foco de accesibilidad queda dentro de la tarjeta mientras está abierta.
- El gesto de volver cierra el coachmark (equivale a pulsar cerrar).

## Código

```kotlin
// por confirmar — pendiente de implementación
Coachmark(
    totalSteps = 3,
    currentStep = currentStep,
    title = "Filtros avanzados",
    description = "Desde aquí puedes filtrar por talla, color y precio.",
    placement = CoachmarkPlacement.Top,
    align = CoachmarkAlign.Start,
    anchorRef = filterButtonRef,
    onStepChange = { step -> currentStep = step },
    onDismissRequest = { isOpen = false }
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Primera propuesta del componente |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.1 | 16/12/2026 | Beta | La descripción, más clara que el título (CDS-T76) |
