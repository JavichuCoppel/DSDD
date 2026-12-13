// Historias del Tag vivo: DsTag de @coppel/dsdd/componentes, con las props de tag.web.md
import React from 'react'
import { DsTag } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/tag/tag.contrato.json'
import { decoradores, Icono, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')

// Renderizado con captura de eventos para cobertura (anotar debe ir inline)
const pintar = ({ onSelectedChange, onRemove, ...a }) => (
  <DsTag {...a}
    onSelectedChange={(v) => { anotar('onSelectedChange', v); onSelectedChange?.(v) }}
    onRemove={() => { anotar('onRemove', true); onRemove?.() }}
  />
)

export const historias = {
  meta: {
    component: DsTag,
    decorators: decoradores,
    argTypes: {
      label: control('data.label', 'Etiqueta'),
      selected: de(contrato, 'bindings', 'selected'),
      size,
      removable: de(contrato, 'config', 'removable'),
      disabled: de(contrato, 'state', 'disabled'),
      swatch: de(contrato, 'data', 'swatch'),
      count: de(contrato, 'data', 'count'),
    },
    args: {
      label: 'Rojo',
      defaultSelected: false,
      size: 'md',
      removable: false,
      disabled: false,
    },
  },
  Principal: { render: (a) => pintar(a) },
  Tamanos: {
    render: (a) => <Rejilla items={size.values.map((s) => [s, pintar({ ...a, size: s, label: `Tamaño ${s}` })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => <Rejilla items={[
      ['unselected', pintar({ ...a, label: 'Sin seleccionar', selected: false })],
      ['selected', pintar({ ...a, label: 'Seleccionado', selected: true })],
      ['disabled', pintar({ ...a, label: 'Bloqueado', disabled: true, selected: false })],
      ['disabled-sel', pintar({ ...a, label: 'Bloqueado sel.', disabled: true, selected: true })],
      ['removable', pintar({ ...a, label: 'Eliminable', removable: true })],
      ['rem-disabled', pintar({ ...a, label: 'Elim. bloqueado', removable: true, disabled: true })],
      ['icon', pintar({ ...a, label: 'Con icono', icon: <Icono nombre="info" />, selected: false })],
      ['swatch', pintar({ ...a, label: 'Muestra', swatch: '#c0392b', count: 35, selected: false })],
      ['count', pintar({ ...a, label: 'Con contador', count: 12, selected: false })],
    ]} />,
    parameters: { controls: { exclude: ['selected', 'removable', 'disabled'] } },
  },
}
