// Historias del Alert vivo: DsAlert de @coppel/dsdd/componentes, con las props de alert.web.md. `open` no va en los args por defecto:
// sin él, el Alert es no controlado (defaultOpen) y se cierra solo al pulsar cerrar; con `open` en la URL, es controlado y la historia
// no lo cambia, así que se ve que el componente respeta el valor que recibe.
import React from 'react'
import { DsAlert } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/alert/alert.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const pintar = ({ onClose, onLinkPress, ...a }) => (
  <DsAlert {...a} onClose={() => { anotar('onClose'); onClose?.() }} onLinkPress={() => { anotar('onLinkPress'); onLinkPress?.() }} />
)

export const historias = {
  meta: {
    component: DsAlert, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Tipo'),
      title: control(de(contrato, 'data', 'title'), 'Título'),
      message: control(de(contrato, 'data', 'message'), 'Mensaje'),
      linkLabel: control(de(contrato, 'data', 'linkLabel'), 'Enlace'),
      linkHref: { name: 'Destino del enlace', description: 'Solo en web · `linkHref`: sin él, el enlace solo emite onLinkPress', control: 'text' },
      open: { ...control(de(contrato, 'bindings', 'open'), 'Abierta (controlado)'), control: 'boolean' },
      showIcon: control(de(contrato, 'config', 'showIcon'), 'Icono'),
      dismissible: control(de(contrato, 'config', 'dismissible'), 'Se puede cerrar'),
      role: { name: 'Rol', description: 'Solo en web · `role`: status por defecto; alert cuando el aviso aparece tras una acción de la persona', control: 'select', options: ['status', 'alert'] },
      onClose: { name: 'Al cerrar', description: '`events.onClose`', action: 'onClose', table: { category: 'eventos' } },
      onLinkPress: { name: 'Al pulsar el enlace', description: '`events.onLinkPress`', action: 'onLinkPress', table: { category: 'eventos' } },
    },
    args: {
      variant: variant.default, title: '', message: 'La fecha de entrega puede variar', linkLabel: 'Ver condiciones de envío',
      showIcon: true, dismissible: true,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v })])} />, parameters: { controls: { exclude: ['variant'] } } },
}
