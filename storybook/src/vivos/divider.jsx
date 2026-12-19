// Historias del Divider vivo: DsDivider de @coppel/dsdd/componentes, con las props de divider.web.md. En horizontal separa dos bloques
// apilados en una caja de ancho fijo; en vertical, dos textos de una misma fila (el divisor toma el alto de la fila)
import React from 'react'
import { DsDivider } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/divider/divider.contrato.json'
import { decoradores, accesibles, control, de, Rejilla } from './comun.jsx'

const variant = de(contrato, 'config', 'variant'), orientation = de(contrato, 'config', 'orientation'), inset = de(contrato, 'config', 'inset')
const bloque = { padding: '8px 0', margin: 0 }
function pintar(a) {
  const divisor = <DsDivider variant={a.variant} orientation={a.orientation} inset={a.inset} {...accesibles(a)} />
  return a.orientation === 'vertical'
    ? <div data-dsdd-caja="" style={{ display: 'flex', alignItems: 'center', gap: 12, height: 40 }}><span>Ayuda</span>{divisor}<span>Mis pedidos</span></div>
    : <div data-dsdd-caja="" style={{ display: 'flex', flexDirection: 'column', width: 320 }}><p style={bloque}>Precio de contado</p>{divisor}<p style={bloque}>Compra a crédito</p></div>
}

export const historias = {
  meta: {
    component: DsDivider, decorators: decoradores, render: pintar,
    argTypes: { variant: control(variant, 'Énfasis'), orientation: control(orientation, 'Orientación'), inset: control(inset, 'Margen') },
    args: { variant: variant.default, orientation: orientation.default, inset: inset.default },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => <Rejilla items={variant.values.flatMap((v) => orientation.values.map((o) => [`${v} · ${o}`, pintar({ ...a, variant: v, orientation: o })]))} />,
    parameters: { controls: { exclude: ['variant', 'orientation'] } },
  },
}
