// Historias del Select vivo: DsSelect de @coppel/dsdd/componentes, con las props de select.web.md.
// DsSelect.Option representa la parte select-option (partOf: select); no tiene historia web propia.
import React from 'react'
import { DsSelect } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/select/select.contrato.json'
import { decoradores, accesibles, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')

// Opciones de ejemplo: lista representativa con una opción desactivada
const OPCIONES = [
  { value: 'nl', label: 'Nuevo León' },
  { value: 'jal', label: 'Jalisco' },
  { value: 'cdmx', label: 'Ciudad de México' },
  { value: 'col', label: 'Colima (desactivado)', disabled: true },
  { value: 'ver', label: 'Veracruz' },
  { value: 'oax', label: 'Oaxaca' },
]

function pintar(a) {
  const {
    size: s, required, invalid, readOnly, disabled,
    value, onValueChange, onOpenChange, open,
    helperText, errorText, placeholder,
    ariaLabel, optionTestId, optionAriaLabel, optionHint, optionDisabled,
  } = a
  return (
    <form onSubmit={(e) => e.preventDefault()} style={{ width: 320, maxWidth: '100%' }}>
      <DsSelect
        label="Estado de entrega"
        placeholder={placeholder || 'Elige un estado'}
        helperText={helperText}
        errorText={errorText}
        size={s}
        required={required}
        invalid={invalid}
        readOnly={readOnly}
        disabled={disabled}
        value={value}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
        onOpenChange={(o) => { anotar('onOpenChange', o); onOpenChange?.(o) }}
        open={open}
        aria-label={ariaLabel}
        {...accesibles(a)}
      >
        {OPCIONES.map((op) => (
          <DsSelect.Option
            key={op.value}
            value={op.value}
            label={op.label}
            disabled={op.disabled || (optionDisabled && op.value === 'jal')}
            hint={op.value === 'nl' ? optionHint : undefined}
            aria-label={op.value === 'nl' ? optionAriaLabel || undefined : undefined}
            data-testid={op.value === 'nl' ? optionTestId || undefined : undefined}
          />
        ))}
      </DsSelect>
      <button type="submit" style={{ marginTop: 16 }}>Enviar</button>
    </form>
  )
}

export const historias = {
  meta: {
    component: DsSelect,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      // Props del hijo (select-option), para pruebas de accesibilidad
      optionTestId: {
        name: 'componentId de la primera Opción',
        description: '`select-option.componentId` · data-testid de la opción Nuevo León',
        control: 'text',
        table: { category: 'Accesibilidad y tests' },
      },
      optionAriaLabel: {
        name: 'Nombre accesible de la primera Opción',
        description: '`select-option.accessibility.hint` → aria-label (texto alternativo en árbol)',
        control: 'text',
        table: { category: 'Accesibilidad y tests' },
      },
      optionHint: {
        name: 'Pista de la primera Opción',
        description: '`select-option.accessibility.hint`',
        control: 'text',
        table: { category: 'Accesibilidad y tests' },
      },
      optionDisabled: {
        name: 'Opción Jalisco desactivada',
        description: '`select-option.state.disabled` individual',
        control: 'boolean',
        table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
      },
      // Props del Select
      size: control(size, 'Tamaño'),
      placeholder: control(de(contrato, 'data', 'placeholder'), 'Ejemplo'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      readOnly: control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      ariaLabel: {
        name: 'aria-label',
        description: '`accessibility.hint` · etiqueta accesible alternativa',
        control: 'text',
        table: { type: { summary: 'string' }, defaultValue: { summary: '—' } },
      },
      // bindings.value: declarado sin valor en args (sin él, el componente no es controlado)
      value: control(de(contrato, 'bindings', 'value'), 'Valor seleccionado (controlado)'),
      // bindings.open: declarado sin valor en args
      open: control(de(contrato, 'bindings', 'open'), 'Lista abierta (controlado)'),
      onValueChange: { action: 'onValueChange' },
      onOpenChange: { action: 'onOpenChange' },
    },
    args: {
      size: size.default,
      placeholder: 'Elige un estado',
      helperText: 'Selecciona el estado de entrega',
      errorText: 'Elige un estado',
      required: false,
      invalid: false,
      readOnly: false,
      disabled: false,
      optionDisabled: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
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
        {[
          ['reposo', pintar(a)],
          ['invalid', pintar({ ...a, invalid: true })],
          ['readOnly', pintar({ ...a, readOnly: true, value: 'nl' })],
          ['disabled', pintar({ ...a, disabled: true })],
        ].map(([clave, el]) => (
          <div key={clave}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{clave}</p>
            {el}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['invalid', 'readOnly', 'disabled'] } },
  },
}
