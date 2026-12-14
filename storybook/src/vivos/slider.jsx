// Historias del Slider vivo: DsSlider de @coppel/dsdd/componentes, con las props de slider.web.md
import React from 'react'
import { DsSlider } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/slider/slider.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const variant = de(contrato, 'config', 'variant')
const format = de(contrato, 'config', 'format')

const pintar = ({ onValueChange, onEndValueChange, onChangeEnd, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%', padding: '16px' }}>
    <DsSlider
      {...a}
      onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      onEndValueChange={(v) => { anotar('onEndValueChange', v); onEndValueChange?.(v) }}
      onChangeEnd={() => { anotar('onChangeEnd'); onChangeEnd?.() }}
    />
  </div>
)

export const historias = {
  meta: {
    component: DsSlider, decorators: decoradores, render: pintar,
    argTypes: {
      label:          control(de(contrato, 'data', 'label'), 'Etiqueta'),
      unit:           control(de(contrato, 'data', 'unit'), 'Unidad'),
      variant:        control(variant, 'Variante'),
      size:           control(size, 'Tamaño'),
      format:         control(format, 'Formato'),
      showValue:      control(de(contrato, 'config', 'showValue'), 'Mostrar valor'),
      showMarks:      control(de(contrato, 'config', 'showMarks'), 'Mostrar marcas'),
      showLimits:     control(de(contrato, 'config', 'showLimits'), 'Mostrar límites'),
      min:            control(de(contrato, 'config', 'min'), 'Mínimo'),
      max:            control(de(contrato, 'config', 'max'), 'Máximo'),
      step:           control(de(contrato, 'config', 'step'), 'Paso'),
      values:         { name: 'Lista de valores', description: '`config.values` · lista de valores irregulares (array)', control: 'object', table: { category: 'Datos' } },
      disabled:       control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      value:          { name: 'Valor inferior (controlado)', description: '`bindings.value` · number', control: 'number', table: { category: 'datos' } },
      endValue:       { name: 'Valor superior (controlado)', description: '`bindings.endValue` · number; solo en range', control: 'number', table: { category: 'datos' } },
      'aria-label':   control((contrato.accessibility.properties || []).find((p) => p.name === 'label') || { type: 'string' }, 'Etiqueta accesible'),
      startLabel:     control((contrato.accessibility.properties || []).find((p) => p.name === 'startLabel') || { type: 'string', default: 'Mínimo' }, 'Label pulgar inferior'),
      endLabel:       control((contrato.accessibility.properties || []).find((p) => p.name === 'endLabel') || { type: 'string', default: 'Máximo' }, 'Label pulgar superior'),
      onValueChange:  { name: 'Al cambiar valor inferior', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      onEndValueChange: { name: 'Al cambiar valor superior', description: '`events.onEndValueChange`', action: 'onEndValueChange', table: { category: 'eventos' } },
      onChangeEnd:    { name: 'Al terminar cambio', description: '`events.onChangeEnd`', action: 'onChangeEnd', table: { category: 'eventos' } },
    },
    args: {
      label: 'Plazo', unit: 'meses',
      variant: variant.default, size: size.default, format: format.default,
      showValue: true, showMarks: false, showLimits: true,
      min: 0, max: 24, step: 1,
      disabled: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v, endValue: v === 'range' ? 20 : undefined })])} />,
    parameters: { controls: { exclude: ['variant'] } },
  },
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Formatos: {
    render: (a) => <Rejilla items={[
      ['number con unit', pintar({ ...a, format: 'number', unit: 'meses', min: 0, max: 48, step: 6 })],
      ['currency', pintar({ ...a, format: 'currency', unit: undefined, min: 1000, max: 50000, step: 1000, label: 'Precio' })],
      ['percent', pintar({ ...a, format: 'percent', unit: undefined, min: 0, max: 100, step: 5, label: 'Enganche' })],
    ]} />,
    parameters: { controls: { exclude: ['format', 'unit', 'min', 'max', 'step'] } },
  },
  ConLista: {
    args: {
      label: 'Plazo', unit: undefined, format: 'number',
      values: [6, 12, 18, 24, 36, 48], showMarks: true, min: undefined, max: undefined, step: undefined,
    },
    render: (a) => pintar({ ...a, unit: 'meses' }),
    parameters: { controls: { exclude: ['values', 'min', 'max', 'step'] } },
  },
  ConMarcas: {
    args: { label: 'Piezas', unit: undefined, min: 0, max: 10, step: 1, showMarks: true },
    parameters: { controls: { exclude: ['showMarks'] } },
  },
  Deshabilitado: {
    args: { disabled: true },
    parameters: { controls: { exclude: ['disabled'] } },
  },
}
