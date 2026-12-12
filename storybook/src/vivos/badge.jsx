// Historias del Badge vivo: DsBadge de @coppel/dsdd/componentes, con las props de badge.web.md
import React from 'react'
import { DsBadge } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/badge/badge.contrato.json'
import { decoradores, Icono, control, de, Rejilla } from './comun.jsx'

const variant = de(contrato, 'config', 'variant'), appearance = de(contrato, 'config', 'appearance')
// El icono de cada tono, el mismo que pinta el site (su «mas» es add)
const ICONO = { neutral: 'info', info: 'info', success: 'check-mark', warning: 'alert-warning', error: 'alert-info', promotion: 'add' }
const pintar = ({ label, icon, ...a }) => (
  <DsBadge {...a}>{icon ? <Icono nombre={ICONO[a.variant] || 'info'} /> : null}{label}</DsBadge>
)

export const historias = {
  meta: {
    component: DsBadge, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Tono'), appearance: control(appearance, 'Aspecto'),
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      icon: { name: 'Icono', description: '`data.icon` · el icono del tono, como hijo antes de la etiqueta', control: 'boolean' },
      accessibilityLabel: control({ ...de(contrato.accessibility, 'properties', 'label'), name: 'accessibility.label' }, 'Nombre accesible'),
    },
    args: { variant: variant.default, appearance: appearance.default, label: 'Oferta', icon: true },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tonos: { render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v })])} />, parameters: { controls: { exclude: ['variant'] } } },
  'Sin caja': {
    render: (a) => <Rejilla items={variant.values.filter((v) => v !== 'promotion').map((v) => [v, pintar({ ...a, variant: v, appearance: 'plain' })])} />,
    parameters: { controls: { exclude: ['variant', 'appearance'] } },
  },
}
