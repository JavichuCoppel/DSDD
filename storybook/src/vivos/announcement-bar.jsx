// Historias del AnnouncementBar vivo: DsAnnouncementBar de @coppel/dsdd/componentes, con las props de announcement-bar.web.md. El
// destino es un ancla de la propia página: uno de verdad se llevaría el lienzo al pulsar la franja.
import React from 'react'
import { DsAnnouncementBar } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/announcement-bar/announcement-bar.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const pintar = ({ onPress, ...a }) => <DsAnnouncementBar {...a} onPress={(e) => { anotar('onPress'); onPress?.(e) }} />

export const historias = {
  meta: {
    component: DsAnnouncementBar, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Tono'),
      message: control(de(contrato, 'data', 'message'), 'Mensaje'),
      linkLabel: control(de(contrato, 'data', 'linkLabel'), 'Etiqueta del enlace'),
      href: control(de(contrato, 'data', 'href'), 'Destino'),
      onPress: { name: 'Al pulsar', description: '`events.onPress`', action: 'onPress', table: { category: 'eventos' } },
    },
    args: { variant: variant.default, message: 'Quiero todo para mi bebé 👶', linkLabel: 'Ver artículos', href: '#bebes' },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v })])} />, parameters: { controls: { exclude: ['variant'] } } },
  Estados: {
    render: (a) => <Rejilla items={[['con enlace', pintar(a)], ['sin enlace', pintar({ ...a, linkLabel: '' })]]} />,
    parameters: { controls: { exclude: ['linkLabel'] } },
  },
}
