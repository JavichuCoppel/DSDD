// Historias del Breadcrumb vivo: DsBreadcrumb de @coppel/dsdd/componentes, con las props de breadcrumb.web.md. Los niveles van como
// un número (`niveles`), que llega por la URL; la historia arma la lista con anclas de la propia página, para que pulsar un nivel no
// se lleve el lienzo.
import React from 'react'
import { DsBreadcrumb } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/breadcrumb/breadcrumb.contrato.json'
import { decoradores, control, de, Rejilla, anotar } from './comun.jsx'

const size = de(contrato, 'config', 'size')
const RUTA = [['Inicio', '#inicio'], ['Hombres', '#hombres'], ['Calzado', '#calzado'], ['Deportivo', '#deportivo'], ['Correr', '#correr']]
const pintar = ({ niveles, onLinkPress, ...a }) => (
  <DsBreadcrumb {...a} items={RUTA.slice(0, Math.max(0, Number(niveles) || 0)).map(([label, href]) => ({ label, href }))}
    onLinkPress={(href, e) => { anotar('onLinkPress', href); onLinkPress?.(href, e) }} />
)

export const historias = {
  meta: {
    component: DsBreadcrumb, decorators: decoradores, render: pintar,
    argTypes: {
      size: control(size, 'Tamaño'),
      currentLabel: control(de(contrato, 'data', 'currentLabel'), 'Página actual'),
      niveles: { name: 'Niveles superiores', description: 'Solo en web · `items`: cuántos niveles hay encima, cada uno un DsLink', control: { type: 'number', min: 0, max: RUTA.length } },
      onLinkPress: { name: 'Al pulsar un nivel', description: 'Solo en web · `onLinkPress`, con el destino', action: 'onLinkPress', table: { category: 'eventos' } },
    },
    args: { size: size.default, currentLabel: 'Tenis', niveles: 2 },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => <Rejilla items={[['two-levels', 1], ['three-levels', 2], ['four-levels', 3]].map(([n, v]) => [n, pintar({ ...a, niveles: v })])} />,
    parameters: { controls: { exclude: ['niveles'] } },
  },
  Tamanos: { render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />, parameters: { controls: { exclude: ['size'] } } },
}
