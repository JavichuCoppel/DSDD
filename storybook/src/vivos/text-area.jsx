// Historias del TextArea vivo: DsTextArea de @coppel/dsdd/componentes, con las props de text-area.web.md
import React from 'react'
import { DsTextArea } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/text-area/text-area.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')

const pintar = ({ onValueChange, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%' }}>
    <DsTextArea {...a} onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }} />
  </div>
)

export const historias = {
  meta: {
    component: DsTextArea, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      size: control(size, 'Tamaño'),
      placeholder: control(de(contrato, 'data', 'placeholder'), 'Ejemplo'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      rows: control(de(contrato, 'config', 'rows'), 'Filas mínimas'),
      maxRows: control(de(contrato, 'config', 'maxRows'), 'Filas máximas'),
      showCounter: control(de(contrato, 'config', 'showCounter'), 'Contador'),
      maxLength: control(de(contrato, 'config', 'maxLength'), 'Máximo'),
      minLength: control(de(contrato, 'config', 'minLength'), 'Mínimo'),
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      readOnly: control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      // bindings.value declarado en argTypes para que porBinding pueda pasarlo por URL; sin valor en args (modo no controlado por defecto)
      value: control(de(contrato, 'bindings', 'value'), 'Valor controlado'),
    },
    args: {
      label: 'Indicaciones de entrega',
      size: size.default,
      placeholder: 'Casa azul junto a la farmacia',
      helperText: 'Ayuda al repartidor a encontrar tu casa',
      errorText: 'Cuéntanos qué pasó con al menos diez caracteres',
      rows: de(contrato, 'config', 'rows').default,
      maxRows: de(contrato, 'config', 'maxRows').default,
      showCounter: de(contrato, 'config', 'showCounter').default,
      maxLength: 200,
      required: de(contrato, 'config', 'required').default,
      readOnly: false,
      disabled: false,
    },
    // Sin `invalid` en los args: con él a false la validación del contrato no actuaría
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
      ['invalid', pintar({ ...a, invalid: true })],
      ['readOnly', pintar({ ...a, readOnly: true, defaultValue: 'Texto de ejemplo de solo lectura' })],
      ['disabled', pintar({ ...a, disabled: true })],
    ]} />,
    parameters: { controls: { exclude: ['invalid', 'readOnly', 'disabled'] } },
  },
}
