// Historias del Coachmark vivo: DsCoachmark de @coppel/dsdd/componentes, con las props de coachmark.web.md. El elemento señalado
// (un DsButton «Filtros») está centrado y con sitio alrededor, para que la tarjeta salga en el lado pedido sin dar la vuelta. El
// recorrido lo lanza otro DsButton, como en un producto: así la cobertura comprueba que el foco entra en la tarjeta, queda atrapado y
// vuelve a ese botón al cerrar. Delante va el botón de partida del teclado (Antes). Modos de bindings.open, como el Modal: la historia
// guarda el valor; `open` en los args, controlado por la URL; `defaultOpen`, sin controlar. bindings.currentStep: con `currentStep` en
// los args, controlado por la URL; sin él, lo guarda el propio DsCoachmark.
import React, { useState } from 'react'
import { DsCoachmark, DsButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/coachmark/coachmark.contrato.json'
import { decoradores, accesibles, control, de, anotar, Rejilla, Antes } from './comun.jsx'

const placement = de(contrato, 'config', 'placement')
const align = de(contrato, 'config', 'align')

function Recorrido({ a, abierto, setAbierto, extra = {} }) {
  const b = { ...a, ...extra }
  const porUrl = b.open !== undefined
  const sinControlar = !porUrl && !!b.defaultOpen
  return (
    <DsCoachmark
      {...(sinControlar ? { defaultOpen: true } : { open: porUrl ? b.open : abierto })}
      {...(b.currentStep !== undefined ? { currentStep: b.currentStep } : {})}
      totalSteps={b.totalSteps}
      title={b.title}
      description={b.description}
      placement={b.placement}
      align={b.align}
      onOpenChange={(o) => { anotar('onOpenChange', o); if (!porUrl) setAbierto(o) }}
      onStepChange={(n) => anotar('onStepChange', n)}
      {...accesibles(b)}
    >
      <DsButton variant="secondary" data-dsdd-senalado="">Filtros</DsButton>
    </DsCoachmark>
  )
}

function Principal(a) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, padding: '24px 200px 260px' }}>
      <div style={{ display: 'flex', gap: 16, alignSelf: 'flex-start' }}>
        <Antes />
        <DsButton variant="primary" size="sm" onClick={() => setAbierto(true)} data-dsdd-disparador="">Ver recorrido</DsButton>
      </div>
      <div style={{ paddingTop: 220 }}>
        <Recorrido a={a} abierto={abierto} setAbierto={setAbierto} />
      </div>
    </div>
  )
}

export const historias = {
  meta: {
    component: DsCoachmark,
    decorators: decoradores,
    render: (a) => <Principal {...a} />,
    argTypes: {
      totalSteps: control(de(contrato, 'data', 'totalSteps'), 'Pasos del recorrido'),
      title: control(de(contrato, 'data', 'title'), 'Título'),
      description: control(de(contrato, 'data', 'description'), 'Descripción'),
      placement: control(placement, 'Lado'),
      align: control(align, 'Alineación'),
      // Los bindings: declarados sin valor en args (sin ellos, no son controlados)
      open: control(de(contrato, 'bindings', 'open'), 'Abierto (controlado)'),
      currentStep: control(de(contrato, 'bindings', 'currentStep'), 'Paso (controlado)'),
      defaultOpen: { name: 'Abierto al empezar (sin controlar)', description: 'Solo en web: `defaultOpen`, la apertura inicial sin controlarla', control: 'boolean' },
      onOpenChange: { action: 'onOpenChange' },
      onStepChange: { action: 'onStepChange' },
    },
    args: {
      totalSteps: 3,
      title: 'Filtros avanzados',
      description: 'Desde aquí filtras por talla, color y precio.',
      placement: placement.default,
      align: align.default,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  // Las doce posiciones del pico, abiertas (controlado): el lado (config.placement) por la alineación (config.align)
  Variantes: {
    render: (a) => (
      <Rejilla
        items={placement.values.flatMap((p) => align.values.map((al) => [
          `${p} · ${al}`,
          <div key={p + al} style={{ padding: '200px 320px' }}>
            <Recorrido a={a} abierto setAbierto={() => {}} extra={{ placement: p, align: al, open: true, description: undefined }} />
          </div>,
        ]))}
      />
    ),
    parameters: { controls: { exclude: ['placement', 'align', 'open', 'defaultOpen'] } },
  },
}
