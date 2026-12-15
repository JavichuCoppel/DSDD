// Historias del Tooltip vivo: DsTooltip de @coppel/dsdd/componentes, con las props de tooltip.web.md. El control que lo abre está
// centrado y con sitio alrededor, para que el tooltip salga en el lado pedido sin dar la vuelta. Delante va otro botón: la cobertura
// llega al control con Tab desde él, como un teclado de verdad.
import React from 'react'
import { DsTooltip, DsButton, DsIconButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/tooltip/tooltip.contrato.json'
import { decoradores, accesibles, control, de, Rejilla, Icono, anotar } from './comun.jsx'

const placement = de(contrato, 'config', 'placement')
const align = de(contrato, 'config', 'align')
const showArrow = de(contrato, 'config', 'showArrow')

// El control: un DsButton con texto, o un DsIconButton de solo icono (sin su propio tooltip) que se llama como el tooltip. Es el hijo
// directo de DsTooltip, que le pasa sus props (Tooltip.Trigger asChild): un componente intermedio que no las reenvíe lo dejaría sordo
const elControl = (disparador, text) => (disparador === 'icono'
  ? <DsIconButton aria-label={text} tooltip={false} data-dsdd-control=""><Icono nombre="loupe-search" /></DsIconButton>
  : <DsButton variant="secondary" data-dsdd-control="">Comparar</DsButton>)

function pintar(a, extra = {}) {
  const { text, placement: p, align: al, showArrow: sa, open, onOpenChange, disparador } = { ...a, ...extra }
  return (
    <DsTooltip
      text={text}
      placement={p}
      align={al}
      showArrow={sa}
      open={open}
      onOpenChange={(o) => { anotar('onOpenChange', o); onOpenChange?.(o) }}
      {...accesibles(a)}
    >
      {elControl(disparador, text)}
    </DsTooltip>
  )
}

export const historias = {
  meta: {
    component: DsTooltip,
    decorators: decoradores,
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, padding: '120px 200px' }}>
        <button type="button" data-dsdd-antes="">Antes</button>
        {pintar(a)}
      </div>
    ),
    argTypes: {
      text: control(de(contrato, 'data', 'text'), 'Texto'),
      placement: control(placement, 'Lado'),
      align: control(align, 'Alineación'),
      showArrow: control(showArrow, 'Con flecha'),
      // bindings.open: declarado sin valor en args (sin él, el componente no es controlado)
      open: control(de(contrato, 'bindings', 'open'), 'Abierto (controlado)'),
      disparador: {
        name: 'Control que lo abre',
        description: 'Solo de la historia: un botón con texto o uno de solo icono que se llama como el tooltip',
        control: 'select', options: ['boton', 'icono'],
      },
      onOpenChange: { action: 'onOpenChange' },
    },
    args: {
      text: 'Compara hasta cuatro productos',
      placement: placement.default,
      align: align.default,
      showArrow: showArrow.default,
      disparador: 'boton',
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  // Las doce posiciones de la flecha, abiertas (controlado): el lado (config.placement) por la alineación (config.align)
  Variantes: {
    render: (a) => (
      <Rejilla
        items={placement.values.flatMap((p) => align.values.map((al) => [
          `${p} · ${al}`,
          <div key={p + al} style={{ padding: '72px 120px' }}>{pintar(a, { placement: p, align: al, open: true, text: 'Compara productos' })}</div>,
        ]))}
      />
    ),
    parameters: { controls: { exclude: ['placement', 'align', 'open'] } },
  },
}
