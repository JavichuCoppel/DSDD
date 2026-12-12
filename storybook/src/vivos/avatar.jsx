// Historias del Avatar vivo: DsAvatar de @coppel/dsdd/componentes, con las props de avatar.web.md
import React from 'react'
import { DsAvatar } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/avatar/avatar.contrato.json'
import { decoradores, control, de, Rejilla } from './comun.jsx'

const size   = de(contrato, 'config', 'size')
const status = de(contrato, 'state', 'status')

// Data URI pequeño (cabecera de imagen PNG 1×1 rojo) para el control de imagen en el Principal
const SRC_EJEMPLO = null  // sin imagen por defecto; la rejilla de estado usa iniciales

export const historias = {
  meta: {
    component: DsAvatar,
    decorators: decoradores,
    argTypes: {
      size:       control(size, 'Talla'),
      status:     control(status, 'Estado'),
      name:       control(de(contrato, 'data', 'name'), 'Nombre (iniciales)'),
      label:      control(de(contrato.accessibility, 'properties', 'label'), 'Nombre accesible'),
      decorative: control(de(contrato.accessibility, 'properties', 'decorative'), 'Decorativo'),
    },
    args: { size: size.default, status: status.default, name: 'Laura Pérez', decorative: false },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Tamanos: {
    render: (a) => (
      <Rejilla
        items={size.values.map((s) => [s, <DsAvatar key={s} {...a} size={s} />])}
      />
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
  Estados: {
    render: (a) => (
      <Rejilla
        items={status.values.map((st) => [st, <DsAvatar key={st} {...a} status={st} />])}
      />
    ),
    parameters: { controls: { exclude: ['status'] } },
  },
}
