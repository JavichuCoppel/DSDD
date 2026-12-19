// DsCarousel — el Carousel del DSDD en web (fuente/componentes/carousel). Base: el Carousel de Chakra UI v3 (useCarousel, RootProvider,
// ItemGroup e Item, sobre el de Ark UI y zag), sin su receta: la del DS (piezas/carousel.mjs).
// - zag da la estructura, los puntos de ajuste de cada página, qué diapositivas se ven y el gesto de deslizar. El desplazamiento al
//   cambiar de página lo anima DsCarousel con carousel.transition-duration y carousel.transition-easing (el scroll «smooth» del navegador
//   no deja fijar ni la duración ni la curva); con «reducir movimiento», salta sin desplazarse.
// - bindings.page cuenta desde 1 (`page` controlado o `defaultPage`); zag cuenta desde 0. bindings.paused: `paused` o `defaultPaused`.
// - Las flechas son DsIconButton elevated md; la pausa, DsIconButton tertiary-neutral sm sin toggleable, que cambia de icono y de nombre
//   con bindings.paused; «Ver todo», DsLink md con chevron-right al final (regla 31). Los puntos del indicador son span sin botón,
//   ocultos al lector: la posición la dice cada diapositiva («2 de 5»).
// - El avance automático es propio (el de zag no se detiene con el cursor, el foco ni «reducir movimiento»): solo en single, cada
//   config.interval, mientras la persona no lo detenga, el cursor y el foco estén fuera, no se pida reducir el movimiento y la
//   pestaña esté a la vista.
// - Las restricciones del contrato se avisan en la consola: sin nombre accesible, autoplay en multiple, interval por debajo del mínimo
//   del contrato y single sin flechas.
import React, { Children, forwardRef, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Carousel, chakra, useCarousel, useSlotRecipe } from '@chakra-ui/react'
import { DsIconButton } from './DsIconButton.jsx'
import { DsLink } from './DsLink.jsx'
import { Icono } from './iconos.jsx'

const avisar = (msg) => { if (typeof console !== 'undefined') console.warn(`[DSDD] DsCarousel: ${msg}`) }
const useEfectoDeMaquetacion = typeof window !== 'undefined' ? useLayoutEffect : useEffect
// El mínimo de config.interval que fija el contrato
const INTERVALO_MINIMO = 5000
const entero = (x, si) => { const n = Number(x); return x === null || x === '' || x === undefined || !Number.isFinite(n) ? si : Math.trunc(n) }

// Iconos pause y play (SVG en línea provisional: no existen en la biblioteca del DSDD, como en DsCountdown)
const IconoPausa = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="1em" height="1em"><path d="M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" /></svg>
)
const IconoReanudar = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" width="1em" height="1em"><path d="M8 5v14l11-7z" /></svg>
)

// La curva de un cubic-bezier(x1, y1, x2, y2) de CSS: para un tiempo t de 0 a 1, cuánto del recorrido se ha hecho (como en DsTabs)
function curva(x1, y1, x2, y2) {
  const b = (a1, a2, s) => 3 * a1 * s * (1 - s) ** 2 + 3 * a2 * s * s * (1 - s) + s ** 3
  return (t) => {
    let lo = 0, hi = 1, s = t
    for (let i = 0; i < 30; i++) { const x = b(x1, x2, s); if (Math.abs(x - t) < 1e-5) break; if (x < t) lo = s; else hi = s; s = (lo + hi) / 2 }
    return b(y1, y2, s)
  }
}
// Desplaza el grupo hasta `hasta` con la duración y la curva de las variables del root, sin ajuste mientras dura; devuelve con qué pararlo
function desplazar(raiz, grupo, hasta, alTerminar) {
  const s = getComputedStyle(raiz), d = s.getPropertyValue('--dsdd-carousel-duration').trim()
  const dur = parseFloat(d) * (/ms$/.test(d) ? 1 : 1000)
  const c = ((s.getPropertyValue('--dsdd-carousel-easing').match(/\(([^)]*)\)/) || [])[1] || '').split(',').map(Number)
  const quieto = !window.requestAnimationFrame || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const desde = grupo.scrollLeft
  if (quieto || !(dur > 0) || c.length !== 4 || c.some((x) => !Number.isFinite(x)) || Math.abs(hasta - desde) < 1) {
    grupo.scrollLeft = hasta
    alTerminar()
    return () => {}
  }
  const f = curva(...c), t0 = performance.now()
  grupo.setAttribute('data-dsdd-carousel-moviendo', '')
  let marco = requestAnimationFrame(function paso(ahora) {
    const t = Math.min(1, Math.max(0, (ahora - t0) / dur))
    grupo.scrollLeft = desde + (hasta - desde) * f(t)
    if (t < 1) { marco = requestAnimationFrame(paso); return }
    grupo.removeAttribute('data-dsdd-carousel-moviendo')
    alTerminar()
  })
  return () => { cancelAnimationFrame(marco); grupo.removeAttribute('data-dsdd-carousel-moviendo') }
}

// Un estado que sigue a una consulta de medios o a la visibilidad de la pestaña
function useConsulta(leer, suscribir) {
  const [v, setV] = useState(() => (typeof window === 'undefined' ? false : leer()))
  useEffect(() => { if (typeof window === 'undefined') return undefined; const al = () => setV(leer()); al(); return suscribir(al) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return v
}

export const DsCarousel = forwardRef(function DsCarousel(props, ref) {
  const {
    title, seeAllLabel, seeAllHref = '#', variant = 'single', autoplay = false, interval = 6000, showArrows = true,
    page: pageProp, defaultPage, paused: pausedProp, defaultPaused, onPageChange, onPausedChange, onSeeAll,
    'aria-label': ariaLabel, previousLabel = 'Anterior', nextLabel = 'Siguiente', pauseLabel = 'Pausar', resumeLabel = 'Reanudar',
    'data-testid': testId, children, ...resto
  } = props
  const piezas = Children.toArray(children).filter(isValidElement)
  const n = piezas.length
  const single = variant !== 'multiple'
  const estilos = useSlotRecipe({ key: 'dsddCarousel' })({ variant: single ? 'single' : 'multiple' })
  const idTitulo = useId()
  const raizRef = useRef(null), grupoRef = useRef(null), prevRef = useRef(null), nextRef = useRef(null)

  // Las restricciones del contrato, en la consola
  const conTitulo = !!String(title ?? '').trim()
  const intervalo = Math.max(INTERVALO_MINIMO, entero(interval, 6000))
  useEffect(() => { if (!conTitulo && !String(ariaLabel ?? '').trim()) avisar('necesita nombre accesible: title o, sin título, aria-label.') }, [conTitulo, ariaLabel])
  useEffect(() => { if (!single && autoplay) avisar('multiple no avanza solo: autoplay solo funciona en single.') }, [single, autoplay])
  useEffect(() => { if (autoplay && entero(interval, 6000) < INTERVALO_MINIMO) avisar(`interval va de ${INTERVALO_MINIMO} ms en adelante: se usa ${INTERVALO_MINIMO}.`) }, [autoplay, interval])
  useEffect(() => { if (single && !showArrows) avisar('en single las flechas van siempre (la alternativa al gesto de deslizar): se pintan igual.') }, [single, showArrows])
  const conFlechas = single || !!showArrows

  // multiple: cuántas caben a la vez, medido; es lo que zag agrupa en una página
  const [porPagina, setPorPagina] = useState(1)
  useEfectoDeMaquetacion(() => {
    const g = grupoRef.current
    if (single || !g) return undefined
    const medir = () => {
      const it = g.querySelector('[data-dsdd-carousel-item]')
      if (!it) return
      const hueco = parseFloat(getComputedStyle(g).columnGap) || 0, ancho = it.getBoundingClientRect().width
      if (ancho > 0) setPorPagina(Math.max(1, Math.floor((g.clientWidth + hueco + 0.5) / (ancho + hueco))))
    }
    medir()
    if (typeof ResizeObserver === 'undefined') return undefined
    const obs = new ResizeObserver(medir)
    obs.observe(g)
    return () => obs.disconnect()
  }, [single, n])

  // bindings.page: la deseada (la de la prop o la interna) y la que zag tiene a la vista, que la alcanza al terminar de desplazarse
  const pagControlada = pageProp !== undefined && pageProp !== null
  const [paginaInt, setPaginaInt] = useState(() => Math.max(0, entero(defaultPage, 1) - 1))
  const [vista, setVista] = useState(() => Math.max(0, entero(pagControlada ? pageProp : defaultPage, 1) - 1))
  const moviendo = useRef(false)
  const api = useCarousel({
    slideCount: Math.max(1, n), slidesPerPage: single ? 1 : porPagina, slidesPerMove: 'auto', autoSize: !single, loop: single,
    spacing: 'var(--dsdd-carousel-gap)', page: vista, allowMouseDrag: false,
    onPageChange: ({ page: p }) => {
      // Un cambio que no es de la animación propia: el gesto de deslizar. La página nueva es la que ha quedado a la vista
      if (moviendo.current || p === vista) return
      setVista(p)
      pedir(p)
    },
  })
  const total = Math.max(1, single ? n : api.pageSnapPoints.length || 1)
  const deseada = Math.min(Math.max(entero(pagControlada ? pageProp : paginaInt + 1, 1) - 1, 0), total - 1)
  function pedir(p) {
    if (p === deseada) return
    if (!pagControlada) setPaginaInt(p)
    onPageChange?.(p + 1)
  }
  // Al cambiar la deseada, el grupo se desplaza hasta su punto de ajuste y zag la tiene a la vista al terminar
  useEfectoDeMaquetacion(() => {
    const g = grupoRef.current, r = raizRef.current
    if (deseada === vista) return undefined
    const destino = api.pageSnapPoints[deseada]
    if (!g || !r || destino === undefined) { setVista(deseada); return undefined }
    moviendo.current = true
    const parar = desplazar(r, g, destino, () => { moviendo.current = false; setVista(deseada) })
    return () => { parar(); moviendo.current = false }
  }, [deseada, vista, api.pageSnapPoints.join(',')]) // eslint-disable-line react-hooks/exhaustive-deps

  // bindings.paused
  const detControlado = pausedProp !== undefined && pausedProp !== null
  const [detInt, setDetInt] = useState(() => !!defaultPaused)
  const detenido = detControlado ? !!pausedProp : detInt
  const alternarPausa = () => {
    const nuevo = !detenido
    if (!detControlado) setDetInt(nuevo)
    onPausedChange?.(nuevo)
  }

  // El avance automático, propio
  const [encima, setEncima] = useState(false)
  const [foco, setFoco] = useState(false)
  const reducir = useConsulta(() => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, (al) => { const m = window.matchMedia?.('(prefers-reduced-motion: reduce)'); m?.addEventListener('change', al); return () => m?.removeEventListener('change', al) })
  const oculta = useConsulta(() => document.visibilityState === 'hidden', (al) => { document.addEventListener('visibilitychange', al); return () => document.removeEventListener('visibilitychange', al) })
  const conAutoplay = single && !!autoplay && n > 1
  const corre = conAutoplay && !detenido && !encima && !foco && !reducir && !oculta
  useEffect(() => {
    if (!corre) return undefined
    const t = setTimeout(() => pedir((deseada + 1) % total), intervalo)
    return () => clearTimeout(t)
  }, [corre, deseada, total, intervalo]) // eslint-disable-line react-hooks/exhaustive-deps

  // Las flechas: en single dan la vuelta; en multiple, la del límite se deshabilita y el foco pasa a la otra
  const enPrimera = deseada <= 0, enUltima = deseada >= total - 1
  const ir = (paso) => {
    if (n < 2 && single) return
    let p = deseada + paso
    if (single) p = (p + total) % total
    else p = Math.min(Math.max(p, 0), total - 1)
    if (!single) {
      if (p === 0 && document.activeElement === prevRef.current) nextRef.current?.focus()
      if (p === total - 1 && document.activeElement === nextRef.current) prevRef.current?.focus()
    }
    pedir(p)
  }

  const nombre = conTitulo ? { 'aria-labelledby': idTitulo } : { 'aria-label': ariaLabel || undefined }
  return (
    <Carousel.RootProvider
      ref={(el) => { raizRef.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el }}
      value={api}
      css={estilos.root}
      aria-roledescription="carrusel"
      {...nombre}
      data-testid={testId}
      data-variant={single ? 'single' : 'multiple'}
      data-dsdd-carousel=""
      onPointerEnter={() => setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      onFocus={() => setFoco(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFoco(false) }}
      {...resto}
    >
      {(conTitulo || seeAllLabel) && (
        <chakra.div css={estilos.header} data-solo-enlace={!conTitulo ? '' : undefined} data-dsdd-carousel-header="">
          {conTitulo && <chakra.h2 id={idTitulo} css={estilos.title} data-dsdd-carousel-title="">{title}</chakra.h2>}
          {seeAllLabel && (
            <DsLink size="md" href={seeAllHref} endIcon={<Icono nombre="siguiente" />} onPress={() => onSeeAll?.()} data-dsdd-carousel-see-all="">{seeAllLabel}</DsLink>
          )}
        </chakra.div>
      )}
      <chakra.div css={estilos.viewport} data-dsdd-carousel-viewport="">
        {conFlechas && (
          <chakra.div css={estilos.arrow} data-lado="prev">
            <DsIconButton ref={prevRef} variant="elevated" size="md" aria-label={previousLabel} disabled={!single && enPrimera} aria-controls={api.getItemGroupProps().id}
              onClick={() => ir(-1)} data-dsdd-carousel-prev=""><Icono nombre="anterior" /></DsIconButton>
          </chakra.div>
        )}
        <Carousel.ItemGroup ref={grupoRef} css={estilos.group} aria-live={corre ? 'off' : 'polite'} data-dsdd-carousel-slides="">
          {piezas.map((pieza, i) => {
            const fuera = !api.isInView(i)
            return (
              <Carousel.Item key={pieza.key ?? i} index={i} css={estilos.item} aria-roledescription="diapositiva" aria-label={`${i + 1} de ${n}`}
                inert={fuera || undefined} data-dsdd-carousel-item="">
                {pieza}
              </Carousel.Item>
            )
          })}
        </Carousel.ItemGroup>
        {conFlechas && (
          <chakra.div css={estilos.arrow} data-lado="next">
            <DsIconButton ref={nextRef} variant="elevated" size="md" aria-label={nextLabel} disabled={!single && enUltima} aria-controls={api.getItemGroupProps().id}
              onClick={() => ir(1)} data-dsdd-carousel-next=""><Icono nombre="siguiente" /></DsIconButton>
          </chakra.div>
        )}
      </chakra.div>
      {single && (
        <chakra.div css={estilos.footer} data-dsdd-carousel-footer="">
          {conAutoplay && (
            <chakra.div css={estilos.pause}>
              <DsIconButton variant="tertiary-neutral" size="sm" aria-label={detenido ? resumeLabel : pauseLabel} onClick={alternarPausa}
                data-dsdd-carousel-pause="" data-detenido={detenido ? '' : undefined}>
                {detenido ? <IconoReanudar /> : <IconoPausa />}
              </DsIconButton>
            </chakra.div>
          )}
          <chakra.div css={estilos.indicators} aria-hidden="true" data-dsdd-carousel-indicators="">
            {piezas.map((_, i) => <chakra.span key={i} css={estilos.dot} data-current={i === deseada ? '' : undefined} data-dsdd-carousel-dot="" />)}
          </chakra.div>
        </chakra.div>
      )}
    </Carousel.RootProvider>
  )
})
