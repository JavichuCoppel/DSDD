// Historias del EmptyState vivo: DsEmptyState de @coppel/dsdd/componentes, con las props de empty-state.web.md
import React from 'react'
import { DsEmptyState } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/empty-state/empty-state.contrato.json'
import iconos from '../generado/iconos.json'
import { decoradores, control, de, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size'), nivel = contrato.accessibility.properties.find((x) => x.name === 'headingLevel')
// La ilustración llega como elemento, como la elegiría quien usa el componente: un icono de la biblioteca del DSDD (aún no hay spots en
// código). El SVG va SIN aria-hidden a propósito: lo oculta el componente, y la cobertura lo comprueba
const ILUSTRACIONES = ['cart', 'loupe-search', 'notifications', 'credit-coppel-logo']
function Ilustracion({ nombre }) {
  const t = iconos[nombre]
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" data-ilustracion={nombre}>
      <path d={t.d} fillRule="evenodd" transform={t.desplazamiento ? `translate(${t.desplazamiento[0]} ${t.desplazamiento[1]})` : undefined} />
    </svg>
  )
}
const pintar = ({ illustration, onPrimaryActionPress, onSecondaryActionPress, ...a }) => (
  <DsEmptyState {...a} illustration={ILUSTRACIONES.includes(illustration) ? <Ilustracion nombre={illustration} /> : undefined}
    onPrimaryActionPress={() => { anotar('onPrimaryActionPress'); onPrimaryActionPress?.() }}
    onSecondaryActionPress={() => { anotar('onSecondaryActionPress'); onSecondaryActionPress?.() }} />
)

export const historias = {
  meta: {
    component: DsEmptyState, decorators: decoradores, render: pintar,
    argTypes: {
      size: control(size, 'Tamaño'),
      illustration: { name: 'Ilustración', description: '`data.illustration` · ' + de(contrato, 'data', 'illustration').description, control: 'select',
        options: ['ninguna', ...ILUSTRACIONES] },
      title: control(de(contrato, 'data', 'title'), 'Título'),
      description: control(de(contrato, 'data', 'description'), 'Texto'),
      primaryActionLabel: control(de(contrato, 'data', 'primaryActionLabel'), 'Acción principal'),
      secondaryActionLabel: control(de(contrato, 'data', 'secondaryActionLabel'), 'Acción secundaria'),
      headingLevel: { name: 'headingLevel', description: '`accessibility.headingLevel` · ' + nivel.description, control: { type: 'number', min: 2, max: 6, step: 1 },
        table: { category: 'Accesibilidad y tests', defaultValue: { summary: String(nivel.default) } } },
      onPrimaryActionPress: { name: 'Al pulsar la principal', description: '`events.onPrimaryActionPress`', action: 'onPrimaryActionPress', table: { category: 'eventos' } },
      onSecondaryActionPress: { name: 'Al pulsar la secundaria', description: '`events.onSecondaryActionPress`', action: 'onSecondaryActionPress', table: { category: 'eventos' } },
    },
    args: {
      size: size.default, illustration: 'cart', title: 'Tu carrito está vacío', description: 'Agrega productos y aquí los verás antes de pagar',
      primaryActionLabel: 'Ver productos', secondaryActionLabel: 'Ver categorías', headingLevel: nivel.default,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => <div style={{ display: 'grid', gap: 24 }}>{size.values.map((v) => <div key={v}>{pintar({ ...a, size: v })}</div>)}</div>,
    parameters: { controls: { exclude: ['size'] } },
  },
}
