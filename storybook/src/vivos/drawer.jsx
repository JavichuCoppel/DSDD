// Historias del Drawer vivo: DsDrawer de @coppel/dsdd/componentes, con las props de drawer.web.md. El panel nace cerrado y lo abre un
// DsButton, como en un producto: así la cobertura comprueba que el foco entra, queda atrapado y vuelve al botón al cerrarlo. Delante va
// el botón de partida del teclado (Antes). La forma (hoja inferior o panel lateral) sale del ancho de la ventana, no de un control.
// Tres modos de bindings.open, como el Modal: la historia guarda el valor; `open` en los args, controlado por la URL; `defaultOpen`,
// sin controlar.
import React, { useState } from 'react'
import { DsDrawer, DsButton, DsCheckbox } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/drawer/drawer.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const dismissible = de(contrato, 'config', 'dismissible')

const FILTROS = ['Envío gratis', 'Con descuento', 'Recoger en tienda', 'Meses sin intereses']
const CONTENIDOS = {
  ninguno: null,
  filtros: (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} data-dsdd-drawer-filtros="">
      {FILTROS.map((f) => <DsCheckbox key={f} label={f} />)}
    </div>
  ),
  largo: (
    <div data-dsdd-drawer-largo="">
      {Array.from({ length: 40 }, (_, i) => <p key={i} style={{ margin: '0 0 8px' }}>Marca {i + 1}</p>)}
    </div>
  ),
}

function Panel({ a, abierto, setAbierto, texto = 'Filtrar' }) {
  const porUrl = a.open !== undefined
  const sinControlar = !porUrl && !!a.defaultOpen
  const cerrar = () => { if (!porUrl) setAbierto(false) }
  const acciones = a.acciones ? (
    <>
      <DsButton variant="primary" size="lg" onClick={cerrar} data-dsdd-drawer-accion="ver">Ver 24 resultados</DsButton>
      <DsButton variant="secondary" size="lg" onClick={cerrar} data-dsdd-drawer-accion="limpiar">Limpiar filtros</DsButton>
    </>
  ) : undefined
  return (
    <>
      <DsButton variant="secondary" onClick={() => setAbierto(true)} data-dsdd-disparador="">{texto}</DsButton>
      <DsDrawer
        {...(sinControlar ? { defaultOpen: true } : { open: porUrl ? a.open : abierto })}
        title={a.title}
        dismissible={a.dismissible}
        actions={acciones}
        onClose={() => { anotar('onClose'); if (!porUrl) setAbierto(false) }}
        {...accesibles(a)}
      >
        {CONTENIDOS[a.contenido] || null}
      </DsDrawer>
    </>
  )
}

function Principal(a) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: 24 }}>
      <Antes />
      <Panel a={a} abierto={abierto} setAbierto={setAbierto} />
    </div>
  )
}

// Con cerrar y sin cerrar (config.dismissible), cada uno con su botón. Las dos formas se ven cambiando el ancho de la ventana
function Variantes(a) {
  const [abierto, setAbierto] = useState(null)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 24 }}>
      {[true, false].map((d) => (
        <Panel key={String(d)} a={{ ...a, dismissible: d, open: undefined, defaultOpen: false }} texto={d ? 'Filtrar (con cerrar)' : 'Filtrar (sin cerrar)'}
          abierto={abierto === d} setAbierto={(o) => setAbierto(o ? d : null)} />
      ))}
    </div>
  )
}

export const historias = {
  meta: {
    component: DsDrawer,
    decorators: decoradores,
    render: (a) => <Principal {...a} />,
    argTypes: {
      title: control(de(contrato, 'data', 'title'), 'Título'),
      dismissible: control(dismissible, 'Se puede cerrar sin una acción'),
      // bindings.open: declarado sin valor en args (sin él, la historia guarda el valor y lo abre el botón)
      open: control(de(contrato, 'bindings', 'open'), 'Abierto (controlado)'),
      defaultOpen: { name: 'Abierto al empezar (sin controlar)', description: 'Solo en web: `defaultOpen`, la apertura inicial sin controlarla', control: 'boolean' },
      acciones: { name: 'Con acciones', description: 'Solo de la historia: los DsButton «Ver 24 resultados» y «Limpiar filtros» al pie', control: 'boolean' },
      contenido: { name: 'Contenido', description: 'Solo de la historia: nada, unos filtros o una lista larga', control: 'select', options: Object.keys(CONTENIDOS) },
      onClose: { action: 'onClose' },
    },
    args: {
      title: 'Filtrar',
      dismissible: dismissible.default,
      acciones: true,
      contenido: 'filtros',
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Variantes {...a} />, parameters: { controls: { exclude: ['dismissible', 'open', 'defaultOpen'] } } },
}
