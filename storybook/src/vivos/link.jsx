// Historias del Link vivo: DsLink de @coppel/dsdd/componentes, con las props de link.web.md. El destino es un ancla de la propia
// página: un destino de verdad cambiaría de página al pulsarlo y se llevaría el lienzo de la historia.
import React from 'react'
import { DsLink } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/link/link.contrato.json'
import { decoradores, Icono, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const pintar = ({ label, startIcon, endIcon, onPress, enrutador, ...a }) => {
  const iconos = { startIcon: startIcon ? <Icono nombre="chevron-left" /> : null, endIcon: endIcon ? <Icono nombre="chevron-right" /> : null }
  const alPulsar = (href, e) => { anotar('onPress', href); onPress?.(href, e) }
  // Con un enrutador (asChild): el enlace es el del enrutador, aquí un <a> que lo representa
  if (enrutador) return <DsLink {...a} {...iconos} asChild onPress={alPulsar}><a href={a.href} data-enrutador="">{label}</a></DsLink>
  return <DsLink {...a} {...iconos} onPress={alPulsar}>{label}</DsLink>
}

export const historias = {
  meta: {
    component: DsLink, decorators: decoradores, render: pintar,
    argTypes: {
      size: control(size, 'Tamaño'),
      label: control(de(contrato, 'data', 'label'), 'Texto'),
      href: control(de(contrato, 'data', 'href'), 'Destino'),
      startIcon: { name: 'Icono inicio', description: '`data.startIcon` · chevron-left, como elemento', control: 'boolean' },
      endIcon: { name: 'Icono fin', description: '`data.endIcon` · chevron-right, como elemento', control: 'boolean' },
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      target: { name: 'Destino en', description: 'Solo en web · `target`: con _blank, en otra pestaña (rel noopener noreferrer)', control: 'select', options: ['_self', '_blank'] },
      enrutador: { name: 'Con enrutador', description: 'Solo en web · `asChild` sobre el enlace de un enrutador', control: 'boolean' },
      onPress: { name: 'Al pulsar', description: '`events.onPress` · con el destino', action: 'onPress', table: { category: 'eventos' } },
    },
    args: { size: size.default, label: 'Descubre todas las marcas', href: '#marcas', startIcon: false, endIcon: true, disabled: false, enrutador: false },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: { render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />, parameters: { controls: { exclude: ['size'] } } },
  Estados: {
    render: (a) => <Rejilla items={[['reposo', pintar(a)], ['disabled', pintar({ ...a, disabled: true })]]} />,
    parameters: { controls: { exclude: ['disabled'] } },
  },
}
