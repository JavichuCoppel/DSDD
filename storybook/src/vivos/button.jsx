// Historias del Button vivo: DsButton de @coppel/dsdd/componentes, con las props de button.web.md
import React from 'react'
import { DsButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/button/button.contrato.json'
import { decoradores, Icono, control, de, Rejilla, anotar, sobreInvertida } from './comun.jsx'

const variant = de(contrato, 'config', 'variant'), size = de(contrato, 'config', 'size')
const pintar = ({ label, startIcon, endIcon, onClick, ...a }) => sobreInvertida(a.variant,
  <DsButton {...a} onClick={(e) => { anotar('onPress'); onClick?.(e) }}>{startIcon ? <Icono nombre="add" /> : null}{label}{endIcon ? <Icono nombre="arrow-right" /> : null}</DsButton>
)

export const historias = {
  meta: {
    component: DsButton, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Variante'), size: control(size, 'Tamaño'),
      label: control(de(contrato, 'data', 'label'), 'Texto'),
      startIcon: { name: 'Icono inicio', description: '`data.startIcon` · un icono de la biblioteca del DSDD, como hijo antes del texto', control: 'boolean' },
      endIcon: { name: 'Icono fin', description: '`data.endIcon` · un icono de la biblioteca del DSDD, como hijo después del texto', control: 'boolean' },
      loading: control(de(contrato, 'state', 'loading'), 'Cargando'), loadingText: control(de(contrato, 'data', 'loadingText'), 'Texto al cargar'),
      disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      onClick: { name: 'Al pulsar', description: '`events.onPress`', action: 'onPress', table: { category: 'eventos' } },
    },
    args: { variant: variant.default, size: size.default, label: 'Guardar dirección', startIcon: false, endIcon: false, loading: false, loadingText: 'Guardando', disabled: false },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v })])} />, parameters: { controls: { exclude: ['variant'] } } },
  Tamanos: { render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />, parameters: { controls: { exclude: ['size'] } } },
  Estados: {
    render: (a) => <Rejilla items={[['reposo', pintar(a)], ['disabled', pintar({ ...a, disabled: true })], ['loading', pintar({ ...a, loading: true })]]} />,
    parameters: { controls: { exclude: ['loading', 'disabled'] } },
  },
}
