// Historias del CheckboxGroup vivo: DsCheckboxGroup de @coppel/dsdd/componentes, con las props de checkbox-group.web.md
import React from 'react'
import { DsCheckbox, DsCheckboxGroup } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/checkbox-group/checkbox-group.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const orientation = de(contrato, 'config', 'orientation')
const OPCIONES = [
  { value: 'lunes', label: 'Lunes' },
  { value: 'martes', label: 'Martes' },
  { value: 'miercoles', label: 'Miércoles' },
  { value: 'jueves', label: 'Jueves' },
]
const pintar = ({ onValueChange, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%' }}>
    <DsCheckboxGroup
      {...a}
      onValueChange={(v) => { anotar('onValueChange', v.join(',')); onValueChange?.(v) }}
    >
      {OPCIONES.map((o) => <DsCheckbox key={o.value} value={o.value} label={o.label} size={a.size} />)}
    </DsCheckboxGroup>
  </div>
)

export const historias = {
  meta: {
    component: DsCheckboxGroup, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Leyenda'),
      selectAllLabel: control(de(contrato, 'data', 'selectAllLabel'), 'Etiqueta «marcar todas»'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      size: control(size, 'Tamaño'),
      orientation: control(orientation, 'Orientación'),
      labelHidden: control(de(contrato, 'config', 'labelHidden'), 'Leyenda oculta'),
      selectAll: control(de(contrato, 'config', 'selectAll'), 'Con casilla madre'),
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      // bindings.value — controlado: fija las casillas marcadas; no controlado: usar defaultValue
      value: { name: 'Marcadas (controlado)', description: '`bindings.value` · Array de values marcados. Cuando se pasa, el componente está controlado: el padre debe actualizar el array para que cambie el estado', control: 'object', table: { category: 'bindings', type: { summary: 'string[]' } } },
      defaultValue: { name: 'Marcadas iniciales (no controlado)', description: '`defaultValue` · Array de values iniciales cuando no se pasa `value`; el componente gestiona su estado solo', control: 'object', table: { category: 'bindings', type: { summary: 'string[]' } } },
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
    },
    args: {
      label: 'Días de entrega', size: size.default, orientation: orientation.default,
      selectAllLabel: 'Todos los días', helperText: 'Se entregará en los días marcados',
      errorText: 'Marca al menos un día para continuar',
      labelHidden: false, selectAll: false, required: true, invalid: false, disabled: false,
      // value y defaultValue no se fijan por defecto → arranca en modo no controlado (ninguna marcada)
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Variantes: {
    render: (a) => <Rejilla items={orientation.values.map((v) => [v, pintar({ ...a, orientation: v })])} />,
    parameters: { controls: { exclude: ['orientation'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['reposo', pintar(a)],
      ['con casilla madre', pintar({ ...a, selectAll: true })],
      ['invalid', pintar({ ...a, invalid: true })],
      ['disabled', pintar({ ...a, disabled: true })],
    ]} />,
    parameters: { controls: { exclude: ['invalid', 'disabled', 'selectAll'] } },
  },
}
