// Historias de la Image viva: DsImage de @coppel/dsdd/componentes, con las props de image.web.md. La foto de ejemplo va incrustada
// (un SVG apaisado), para que cargue sin red; «falla» apunta a una dirección que no existe y «diferida» pone un fichero del propio
// Storybook (Chrome no difiere una dirección data:) fuera de la primera pantalla con loading="lazy", así que se queda cargando hasta que
// se desplaza hasta ella. El marco va en una caja de ancho fijo
import React from 'react'
import { DsImage } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/image/image.contrato.json'
import { decoradores, accesibles, control, de, Rejilla } from './comun.jsx'
const FOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150"><rect width="300" height="150" fill="#8FA7E8"/><rect x="40" y="60" width="220" height="60" rx="12" fill="#3F4A6B"/><rect x="40" y="40" width="220" height="40" rx="12" fill="#5B6A94"/></svg>')
const SRC = { carga: FOTO, falla: '/no-existe-dsdd-image.png', vacia: '', diferida: 'favicon.svg' }

const aspectRatio = de(contrato, 'config', 'aspectRatio'), fit = de(contrato, 'config', 'fit'), decorative = de(contrato, 'config', 'decorative')
function pintar(a, ancho = 240) {
  const imagen = <DsImage src={SRC[a.imagen]} alt={a.alt} aspectRatio={a.aspectRatio} fit={a.fit} decorative={a.decorative}
    loading={a.imagen === 'diferida' ? 'lazy' : undefined} {...accesibles(a)} />
  return a.imagen === 'diferida'
    ? <div><div data-dsdd-hueco="" style={{ height: 8000 }} /><div data-dsdd-caja="" style={{ width: ancho }}>{imagen}</div></div>
    : <div data-dsdd-caja="" style={{ width: ancho }}>{imagen}</div>
}

export const historias = {
  meta: {
    component: DsImage, decorators: decoradores, render: (a) => pintar(a),
    argTypes: {
      imagen: { name: 'Imagen', description: '`data.src` · la foto de ejemplo; «falla» apunta a una dirección que no existe y «diferida» va fuera de la primera pantalla con loading="lazy"', control: 'select', options: Object.keys(SRC) },
      alt: control(de(contrato, 'data', 'alt'), 'Texto alternativo'),
      aspectRatio: control(aspectRatio, 'Proporción'), fit: control(fit, 'Ajuste'), decorative: control(decorative, 'Decorativa'),
    },
    args: { imagen: 'carga', alt: 'Sofá de tres plazas gris', aspectRatio: aspectRatio.default, fit: fit.default, decorative: decorative.default },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => <Rejilla items={[...aspectRatio.values.map((r) => [r, pintar({ ...a, aspectRatio: r }, 180)]), ...fit.values.map((f) => [f, pintar({ ...a, fit: f }, 180)]), ['sin imagen', pintar({ ...a, imagen: 'vacia' }, 180)]]} />,
    parameters: { controls: { exclude: ['aspectRatio', 'fit'] } },
  },
}
