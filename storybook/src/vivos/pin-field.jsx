// Historias del PinField vivo: DsPinField de @coppel/dsdd/componentes, con las props de pin-field.web.md.
import React from 'react'
import { DsPinField } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/pin-field/pin-field.contrato.json'
import { decoradores, accesibles, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const type = de(contrato, 'config', 'type')
const length = de(contrato, 'config', 'length')
const mask = de(contrato, 'config', 'mask')

function pintar(a) {
  const {
    size: s, type: t, length: l, mask: m,
    value, onValueChange, onComplete,
    invalid, readOnly, disabled,
    helperText, errorText, autoComplete,
    positionLabel,
  } = a
  return (
    <form onSubmit={(e) => e.preventDefault()} style={{ width: 320, maxWidth: '100%' }}>
      <DsPinField
        label="Código de verificación"
        size={s}
        type={t}
        length={l}
        mask={m}
        value={value}
        onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
        onComplete={(v) => { anotar('onComplete', v); onComplete?.(v) }}
        invalid={invalid}
        readOnly={readOnly}
        disabled={disabled}
        helperText={helperText}
        errorText={errorText}
        autoComplete={autoComplete || 'one-time-code'}
        positionLabel={positionLabel}
        {...accesibles(a)}
      />
      <button type="submit" style={{ marginTop: 16 }}>Enviar</button>
    </form>
  )
}

export const historias = {
  meta: {
    component: DsPinField,
    decorators: decoradores,
    render: (a) => pintar(a),
    argTypes: {
      size: control(size, 'Tamaño'),
      type: control(type, 'Tipo'),
      length: control(length, 'Longitud'),
      mask: control(mask, 'Ocultar (máscara)'),
      value: control(de(contrato, 'bindings', 'value'), 'Valor (controlado)'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      autoComplete: control(de(contrato, 'config', 'autocomplete'), 'Autocompletar'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      readOnly: control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      positionLabel: control({ ...de(contrato.accessibility, 'properties', 'positionLabel'), name: 'accessibility.positionLabel' }, 'Etiqueta de posición'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      onComplete: { name: 'Al completar', description: '`events.onComplete`', action: 'onComplete', table: { category: 'eventos' } },
    },
    args: {
      size: size.default,
      type: type.default,
      length: length.default,
      mask: mask.default,
      helperText: 'Lo enviamos por SMS al celular que termina en 34',
      errorText: 'Revisa el código o pide uno nuevo',
      invalid: false,
      readOnly: false,
      disabled: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tipos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {type.values.map((t) => (
          <div key={t}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{t}</p>
            {pintar({ ...a, type: t })}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['type'] } },
  },
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {[
          ['reposo', pintar(a)],
          ['invalid', pintar({ ...a, invalid: true })],
          ['readOnly', pintar({ ...a, readOnly: true, value: '1234' })],
          ['disabled', pintar({ ...a, disabled: true })],
          ['mask', pintar({ ...a, mask: true })],
        ].map(([clave, el]) => (
          <div key={clave}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{clave}</p>
            {el}
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['invalid', 'readOnly', 'disabled', 'mask'] } },
  },
}
