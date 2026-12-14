// Historias del Skeleton vivo: DsSkeleton de @coppel/dsdd/componentes, con las props de skeleton.web.md
import React from 'react'
import { DsSkeleton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/skeleton/skeleton.contrato.json'
import { decoradores, accesibles, control, de, Rejilla } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const lines = de(contrato, 'config', 'lines')
const pintar = (a) => (
  <div style={{ width: 240, padding: '8px 0' }}>
    <DsSkeleton
      variant={a.variant}
      lines={a.lines}
      {...accesibles(a)}
      style={a.variant === 'circle' ? { width: 48, height: 48 } : a.variant === 'rectangle' ? { width: '100%', height: 80 } : {}}
    />
  </div>
)

export const historias = {
  meta: {
    component: DsSkeleton, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Variante'),
      lines: control(lines, 'Líneas'),
    },
    args: { variant: variant.default, lines: 3 },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <Rejilla items={[
        ['text', <div style={{ width: 200 }}><DsSkeleton variant="text" lines={a.lines} /></div>],
        ['circle', <DsSkeleton variant="circle" style={{ width: 48, height: 48 }} />],
        ['rectangle', <DsSkeleton variant="rectangle" style={{ width: 200, height: 80 }} />],
      ]} />
    ),
    parameters: { controls: { exclude: ['variant'] } },
  },
}
