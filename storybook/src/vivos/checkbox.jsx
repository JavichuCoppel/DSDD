// Historias del Checkbox vivo: DsCheckbox de @coppel/dsdd/componentes, con las props de checkbox.web.md
import React from 'react'
import { DsCheckbox } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/checkbox/checkbox.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const pintar = ({ onCheckedChange, ...a }) => (
  <div style={{ width: 280, maxWidth: '100%' }}>
    <DsCheckbox {...a} onCheckedChange={(v) => { anotar('onCheckedChange', v); onCheckedChange?.(v) }} />
  </div>
)

export const historias = {
  meta: {
    component: DsCheckbox, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      size: control(size, 'Tamaño'),
      labelHidden: control(de(contrato, 'config', 'labelHidden'), 'Etiqueta oculta'),
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'),
      indeterminate: control(de(contrato, 'state', 'indeterminate'), 'A medias'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      // bindings.checked — controlado: fija el estado visual; no controlado: usar defaultChecked
      checked: { name: 'Marcado (controlado)', description: '`bindings.checked` · Cuando se pasa, el componente está controlado: fija el estado visual y el padre debe actualizarlo para que cambie', control: 'boolean', table: { category: 'bindings', type: { summary: 'booleano' } } },
      defaultChecked: { name: 'Marcado inicial (no controlado)', description: '`defaultChecked` · Estado inicial cuando no se pasa `checked`; el componente gestiona su estado solo', control: 'boolean', table: { category: 'bindings', type: { summary: 'booleano' } } },
      onCheckedChange: { name: 'Al cambiar', description: '`events.onCheckedChange`', action: 'onCheckedChange', table: { category: 'eventos' } },
    },
    args: {
      label: 'Acepto los términos y condiciones', size: size.default,
      helperText: 'Debes aceptarlos para continuar', errorText: 'Acepta los términos para continuar',
      labelHidden: false, required: true, indeterminate: false, invalid: false, disabled: false,
      // checked y defaultChecked no se fijan por defecto → arranca en modo no controlado (libre)
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['reposo', pintar(a)],
      ['a medias', pintar({ ...a, indeterminate: true })],
      ['invalid', pintar({ ...a, invalid: true })],
      ['disabled', pintar({ ...a, disabled: true })],
    ]} />,
    parameters: { controls: { exclude: ['indeterminate', 'invalid', 'disabled'] } },
  },
}
