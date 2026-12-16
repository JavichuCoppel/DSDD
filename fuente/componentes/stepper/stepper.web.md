---
# BORRADOR (14/11/2026). Lo propio de Web; el contrato común está en stepper.contrato.json y la guía en stepper.guia.md.
component: stepper
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 10/12/2026
    base: DsStepper de @coppel/dsdd/componentes, sobre chakra.ol y chakra.li con una slotRecipe propia del DS
---

# Stepper · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsStepper` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en la raíz (`chakra.ol`) |
| `config.size` | `size` de `DsStepper` |
| `config.orientation` | `orientation` de `DsStepper` |
| `state.currentStep` | `currentStep` de `DsStepper` (1 = primer paso) |
| `state.stepProgress` | `stepProgress` de `DsStepper` |
| `accessibility.label` | `aria-label` de `DsStepper` |
| `data.label` *(stepper-step)* | `label` de `DsStepper.Step` |
| `data.icon` *(stepper-step)* | `icon` de `DsStepper.Step`: un elemento con el icono de la biblioteca del DSDD, que sustituye al número en el paso actual y los pendientes |
| `data.description` *(stepper-step)* | `description` de `DsStepper.Step` |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `children` | `ReactNode` | — | Los pasos del proceso (entre 2 y 6 `DsStepper.Step`). |

- El indicador no se pulsa: sin `Steps.Trigger`, `Steps.PrevTrigger` ni `Steps.NextTrigger`. Los botones del formulario de cada página llevan al paso siguiente o al anterior.
- `DsStepper.Step` representa la parte `stepper-step` del contrato (con `partOf: "stepper"`). No tiene historia web propia; su estado (`status`, `progress`) lo gestiona `DsStepper`.

## Área táctil y texto

- No se pulsa: no tiene área táctil.
- La etiqueta y la descripción crecen con el tamaño de letra del navegador; en fila, la etiqueta pasa a dos líneas antes que salirse de su columna.

## Reglas de la plataforma

- El marcado usa `chakra.ol` (con `role="list"` para Safari/VoiceOver) y `chakra.li`; no depende de `Steps.*` de Chakra.
- Todos los colores y medidas salen de los tokens `stepper.*` y `stepper-step.*` vía la slotRecipe `dsddStepper`; nunca un color suelto.
- En fila cada paso ocupa la misma parte del ancho (`flex: 1 1 0`); en columna el ancho es el del contenedor.
- El estado del paso (`status`) lo calcula `DsStepper` comparando `index` con `currentStep`.
- El conector del último paso no se pinta.
- En vertical, el texto de los pasos no finales lleva `paddingBottom` = `stepper.gap.vertical` para alinearse con el conector.
- El icono `checkmark` (paso completado) sale de la biblioteca del DSDD (CDS-T16).

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `list` (un `ol` con nombre)

**Interacción con teclado**

- Ninguna: no recibe el foco. El teclado va de los campos del paso a sus botones.

**Lector de pantalla**

- VoiceOver y NVDA anuncian «Pasos de la compra, lista, 3 elementos».
- Cada paso se lee con su etiqueta y su estado: el actual con `aria-current="step"`, y los demás con texto oculto (`VisuallyHidden`) «Completado» o «Pendiente».
- Con avance (`stepProgress`), el texto oculto añade el porcentaje: «Pago, paso actual, 60% completado».
- La cabecera (indicador + conector) lleva `aria-hidden="true"`: es decorativa.

## Código

### Uso

```tsx
import { DsStepper } from '@coppel/dsdd/componentes'

<DsStepper aria-label="Pasos de la compra" currentStep={2} data-testid="checkout-steps">
  <DsStepper.Step label="Entrega" description="Nombre y dirección" />
  <DsStepper.Step label="Pago" description="Tarjeta o cuenta" />
  <DsStepper.Step label="Confirmación" />
</DsStepper>
```

### Con iconos y progreso

```tsx
import { IconTruck, IconCreditCard, IconCheckCircle } from './iconos'   // los de la biblioteca del DSDD

<DsStepper aria-label="Pasos de la compra" currentStep={2} stepProgress={60}>
  <DsStepper.Step label="Entrega" icon={<IconTruck />} />
  <DsStepper.Step label="Pago" icon={<IconCreditCard />} />
  <DsStepper.Step label="Confirmación" icon={<IconCheckCircle />} />
</DsStepper>
```

### Vertical

```tsx
<DsStepper orientation="vertical" aria-label="Proceso de alta" currentStep={1}>
  <DsStepper.Step label="Datos personales" />
  <DsStepper.Step label="Documentos" />
  <DsStepper.Step label="Revisión" />
</DsStepper>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta de /dsdd. Sustituye al Stepper de producción (Chakra UI v2, sin rol de lista) |
| 0.2.0 | 15/11/2026 | Beta | De 2 a 6 pasos y avance dentro del paso actual (`state.stepProgress`) |
| 0.3.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 10/12/2026 | Beta | El componente React del paquete, `DsStepper` de `@coppel/dsdd/componentes` (CDS-T116 F5): usa `chakra.ol`/`chakra.li` con slotRecipe propia (resuelto «por confirmar» de Steps.Root) |
| 0.5.0 | 15/12/2026 | Beta | En fila, `stepper.gap.horizontal` a cada lado del conector; el punto del avance se ve entero (CDS-T76) |
