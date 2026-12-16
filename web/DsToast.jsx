// DsToast y DsToastRegion — el Toast del DSDD en web (fuente/componentes/toast). Las props salen de toast.web.md.
//
// DsToast es declarativo, como pide el contrato (bindings.open): con `open` en true se muestra y al cerrarse por sí mismo (cerrar, la
// acción, su tiempo o Escape) emite onClose y pasa a false (`open` controlado, o `defaultOpen` sin controlar). Por dentro va sobre el
// toaster de Chakra (createToaster de Ark/zag), que pone la cola (uno a la vez, `max: 1`), el tiempo y su pausa con el cursor encima,
// con el foco dentro o con la pestaña oculta, y Escape. No pinta nada donde se declara: se pinta en DsToastRegion, la región de avisos,
// una por página y dentro del elemento que lleva el tema (la clase `dark` llega así a la capa).
//
// El tiempo en pantalla no tiene token (toast.guia.md, Decisiones del 14/11/2026): sin `persistent` ni `duration`, es la duración por
// defecto del toaster de Ark. Todos los avisos se crean con el tipo por defecto de zag y la variante del DS va aparte: así los cuatro
// tipos duran lo mismo, el largo de Ark, y no los dos segundos que zag da a `success`; y la cola va por orden de llegada.
// Las dos restricciones del contrato se avisan en la consola y se aplican: con acción, persistente (WCAG 2.2.1); persistente sin
// acción, con el botón de cerrar.
import React, { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { Toast, Toaster, chakra, createToaster, useSlotRecipe } from '@chakra-ui/react'
import { DsButton } from './DsButton.jsx'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsToast: ${msg}`) }

// La región de avisos de la página: arriba a la derecha (top-end sigue el sentido de lectura), uno a la vez y los demás en cola. Su
// separación del borde sale del token toast.edge-offset, que la receta deja en --ds-toast-borde
const avisos = createToaster({ placement: 'top-end', max: 1, pauseOnPageIdle: true, offsets: 'var(--ds-toast-borde)' })
let regiones = 0

const ICONOS = { info: 'info', success: 'checkmark', error: 'error', warning: 'aviso' }

export const DsToast = forwardRef(function DsToast(props, ref) {
  const {
    message, title, actionLabel, variant = 'info', persistent = false, showIcon = true, dismissible = true,
    open: openProp, defaultOpen = true, onClose, onActionPress, closeLabel = 'Cerrar', duration,
    'data-testid': testId, ...resto
  } = props

  const [propio, setPropio] = useState(defaultOpen)
  const controlado = openProp !== undefined
  const abierto = controlado ? !!openProp : propio

  // Restricciones del contrato: lo que se pinta es siempre cerrable
  const conAccion = typeof actionLabel === 'string' && actionLabel !== ''
  const fijo = persistent || conAccion
  const cerrable = dismissible || (fijo && !conAccion)

  const base = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const veces = useRef(0), idRef = useRef(null), cerrandoYo = useRef(null)
  const ultimos = useRef({})
  ultimos.current = { onClose, onActionPress, controlado }

  // El aviso lo cierra él mismo (cerrar, acción, tiempo, Escape): pasa a false y emite onClose. Si lo cerró `open`, no se emite
  const alCambiarEstado = (id) => ({ status }) => {
    if (status !== 'dismissing') return
    if (cerrandoYo.current === id) { cerrandoYo.current = null; return }
    if (idRef.current !== id) return
    idRef.current = null
    if (!ultimos.current.controlado) setPropio(false)
    ultimos.current.onClose?.()
  }

  useEffect(() => {
    if (!abierto) {
      if (idRef.current) { cerrandoYo.current = idRef.current; avisos.dismiss(idRef.current); idRef.current = null }
      return
    }
    if (conAccion && !persistent) avisar('con actionLabel tiene que ser persistent (WCAG 2.2.1): se queda hasta que se cierra o se pulsa la acción.')
    if (persistent && !dismissible && !conAccion) avisar('persistent sin dismissible ni actionLabel no se podría cerrar: se pinta el botón de cerrar.')
    // Cada apertura es un aviso nuevo: zag ignora un id que aún se está yendo
    if (!idRef.current) idRef.current = `dsdd-toast-${base}-${++veces.current}`
    const id = idRef.current
    const datos = {
      id, title, description: message,
      duration: fijo ? Infinity : duration,
      onStatusChange: alCambiarEstado(id),
      meta: {
        variant, showIcon, cerrable, actionLabel: conAccion ? actionLabel : null, closeLabel, testId, resto, ref,
        alAccion: () => { ultimos.current.onActionPress?.(); avisos.dismiss(id) },
        alCerrar: () => avisos.dismiss(id),
      },
    }
    // Tras el pintado: un aviso creado en el mismo pintado en que se monta la región no llegaba a ella (medido en Chrome: el toaster lo
    // tenía y la región seguía vacía)
    const t = setTimeout(() => {
      avisos.create(datos)
      if (!regiones) avisar('no hay ninguna DsToastRegion en la página: el aviso no se ve.')
    }, 0)
    return () => clearTimeout(t)
  }, [abierto, message, title, actionLabel, variant, persistent, showIcon, dismissible, closeLabel, duration, testId]) // eslint-disable-line react-hooks/exhaustive-deps

  // Al desmontarse abierto, el aviso se va sin emitir onClose (y si React vuelve a montarlo, como en modo estricto, crea otro)
  useEffect(() => () => { if (idRef.current) { cerrandoYo.current = idRef.current; avisos.dismiss(idRef.current); idRef.current = null } }, [])

  return null
})

// Un aviso en la región: Toast.Root con las partes del contrato. La acción es un DsButton secondary-inverse sm y cerrar un
// DsIconButton tertiary-inverse sm (regla 31: sin tokens propios para esas partes)
function Aviso({ aviso }) {
  const m = aviso.meta
  const estilos = useSlotRecipe({ key: 'dsddToast' })({ variant: m.variant })
  const error = m.variant === 'error'
  return (
    <Toast.Root
      ref={m.ref}
      css={estilos.raiz}
      data-testid={m.testId}
      data-dsdd-toast=""
      data-variant={m.variant}
      // `error` se anuncia con prioridad; los demás, sin interrumpir (toast.guia.md, Accesibilidad)
      role={error ? 'alert' : 'status'}
      aria-live={error ? 'assertive' : 'polite'}
      // zag lo coloca en absoluto para apilar varios; aquí hay uno a la vez y va en el flujo de la región
      style={{ position: 'relative', top: 'auto', bottom: 'auto' }}
      {...m.resto}
    >
      {m.showIcon ? <chakra.span css={estilos.icono} aria-hidden="true" data-dsdd-toast-icono=""><Icono nombre={ICONOS[m.variant] || ICONOS.info} /></chakra.span> : null}
      <chakra.div css={estilos.textos}>
        {aviso.title ? <Toast.Title css={estilos.titulo}>{aviso.title}</Toast.Title> : null}
        <Toast.Description css={estilos.mensaje}>{aviso.description}</Toast.Description>
      </chakra.div>
      {m.actionLabel ? <DsButton variant="secondary-inverse" size="sm" onClick={m.alAccion} data-dsdd-toast-accion="">{m.actionLabel}</DsButton> : null}
      {m.cerrable ? (
        <DsIconButton variant="tertiary-inverse" size="sm" aria-label={m.closeLabel} onClick={m.alCerrar} data-dsdd-toast-cerrar="">
          <Icono nombre="borrar" />
        </DsIconButton>
      ) : null}
    </Toast.Root>
  )
}

/** La región de avisos: una por página, dentro del elemento que lleva el tema. */
export function DsToastRegion({ label = 'Avisos' }) {
  const estilos = useSlotRecipe({ key: 'dsddToast' })()
  useEffect(() => { regiones++; return () => { regiones-- } }, [])
  return (
    // zag fija la capa en línea con el máximo posible: se sustituye por toast.layer
    <Toaster toaster={avisos} css={estilos.region} aria-label={label} style={{ zIndex: 'var(--ds-toast-capa)' }} data-dsdd-toast-region="">
      {(aviso) => <Aviso aviso={aviso} />}
    </Toaster>
  )
}
