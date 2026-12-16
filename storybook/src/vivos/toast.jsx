// Historias del Toast vivo: DsToast y DsToastRegion de @coppel/dsdd/componentes, con las props de toast.web.md. La región de avisos va
// dentro del lienzo, como la pondría un producto dentro del elemento que lleva el tema. Con «Con estado», la historia guarda `open` como
// lo haría quien usa el componente: un botón lo abre y onClose lo cierra.
import React, { useState } from 'react'
import { DsToast, DsToastRegion, DsButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/toast/toast.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const persistent = de(contrato, 'config', 'persistent')
const showIcon = de(contrato, 'config', 'showIcon')
const dismissible = de(contrato, 'config', 'dismissible')

// El mensaje de cada tipo, los de los ejemplos de la guía
const MENSAJES = { info: 'Tu pedido ya va en camino', success: 'Guardamos tu dirección', error: 'No pudimos guardar tu dirección', warning: 'Agregaste la última pieza' }

function aviso(a, extra = {}) {
  const { message, title, actionLabel, variant: v, persistent: p, showIcon: si, dismissible: d, open, duration, onClose, onActionPress } = { ...a, ...extra }
  return (
    <DsToast
      message={message}
      title={title || undefined}
      actionLabel={actionLabel || undefined}
      variant={v}
      persistent={p}
      showIcon={si}
      dismissible={d}
      open={open}
      duration={duration === undefined || duration === '' ? undefined : Number(duration)}
      onClose={() => { anotar('onClose'); onClose?.(); extra.alCerrar?.() }}
      onActionPress={() => { anotar('onActionPress'); onActionPress?.() }}
      {...accesibles(a)}
    />
  )
}

// Quien usa el componente guarda `open`: el botón lo abre y onClose lo vuelve a false
function ConEstado({ a, texto = 'Agregar al carrito', extra = {} }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <>
      <DsButton variant="primary" onClick={() => setAbierto(true)} data-dsdd-abrir="">{texto}</DsButton>
      {aviso(a, { ...extra, open: abierto, alCerrar: () => setAbierto(false) })}
    </>
  )
}

export const historias = {
  meta: {
    component: DsToast,
    decorators: decoradores,
    render: (a) => (
      <div style={{ minHeight: 240, display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <Antes />
        {a.conEstado ? <ConEstado a={a} /> : aviso(a)}
        <DsToastRegion />
      </div>
    ),
    argTypes: {
      message: control(de(contrato, 'data', 'message'), 'Mensaje'),
      title: control(de(contrato, 'data', 'title'), 'Título'),
      actionLabel: control(de(contrato, 'data', 'actionLabel'), 'Acción'),
      variant: control(variant, 'Tipo'),
      persistent: control(persistent, 'Persistente'),
      showIcon: control(showIcon, 'Con icono'),
      dismissible: control(dismissible, 'Con cerrar'),
      // bindings.open: declarado sin valor en args (sin él, el componente no es controlado)
      open: control(de(contrato, 'bindings', 'open'), 'Abierto (controlado)'),
      duration: { name: 'Duración (ms)', description: 'Solo en web: tiempo en pantalla sin persistent; vacío, el de Ark', control: 'number' },
      conEstado: { name: 'Con estado', description: 'Solo de la historia: `open` lo guarda la historia, que lo abre con un botón y lo cierra con onClose', control: 'boolean' },
      onClose: { action: 'onClose' },
      onActionPress: { action: 'onActionPress' },
    },
    args: {
      message: 'Agregaste el producto a tu carrito',
      title: '',
      actionLabel: '',
      variant: variant.default,
      persistent: persistent.default,
      showIcon: showIcon.default,
      dismissible: dismissible.default,
      conEstado: false,
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  // Un botón por tipo: la región muestra uno a la vez, así que cada tipo se abre aparte
  Variantes: {
    render: (a) => (
      <div style={{ minHeight: 240, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 16 }}>
        {variant.values.map((v) => <ConEstado key={v} a={a} texto={`Mostrar ${v}`} extra={{ variant: v, message: MENSAJES[v] }} />)}
        <DsToastRegion />
      </div>
    ),
    parameters: { controls: { exclude: ['variant', 'open', 'conEstado'] } },
  },
}
