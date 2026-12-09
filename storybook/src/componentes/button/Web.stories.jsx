// Historias del Button en Web: el componente de referencia con sus variantes, tamaños y estados.
import React from 'react'
import { Button, metaComun, variantes, tallas } from './comun.js'

const fila = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }

export default { title: 'Componentes/Button/Web', ...metaComun }

export const Principal = {}

export const Variantes = {
  render: (a) => <div style={fila}>{variantes.map((v) => <Button key={v} {...a} variant={v} label={v} />)}</div>,
}

export const Tamaños = {
  render: (a) => <div style={fila}>{tallas.map((t) => <Button key={t} {...a} size={t} label={`Talla ${t}`} />)}</div>,
}

export const Estados = {
  render: (a) => (
    <div style={fila}>
      <Button {...a} label="Default" />
      <Button {...a} vista="hover" label="Hover" />
      <Button {...a} vista="press" label="Pulsado" />
      <Button {...a} vista="focus" label="Foco" />
      <Button {...a} disabled label="Deshabilitado" />
      <Button {...a} loading label="Cargando" />
    </div>
  ),
}

export const ConIconos = {
  name: 'Con iconos',
  args: { startIcon: true, endIcon: true, label: 'Etiqueta' },
}
