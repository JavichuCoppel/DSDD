// Historias del Spinner vivo: DsSpinner de @coppel/dsdd/componentes, con las props de spinner.web.md
import React from 'react'
import { DsSpinner } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/spinner/spinner.contrato.json'
import { decoradores, accesibles, control, de, Rejilla } from './comun.jsx'

const size = de(contrato, 'config', 'size'), appearance = de(contrato, 'config', 'appearance')
const labelHidden = de(contrato, 'config', 'labelHidden')
const pintar = (a) => (
  <DsSpinner
    label={a.label}
    size={a.size}
    appearance={a.appearance}
    labelHidden={a.labelHidden}
    {...accesibles(a)}
  />
)

export const historias = {
  meta: {
    component: DsSpinner, decorators: decoradores, render: pintar,
    argTypes: {
      size: control(size, 'Tamaño'),
      appearance: control(appearance, 'Aspecto'),
      labelHidden: control(labelHidden, 'Etiqueta oculta'),
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
    },
    args: { size: size.default, appearance: appearance.default, labelHidden: false, label: 'Cargando resultados' },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamaños: {
    render: (a) => <Rejilla items={size.values.map((s) => [s, pintar({ ...a, size: s })])} />,
    parameters: { controls: { exclude: ['size'] } },
  },
  Aspecto: {
    render: (a) => <Rejilla items={appearance.values.map((ap) => [ap, pintar({ ...a, appearance: ap })])} />,
    parameters: { controls: { exclude: ['appearance'] } },
  },
  'Etiqueta oculta': {
    args: { labelHidden: true, label: 'Enviando datos', appearance: 'default' },
    parameters: { controls: { exclude: ['appearance'] } },
  },
}
