// Historias del Display vivo: DsDisplay de @coppel/dsdd/componentes, con las props de display.web.md
// El Display está `planned` en todas las plataformas: las historias existen para documentar su API y su aspecto.
import React from 'react'
import { DsDisplay } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/display/display.contrato.json'
import { decoradores, control, de } from './comun.jsx'

const color = de(contrato, 'config', 'color')
const alinear = de(contrato, 'config', 'align')
const pintar = ({ text, ...a }) => <DsDisplay {...a}>{text}</DsDisplay>

export const historias = {
  meta: {
    component: DsDisplay, decorators: decoradores, render: pintar,
    argTypes: {
      color: control(color, 'Color'),
      align: control(alinear, 'Alineación'),
      text: control(de(contrato, 'data', 'text'), 'Texto'),
    },
    args: { color: color.default, align: alinear.default, text: 'Ofertas de hoy' },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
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
