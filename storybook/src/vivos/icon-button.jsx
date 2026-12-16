// Historias del IconButton vivo: DsIconButton de @coppel/dsdd/componentes, con las props de icon-button.web.md
import React, { useState } from 'react'
import { DsIconButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/icon-button/icon-button.contrato.json'
import { decoradores, Icono, control, de, Rejilla, anotar, sobreInvertida } from './comun.jsx'

const variant = de(contrato, 'config', 'variant'), size = de(contrato, 'config', 'size')

// Activado es un binding: quien usa el componente guarda el valor. Aquí lo guarda la historia, para poder pulsarlo.
function Conmutable({ selected: inicial = false, ...a }) {
  const [selected, setSelected] = useState(inicial)
  return <DsIconButton {...a} selected={selected} onSelectedChange={(v) => { anotar('onSelectedChange', v); setSelected(v) }} selectedIcon={<Icono nombre="check" />}><Icono nombre="close" /></DsIconButton>
}
const pintar = ({ label, toggleable, selected, onClick, ...a }) => {
  const alPulsar = (e) => { anotar('onPress'); onClick?.(e) }
  return sobreInvertida(a.variant, toggleable
    ? <Conmutable key={String(selected)} aria-label={label} toggleable selected={selected} onClick={alPulsar} {...a} />
    : <DsIconButton aria-label={label} onClick={alPulsar} {...a}><Icono nombre="close" /></DsIconButton>)
}

export const historias = {
  meta: {
    component: DsIconButton, decorators: decoradores, render: pintar,
    argTypes: {
      variant: control(variant, 'Variante'), size: control(size, 'Tamaño'),
      label: control(de(contrato, 'data', 'label'), 'Nombre (aria-label)'),
      toggleable: control(de(contrato, 'config', 'toggleable'), 'Se activa'),
      selected: control(de(contrato, 'bindings', 'selected'), 'Activado'),
      loading: control(de(contrato, 'state', 'loading'), 'Cargando'), disabled: control(de(contrato, 'state', 'disabled'), 'Deshabilitado'),
      hint: control({ ...de(contrato.accessibility, 'properties', 'hint'), name: 'accessibility.hint' }, 'Pista (lector de pantalla)'),
      tooltip: { name: 'Tooltip', description: '`tooltip` · solo en web: enseña el nombre al pasar el cursor y al llegar con el teclado', control: 'boolean' },
      onClick: { name: 'Al pulsar', description: '`events.onPress`', action: 'onPress', table: { category: 'eventos' } },
    },
    args: { variant: variant.default, size: size.default, label: 'Cerrar', toggleable: false, selected: false, loading: false, disabled: false, tooltip: true },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Rejilla items={variant.values.map((v) => [v, pintar({ ...a, variant: v })])} />, parameters: { controls: { exclude: ['variant'] } } },
  Tamanos: { render: (a) => <Rejilla items={size.values.map((v) => [v, pintar({ ...a, size: v })])} />, parameters: { controls: { exclude: ['size'] } } },
  Estados: {
    render: (a) => <Rejilla items={[['reposo', pintar(a)], ['disabled', pintar({ ...a, disabled: true })], ['loading', pintar({ ...a, loading: true })],
      ['selected', pintar({ ...a, toggleable: true, selected: true })]]} />,
    parameters: { controls: { exclude: ['loading', 'disabled', 'selected'] } },
  },
}
