// Historias del SearchField vivo: DsSearchField de @coppel/dsdd/componentes, con las props de search-field.web.md
import React from 'react'
import { DsSearchField } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/search-field/search-field.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')

const pintar = ({ onValueChange, onSubmit, ...a }) => (
  <div style={{ width: 320, maxWidth: '100%' }}>
    <DsSearchField
      {...a}
      onValueChange={(v) => { anotar('onValueChange', v); onValueChange?.(v) }}
      onSubmit={(v) => { anotar('onSubmit', v); onSubmit?.(v) }}
    />
  </div>
)

export const historias = {
  meta: {
    component: DsSearchField, decorators: decoradores, render: pintar,
    argTypes: {
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      size: control(size, 'Tamaño'),
      placeholder: control(de(contrato, 'data', 'placeholder'), 'Ejemplo'),
      submitText: control(de(contrato, 'data', 'submitText'), 'Texto del botón'),
      labelHidden: control(de(contrato, 'config', 'labelHidden'), 'Etiqueta oculta'),
      showSubmitButton: control(de(contrato, 'config', 'showSubmitButton'), 'Botón buscar'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      clearLabel: control({ ...de(contrato.accessibility, 'properties', 'clearLabel'), name: 'accessibility.clearLabel' }, 'Nombre del borrar'),
      onValueChange: { name: 'Al cambiar', description: '`events.onValueChange`', action: 'onValueChange', table: { category: 'eventos' } },
      onSubmit: { name: 'Al buscar', description: '`events.onSubmit`', action: 'onSubmit', table: { category: 'eventos' } },
      // bindings.value declarado en argTypes para que porBinding pueda pasarlo por URL; sin valor en args (modo no controlado por defecto)
      value: control(de(contrato, 'bindings', 'value'), 'Valor controlado'),
    },
    args: {
      label: 'Buscar productos',
      size: size.default,
      placeholder: 'Busca tus productos',
      submitText: de(contrato, 'data', 'submitText').default,
      labelHidden: de(contrato, 'config', 'labelHidden').default,
      showSubmitButton: de(contrato, 'config', 'showSubmitButton').default,
      disabled: false,
      clearLabel: de(contrato.accessibility, 'properties', 'clearLabel').default,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v, label: `Buscar ${v}` })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  ConBoton: {
    render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v, showSubmitButton: true, label: `Buscar ${v}` })])} />,
    parameters: { controls: { exclude: ['size', 'showSubmitButton'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['reposo', pintar(a)],
      ['disabled', pintar({ ...a, disabled: true })],
    ]} />,
    parameters: { controls: { exclude: ['disabled'] } },
  },
}
