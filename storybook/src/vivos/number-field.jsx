// Historias del NumberField vivo: DsNumberField de @coppel/dsdd/componentes, con las props de number-field.web.md
import React from 'react'
import { DsNumberField } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/number-field/number-field.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const buttons = de(contrato, 'config', 'buttons')

const pintar = ({ onValueChange, onRemove, ...a }) => (
  <div style={{ width: 280, maxWidth: '100%' }}>
    <DsNumberField
      {...a}
      onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      onRemove={() => { anotar('onRemove'); onRemove?.() }}
    />
  </div>
)

export const historias = {
  meta: {
    component: DsNumberField, decorators: decoradores, render: pintar,
    argTypes: {
      label:         control(de(contrato, 'data', 'label'), 'Etiqueta'),
      value:         { name: 'Cantidad (controlada)', description: '`bindings.value` · number', control: 'number', table: { category: 'datos' } },
      size:          control(size, 'Tamaño'),
      buttons:       control(buttons, 'Botones'),
      removable:     control(de(contrato, 'config', 'removable'), 'Papelera en mínimo'),
      min:           control(de(contrato, 'config', 'min'), 'Mínimo'),
      max:           control(de(contrato, 'config', 'max'), 'Máximo'),
      step:          control(de(contrato, 'config', 'step'), 'Paso'),
      helperText:    control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      warningText:   control(de(contrato, 'data', 'warningText'), 'Aviso'),
      errorText:     control(de(contrato, 'data', 'errorText'), 'Error'),
      warning:       control(de(contrato, 'state', 'warning'), 'Con aviso'),
      invalid:       control(de(contrato, 'state', 'invalid'), 'Con error'),
      readOnly:      control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled:      control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint:          control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      decrementLabel: control({ ...de(contrato.accessibility, 'properties', 'decrementLabel'), name: 'accessibility.decrementLabel' }, 'Etiqueta decrementar'),
      incrementLabel: control({ ...de(contrato.accessibility, 'properties', 'incrementLabel'), name: 'accessibility.incrementLabel' }, 'Etiqueta incrementar'),
      removeLabel:   control({ ...de(contrato.accessibility, 'properties', 'removeLabel'), name: 'accessibility.removeLabel' }, 'Etiqueta eliminar'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      onRemove:      { name: 'Al eliminar', description: '`events.onRemove` · solo con config.removable en el mínimo', action: 'onRemove', table: { category: 'eventos' } },
    },
    args: {
      label: 'Cantidad', size: size.default, buttons: buttons.default,
      removable: false, min: 1, max: 50, step: 1,
      helperText: 'Máximo 50 piezas', warningText: 'Quedan 3 piezas', errorText: 'Puedes agregar hasta 50 piezas',
      required: true, readOnly: false, disabled: false,
    },
    // Sin `invalid` ni `warning` en args: con ellos a false, el estado de aviso/error no actuaría al girar las props
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => <Rejilla items={buttons.values.map((v) => [v, pintar({ ...a, buttons: v })])} />,
    parameters: { controls: { exclude: ['buttons'] } },
  },
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['reposo',   pintar(a)],
      ['warning',  pintar({ ...a, warning: true })],
      ['invalid',  pintar({ ...a, invalid: true })],
      ['readOnly', pintar({ ...a, readOnly: true })],
      ['disabled', pintar({ ...a, disabled: true })],
      ['removable (en mínimo)', pintar({ ...a, removable: true, value: a.min ?? 1, min: a.min ?? 1 })],
    ]} />,
    parameters: { controls: { exclude: ['warning', 'invalid', 'readOnly', 'disabled', 'removable'] } },
  },
}
