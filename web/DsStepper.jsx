// DsStepper — el Stepper del DSDD en web (fuente/componentes/stepper + stepper-step). Las props del Stepper
// salen del contrato stepper (config.size, config.orientation, state.currentStep, state.stepProgress,
// accessibility.label). DsStepper.Step representa una parte (stepper-step, con partOf: stepper): sus props
// salen del contrato stepper-step (data.label, data.icon, data.description).
import React, { createContext, useContext, forwardRef } from 'react'
import { chakra, useSlotRecipe, VisuallyHidden } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Contexto compartido entre el Stepper y sus pasos
const StepperCtx = createContext(null)

// ── DsStepper (el contenedor) ──────────────────────────────────────────────
export const DsStepper = forwardRef(function DsStepper(props, ref) {
  const {
    size = 'md',
    orientation = 'horizontal',
    currentStep = 1,
    stepProgress,
    'aria-label': ariaLabel,
    children,
    ...resto
  } = props

  const pasos = React.Children.toArray(children).filter(React.isValidElement)
  const total = pasos.length

  const estilos = useSlotRecipe({ key: 'dsddStepper' })({ orientation, size, status: 'pending' })

  const ctx = { orientation, size, currentStep, stepProgress, total }

  return (
    <StepperCtx.Provider value={ctx}>
      <chakra.ol
        ref={ref}
        css={estilos.container}
        role="list"
        aria-label={ariaLabel}
        data-dsdd-stepper=""
        {...resto}
      >
        {pasos.map((child, i) =>
          React.cloneElement(child, { _dsdd_index: i + 1, _dsdd_total: total })
        )}
      </chakra.ol>
    </StepperCtx.Provider>
  )
})

// ── DsStepper.Step (una parte; sin historia web propia) ───────────────────
const DsStepperStep = forwardRef(function DsStepperStep(props, ref) {
  const {
    label,
    icon,
    description,
    _dsdd_index,
    _dsdd_total,
    'data-testid': testId,
    ...resto
  } = props

  const ctx = useContext(StepperCtx)
  if (!ctx) {
    // Fuera de DsStepper
    return null
  }
  const { orientation, size, currentStep, stepProgress } = ctx
  const index = _dsdd_index ?? 1
  const total = _dsdd_total ?? 1
  const ultimo = index === total

  // Estado de este paso
  const status = index < currentStep ? 'complete' : index === currentStep ? 'current' : 'pending'
  const esCurrent = status === 'current'

  // Estilos del slot recipe con el status concreto de este paso
  const estilos = useSlotRecipe({ key: 'dsddStepper' })({ orientation, size, status })

  // Para el último paso en vertical: sin paddingBottom (el connector tampoco se renderiza)
  const textCss = ultimo && orientation === 'vertical'
    ? { ...estilos.text, paddingBottom: 0 }
    : estilos.text

  // Texto de estado para el lector de pantalla
  const estadoLector = status === 'complete' ? 'Completado'
    : status === 'current' ? 'Paso actual'
    : 'Pendiente'
  const progresoLector = esCurrent && stepProgress != null
    ? ` — ${stepProgress}% completado`
    : ''

  // Relleno del conector para el paso actual
  const progresoConector = esCurrent && stepProgress != null ? stepProgress : 0

  return (
    <chakra.li
      ref={ref}
      css={estilos.item}
      aria-current={esCurrent ? 'step' : undefined}
      data-testid={testId}
      data-dsdd-stepper-step=""
      data-status={status}
      data-size={size}
      {...resto}
    >
      {/* Cabecera: indicador + conector */}
      <chakra.div css={estilos.head} aria-hidden="true">
        {/* Indicador (el círculo) */}
        <chakra.div css={estilos.indicator} data-dsdd-step-indicator="">
          {status === 'complete' ? (
            <Icono nombre="checkmark" />
          ) : icon ? (
            // El icono lo elige quien usa el componente y llega como elemento, como en el Button: la biblioteca entera en código es CDS-T16
            icon
          ) : (
            <chakra.span css={estilos.number} data-dsdd-step-number="">{index}</chakra.span>
          )}
        </chakra.div>

        {/* Conector (la línea) — no en el último paso */}
        {!ultimo && (
          <chakra.div css={estilos.connector} data-dsdd-step-connector="">
            {esCurrent && progresoConector > 0 && (
              <chakra.div
                css={estilos.progress}
                data-dsdd-step-progress=""
                style={orientation === 'horizontal'
                  ? { width: `${progresoConector}%`, height: '100%' }
                  : { width: '100%', height: `${progresoConector}%` }}
              >
                <chakra.span css={estilos.progressDot} data-dsdd-step-dot="" />
              </chakra.div>
            )}
          </chakra.div>
        )}
      </chakra.div>

      {/* Texto: etiqueta + descripción */}
      <chakra.div css={textCss} data-dsdd-step-text="">
        <chakra.span css={estilos.label} data-dsdd-step-label="">
          {label}
          {/* Texto oculto para el lector de pantalla */}
          <VisuallyHidden>{`, ${estadoLector}${progresoLector}`}</VisuallyHidden>
        </chakra.span>
        {description && (
          <chakra.span css={estilos.description} data-dsdd-step-description="">{description}</chakra.span>
        )}
      </chakra.div>
    </chakra.li>
  )
})

DsStepper.Step = DsStepperStep
