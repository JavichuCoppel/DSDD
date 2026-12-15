// DsTabs — el Tabs del DSDD en web (fuente/componentes/tabs + tab). Base: Tabs de Chakra UI v3 (Root, List, Trigger, Indicator y
// Content), sin su receta: la del DS (piezas/tabs.mjs).
// - bindings.value es `value` (controlado) o `defaultValue` (no controlado); events.onValueChange se llama con el value nuevo, y no al
//   pulsar la pestaña que ya está elegida. Siempre hay una elegida: si el value no es de ninguna pestaña, o no hay value, la primera.
// - config.fullWidth es `fullWidth`; accessibility.label, `aria-label` de la fila (role tablist).
// - Teclado (zag): tabindex itinerante (solo la elegida es tabulable), flechas en círculo, Inicio y Fin. `activationMode` (solo web):
//   automatic, por defecto, elige al llegar con las flechas; manual solo mueve el foco y eligen Intro o Espacio.
// DsTabs.Tab es la pestaña (tab, partOf: tabs): su contador ES el DsCounterBadge en línea con max 999 (regla 31).
// DsTabs.Panel (solo web) es la vista de una pestaña, con role tabpanel: sin ella, la pestaña no apunta a ninguna vista.
import React, { Children, createContext, forwardRef, isValidElement, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { chakra, Tabs, useSlotRecipe } from '@chakra-ui/react'
import { DsCounterBadge } from './DsCounterBadge.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsTabs: ${msg}`) }

// La curva de un cubic-bezier(x1, y1, x2, y2) de CSS: para un tiempo t de 0 a 1, cuánto del recorrido se ha hecho
function curva(x1, y1, x2, y2) {
  const b = (a1, a2, s) => 3 * a1 * s * (1 - s) ** 2 + 3 * a2 * s * s * (1 - s) + s ** 3
  return (t) => {
    let lo = 0, hi = 1, s = t
    for (let i = 0; i < 30; i++) { const x = b(x1, x2, s); if (Math.abs(x - t) < 1e-5) break; if (x < t) lo = s; else hi = s; s = (lo + hi) / 2 }
    return b(y1, y2, s)
  }
}
// Desplaza la fila de `desde` a `hasta` con la duración y la curva de sus variables; devuelve con qué pararlo
function desplazar(lista, desde, hasta) {
  const quieto = typeof window === 'undefined' || !window.requestAnimationFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const s = getComputedStyle(lista), dur = parseFloat(s.getPropertyValue('--dsdd-tabs-scroll-duration')) * (/ms\s*$/.test(s.getPropertyValue('--dsdd-tabs-scroll-duration')) ? 1 : 1000)
  const c = ((s.getPropertyValue('--dsdd-tabs-scroll-easing').match(/\(([^)]*)\)/) || [])[1] || '').split(',').map(Number)
  if (quieto || !(dur > 0) || c.length !== 4 || c.some((x) => !Number.isFinite(x))) { lista.scrollLeft = hasta; return undefined }
  const f = curva(...c), t0 = performance.now()
  let marco = requestAnimationFrame(function paso(ahora) {
    const t = Math.min(1, (ahora - t0) / dur)
    lista.scrollLeft = desde + (hasta - desde) * f(t)
    if (t < 1) marco = requestAnimationFrame(paso)
  })
  return () => cancelAnimationFrame(marco)
}
const TabsCtx = createContext(null)
// useLayoutEffect en el navegador (mide antes de pintar) y useEffect en el servidor, donde React avisa del primero
const useEfectoDeMaquetacion = typeof window !== 'undefined' ? useLayoutEffect : useEffect

// ── DsTabs.Tab ──────────────────────────────────────────────────────────────
const DsTabsTab = forwardRef(function DsTabsTab(props, ref) {
  const { value, label, count, countLabel, 'aria-label': ariaLabel, 'data-testid': testId, ...resto } = props
  const ctx = useContext(TabsCtx)
  if (!ctx) { avisar('DsTabs.Tab solo vive dentro de un DsTabs.'); return null }
  const n = Number(count)
  const conContador = Number.isFinite(n) && n > 0
  // Con un nombre propio (accessibility.label), lo que cuenta el contador se le suma detrás, como en el CounterBadge anclado
  const nombre = ariaLabel ? (conContador && countLabel ? `${ariaLabel}, ${countLabel}` : ariaLabel) : undefined
  const v = String(value)
  return (
    <Tabs.Trigger
      ref={ref}
      value={v}
      css={ctx.estilos.trigger}
      aria-label={nombre}
      // Sin vista (DsTabs.Panel) para esta pestaña, aria-controls apuntaría a un id que no existe
      aria-controls={ctx.paneles.has(v) ? undefined : null}
      data-testid={testId}
      data-dsdd-tab=""
      {...resto}
    >
      <chakra.span css={ctx.estilos.label} data-dsdd-tab-label="">{label}</chakra.span>
      {conContador && <DsCounterBadge placement="inline" count={n} max={999} accessibilityLabel={countLabel} />}
    </Tabs.Trigger>
  )
})

// ── DsTabs.Panel ────────────────────────────────────────────────────────────
const DsTabsPanel = forwardRef(function DsTabsPanel({ value, children, ...resto }, ref) {
  const ctx = useContext(TabsCtx)
  if (!ctx) return null
  return <Tabs.Content ref={ref} value={String(value)} css={ctx.estilos.panel} data-dsdd-tabs-panel="" {...resto}>{children}</Tabs.Content>
})

// ── DsTabs ──────────────────────────────────────────────────────────────────
export const DsTabs = forwardRef(function DsTabs(props, ref) {
  const {
    value: valueProp, defaultValue, onValueChange, fullWidth = false, activationMode = 'automatic',
    'aria-label': ariaLabel, 'aria-labelledby': labelledBy, 'data-testid': testId, children, ...resto
  } = props

  // Las pestañas y las vistas, de los hijos directos
  const hijos = Children.toArray(children).filter(isValidElement)
  const pestanas = hijos.filter((h) => h.type === DsTabsTab)
  const paneles = hijos.filter((h) => h.type === DsTabsPanel)
  const valores = pestanas.map((h) => String(h.props.value))

  const [interno, setInterno] = useState(defaultValue !== undefined ? String(defaultValue) : undefined)
  const controlado = valueProp !== undefined
  const pedido = controlado ? (valueProp === null ? undefined : String(valueProp)) : interno
  // Siempre hay una pestaña elegida (contrato): sin ella, zag deja todas fuera del orden del teclado
  const elegido = valores.includes(pedido) ? pedido : valores[0]

  const estilos = useSlotRecipe({ key: 'dsddTabs' })({ fullWidth: !!fullWidth })
  const listaRef = useRef(null)

  // config.fullWidth reparte el ancho a partes iguales solo si caben todas así sin recortar ninguna: la pestaña más ancha, por el
  // número de pestañas, en el ancho de la fila. Si no, la fila es la de sin fullWidth (cada pestaña lo que su texto, y se desplaza).
  // Se mide cada pestaña con su ancho natural (data-dsdd-midiendo, sin pintar entre medias) cuando cambia el ancho de la fila o la letra
  useEfectoDeMaquetacion(() => {
    const lista = listaRef.current
    if (!lista || !fullWidth) return undefined
    const decidir = () => {
      lista.setAttribute('data-dsdd-midiendo', '')
      const anchos = [...lista.querySelectorAll('[role=tab]')].map((t) => t.getBoundingClientRect().width)
      lista.removeAttribute('data-dsdd-midiendo')
      const cabe = anchos.length > 0 && Math.max(...anchos) * anchos.length <= lista.clientWidth + 0.5
      if (cabe) lista.removeAttribute('data-dsdd-sin-reparto'); else lista.setAttribute('data-dsdd-sin-reparto', '')
    }
    decidir()
    if (typeof ResizeObserver === 'undefined') return () => lista.removeAttribute('data-dsdd-sin-reparto')
    // Desde el observador, en el fotograma siguiente: decidir dentro de su aviso cambia lo observado (el aviso de bucle de la consola)
    let fotograma = 0
    const observador = new ResizeObserver(() => { cancelAnimationFrame(fotograma); fotograma = requestAnimationFrame(decidir) })
    observador.observe(lista)
    lista.querySelectorAll('[data-dsdd-tab-label]').forEach((x) => observador.observe(x))
    document.fonts?.ready?.then(decidir)
    return () => { cancelAnimationFrame(fotograma); observador.disconnect(); lista.removeAttribute('data-dsdd-sin-reparto') }
  }, [fullWidth, valores.join('|')])

  useEffect(() => {
    if (pedido !== undefined && valores.length && !valores.includes(pedido)) avisar(`el value «${pedido}» no es de ninguna pestaña: se elige la primera.`)
    if (pestanas.length && pestanas.every((h) => !String(h.props.label ?? '').trim() && !h.props['aria-label'])) avisar('ninguna pestaña tiene etiqueta: el lector de pantalla no sabe qué vista abre cada una.')
  }, [pedido, valores.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!pestanas.length) avisar('sin pestañas no se pinta nada (el contrato pide de dos a cinco).') }, [pestanas.length])

  // Al elegir una pestaña que estaba fuera de la fila, la fila se desplaza hasta enseñarla entera, en tabs.scroll-duration con
  // tabs.scroll-easing (la receta los deja en dos variables de la fila). Solo se mueve la fila, nunca la página; con «reducir
  // movimiento», salta
  useEffect(() => {
    const lista = listaRef.current
    if (!lista || elegido === undefined) return undefined
    const tab = [...lista.querySelectorAll('[role=tab]')].find((x) => x.getAttribute('data-value') === elegido)
    if (!tab) return undefined
    const izq = tab.offsetLeft, der = izq + tab.offsetWidth, desde = lista.scrollLeft, fin = desde + lista.clientWidth
    const destino = izq < desde ? izq : der > fin ? der - lista.clientWidth : null
    if (destino === null) return undefined
    return desplazar(lista, desde, destino)
  }, [elegido])

  if (!pestanas.length) return null

  const alCambiar = ({ value }) => {
    if (value == null || value === elegido) return
    if (!controlado) setInterno(value)
    onValueChange?.(value)
  }

  return (
    <TabsCtx.Provider value={{ estilos, paneles: new Set(paneles.map((h) => String(h.props.value))) }}>
      <Tabs.Root
        ref={ref}
        value={elegido}
        onValueChange={alCambiar}
        activationMode={activationMode}
        orientation="horizontal"
        css={estilos.root}
        data-testid={testId}
        data-dsdd-tabs=""
        {...resto}
      >
        <Tabs.List ref={listaRef} aria-label={ariaLabel} aria-labelledby={labelledBy} css={estilos.list} data-dsdd-tabs-list="">
          {pestanas}
          <Tabs.Indicator css={estilos.indicator} data-dsdd-tabs-indicator="" />
        </Tabs.List>
        {paneles}
      </Tabs.Root>
    </TabsCtx.Provider>
  )
})

DsTabs.Tab = DsTabsTab
DsTabs.Panel = DsTabsPanel
