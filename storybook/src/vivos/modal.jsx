// Historias del Modal vivo: DsModal de @coppel/dsdd/componentes, con las props de modal.web.md. El modal nace cerrado y lo abre un
// DsButton, como en un producto: así la cobertura comprueba que el foco entra, queda atrapado y vuelve al botón al cerrarlo. Delante va
// el botón de partida del teclado (Antes). Tres modos de bindings.open:
//   · sin `open` ni `defaultOpen` en los args, la historia guarda el valor (abrir con el botón, cerrar con onClose o una acción);
//   · con `open` en los args, controlado por la URL: la historia no lo cambia, y Escape, cerrar o el velo solo emiten onClose;
//   · con `defaultOpen`, sin controlar: el propio DsModal se cierra.
import React, { useState } from 'react'
import { DsModal, DsButton } from '@coppel/dsdd/componentes'
import contrato from '@fuente/componentes/modal/modal.contrato.json'
import { decoradores, accesibles, control, de, anotar, Antes } from './comun.jsx'

const variant = de(contrato, 'config', 'variant')
const size = de(contrato, 'config', 'size')
const dismissible = de(contrato, 'config', 'dismissible')

// El contenido de ejemplo: nada, un campo (el foco va a él al abrir) o un texto largo (solo se desplaza el cuerpo)
const CONTENIDOS = {
  ninguno: null,
  campo: (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 4, font: 'inherit' }} data-dsdd-modal-campo="">
      Nombre de la sala
      <input type="text" defaultValue="Sala Oslo" style={{ font: 'inherit', padding: 8, border: '1px solid currentColor', borderRadius: 8 }} />
    </label>
  ),
  largo: (
    <div data-dsdd-modal-largo="">
      {Array.from({ length: 30 }, (_, i) => <p key={i} style={{ margin: '0 0 8px' }}>Párrafo {i + 1} de las condiciones de la reserva de la sala.</p>)}
    </div>
  ),
}

function Modal({ a, abierto, setAbierto, texto = 'Eliminar' }) {
  const porUrl = a.open !== undefined
  const sinControlar = !porUrl && !!a.defaultOpen
  const cerrar = () => { if (!porUrl) setAbierto(false) }
  const acciones = a.acciones ? (
    <>
      <DsButton variant="secondary" onClick={cerrar} data-dsdd-modal-accion="conservar">Conservar</DsButton>
      <DsButton variant="danger" onClick={cerrar} data-dsdd-modal-accion="eliminar">Sí, eliminar</DsButton>
    </>
  ) : undefined
  return (
    <>
      <DsButton variant="secondary" onClick={() => setAbierto(true)} data-dsdd-disparador="">{texto}</DsButton>
      <DsModal
        {...(sinControlar ? { defaultOpen: true } : { open: porUrl ? a.open : abierto })}
        title={a.title}
        description={a.description}
        variant={a.variant}
        size={a.size}
        dismissible={a.dismissible}
        urgent={a.urgent}
        actions={acciones}
        onClose={() => { anotar('onClose'); if (!porUrl) setAbierto(false) }}
        {...accesibles(a)}
      >
        {CONTENIDOS[a.contenido] || null}
      </DsModal>
    </>
  )
}

function Principal(a) {
  const [abierto, setAbierto] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: 24 }}>
      <Antes />
      <Modal a={a} abierto={abierto} setAbierto={setAbierto} />
    </div>
  )
}

// Una fila de botones, uno por valor, que abren su modal (abiertos a la vez se taparían)
function Fila({ a, campo }) {
  const [abierto, setAbierto] = useState(null)
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 24 }}>
      {campo.values.map((v) => (
        <Modal key={v} a={{ ...a, [campo.name]: v, open: undefined, defaultOpen: false }} texto={v}
          abierto={abierto === v} setAbierto={(o) => setAbierto(o ? v : null)} />
      ))}
    </div>
  )
}

export const historias = {
  meta: {
    component: DsModal,
    decorators: decoradores,
    render: (a) => <Principal {...a} />,
    argTypes: {
      title: control(de(contrato, 'data', 'title'), 'Título'),
      description: control(de(contrato, 'data', 'description'), 'Descripción'),
      variant: control(variant, 'Variante'),
      size: control(size, 'Tamaño'),
      dismissible: control(dismissible, 'Se puede cerrar sin decidir'),
      // bindings.open: declarado sin valor en args (sin él, la historia guarda el valor y lo abre el botón)
      open: control(de(contrato, 'bindings', 'open'), 'Abierto (controlado)'),
      defaultOpen: { name: 'Abierto al empezar (sin controlar)', description: 'Solo en web: `defaultOpen`, la apertura inicial sin controlarla', control: 'boolean' },
      acciones: { name: 'Con acciones', description: 'Solo de la historia: los DsButton «Conservar» y «Sí, eliminar» al pie', control: 'boolean' },
      contenido: { name: 'Contenido', description: 'Solo de la historia: nada, un campo o un texto largo', control: 'select', options: Object.keys(CONTENIDOS) },
      onClose: { action: 'onClose' },
    },
    args: {
      title: '¿Eliminar “Sala Oslo”?',
      description: 'Se quitará de tus salas y no podrás recuperarla.',
      variant: variant.default,
      size: size.default,
      dismissible: dismissible.default,
      acciones: true,
      contenido: 'ninguno',
    },
    parameters: { docs: { description: { component: contrato.description } } },
  },
  Principal: {},
  Variantes: { render: (a) => <Fila a={a} campo={variant} />, parameters: { controls: { exclude: ['variant', 'open', 'defaultOpen'] } } },
  Tamanos: { render: (a) => <Fila a={a} campo={size} />, parameters: { controls: { exclude: ['size', 'open', 'defaultOpen'] } } },
}
