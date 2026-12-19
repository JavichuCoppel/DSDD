// Comprobaciones en Chrome del componente vivo «carousel» (DsCarousel, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs
// con sus utilidades. No hay hijos con historia web propia: las diapositivas son cualquier contenido (slot).
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, movimiento, ventana, MOVIL }) {
  const c = contrato('carousel'), h = 'componentes-contenedores-carousel-web--principal'
  const pi = 'carousel.page-indicator'
  const desde = (a, b) => (b || '').slice((a || '').length)
  // Versión segura de EVENTOS que no falla si v es null (StrictMode puede causar un breve desmontaje)
  const EVT = `function(v){ return v ? (v.dataset.eventos || '') : '' }`
  // Lee el índice del punto activo (0-based); -1 si v es null o no hay punto
  const DOT_IDX = `function(v){ if (!v) return -1; var cur = v.querySelector('[data-dsdd-carousel-dot][data-current]'), all = Array.from(v.querySelectorAll('[data-dsdd-carousel-dot]')); return all.indexOf(cur) }`

  // ── Función lectora base ──────────────────────────────────────────────────
  const LEER = `function(v){
    var r = v.querySelector('[data-dsdd-carousel]')
    if (!r) return null
    var prev = v.querySelector('[data-dsdd-carousel-prev]')
    var next = v.querySelector('[data-dsdd-carousel-next]')
    var pause = v.querySelector('[data-dsdd-carousel-pause]')
    var slides = v.querySelector('[data-dsdd-carousel-slides]')
    var items = Array.from(v.querySelectorAll('[data-dsdd-carousel-item]'))
    var dots = Array.from(v.querySelectorAll('[data-dsdd-carousel-dot]'))
    var currentDot = v.querySelector('[data-dsdd-carousel-dot][data-current]')
    return {
      role: r.getAttribute('role'),
      prev: !!prev,
      next: !!next,
      pause: pause ? { detenido: pause.hasAttribute('data-detenido'), label: pause.getAttribute('aria-label') } : null,
      liveRegion: slides ? slides.getAttribute('aria-live') : null,
      numItems: items.length,
      numDots: dots.length,
      currentDot: dots.indexOf(currentDot),
    }
  }`

  // ── Render inicial ────────────────────────────────────────────────────────
  const x = await medir(h, {}, '', LEER)
  comprobar('Carousel: se renderiza con role region', !!x && x.role === 'region', x && x.role)
  comprobar('Carousel: tiene flechas prev y next por defecto (single siempre tiene flechas)', !!x && x.prev && x.next, !!x)
  comprobar('Carousel: tiene 5 diapositivas (single, 5 banners)', !!x && x.numItems === 5, x && x.numItems)
  comprobar('Carousel: tiene 5 puntos indicadores en single', !!x && x.numDots === 5, x && x.numDots)
  comprobar('Carousel: punto 0 es el actual al inicio', !!x && x.currentDot === 0, x && x.currentDot)

  // ── config.variant ─────────────────────────────────────────────────────────
  // single: 5 banners con 5 puntos indicadores; multiple: 6 tarjetas sin puntos
  await porValor('carousel', h, de(c, 'config', 'variant'), {
    leer: `function(v){ return { n: v.querySelectorAll('[data-dsdd-carousel-item]').length } }`,
    esperado: (v) => v === 'single' ? { n: 5 } : { n: 6 },
  })
  // medir no puede devolver 0 (falsy) — devolvemos objeto para distinguir "0 dots" de "no cargó"
  const xMult = await medir(h, { variant: 'multiple' }, '', `function(v){ return { n: v ? v.querySelectorAll('[data-dsdd-carousel-dot]').length : -1 } }`)
  comprobar('Carousel multiple: sin puntos indicadores (0 dots)', !!xMult && xMult.n === 0, xMult && xMult.n)

  // ── config.showArrows (en multiple, donde el valor tiene efecto visual) ───
  await porBooleano('carousel', h, de(c, 'config', 'showArrows'), {
    args: { variant: 'multiple' },
    accion: `function(v){ var prev = v.querySelector('[data-dsdd-carousel-prev]'), next = v.querySelector('[data-dsdd-carousel-next]'); return !!prev && !!next }`,
  })

  // ── config.autoplay → botón de pausa visible cuando hay autoplay ──────────
  await porBooleano('carousel', h, de(c, 'config', 'autoplay'), {
    args: { interval: 60000 },
    accion: `function(v){ return !!v.querySelector('[data-dsdd-carousel-pause]') }`,
  })

  // ── Autoplay: live region y «reducir movimiento» ──────────────────────────
  const xAuto = await medir(h, { autoplay: true, interval: 60000, defaultPaused: false }, '', LEER)
  comprobar('Carousel con autoplay: live region es off (no interrumpe lector en avance)', !!xAuto && xAuto.liveRegion === 'off', xAuto && xAuto.liveRegion)
  comprobar('Carousel con autoplay: botón de pausa presente', !!xAuto && !!xAuto.pause, !!xAuto)
  comprobar('Carousel con autoplay: pauseLabel en botón («Pausar» por defecto)', !!xAuto && xAuto.pause && xAuto.pause.label === 'Pausar', xAuto && xAuto.pause && xAuto.pause.label)

  // Con «reducir movimiento»: las transiciones duran 0s y el autoplay no avanza páginas
  await movimiento('reduce')
  const transSlide = await medir(h, {}, '', `function(v){
    var item = v.querySelector('[data-dsdd-carousel-item]')
    if (!item) return null
    return getComputedStyle(item).transitionDuration
  }`)
  const todas0 = (x) => typeof x === 'string' && x.split(',').every(function(d){ return parseFloat(d) === 0 })
  comprobar('Carousel: con «reducir movimiento» transición de diapositiva dura 0s', todas0(transSlide), transSlide)
  // Con «reducir movimiento»: corre=false → aria-live='polite' (no anuncia cambios inexistentes).
  // aria-live={corre?'off':'polite'} en lugar de {conAutoplay&&!detenido?'off':'polite'} permite
  // detectar que el autoplay no corre (corre=false cuando reducir=true).
  const xAutoReducir = await medir(h, { autoplay: true, interval: 60000, defaultPaused: false }, '', `function(v){
    var slides = v.querySelector('[data-dsdd-carousel-slides]')
    return { liveRegion: slides ? slides.getAttribute('aria-live') : null }
  }`)
  await movimiento()
  comprobar('Carousel: con «reducir movimiento», live region es polite (corre=false)', !!xAutoReducir && xAutoReducir.liveRegion === 'polite', xAutoReducir && xAutoReducir.liveRegion)

  // ── bindings.paused: controlled=true (pausado) → botón muestra resumeLabel ─
  await porBinding('carousel', h, de(c, 'bindings', 'paused'), true, { args: { autoplay: true, interval: 60000, defaultPaused: false } })

  // ── Pulsar el botón de pausa emite onPausedChange ─────────────────────────
  await medir(h, { autoplay: true, interval: 60000, defaultPaused: false }, '', 'function(){ return true }')
  const eP0 = await tras('function(){}', EVT)
  await tras(`function(v){ if (!v) return; var p = v.querySelector('[data-dsdd-carousel-pause]'); if (p) p.click() }`, 'function(){ return true }')
  const eP1 = await tras('function(){}', EVT)
  comprobar('Carousel: click en pausa emite onPausedChange', desde(eP0, eP1).includes('onPausedChange'), desde(eP0, eP1))

  // ── bindings.page: controlled=3 → el carrusel va a la página 3 ────────────
  await porBinding('carousel', h, de(c, 'bindings', 'page'), 3, { args: {} })

  // ── onSeeAll ──────────────────────────────────────────────────────────────
  // eS0 se lee DESPUÉS de medir para que base y destino sean del mismo contexto de navegación
  // '#' en seeAllHref rompe la URL del args; usar URL absoluta
  await medir(h, { title: 'Novedades', seeAllLabel: 'Ver todo', seeAllHref: 'https://coppel.com' }, '', 'function(){ return true }')
  const eS0 = await tras('function(){}', EVT)
  await tras(`function(v){ if (!v) return; var l = v.querySelector('[data-dsdd-carousel-see-all]'); if (l) l.click() }`, 'function(){ return true }')
  const eS1 = await tras('function(){}', EVT)
  comprobar('Carousel: click en «Ver todo» emite onSeeAll', desde(eS0, eS1).includes('onSeeAll'), desde(eS0, eS1))

  // ── onPageChange: click en flecha next emite y cambia página ──────────────
  await medir(h, {}, '', 'function(){ return true }')
  const eB0 = await tras('function(){}', EVT)
  await tras(`function(v){ if (!v) return; var n = v.querySelector('[data-dsdd-carousel-next]'); if (n) n.click() }`, 'function(){ return true }')
  const pA = await tras('function(){}', DOT_IDX)
  const eBN = await tras('function(){}', EVT)
  comprobar('Carousel: click en siguiente avanza a página 2 (índice 1)', pA === 1, pA)
  comprobar('Carousel: click en siguiente emite onPageChange', desde(eB0, eBN).includes('onPageChange'), desde(eB0, eBN))

  // ── Flechas en multiple: se deshabilitan en límites (loop está desactivado) ─
  const xMFirst = await medir(h, { variant: 'multiple', defaultPage: 1 }, '', `function(v){
    var prev = v.querySelector('[data-dsdd-carousel-prev]')
    return { prevDis: !!prev && (prev.disabled || prev.getAttribute('aria-disabled') === 'true') }
  }`)
  comprobar('Carousel multiple p.1: flecha anterior deshabilitada', !!xMFirst && xMFirst.prevDis === true, xMFirst && xMFirst.prevDis)
  const xMLast = await medir(h, { variant: 'multiple', defaultPage: 999 }, '', `function(v){
    var next = v.querySelector('[data-dsdd-carousel-next]')
    return { nextDis: !!next && (next.disabled || next.getAttribute('aria-disabled') === 'true') }
  }`)
  comprobar('Carousel multiple última página: flecha siguiente deshabilitada', !!xMLast && xMLast.nextDis === true, xMLast && xMLast.nextDis)

  // ── Accesibilidad ─────────────────────────────────────────────────────────
  // label solo funciona cuando no hay title (sin title el carrusel usa aria-label directamente)
  await porAccesible('Carousel', h, 'label', { args: { title: '' } })
  await porAccesible('Carousel', h, 'previousLabel')
  await porAccesible('Carousel', h, 'nextLabel')
  await porAccesible('Carousel', h, 'pauseLabel', { args: { autoplay: true, interval: 60000 } })
  await porAccesible('Carousel', h, 'resumeLabel', { args: { autoplay: true, interval: 60000, defaultPaused: true } })

  // ── Composición: flechas y pausa son DsIconButton; «Ver todo» es DsLink ───
  // seeAllHref con '#' no puede usarse en args: el '#' parte la URL y manda autoplay al hash, no al query string
  const xComp = await medir(h, { title: 'Novedades', seeAllLabel: 'Ver todo', seeAllHref: 'https://coppel.com', autoplay: true, interval: 60000 }, '', `function(v){
    var prev = v.querySelector('[data-dsdd-carousel-prev]')
    var next = v.querySelector('[data-dsdd-carousel-next]')
    var pause = v.querySelector('[data-dsdd-carousel-pause]')
    return {
      // data-dsdd-icon-button es el marcador semántico de DsIconButton; una <button> suelta no lo tiene
      prevBtn: !!prev && (prev.hasAttribute('data-dsdd-icon-button') || !!prev.closest('[data-dsdd-icon-button]') || !!prev.querySelector('[data-dsdd-icon-button]')),
      nextBtn: !!next && (next.hasAttribute('data-dsdd-icon-button') || !!next.closest('[data-dsdd-icon-button]') || !!next.querySelector('[data-dsdd-icon-button]')),
      pauseBtn: !!pause && (pause.hasAttribute('data-dsdd-icon-button') || !!pause.closest('[data-dsdd-icon-button]') || !!pause.querySelector('[data-dsdd-icon-button]')),
      seeAllLink: !!v.querySelector('[data-dsdd-carousel-see-all]'),
    }
  }`)
  comprobar('Carousel: flecha anterior es DsIconButton (button)', !!xComp && xComp.prevBtn, !!xComp)
  comprobar('Carousel: flecha siguiente es DsIconButton (button)', !!xComp && xComp.nextBtn, !!xComp)
  comprobar('Carousel: botón de pausa es DsIconButton (button)', !!xComp && xComp.pauseBtn, !!xComp)
  comprobar('Carousel: «Ver todo» se renderiza como DsLink', !!xComp && xComp.seeAllLink, !!xComp)

  // ── Tokens por valor: title color, dot unselected/selected ───────────────
  const xTok = await medir(h, { defaultPage: 1 }, '', `function(v){
    var t = v.querySelector('[data-dsdd-carousel-title]')
    var unselDot = v.querySelector('[data-dsdd-carousel-dot]:not([data-current])')
    var curDot = v.querySelector('[data-dsdd-carousel-dot][data-current]')
    return {
      titleColor: t ? getComputedStyle(t).color : null,
      dotColor: unselDot ? getComputedStyle(unselDot).backgroundColor : null,
      curDotColor: curDot ? getComputedStyle(curDot).backgroundColor : null,
    }
  }`)
  comprobar('Carousel título: color carousel.title.text.default', !!xTok && igualColor(xTok.titleColor, token('carousel.title.text.default')), xTok && xTok.titleColor)
  comprobar('Carousel dot sin seleccionar: bg carousel.page-indicator.unselected.bg.default', !!xTok && igualColor(xTok.dotColor, token(`${pi}.unselected.bg.default`)), xTok && xTok.dotColor)
  comprobar('Carousel dot seleccionado: bg carousel.page-indicator.selected.bg.default', !!xTok && igualColor(xTok.curDotColor, token(`${pi}.selected.bg.default`)), xTok && xTok.curDotColor)

  // ── Dots: sin «reducir movimiento» animan; con él no ─────────────────────
  const TRANS_DOT = `function(v){
    var dot = v.querySelector('[data-dsdd-carousel-dot][data-current]')
    if (!dot) return null
    var s = getComputedStyle(dot)
    return s.transitionProperty + ' / ' + s.transitionDuration
  }`
  const transCon = await medir(h, {}, '', TRANS_DOT)
  await movimiento('reduce')
  const transSin = await medir(h, {}, '', TRANS_DOT)
  await movimiento()
  // "none / 0.3s" → transitionProperty:none = no hay transición aunque duration > 0
  const animaDot = (x) => {
    if (typeof x !== 'string') return false
    const parts = x.split(' / ')
    if (!parts[0] || parts[0].trim() === 'none' || parts[0].trim() === 'all') {
      if (parts[0].trim() === 'none') return false
    }
    return !!(parts[1]?.split(',').some((d) => parseFloat(d) > 0))
  }
  comprobar('Carousel dot: sin reducir movimiento, tiene transición', animaDot(transCon), transCon)
  comprobar('Carousel dot: con «reducir movimiento», no tiene transición', !animaDot(transSin), transSin)

  // ── peek en móvil: en single y ancho < breakpoint.md, se ve parte de la siguiente ──
  await ventana(MOVIL)
  const xPeek = await medir(h, { variant: 'single', showArrows: false }, '', `function(v){
    var group = v.querySelector('[data-dsdd-carousel-slides]')
    if (!group) return null
    var items = Array.from(group.querySelectorAll('[data-dsdd-carousel-item]'))
    if (items.length < 2) return null
    var r0 = items[0].getBoundingClientRect(), r1 = items[1].getBoundingClientRect()
    return { item0W: r0.width, item1X: r1.left, groupW: group.getBoundingClientRect().width }
  }`)
  comprobar('Carousel single en móvil: se ve peek de la siguiente diapositiva', !!xPeek && xPeek.item0W < xPeek.groupW && xPeek.item1X < xPeek.groupW, xPeek && JSON.stringify(xPeek))
  await ventana()

  // ── Teclado: Tab desde el elemento anterior llega al botón prev ───────────
  await medir(h, {}, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const kP = await tras('function(){}', `function(v){ var ae = document.activeElement; return !!(ae && ae.hasAttribute('data-dsdd-carousel-prev')) }`)
  comprobar('Carousel teclado: Tab llega al botón anterior', kP === true, `kP=${JSON.stringify(kP)}`)

  cubre('carousel', 'config.variant', 'config.autoplay', 'config.showArrows', 'config.interval', 'bindings.page', 'bindings.paused', 'events.onPageChange', 'events.onPausedChange', 'events.onSeeAll')
}
