// Historias del CounterBadge vivo: DsCounterBadge de @coppel/dsdd/componentes, con las props de counter-badge.web.md
import React from 'react'
import { DsCounterBadge, DsIconButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/counter-badge/counter-badge.contrato.json'
import { decoradores, Icono, control, de, Rejilla } from './comun.jsx'

const variant   = de(contrato, 'config', 'variant')
const placement = de(contrato, 'config', 'placement')
const max       = de(contrato, 'config', 'max')
const count     = de(contrato, 'data', 'count')

// Icono de carrito para los ejemplos anclados
const IcoCarrito = () => <Icono nombre="cart" />

// Wrapper para ejemplos anclados
const Anclado = (props) => (
  <DsCounterBadge {...props} placement="anchored">
    <DsIconButton size="lg" aria-label="Carrito"><Icono nombre="cart" /></DsIconButton>
  </DsCounterBadge>
)

export const historias = {
  meta: {
    component: DsCounterBadge,
    decorators: decoradores,
    render: (a) => (
      a.placement === 'inline'
        ? <DsCounterBadge {...a}>{undefined}</DsCounterBadge>
        : <DsCounterBadge {...a}>
            <DsIconButton size="lg" aria-label="Carrito"><Icono nombre="cart" /></DsIconButton>
          </DsCounterBadge>
    ),
    argTypes: {
      variant:          control(variant, 'Variante'),
      placement:        control(placement, 'Colocación'),
      max:              control(max, 'Máximo'),
      count:            control(count, 'Cuenta'),
      accessibilityLabel: control(de(contrato.accessibility, 'properties', 'label'), 'Texto para lector'),
    },
    args: { variant: variant.default, placement: placement.default, max: max.default, count: 3, accessibilityLabel: '3 productos en el carrito' },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <Rejilla
        items={variant.values.map((v) => [
          v,
          <DsCounterBadge key={v} {...a} variant={v} placement="anchored">
            <DsIconButton size="lg" aria-label="Notificaciones"><Icono nombre="notifications" /></DsIconButton>
          </DsCounterBadge>,
        ])}
      />
    ),
    parameters: { controls: { exclude: ['variant', 'placement'] } },
  },
}
