---
# IMPLEMENTADO (15/12/2026). Lo propio de Web; el contrato común está en stepper-step.contrato.json y la guía en stepper-step.guia.md.
component: stepper-step
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 15/12/2026
    base: DsStepper.Step de @coppel/dsdd/componentes, un chakra.li dentro de DsStepper, con la receta del DS (dsddStepper)
---

# StepperStep · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsStepper.Step` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el `li` del paso |
| `data.icon` | `icon`: un elemento con el icono de la biblioteca del DSDD, que sustituye al número en el paso actual y los pendientes |
| `data.label` | `label` |
| `data.description` | `description` |
| `config.size` | No es prop del paso: lo hereda del `size` de `DsStepper` |
| `state.status` | No es prop del paso: lo calcula `DsStepper` desde `currentStep` y la posición del paso, y lo expone en `data-status` (`complete`, `current` o `pending`) |
| `state.progress` | No es prop del paso: es el `stepProgress` de `DsStepper`, que solo pinta el paso actual |

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción crecen con el tamaño de letra del navegador.

## Reglas de la plataforma

- Cada paso es un `li` dentro del `ol` de `DsStepper`, que le da su posición y su estado. Fuera de un `DsStepper` no se pinta.
- El actual lleva `aria-current="step"`. Todos llevan, detrás de la etiqueta, un texto solo para lectores con su estado: «Completado», «Paso actual» o «Pendiente».
- El indicador y el conector llevan `aria-hidden="true"`: el número, la marca y el icono no se leen.
- La marca de un paso completado es el icono `checkmark` del DS, no la de Chakra.
- El último paso no pinta conector.
- El avance (`stepProgress` de `DsStepper`) va dentro del conector del paso actual: un tramo de `stepper-step.current.progress` del ancho del porcentaje y un punto de `stepper-step.size.<tamaño>.progress-dot` al final. El texto para lectores del actual añade el porcentaje.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `listitem`

**Lector de pantalla**

- «Pago, Paso actual» en el actual y «Entrega, Completado» en uno completado; la posición («2 de 3») la anuncia el lector por la lista.
- Con avance: «Pago, Paso actual — 60% completado».

## Código

```tsx
import { DsStepper } from '@coppel/dsdd/componentes'

<DsStepper aria-label="Pasos de la compra" currentStep={2} stepProgress={60}>
  <DsStepper.Step label="Entrega" description="Nombre y dirección" data-testid="checkout-step-delivery" />
  <DsStepper.Step label="Pago" description="Tarjeta o cuenta" />
  <DsStepper.Step label="Confirmación" />
</DsStepper>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye a `.Step`, `.StepNumeric` y `.StepIcon` de producción |
| 0.2.0 | 15/11/2026 | Beta | Avance dentro del paso (`state.progress`), solo en el paso actual |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 15/12/2026 | Beta | Describe el componente del paquete, `DsStepper.Step` de `@coppel/dsdd/componentes`: tabla, reglas, lector y código |
| 0.5.0 | 15/12/2026 | Beta | Nombre en seminegrita en todos los pasos y descripción en normal; texto al inicio de su círculo en fila y a su altura en columna (CDS-T76) |
