// Historias del Heading vivo: DsHeading de @coppel/dsdd/componentes, con las props de heading.web.md
import React from 'react'
import { DsHeading } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/heading/heading.contrato.json'
import { decoradores, control, de, Rejilla } from './comun.jsx'

const nivel = de(contrato, 'config', 'level')
const color = de(contrato, 'config', 'color')
const alinear = de(contrato, 'config', 'align')
const pintar = ({ text, ...a }) => <DsHeading {...a}>{text}</DsHeading>

export const historias = {
  meta: {
    component: DsHeading, decorators: decoradores, render: pintar,
    argTypes: {
      level: control(nivel, 'Nivel'),
      color: control(color, 'Color'),
      align: control(alinear, 'Alineación'),
      text: control(de(contrato, 'data', 'text'), 'Texto'),
    },
    args: { level: nivel.default, color: color.default, align: alinear.default, text: 'Resumen de tu compra' },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Niveles: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {nivel.values.map((v) => pintar({ ...a, level: v, text: `${v} — ${a.text}` }))}
      </div>
    ),
    parameters: { controls: { exclude: ['level'] } },
  },
  Colores: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ padding: 16 }}>{pintar({ ...a, color: 'default', text: `default — ${a.text}` })}</div>
        <div style={{ padding: 16, background: '#081754' }}>{pintar({ ...a, color: 'inverse', text: `inverse — ${a.text}` })}</div>
      </div>
    ),
    parameters: { controls: { exclude: ['color'] } },
  },
}
