// Historias del SelectionCard vivo: DsSelectionCard de @coppel/dsdd/componentes, con las props de selection-card.web.md.
// DsSelectionCard.Option representa la parte selection-card-option (partOf: selection-card); no tiene historia web propia.
import React from 'react'
import { DsSelectionCard } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/selection-card/selection-card.contrato.json'
import { decoradores, accesibles, control, de, anotar, Icono } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const orientation = de(contrato, 'config', 'orientation')
const layout = de(contrato, 'config', 'layout')

// Opciones de ejemplo: varían según si se pide icono o descripción
const OPCIONES_BASE = [
  { value: 'nomina', label: 'Nómina', iconNombre: 'user' },
  { value: 'consumo', label: 'Consumo', iconNombre: 'card' },
  { value: 'hipotecario', label: 'Hipotecario (desactivado)', iconNombre: 'home', disabled: true },
]

function pintar(a) {
  const {
    size: s, orientation: o, layout: l, labelHidden, required, invalid, disabled,
    onValueChange, helperText, errorText, itemDisabled, ariaLabel, value,
    opcionTestId, opcionAriaLabel, opcionHint,
    conIcono, conDescripcion,
  } = a

  const opciones = OPCIONES_BASE.map((op) => ({
    ...op,
    description: conDescripcion ? `Crédito de tipo ${op.label.toLowerCase()}` : undefined,
  }))

  return (
    <form onSubmit={(e) => { e.preventDefault() }}>
      <DsSelectionCard
        size={s}
        orientation={o}
        layout={l}
        label="Tipo de crédito"
        helperText={helperText}
        errorText={errorText}
        labelHidden={labelHidden}
        required={required}
        invalid={invalid}
        disabled={disabled}
        aria-label={ariaLabel}
        {...accesibles(a)}
        value={value}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      >
        {opciones.map((op) => (
          <DsSelectionCard.Option
            key={op.value}
            value={op.value}
            label={op.label}
            icon={conIcono ? <Icono nombre={op.iconNombre || 'star'} /> : undefined}
            description={op.description}
            aria-label={op.value === 'nomina' ? opcionAriaLabel || undefined : undefined}
            hint={op.value === 'nomina' && opcionHint ? opcionHint : undefined}
            data-testid={op.value === 'nomina' ? opcionTestId || undefined : undefined}
            disabled={op.disabled || (itemDisabled && op.value === 'consumo')}
          />
        ))}
      </DsSelectionCard>
      <button type="submit" style={{ marginTop: 16 }}>Enviar</button>
    </form>
  )
}

export const historias = {
  meta: {
    component: DsSelectionCard,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      opcionTestId: { name: 'componentId de la primera opción', description: '`selection-card-option.componentId` · data-testid de la opción Nómina', control: 'text', table: { category: 'Accesibilidad y tests' } },
      opcionAriaLabel: { name: 'Nombre accesible de la primera opción', description: '`selection-card-option.accessibility.label`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      opcionHint: { name: 'Pista de la primera opción', description: '`selection-card-option.accessibility.hint`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      size: control(size, 'Tamaño'),
      orientation: control(orientation, 'Orientación'),
      layout: control(layout, 'Colocación'),
      labelHidden: control(de(contrato, 'config', 'labelHidden'), 'Leyenda oculta'),
      required: control(de(contrato, 'config', 'required'), 'Requerido'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Desactivado'),
      helperText: { name: 'Texto de apoyo', description: '`data.helperText` · texto bajo las tarjetas cuando no hay error', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      errorText: { name: 'Texto de error', description: '`data.errorText` · texto de error bajo las tarjetas', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      itemDisabled: { name: 'Opción Consumo desactivada', description: '`state.disabled` de la opción individual', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      ariaLabel: { name: 'aria-label', description: '`accessibility.label` · etiqueta accesible alternativa a la leyenda visible', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      conIcono: { name: 'Con icono', description: '`data.icon` · cada opción con su icono', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      conDescripcion: { name: 'Con descripción', description: '`data.description` · cada opción con descripción', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      value: control(de(contrato, 'bindings', 'value'), 'Valor seleccionado (controlado)'),
      onValueChange: { action: 'onValueChange' },
    },
    args: {
      size: size.default,
      orientation: orientation.default,
      layout: layout.default,
      labelHidden: false,
      required: false,
      invalid: false,
      disabled: false,
      helperText: undefined,
      errorText: 'Selecciona un tipo de crédito',
      itemDisabled: false,
      conIcono: false,
      conDescripcion: false,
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
  Layouts: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {layout.values.map((l) => (
          <div key={l}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{l}</p>
            {pintar({ ...a, layout: l, orientation: 'horizontal', conIcono: true })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['layout'] } },
  },
}
