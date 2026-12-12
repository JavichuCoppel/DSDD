// Historias del Price vivo: DsPrice de @coppel/dsdd/componentes, con las props de price.web.md
import React from 'react'
import { DsPrice } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/price/price.contrato.json'
import { decoradores, control, de, Rejilla } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const size = de(contrato, 'config', 'size')
const negative = de(contrato, 'config', 'negative')

// Datos de ejemplo por variante para la rejilla
const DATOS_VARIANTE = {
  regular: { value: 10000 },
  sale:    { value: 5000, previousValue: 10000, discountPercent: 50 },
  range:   { value: 1299, maxValue: 2499 },
  pending: {},
}

export const historias = {
  meta: {
    component: DsPrice,
    decorators: decoradores,
    argTypes: {
      variant:        control(variant, 'Variante'),
      size:           control(size, 'Talla'),
      negative:       control(negative, 'Negativo'),
      value:          control(de(contrato, 'data', 'value'), 'Valor'),
      maxValue:       control(de(contrato, 'data', 'maxValue'), 'Valor máx.'),
      previousValue:  control(de(contrato, 'data', 'previousValue'), 'Precio anterior'),
      discountPercent: control(de(contrato, 'data', 'discountPercent'), 'Descuento %'),
    },
    args: { variant: variant.default, size: size.default, negative: false, value: 10000 },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <Rejilla
        items={variant.values.map((v) => [v, <DsPrice key={v} {...a} variant={v} {...DATOS_VARIANTE[v]} />])}
      />
    ),
    parameters: { controls: { exclude: ['variant', 'value', 'maxValue', 'previousValue', 'discountPercent'] } },
  },
  Tamanos: {
    render: (a) => (
      <Rejilla
        items={size.values.map((s) => [s, <DsPrice key={s} {...a} size={s} />])}
      />
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
}
