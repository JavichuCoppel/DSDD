// Historias del RadioGroup vivo: DsRadioGroup de @coppel/dsdd/componentes, con las props de radio-group.web.md.
// DsRadioGroup.Radio representa la parte radio (partOf: radio-group); no tiene historia web propia.
import React from 'react'
import { DsRadioGroup } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/radio-group/radio-group.contrato.json'
import { decoradores, accesibles, control, de, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const orientation = de(contrato, 'config', 'orientation')

// Opciones de ejemplo con texto de apoyo en la primera para cubrir data.helperText de la parte radio
const OPCIONES = [
  { value: 'estandar', label: 'Estándar', helperText: 'Entrega en 3-5 días hábiles' },
  { value: 'express', label: 'Express', hint: 'Llega en 24 horas' },
  { value: 'programado', label: 'Programado (desactivado)', disabled: true },
]

function pintar(a) {
  const { size: s, orientation: o, labelHidden, required, invalid, disabled, onValueChange, helperText, errorText, itemDisabled, ariaLabel, value, radioTestId, radioAriaLabel, radioHint } = a
  return (
    <form onSubmit={(e) => { e.preventDefault() }}>
      <DsRadioGroup
        size={s}
        orientation={o}
        label="Método de envío"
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
        {OPCIONES.map((op) => (
          <DsRadioGroup.Radio
            key={op.value}
            value={op.value}
            label={op.label}
            helperText={op.helperText}
            hint={op.value === 'estandar' && radioHint ? radioHint : op.hint}
            aria-label={op.value === 'estandar' ? radioAriaLabel || undefined : undefined}
            data-testid={op.value === 'estandar' ? radioTestId || undefined : undefined}
            disabled={op.disabled || (itemDisabled && op.value === 'express')}
          />
        ))}
      </DsRadioGroup>
      <button type="submit" style={{ marginTop: 16 }}>Enviar</button>
    </form>
  )
}

export const historias = {
  meta: {
    component: DsRadioGroup,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      radioTestId: { name: 'componentId del primer Radio', description: '`radio.componentId` · data-testid de la opción Estándar', control: 'text', table: { category: 'Accesibilidad y tests' } },
      radioAriaLabel: { name: 'Nombre accesible del primer Radio', description: '`radio.accessibility.label`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      radioHint: { name: 'Pista del primer Radio', description: '`radio.accessibility.hint`', control: 'text', table: { category: 'Accesibilidad y tests' } },
      size: control(size, 'Tamaño'),
      orientation: control(orientation, 'Orientación'),
      labelHidden: control(de(contrato, 'config', 'labelHidden'), 'Leyenda oculta'),
      required: control(de(contrato, 'config', 'required'), 'Requerido'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Desactivado'),
      helperText: { name: 'Texto de apoyo', description: '`data.helperText` · texto bajo las opciones cuando no hay error', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      errorText: { name: 'Texto de error', description: '`data.errorText` · texto de error bajo las opciones', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      itemDisabled: { name: 'Radio Express desactivado', description: '`state.disabled` del radio individual', control: 'boolean', table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } } },
      ariaLabel: { name: 'aria-label', description: '`accessibility.label` · etiqueta accesible alternativa a la leyenda visible', control: 'text', table: { type: { summary: 'string' }, defaultValue: { summary: '—' } } },
      // bindings.value: declarado sin valor en args (sin él, el componente no es controlado). Storybook descarta el arg de la URL que no declara
      value: control(de(contrato, 'bindings', 'value'), 'Valor seleccionado (controlado)'),
      onValueChange: { action: 'onValueChange' },
    },
    args: {
      size: size.default,
      orientation: orientation.default,
      labelHidden: false,
      required: false,
      invalid: false,
      disabled: false,
      helperText: undefined,
      errorText: 'Selecciona un método de envío',
      itemDisabled: false,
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
}
