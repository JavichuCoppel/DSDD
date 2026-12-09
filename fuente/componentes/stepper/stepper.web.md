---
# BORRADOR (14/11/2026). Lo propio de Web; el contrato común está en stepper.contrato.json y la guía en stepper.guia.md.
component: stepper
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/11/2026
    base: Steps de Chakra UI v3 (Steps.Root y Steps.List), pintado como lista ordenada
---

# Stepper · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en `Steps.Root` |
| `config.size` | `size` de `Steps.Root` (`sm` y `md` de sus cuatro tallas), que fija `stepper-step.size.*` en cada paso |
| `config.orientation` | `orientation` de `Steps.Root` |
| `state.currentStep` | `step` de `Steps.Root`, que cuenta desde 0: `step={currentStep - 1}` (por confirmar), con `count` igual al número de pasos |
| `state.stepProgress` | Prop propia del DS, `stepProgress`, que el Stepper pasa al paso actual (Chakra no la tiene) |
| `accessibility.label` | `aria-label` en la lista (`Steps.List`) |

## Solo en esta plataforma

- Sin `Steps.Trigger`, `Steps.PrevTrigger` ni `Steps.NextTrigger`: el indicador no se pulsa. Los botones del formulario de cada página llevan al paso siguiente o al anterior.
- Sin `Steps.Content`: el contenido de cada paso es la propia página.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción crecen con el tamaño de letra del navegador; en fila, la etiqueta pasa a dos líneas antes que salirse de su columna.

## Reglas de la plataforma

- `Steps.List` se pinta como `ol` y cada `Steps.Item` como `li`. Si Chakra pinta otro elemento o pone otro rol, se cambia con `asChild` o con marcado propio (por confirmar).
- Los colores y las medidas salen de los tokens `stepper.*` y `stepper-step.*`; nunca un color suelto.
- En fila ocupa el ancho de su contenedor, y cada paso, la misma parte; en columna, el alto que necesitan sus pasos, separados por `stepper.gap.vertical`.
- Si el contenedor no da a cada paso el ancho de su palabra más larga y el de su indicador con su conector, `orientation` pasa a `vertical` (con 5 o 6 pasos en el ancho de un teléfono, siempre). La guía da la cuenta.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `list` (un `ol` con nombre)

**Interacción con teclado**

- Ninguna: no recibe el foco. El teclado va de los campos del paso a sus botones.

**Lector de pantalla**

- NVDA, JAWS y VoiceOver anuncian «Pasos de la compra, lista, 3 elementos».
- Cada paso se lee con su etiqueta y su estado: el actual con `aria-current="step"`, y los demás con su texto oculto («completado», «pendiente»).
- Con avance, el actual añade su texto oculto: «Pago, paso actual, en curso, 50%».

## Código

> **Ejemplos de referencia, sin compilar.** Las partes y las props de Chakra UI v3 son las de su documentación; lo marcado, por confirmar.

### Chakra UI · Uso

```tsx
<Stepper aria-label="Pasos de la compra" currentStep={2} data-testid="checkout-steps">
  <StepperStep label="Entrega" />
  <StepperStep label="Pago" />
  <StepperStep label="Confirmación" />
</Stepper>
```

### Chakra UI · Componente

```tsx
export function Stepper({ currentStep = 1, stepProgress, size = 'md', orientation = 'horizontal', children, ...props }) {
  const pasos = React.Children.toArray(children)
  return (
    <Steps.Root step={currentStep - 1} count={pasos.length} size={size} orientation={orientation} {...props}>
      <Steps.List as="ol" aria-label={props['aria-label']}>
        {pasos.map((paso, i) => React.cloneElement(paso, {
          index: i,
          size,
          status: i + 1 < currentStep ? 'complete' : i + 1 === currentStep ? 'current' : 'pending',
          last: i === pasos.length - 1,
          progress: i + 1 === currentStep && i < pasos.length - 1 ? stepProgress : undefined,
        }))}
      </Steps.List>
    </Steps.Root>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al Stepper de producción (Chakra UI v2, sin rol de lista) |
| 0.2.0 | 15/11/2026 | Beta | De 2 a 6 pasos y avance dentro del paso actual (`state.stepProgress`) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
