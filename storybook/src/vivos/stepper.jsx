// Historias del Stepper vivo: DsStepper de @coppel/dsdd/componentes, con las props de stepper.web.md.
// DsStepper.Step representa la parte stepper-step (partOf: stepper); no tiene historia web propia.
import React from 'react'
import { DsStepper } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/stepper/stepper.contrato.json'
import { decoradores, accesibles, control, de, Icono } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const orientation = de(contrato, 'config', 'orientation')

const PASOS_EJEMPLO = [
  { label: 'Datos personales', description: 'Nombre y dirección' },
  { label: 'Pago', description: 'Tarjeta o cuenta' },
  { label: 'Confirmación' },
]

function pintar(a) {
  const { size: s, orientation: o, currentStep, stepProgress, iconos, pasoTestId } = a
  return (
    <DsStepper
      size={s}
      orientation={o}
      currentStep={currentStep}
      stepProgress={stepProgress}
      aria-label="Proceso de compra"
      {...accesibles(a)}
    >
      {PASOS_EJEMPLO.map((p, i) => (
        <DsStepper.Step key={p.label} data-testid={i === 0 ? pasoTestId || undefined : undefined} label={p.label} description={p.description} icon={iconos ? <Icono nombre="info" /> : undefined} />
      ))}
    </DsStepper>
  )
}

export const historias = {
  meta: {
    component: DsStepper,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      pasoTestId: { name: 'componentId del primer paso', description: '`stepper-step.componentId` · data-testid del primer paso', control: 'text', table: { category: 'Accesibilidad y tests' } },
      size: control(size, 'Tamaño'),
      orientation: control(orientation, 'Orientación'),
      currentStep: { name: 'Paso actual', description: '`state.currentStep` · paso en curso (1 = primero)', control: { type: 'number', min: 1, max: 3, step: 1 }, table: { type: { summary: 'number' }, defaultValue: { summary: '1' } } },
      iconos: { name: 'Iconos', description: '`data.icon` (stepper-step) · un icono de la biblioteca del DSDD, como elemento, en lugar del número', control: 'boolean' },
      stepProgress: { name: 'Progreso (%)', description: '`state.stepProgress` · avance dentro del paso actual (1–99)', control: { type: 'number', min: 1, max: 99, step: 1 }, table: { type: { summary: 'number' }, defaultValue: { summary: '—' } } },
    },
    args: {
      size: size.default,
      orientation: orientation.default,
      currentStep: 2,
      stepProgress: undefined,
      iconos: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Orientaciones: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {orientation.values.map((o) => (
          <div key={o}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{o}</p>
            {pintar({ ...a, orientation: o })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['orientation'] } },
  },
  Tamanos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {size.values.map((s) => (
          <div key={s}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{s}</p>
            {pintar({ ...a, size: s })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {[1, 2, 3].map((paso) => (
          <div key={paso}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>currentStep = {paso}</p>
            {pintar({ ...a, currentStep: paso })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['currentStep'] } },
  },
  ConProgreso: {
    name: 'Con progreso',
    render: (a) => pintar({ ...a, currentStep: 2, stepProgress: 60 }),
    parameters: { controls: { include: ['orientation', 'size'] } },
  },
}
