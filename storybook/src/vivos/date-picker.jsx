// Historias del DatePicker vivo: DsDatePicker de @coppel/dsdd/componentes, con las props de date-picker.web.md
import React from 'react'
import { DsDatePicker } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/date-picker/date-picker.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const displayFormat = de(contrato, 'config', 'displayFormat')

const pintar = ({ onValueChange, onOpenChange, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%' }}>
    <DsDatePicker
      {...a}
      onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      onOpenChange={(v) => { anotar('onOpenChange', v); onOpenChange?.(v) }}
    />
  </div>
)

export const historias = {
  meta: {
    component: DsDatePicker, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      helperText: control(de(contrato, 'data', 'helperText'), 'Ayuda'),
      errorText: control(de(contrato, 'data', 'errorText'), 'Error'),
      size: control(size, 'Tamaño'),
      displayFormat: control(displayFormat, 'Formato de fecha'),
      required: control(de(contrato, 'config', 'required'), 'Obligatorio'),
      // config: min, max y unavailableDates se declaran para que la URL los reciba como string/array
      min: { name: 'Fecha mínima', description: '`' + de(contrato, 'config', 'min').name + '` · ' + de(contrato, 'config', 'min').description, control: 'text', table: { category: 'config' } },
      max: { name: 'Fecha máxima', description: '`' + de(contrato, 'config', 'max').name + '` · ' + de(contrato, 'config', 'max').description, control: 'text', table: { category: 'config' } },
      unavailableDates: { name: 'Fechas no disponibles', description: '`' + de(contrato, 'config', 'unavailableDates').name + '`', control: 'object', table: { category: 'config' } },
      defaultOpen: { name: 'Abierto por defecto', description: '`config.defaultOpen`', control: 'boolean', table: { category: 'config' } },
      // bindings: declarados sin valor en args (controlado solo cuando se pasa en la URL)
      value: control(de(contrato, 'bindings', 'value'), 'Valor (controlado, AAAA-MM-DD)'),
      open: control(de(contrato, 'bindings', 'open'), 'Calendario abierto (controlado)'),
      invalid: control(de(contrato, 'state', 'invalid'), 'Con error'),
      readOnly: control(de(contrato, 'state', 'readOnly'), 'Solo lectura'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      calendarButtonLabel: control({ ...de(contrato.accessibility, 'properties', 'calendarButtonLabel'), name: 'accessibility.calendarButtonLabel' }, 'Label del botón de calendario'),
      previousMonthLabel: control({ ...de(contrato.accessibility, 'properties', 'previousMonthLabel'), name: 'accessibility.previousMonthLabel' }, 'Label mes anterior'),
      nextMonthLabel: control({ ...de(contrato.accessibility, 'properties', 'nextMonthLabel'), name: 'accessibility.nextMonthLabel' }, 'Label mes siguiente'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      onOpenChange: { name: 'Al abrir/cerrar', description: '`events.onOpenChange`', action: 'onOpenChange', table: { category: 'eventos' } },
    },
    args: {
      label: 'Fecha de entrega',
      helperText: 'Ejemplo: 25/08/2026. Elige un día a partir del lunes',
      errorText: 'Elige una fecha válida',
      size: size.default,
      displayFormat: displayFormat.default,
      required: false,
      readOnly: false,
      disabled: false,
    },
    // Sin `invalid` ni `value` ni `open` en args: controlados solo desde la URL/cobertura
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
      ['readOnly', pintar({ ...a, readOnly: true, defaultValue: '2026-08-17' })],
      ['invalid', pintar({ ...a, invalid: true })],
      ['disabled', pintar({ ...a, disabled: true })],
    ]} />,
    parameters: { controls: { exclude: ['invalid', 'readOnly', 'disabled'] } },
  },
  CalendarioAbierto: {
    render: (a) => pintar({ ...a, defaultOpen: true }),
    parameters: { controls: { exclude: ['open'] } },
  },
}
