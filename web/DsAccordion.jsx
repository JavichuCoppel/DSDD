// DsAccordion — el Accordion del DSDD en web (fuente/componentes/accordion + accordion-item). Base: Accordion de Chakra UI v3 (Root,
// Item, ItemTrigger, ItemIndicator e ItemContent), sin su receta: la del DS (piezas/accordion.mjs).
// - bindings.value es `value` (controlado) o `defaultValue` (no controlado): la lista de los value de las secciones abiertas.
//   events.onValueChange se llama con la lista nueva; no con state.disabled ni al pulsar una sección deshabilitada.
// - `collapsible` va siempre: cualquier sección abierta se cierra, y el Accordion puede quedarse con todas cerradas (contrato).
// - Sin config.multiple, como mucho una abierta: si llegan varias, se queda la primera y se avisa en la consola.
// - accessibility.headingLevel envuelve cada cabecera en un h2 a h6; un nivel fuera de rango se lleva al más cercano.
// - Teclado (zag): Tab entre cabeceras, Intro o Espacio abren y cierran, flechas arriba y abajo, Inicio y Fin.
// DsAccordion.Item es la sección (accordion-item, partOf: accordion): cabecera con su título y el chevron-down, y el panel.
import React, { createContext, forwardRef, useContext, useEffect, useState } from 'react'
import { Accordion, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsAccordion: ${msg}`) }
const Ctx = createContext(null)

// Una lista de value, sea lo que sea lo que llegue: una lista, un texto suelto o nada
const lista = (x) => (Array.isArray(x) ? x.map(String) : x === undefined || x === null || x === '' ? [] : [String(x)])
// El nivel de encabezado: un entero de 2 a 6 (el más cercano si se sale; 3 si no es un número)
const nivelDe = (x) => { const n = Math.round(Number(x)); return Number.isFinite(n) ? Math.min(6, Math.max(2, n)) : 3 }

// ── DsAccordion.Item ────────────────────────────────────────────────────────
const DsAccordionItem = forwardRef(function DsAccordionItem(props, ref) {
  const { value, title, disabled = false, children, 'data-testid': testId, ...resto } = props
  const ctx = useContext(Ctx)
  const sinTitulo = !String(title ?? '').trim()
  useEffect(() => { if (ctx && sinTitulo) avisar(`la sección «${value}» no tiene título: su cabecera se anuncia vacía.`) }, [sinTitulo, value]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!ctx) { avisar('DsAccordion.Item solo vive dentro de un DsAccordion.'); return null }
  const { estilos, nivel } = ctx
  return (
    // Sin disabled propio, undefined (no false): así manda el disabled del Accordion, que zag lee con `??`
    <Accordion.Item ref={ref} value={String(value)} disabled={disabled ? true : undefined} css={estilos.item} data-testid={testId} data-dsdd-accordion-item="" {...resto}>
      <chakra.h3 as={`h${nivel}`} css={estilos.heading}>
        {/* zag solo atiende el clic de una cabecera con foco: el ratón la enfoca al pulsar, pero un clic por código (una tecnología de
            apoyo, una prueba) no. Se enfoca antes, en la fase de captura, como hace zag en Safari */}
        <Accordion.ItemTrigger css={estilos.trigger} data-dsdd-accordion-trigger=""
          onClickCapture={(e) => { if (document.activeElement !== e.currentTarget) e.currentTarget.focus({ preventScroll: true }) }}>
          <chakra.span css={estilos.title} data-dsdd-accordion-title="">{title}</chakra.span>
          <Accordion.ItemIndicator css={estilos.indicator} aria-hidden="true" data-dsdd-accordion-icon="">
            <Icono nombre="desplegar" />
          </Accordion.ItemIndicator>
        </Accordion.ItemTrigger>
      </chakra.h3>
      <Accordion.ItemContent css={estilos.content} data-dsdd-accordion-panel="">
        <chakra.div css={estilos.body}>{children}</chakra.div>
      </Accordion.ItemContent>
    </Accordion.Item>
  )
})

// ── DsAccordion ─────────────────────────────────────────────────────────────
export const DsAccordion = forwardRef(function DsAccordion(props, ref) {
  const {
    value: valueProp, defaultValue, onValueChange, size = 'md', multiple = false, disabled = false, headingLevel = 3,
    'data-testid': testId, children, ...resto
  } = props

  const controlado = valueProp !== undefined && valueProp !== null
  const [interno, setInterno] = useState(() => lista(defaultValue))
  const pedidas = lista(controlado ? valueProp : interno)
  // Sin multiple, como mucho una sección abierta (contrato, bindings.value)
  const abiertas = !multiple && pedidas.length > 1 ? pedidas.slice(0, 1) : pedidas
  const nivel = nivelDe(headingLevel)
  const estilos = useSlotRecipe({ key: 'dsddAccordion' })({ size })

  useEffect(() => {
    if (!multiple && pedidas.length > 1) avisar(`sin multiple solo puede haber una sección abierta: se abre «${pedidas[0]}».`)
  }, [multiple, pedidas.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (headingLevel !== undefined && nivelDe(headingLevel) !== Number(headingLevel)) avisar(`headingLevel va de 2 a 6: se usa h${nivelDe(headingLevel)}.`)
  }, [headingLevel])

  const alCambiar = ({ value }) => {
    if (disabled) return
    const nuevas = lista(value)
    if (!controlado) setInterno(nuevas)
    onValueChange?.(nuevas)
  }

  return (
    <Ctx.Provider value={{ estilos, nivel }}>
      <Accordion.Root
        ref={ref}
        value={abiertas}
        onValueChange={alCambiar}
        multiple={!!multiple}
        collapsible
        disabled={!!disabled}
        css={estilos.root}
        data-testid={testId}
        data-dsdd-accordion=""
        {...resto}
      >
        {children}
      </Accordion.Root>
    </Ctx.Provider>
  )
})

DsAccordion.Item = DsAccordionItem
