// Historias del Countdown vivo: DsCountdown de @coppel/dsdd/componentes, con las props de countdown.web.md.
// Se usa `faltan` (segundos) en vez de `endsAt` (ISO 8601) para que las comprobaciones sean deterministas:
// la historia calcula endsAt = ahora() + faltan * 1000 en cada render.
import React, { useState, useMemo } from 'react'
import { DsCountdown } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/countdown/countdown.contrato.json'
import { decoradores, control, de, anotar } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const size = de(contrato, 'config', 'size')
const seconds = de(contrato, 'config', 'seconds')
const pausable = de(contrato, 'config', 'pausable')
const paused = de(contrato, 'bindings', 'paused')

// La historia controla el binding `paused`; `endsAt` se calcula de `faltan` para determinismo.
function PintaContador({ faltan = 7200, paused: initialPaused = false, onPausedChange, onEnd, ...a }) {
  const [pausada, setPausada] = useState(!!initialPaused)
  const endsAt = useMemo(() => new Date(Date.now() + faltan * 1000).toISOString(), [faltan])
  return (
    <DsCountdown
      {...a}
      endsAt={endsAt}
      paused={pausada}
      onPausedChange={(v) => { anotar('onPausedChange', v); setPausada(v); onPausedChange?.(v) }}
      onEnd={() => { anotar('onEnd'); onEnd?.() }}
    />
  )
}

export const historias = {
  meta: {
    component: DsCountdown,
    decorators: decoradores,
    render: (a) => <PintaContador {...a} />,
    argTypes: {
      faltan: { name: 'Segundos restantes', description: 'Solo en web: se calcula `endsAt = ahora + faltan·s` para determinismo', control: { type: 'number', min: 1, step: 60 }, table: { type: { summary: 'number' } } },
      label: control(de(contrato, 'data', 'label'), 'Etiqueta'),
      endedText: control(de(contrato, 'data', 'endedText'), 'Texto al terminar'),
      variant: control(variant, 'Variante'),
      size: control(size, 'Tamaño'),
      seconds: control(seconds, 'Segundos'),
      pausable: control(pausable, 'Pausable'),
      paused: control(paused, 'Pausado'),
    },
    args: {
      faltan: 7200,
      label: 'Termina en',
      endedText: 'La oferta ha terminado',
      variant: variant.default,
      size: size.default,
      seconds: seconds.default,
      pausable: true,
      paused: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {variant.values.map((v) => (
          <div key={v}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{v}</p>
            <PintaContador {...a} variant={v} />
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['variant'] } },
  },
  Tamanos: {
    render: (a) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {size.values.map((s) => (
          <div key={s}>
            <p style={{ marginBottom: 8, fontSize: 12, color: 'var(--dsdd-rotulo)' }}>{s}</p>
            <PintaContador {...a} size={s} />
          </div>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: ['size'] } },
  },
  Terminado: {
    name: 'Al terminar',
    render: (a) => <PintaContador {...a} faltan={1} />,
    parameters: { controls: { include: ['variant', 'size', 'endedText'] } },
  },
}
