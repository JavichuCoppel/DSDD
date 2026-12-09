---
# BORRADOR (14/11/2026). Lo propio de Web; el contrato común está en stepper-step.contrato.json y la guía en stepper-step.guia.md.
component: stepper-step
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Steps.Item de Chakra UI v3 con Steps.Indicator, Steps.Title, Steps.Description y Steps.Separator
---

# StepperStep · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Steps.Item` |
| `data.icon` | El icono del DS dentro de `Steps.Indicator`, en lugar del número |
| `data.label` | `Steps.Title` |
| `data.description` | `Steps.Description` |
| `config.size` | El `size` del Stepper |
| `state.status` | Lo calcula el Stepper desde `step`; Chakra lo expone como `data-complete`, `data-current` y `data-incomplete` (por confirmar) |
| `state.progress` | Prop propia `progress`, que pone el Stepper en el paso actual; dibuja el avance dentro de `Steps.Separator` |

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción crecen con el tamaño de letra del navegador.

## Reglas de la plataforma

- Cada paso es un `li`. El actual lleva `aria-current="step"`; los demás, un `span` oculto a la vista (clase de solo lectores) con «completado» o «pendiente».
- `Steps.Indicator` lleva `aria-hidden="true"`: el número, la marca y el icono no se leen.
- La marca es el icono `check` de la librería del DS, no la de Chakra.
- El conector es `Steps.Separator`, también con `aria-hidden="true"`; el último paso no lo pinta.
- El avance (`progress`) va dentro del separador: un tramo de `stepper-step.current.progress` del ancho del porcentaje y un punto de `stepper-step.size.<tamaño>.progress-dot` en `stepper-step.current.progress-dot` al final. El texto oculto del actual añade «en curso» y el porcentaje.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `listitem`

**Lector de pantalla**

- «Pago, paso actual, 2 de 3» en el actual, y «Entrega, completado, 1 de 3» en uno completado.
- Con avance: «Pago, paso actual, en curso, 50%, 2 de 3».

## Código

> **Ejemplo de referencia, sin compilar.** Las partes de Chakra UI v3 son las de su documentación; los atributos de estado, por confirmar.

### Chakra UI · Componente

```tsx
const ESTADO = { complete: 'completado', pending: 'pendiente' }
export function StepperStep({ index, label, description, icon, status = 'pending', progress, last, ...props }) {
  return (
    <Steps.Item as="li" index={index} aria-current={status === 'current' ? 'step' : undefined} {...props}>
      <Steps.Indicator aria-hidden="true">
        {status === 'complete' ? <DsIcon name="check" /> : icon ? <DsIcon name={icon} /> : index + 1}
      </Steps.Indicator>
      <Steps.Title>{label}{ESTADO[status] && <VisuallyHidden>, {ESTADO[status]}</VisuallyHidden>}{progress != null && <VisuallyHidden>, en curso, {progress} %</VisuallyHidden>}</Steps.Title>
      {description && <Steps.Description>{description}</Steps.Description>}
      {!last && <Steps.Separator aria-hidden="true">{progress != null && <DsStepperAvance valor={progress} />}</Steps.Separator>}
    </Steps.Item>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.Step`, `.StepNumeric` y `.StepIcon` de producción |
| 0.2.0 | 15/11/2026 | Beta | Avance dentro del paso (`state.progress`), solo en el paso actual |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
