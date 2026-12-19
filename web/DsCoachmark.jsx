// DsCoachmark — el Coachmark del DSDD en web (fuente/componentes/coachmark). Las props salen de coachmark.web.md: data.totalSteps,
// data.title y data.description van con su nombre; bindings.open es `open` (o `defaultOpen`) con onOpenChange, y bindings.currentStep
// es `currentStep` (o `defaultCurrentStep`) con onStepChange; config.placement y config.align, como en el Tooltip. El hijo es el
// elemento señalado (Popover.Anchor asChild): el coachmark no lo abre él, lo abre quien lleva el recorrido.
//
// Sobre Popover de Chakra UI v3 (Ark/zag) sin modal: no bloquea la página ni la oculta al lector de pantalla (aria-modal=false).
// La colocación (floating-ui, que da la vuelta si no cabe), Escape y el foco inicial en siguiente son de zag. Dos cosas propias:
//   · La trampa del foco: Tab desde el último control vuelve al primero, y Mayús+Tab desde el primero, al último.
//   · El foco vuelve al cerrar al elemento que lo tenía al abrirse (el que lanzó el recorrido), si se quedó dentro o en el documento.
// Por dentro va siempre controlado: con `open` controlado, Escape, cerrar y «Entendido» emiten onOpenChange(false) y sigue abierto
// mientras `open` diga true; con `currentStep` controlado, anterior y siguiente emiten onStepChange con el paso nuevo y no lo cambian.
// La capa va junto al elemento señalado, como en DsTooltip, con `strategy: 'fixed'`: hereda la clase `dark` del tema y un overflow de
// un antepasado no la recorta. Cerrar es un DsIconButton y anterior y siguiente, DsButton (regla 31).
import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Popover, chakra, useLocaleContext, useSlotRecipe } from '@chakra-ui/react'
import { DsButton } from './DsButton.jsx'
import { DsIconButton } from './DsIconButton.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsCoachmark: ${msg}`) }
const TABULABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export const DsCoachmark = forwardRef(function DsCoachmark(props, ref) {
  const {
    totalSteps, title, description, open: openProp, defaultOpen = false, onOpenChange, currentStep: pasoProp, defaultCurrentStep = 1,
    onStepChange, placement = 'top', align = 'start', stepLabel, closeLabel = 'Cerrar recorrido', previousLabel = 'Anterior',
    nextLabel = 'Siguiente', finishLabel = 'Entendido', children, 'aria-label': label, 'data-testid': testId, ...resto
  } = props
  const estilos = useSlotRecipe({ key: 'dsddCoachmark' })()
  const { dir } = useLocaleContext()

  const ladoFisico = { top: 'top', bottom: 'bottom', start: dir === 'rtl' ? 'right' : 'left', end: dir === 'rtl' ? 'left' : 'right' }[placement] || 'top'
  const colocacion = align === 'start' || align === 'end' ? `${ladoFisico}-${align}` : ladoFisico

  const [abiertoPropio, setAbiertoPropio] = useState(defaultOpen)
  const abiertoControlado = openProp !== undefined
  const abierto = abiertoControlado ? !!openProp : abiertoPropio
  const [pasoPropio, setPasoPropio] = useState(defaultCurrentStep)
  const pasoControlado = pasoProp !== undefined
  const total = Math.max(1, Math.floor(Number(totalSteps) || 1))
  const paso = Math.min(total, Math.max(1, Math.floor(Number(pasoControlado ? pasoProp : pasoPropio) || 1)))
  const ultimo = paso >= total

  const conTitulo = title !== undefined && title !== null && title !== ''
  if (abierto && !conTitulo && !label) avisar('abierto sin title ni aria-label: el diálogo no tiene nombre accesible.')
  if (abierto && !(Number(totalSteps) >= 1)) avisar('abierto sin totalSteps: el contador no sabe cuántos pasos hay.')

  const ultimos = useRef({})
  ultimos.current = { onOpenChange, onStepChange, abiertoControlado, pasoControlado }
  const cambiarAbierto = (o) => {
    if (!ultimos.current.abiertoControlado) setAbiertoPropio(o)
    ultimos.current.onOpenChange?.(o)
  }
  const irA = (n) => {
    if (!ultimos.current.pasoControlado) setPasoPropio(n)
    ultimos.current.onStepChange?.(n)
  }

  // El foco: lo que lo tenía al abrirse (antes de que zag lo lleve a siguiente) es adonde vuelve al cerrar
  const tarjeta = useRef(null), siguiente = useRef(null), previo = useRef(null)
  useLayoutEffect(() => {
    if (abierto) { const a = document.activeElement; previo.current = a && a !== document.body ? a : null; return }
    const t = tarjeta.current, a = document.activeElement, volver = previo.current
    previo.current = null
    if (volver && volver.isConnected && (!a || a === document.body || (t && t.contains(a)))) volver.focus({ preventScroll: true })
  }, [abierto])
  // Si el control con el foco desaparece al cambiar de paso (anterior, al llegar al primero), el foco pasa a siguiente
  useEffect(() => {
    const t = tarjeta.current, a = document.activeElement
    if (abierto && t && (!a || a === document.body)) siguiente.current?.focus({ preventScroll: true })
  }, [paso, abierto])
  // La trampa: Tab da la vuelta dentro de la tarjeta
  const alTeclear = (e) => {
    if (e.key !== 'Tab') return
    const lista = [...e.currentTarget.querySelectorAll(TABULABLE)].filter((x) => x.getClientRects().length > 0)
    if (!lista.length) return
    const i = lista.indexOf(document.activeElement)
    if (!e.shiftKey && i === lista.length - 1) { e.preventDefault(); lista[0].focus() }
    else if (e.shiftKey && i <= 0) { e.preventDefault(); lista[lista.length - 1].focus() }
  }
  const refTarjeta = (n) => { tarjeta.current = n; if (typeof ref === 'function') ref(n); else if (ref) ref.current = n }

  return (
    <Popover.Root
      open={abierto}
      onOpenChange={({ open: o }) => { if (!o) cambiarAbierto(false) }}
      modal={false}
      closeOnInteractOutside={false}
      closeOnEscape
      autoFocus
      initialFocusEl={() => siguiente.current}
      restoreFocus={false}
      positioning={{ placement: colocacion, strategy: 'fixed', gutter: 0 }}
      lazyMount
      unmountOnExit={false}
    >
      <Popover.Anchor asChild>{children}</Popover.Anchor>
      {/* La capa, junto al elemento señalado: hereda la clase del tema y no ocupa sitio (display: contents) */}
      <chakra.span display="contents" data-dsdd-coachmark-capa="">
        <Popover.Positioner css={estilos.capa}>
          <Popover.Content
            ref={refTarjeta}
            css={estilos.tarjeta}
            aria-modal="false"
            aria-label={conTitulo ? undefined : label}
            aria-labelledby={conTitulo ? undefined : null}
            data-testid={testId}
            data-dsdd-coachmark=""
            onKeyDown={alTeclear}
            {...resto}
          >
            <chakra.span css={estilos.pico} aria-hidden="true" data-dsdd-coachmark-pico="" />
            <chakra.div css={estilos.cabecera}>
              <chakra.div flex="1 1 auto" minWidth="0">
                <chakra.div css={estilos.contador} aria-hidden="true" data-dsdd-coachmark-contador="">{`${paso} de ${total}`}</chakra.div>
                {conTitulo ? <Popover.Title css={estilos.titulo}>{title}</Popover.Title> : null}
              </chakra.div>
              <Popover.CloseTrigger asChild>
                <DsIconButton variant="tertiary-neutral" size="md" aria-label={closeLabel} tooltip={false} data-dsdd-coachmark-cerrar="">
                  <Icono nombre="borrar" />
                </DsIconButton>
              </Popover.CloseTrigger>
            </chakra.div>
            {description ? <Popover.Description css={estilos.descripcion}>{description}</Popover.Description> : null}
            <chakra.div css={estilos.acciones}>
              {paso > 1 ? (
                <DsButton variant="secondary-neutral" size="md" onClick={() => irA(paso - 1)} data-dsdd-coachmark-anterior="">{previousLabel}</DsButton>
              ) : null}
              <DsButton ref={siguiente} variant="primary" size="md" onClick={() => (ultimo ? cambiarAbierto(false) : irA(paso + 1))} data-dsdd-coachmark-siguiente="">
                {ultimo ? finishLabel : nextLabel}
              </DsButton>
            </chakra.div>
            {/* El paso, para el lector de pantalla: se anuncia al cambiar, sin interrumpir */}
            <chakra.span css={estilos.anuncio} aria-live="polite" data-dsdd-coachmark-anuncio="">{stepLabel || `Paso ${paso} de ${total}`}</chakra.span>
          </Popover.Content>
        </Popover.Positioner>
      </chakra.span>
    </Popover.Root>
  )
})
