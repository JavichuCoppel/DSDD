// DsDrawer — el Drawer del DSDD en web (fuente/componentes/drawer). Las props salen de drawer.web.md: data.title es `title`, un
// encabezado de nivel 2 y su nombre accesible; bindings.open es `open` (o `defaultOpen` sin controlarlo) con onClose al cerrarlo la
// persona sin una acción, y config.dismissible va con su nombre.
//
// Sobre Drawer de Chakra UI v3, que es el Dialog de Ark/zag: el foco entra (al título), queda atrapado (Tab da la vuelta) y vuelve al
// elemento que lo abrió, Escape, cerrar al pulsar el velo, `aria-modal` y el `aria-hidden` del resto de la página son suyos. Por
// dentro va siempre controlado: con `open` controlado, Escape, cerrar, el velo y el arrastre emiten onClose y el panel sigue abierto
// mientras `open` diga true.
// Dos formas por el ancho de la ventana (la receta, con media queries en breakpoint.md): hoja inferior y panel lateral. Al cruzar el
// punto de corte cambia de forma sin cerrarse ni volver a montar el contenido, porque es el mismo nodo con otro estilo.
// El arrastre de la hoja inferior lo pone DsDrawer (Chakra no lo trae): eventos de puntero sobre el asa y la cabecera, solo si el asa
// se ve (es decir, en la hoja y con dismissible). Pasada la mitad del alto, o con un gesto rápido hacia abajo, cierra; si no, vuelve.
// La capa va en un Portal cuyo contenedor está junto al componente, como en DsModal: hereda la clase `dark` del tema.
// Cerrar es un DsIconButton tertiary-neutral md y las acciones, los DsButton que pone quien lo usa (regla 31).
import React, { forwardRef, useMemo, useRef, useState } from 'react'
import { Drawer, Portal, chakra, useSlotRecipe } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsDrawer: ${msg}`) }

const TABULABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
const primeroDe = (el) => (el ? [...el.querySelectorAll(TABULABLE)].find((x) => x.getClientRects().length > 0) || null : null)
// Gesto rápido: velocidad hacia abajo al soltar, en píxeles por milisegundo (la fija la cobertura del Drawer, con un gesto por encima
// y otro por debajo). No hay token de movimiento para esto
const RAPIDO = 0.5

export const DsDrawer = forwardRef(function DsDrawer(props, ref) {
  const {
    title, dismissible = true, closeLabel = 'Cerrar', open: openProp, defaultOpen = false, onClose, actions, children,
    initialFocusEl, finalFocusEl, preventScroll = true, 'aria-label': label, 'data-testid': testId, ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddDrawer' })({ conAsa: !!dismissible })

  const [propio, setPropio] = useState(defaultOpen)
  const controlado = openProp !== undefined
  const abierto = controlado ? !!openProp : propio
  const avisos = useRef({ onClose, controlado })
  avisos.current = { onClose, controlado }

  const [capa, setCapa] = useState(null)
  const contenedor = useMemo(() => ({ current: capa }), [capa])

  const conTitulo = title !== undefined && title !== null && title !== ''
  if (abierto && !conTitulo && !label) avisar('abierto sin title ni aria-label: el panel no tiene nombre accesible.')

  // La persona lo cierra (cerrar, Escape, el velo o el arrastre): onClose, y sin controlar se cierra él solo
  const cerrar = () => {
    if (!avisos.current.controlado) setPropio(false)
    avisos.current.onClose?.()
  }
  const alCambiar = ({ open: o }) => { if (!o) cerrar() }

  // Foco al abrir: al título (para que se lea desde el principio); sin título, al primer control del contenido o de las acciones
  const titulo = useRef(null), cuerpo = useRef(null), pie = useRef(null), panel = useRef(null), asa = useRef(null)
  const alAbrir = initialFocusEl || (() => titulo.current || primeroDe(cuerpo.current) || primeroDe(pie.current))
  const refPanel = (n) => { panel.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }

  // El arrastre de la hoja inferior: sigue al puntero hacia abajo (hacia arriba no crece) y al soltar cierra o vuelve
  const arrastre = useRef(null)
  const empezar = (e) => {
    const p = panel.current, a = asa.current
    if (!dismissible || !p || !a || (e.button !== undefined && e.button !== 0)) return
    if (getComputedStyle(a).display === 'none' || e.target.closest('button, a, input, select, textarea')) return
    arrastre.current = { y: e.clientY, dy: 0, t: e.timeStamp, ultimo: { y: e.clientY, t: e.timeStamp }, previo: { y: e.clientY, t: e.timeStamp } }
    try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* sin un puntero activo (p. ej. un evento sintético) no hay captura */ }
    p.setAttribute('data-arrastrando', '')
  }
  const mover = (e) => {
    const x = arrastre.current, p = panel.current
    if (!x || !p) return
    x.dy = Math.max(0, e.clientY - x.y)
    x.previo = x.ultimo
    x.ultimo = { y: e.clientY, t: e.timeStamp }
    p.style.transform = `translateY(${x.dy}px)`
  }
  const soltar = (e) => {
    const x = arrastre.current, p = panel.current
    if (!x || !p) return
    arrastre.current = null
    const alto = p.offsetHeight
    // La velocidad del último tramo del gesto, hacia abajo
    const tramo = Math.max(1, x.ultimo.t - x.previo.t), velocidad = (x.ultimo.y - x.previo.y) / tramo
    p.removeAttribute('data-arrastrando')
    p.style.transform = ''
    if (e.type !== 'pointercancel' && x.dy > 0 && (x.dy > alto / 2 || velocidad > RAPIDO)) cerrar()
  }

  return (
    <>
      <chakra.div ref={setCapa} css={estilos.capa} data-dsdd-drawer-capa="" />
      {capa ? (
        <Drawer.Root
          open={abierto}
          onOpenChange={alCambiar}
          aria-label={conTitulo ? undefined : label}
          closeOnEscape={dismissible}
          closeOnInteractOutside={dismissible}
          initialFocusEl={alAbrir}
          finalFocusEl={finalFocusEl}
          preventScroll={preventScroll}
          lazyMount
          unmountOnExit={false}
        >
          <Portal container={contenedor}>
            <Drawer.Backdrop css={estilos.velo} data-dsdd-drawer-velo="" />
            <Drawer.Positioner css={estilos.posicion}>
              <Drawer.Content ref={refPanel} css={estilos.panel} data-testid={testId} data-dsdd-drawer="" {...resto}>
                <chakra.div css={estilos.zona} data-dsdd-drawer-zona="" onPointerDown={empezar} onPointerMove={mover} onPointerUp={soltar} onPointerCancel={soltar}>
                  {dismissible ? <chakra.span ref={asa} css={estilos.asa} aria-hidden="true" data-dsdd-drawer-asa="" /> : null}
                  <chakra.div css={estilos.cabecera}>
                    {conTitulo ? <Drawer.Title ref={titulo} css={estilos.titulo} tabIndex={-1}>{title}</Drawer.Title> : <chakra.span css={estilos.titulo} />}
                    {dismissible ? (
                      <Drawer.CloseTrigger asChild>
                        <DsIconButton variant="tertiary-neutral" size="md" aria-label={closeLabel} tooltip={false} data-dsdd-drawer-cerrar="">
                          <Icono nombre="borrar" />
                        </DsIconButton>
                      </Drawer.CloseTrigger>
                    ) : null}
                  </chakra.div>
                </chakra.div>
                {children ? <chakra.div ref={cuerpo} css={estilos.cuerpo} data-dsdd-drawer-cuerpo="">{children}</chakra.div> : null}
                {actions ? <chakra.div ref={pie} css={estilos.acciones} data-dsdd-drawer-acciones="">{actions}</chakra.div> : null}
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>
      ) : null}
    </>
  )
})
