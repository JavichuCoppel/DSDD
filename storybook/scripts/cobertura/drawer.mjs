// Comprobaciones en Chrome del componente vivo «drawer» (DsDrawer, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades. La capa va en un Portal junto al componente (hereda el tema), pero todo se lee en `document`. Las dos formas se miden a
// los dos anchos de ventana: el de la cobertura (escritorio, panel lateral) y MOVIL (hoja inferior), y siempre se vuelve al primero.
// El arrastre, con eventos de puntero despachados en la página con su ritmo (setTimeout), como en cobertura/tooltip.mjs.
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, letra, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla, ventana, MOVIL, avisos }) {
  const c = contrato('drawer'), h = 'componentes-contenedores-drawer-web--principal'
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  const ABIERTO = { open: true }
  const cerca = (a, b, m = 0.6) => Math.abs(a - b) <= m
  const sombra = (t) => { const m = String(t).match(/^(.*?)\s*(rgba?\([^)]*\)|#[0-9a-fA-F]+)$/); return m ? `${m[2]} ${m[1]}` : String(t) }

  const LEER = `function(v){
    var c = document.querySelector('[data-dsdd-drawer]'), ve = document.querySelector('[data-dsdd-drawer-velo]'), a = document.activeElement;
    var caja = function(e){ if (!e) return null; var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } };
    var visible = function(e){ return !!e && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' };
    if (!c) return { existe: false, foco: a && a.hasAttribute('data-dsdd-disparador') ? 'disparador' : a && a.tagName, eventos: v.dataset.eventos || '' };
    var s = getComputedStyle(c), t = c.querySelector('h2'), b = c.querySelector('[data-dsdd-drawer-cerrar]'), as = c.querySelector('[data-dsdd-drawer-asa]'),
      cu = c.querySelector('[data-dsdd-drawer-cuerpo]'), pie = c.querySelector('[data-dsdd-drawer-acciones]');
    return { existe: true, abierto: c.getAttribute('data-state') === 'open' && !c.hidden && visible(c), rol: c.getAttribute('role'), modal: c.getAttribute('aria-modal'),
      nombre: c.getAttribute('aria-label'), etiqueta: (document.getElementById(c.getAttribute('aria-labelledby') || '') || {}).textContent || null,
      bg: s.backgroundColor, borde: s.borderTopColor, bordeAncho: s.borderTopWidth, sombra: s.boxShadow,
      radios: [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius],
      relleno: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft],
      caja: caja(c), velo: visible(ve) ? caja(ve) : null, veloBg: ve ? getComputedStyle(ve).backgroundColor : null,
      zVelo: ve ? getComputedStyle(ve).zIndex : null, zPanel: getComputedStyle(c.parentElement).zIndex,
      asa: visible(as) ? { caja: caja(as), bg: getComputedStyle(as).backgroundColor, radio: getComputedStyle(as).borderTopLeftRadius, oculta: as.getAttribute('aria-hidden') } : null,
      titulo: t ? { texto: t.textContent, letra: getComputedStyle(t).fontSize, color: getComputedStyle(t).color, caja: caja(t) } : null,
      cerrar: b ? { clase: b.className, alto: getComputedStyle(b).height, ancho: getComputedStyle(b).width, color: getComputedStyle(b).color, fondo: getComputedStyle(b).backgroundColor, trazo: b.querySelector('path').getAttribute('d'), caja: caja(b) } : null,
      cuerpo: cu ? { caja: caja(cu), desborda: cu.scrollHeight > cu.clientHeight + 1, overflow: getComputedStyle(cu).overflowY } : null,
      pie: pie ? { caja: caja(pie), dir: getComputedStyle(pie).flexDirection } : null,
      botones: pie ? [].map.call(pie.children, function(x){ return { texto: x.textContent, caja: caja(x) } }) : [],
      foco: a === document.body ? 'body' : a && a.hasAttribute('data-dsdd-disparador') ? 'disparador' : a && (a.getAttribute('data-dsdd-drawer-accion') || (a.hasAttribute('data-dsdd-drawer-cerrar') ? 'cerrar' : a.tagName)),
      dentro: c.contains(a), detrasOculto: document.querySelector('[data-dsdd-antes]').closest('[aria-hidden=true]') !== null,
      vw: innerWidth, vh: innerHeight, eventos: v.dataset.eventos || '' } }`
  const leer = () => `function(v){ return (${LEER})(v) }`
  const asentado = async (args, tema = '') => ((await medir(h, args, tema, 'function(){ return true }')) ? tras('function(){}', leer()) : null)
  const conTab = async (args = {}) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
  }
  // Arrastra la zona del asa y la cabecera `dy` px hacia abajo en `n` movimientos separados `ms` y suelta; apunta en la página el
  // desplazamiento que tenía el panel justo antes de soltar
  const ARRASTRAR = (dy, n, ms) => `function(){ window.__dsddArrastre = null; var z = document.querySelector('[data-dsdd-drawer-zona]'), r = z.getBoundingClientRect(), x = r.left + 40, y = r.top + 6;
    var ev = function(t, yy){ return new PointerEvent(t, { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 7, isPrimary: true, button: 0, buttons: t === 'pointerup' ? 0 : 1, clientX: x, clientY: yy }) };
    z.dispatchEvent(ev('pointerdown', y)); var i = 0;
    var paso = function(){ i++; z.dispatchEvent(ev('pointermove', y + ${dy} * i / ${n})); if (i < ${n}) { setTimeout(paso, ${ms}); return }
      var p = document.querySelector('[data-dsdd-drawer]'); window.__dsddArrastre = { desplazado: new DOMMatrix(getComputedStyle(p).transform).m42, alto: p.offsetHeight };
      z.dispatchEvent(ev('pointerup', y + ${dy})) };
    setTimeout(paso, ${ms}) }`
  const arrastrar = async (dy, n, ms) => {
    await tras(ARRASTRAR(dy, n, ms), 'function(){ return true }')
    await espera(n * ms + 500)
    const r = await tras('function(){}', `function(v){ return { a: window.__dsddArrastre, l: (${LEER})(v) } }`)
    return r && { ...r.l, arrastre: r.a }
  }

  // ── Colores en Coppel Light y Coppel Dark: el tema llega a la capa (panel, borde, velo, título y asa) ──────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema ? ` [${tema}]` : ''
    try {
      await ventana(MOVIL)
      const r = await asentado(ABIERTO, tema)
      comprobar(`Drawer${t}: panel con drawer.bg y borde drawer.border`, !!r && igualColor(r.bg, token('drawer.bg.default', tema)) && igualColor(r.borde, token('drawer.border.default', tema)), r && `${r.bg} ${r.borde}`)
      comprobar(`Drawer${t}: velo con drawer.scrim.bg`, !!r && igualColor(r.veloBg, token('drawer.scrim.bg.default', tema)), r && r.veloBg)
      comprobar(`Drawer${t}: título con drawer.title.text`, !!r && !!r.titulo && igualColor(r.titulo.color, token('drawer.title.text.default', tema)), r && r.titulo && r.titulo.color)
      comprobar(`Drawer${t}: asa con drawer.handle.bg`, !!r && !!r.asa && igualColor(r.asa.bg, token('drawer.handle.bg.default', tema)), r && JSON.stringify(r.asa))
    } finally { await ventana() }
  }

  // ── Panel lateral (ventana ancha, desde breakpoint.md) ────────────────────────────────────────────────────────────────────────────
  const R = token('drawer.radius')
  const lado = await asentado(ABIERTO)
  comprobar('Drawer (ventana ancha): panel lateral de drawer.width, pegado al borde derecho y a todo el alto', !!lado && !!lado.caja && cerca(lado.caja.w, token('drawer.width')) && cerca(lado.caja.r, lado.vw) && cerca(lado.caja.t, 0) && cerca(lado.caja.h, lado.vh), lado && JSON.stringify(lado.caja))
  comprobar('Drawer (panel lateral): drawer.radius solo en las esquinas de la izquierda', !!lado && lado.radios.join(' ') === [px(R), '0px', '0px', px(R)].join(' '), lado && lado.radios.join(' '))
  comprobar('Drawer (panel lateral): drawer.side.padding en los cuatro lados', !!lado && lado.relleno.every((x) => x === px(token('drawer.side.padding'))), lado && lado.relleno.join(' '))
  comprobar('Drawer (panel lateral): sin asa', !!lado && lado.asa === null, lado && JSON.stringify(lado.asa))
  comprobar('Drawer: borde de drawer.border-width y sombra drawer.shadow', !!lado && lado.bordeAncho === px(token('drawer.border-width')) && lado.sombra === sombra(token('drawer.shadow')), lado && `${lado.bordeAncho} ${lado.sombra}`)
  comprobar('Drawer: el velo cubre toda la ventana; velo en drawer.scrim.layer y panel en drawer.layer', !!lado && !!lado.velo && lado.velo.l === 0 && lado.velo.t === 0 && lado.velo.w === lado.vw && lado.velo.h === lado.vh && lado.zVelo === String(token('drawer.scrim.layer')) && lado.zPanel === String(token('drawer.layer')), lado && JSON.stringify([lado.velo, lado.zVelo, lado.zPanel]))
  comprobar('Drawer: el título con drawer.title.typography, de nivel 2', !!lado && !!lado.titulo && lado.titulo.letra === letra('drawer.title.typography').escritorio, lado && lado.titulo && lado.titulo.letra)
  const bs = lado && lado.botones
  comprobar('Drawer (panel lateral): acciones apiladas a todo el ancho, con la primera («Ver 24 resultados») arriba', !!bs && bs.length === 2 && lado.pie.dir === 'column' && bs[0].texto === 'Ver 24 resultados' && bs[0].caja.b <= bs[1].caja.t && cerca(bs[0].caja.w, lado.pie.caja.w), bs && JSON.stringify(bs))
  comprobar('Drawer (panel lateral): las acciones, al pie del panel', !!lado && !!lado.pie && cerca(lado.pie.caja.b, lado.caja.b - token('drawer.side.padding') - token('drawer.border-width')), lado && lado.pie && JSON.stringify(lado.pie.caja))
  // Control: a ventana ancha sin asa (dismissible=false), side.padding en los cuatro lados (without-handle no afecta el panel lateral)
  const ladoSinAsa = await asentado({ ...ABIERTO, dismissible: false })
  comprobar('Drawer (panel lateral, dismissible=false): drawer.side.padding en los cuatro lados (without-handle no aplica aquí)', !!ladoSinAsa && ladoSinAsa.relleno.every((x) => x === px(token('drawer.side.padding'))), ladoSinAsa && ladoSinAsa.relleno.join(' '))

  // ── Hoja inferior (ventana de teléfono, por debajo de breakpoint.md); y al cruzar el punto de corte, el mismo nodo ─────────────────
  try {
    await medir(h, ABIERTO, '', 'function(){ return true }')
    await tras(`function(){ window.__dsddPanel = document.querySelector('[data-dsdd-drawer]'); window.__dsddPanel.__marca = 'antes' }`, 'function(){ return true }')
    await ventana(MOVIL)
    await espera(300)
    const m = await tras('function(){}', leer())
    const mismo = await tras('function(){}', `function(){ var p = document.querySelector('[data-dsdd-drawer]'); return p === window.__dsddPanel && p.__marca === 'antes' }`)
    comprobar('Drawer: al cruzar breakpoint.md con el panel abierto, cambia de forma sin cerrarse ni volver a montar el panel', mismo === true && !!m && m.abierto === true && cerca(m.caja.b, m.vh), `${mismo} ${m && JSON.stringify(m.caja)}`)
    comprobar('Drawer (teléfono): hoja inferior a todo el ancho y pegada abajo', !!m && !!m.caja && cerca(m.caja.l, 0) && cerca(m.caja.w, m.vw) && cerca(m.caja.b, m.vh), m && JSON.stringify(m.caja))
    comprobar('Drawer (hoja inferior): drawer.radius solo en las esquinas de arriba', !!m && m.radios.join(' ') === [px(R), px(R), '0px', '0px'].join(' '), m && m.radios.join(' '))
    // Con asa (dismissible=true): padding-top normal; sin asa (dismissible=false): padding-top-without-handle (contrato 0.2.0)
    comprobar('Drawer (hoja inferior con asa): drawer.bottom.padding-top, -horizontal y -bottom', !!m && m.relleno.join(' ') === [token('drawer.bottom.padding-top'), token('drawer.bottom.padding-horizontal'), token('drawer.bottom.padding-bottom'), token('drawer.bottom.padding-horizontal')].map(px).join(' '), m && m.relleno.join(' '))
    const sinAsa = await asentado({ ...ABIERTO, dismissible: false })
    comprobar('Drawer (hoja inferior sin asa, dismissible=false): drawer.bottom.padding-top-without-handle arriba', !!sinAsa && sinAsa.relleno[0] === px(token('drawer.bottom.padding-top-without-handle')), sinAsa && sinAsa.relleno.join(' '))
    const as = m && m.asa
    comprobar('Drawer (hoja inferior): el asa, centrada arriba, de drawer.handle.width × height y drawer.handle.radius, sin anunciarse', !!as && cerca(as.caja.w, token('drawer.handle.width')) && cerca(as.caja.h, token('drawer.handle.height')) && cerca((as.caja.l + as.caja.r) / 2, (m.caja.l + m.caja.r) / 2) && as.radio === px(token('drawer.handle.radius')) && as.oculta === 'true' && cerca(as.caja.b + token('drawer.handle-gap'), m.titulo.caja.t, 12), as && JSON.stringify(as))
    comprobar('Drawer (hoja inferior): el título con el tamaño de móvil de drawer.title.typography', !!m && !!m.titulo && m.titulo.letra === letra('drawer.title.typography').movil, m && m.titulo && m.titulo.letra)
    // Ancho de la hoja: hasta drawer.width y centrada (una ventana algo menor que breakpoint.md)
    await ventana(token('breakpoint.md') - 1)
    const casi = await asentado(ABIERTO)
    comprobar('Drawer (hoja inferior, ventana ancha bajo breakpoint.md): mide drawer.width y va centrada', !!casi && !!casi.caja && cerca(casi.caja.w, token('drawer.width')) && cerca(casi.caja.l, casi.vw - casi.caja.r) && cerca(casi.caja.b, casi.vh), casi && JSON.stringify(casi.caja))
    await ventana(MOVIL)
    // Contenido largo: el alto crece hasta dejar drawer.margin libre arriba; solo se desplaza el cuerpo
    const lg = await asentado({ ...ABIERTO, contenido: 'largo' })
    comprobar('Drawer (hoja inferior) con contenido largo: deja drawer.margin libre arriba y solo se desplaza el cuerpo', !!lg && !!lg.cuerpo && cerca(lg.caja.t, token('drawer.margin')) && lg.cuerpo.desborda === true && lg.cuerpo.overflow === 'auto' && lg.pie.caja.b <= lg.caja.b && lg.titulo.caja.t >= lg.caja.t, lg && JSON.stringify({ caja: lg.caja, cu: lg.cuerpo }))

    // ── El arrastre de la hoja inferior ──────────────────────────────────────────────────────────────────────────────────────────
    await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
    const lento = await arrastrar(60, 6, 100)
    comprobar('Drawer (hoja): la hoja sigue al puntero hacia abajo mientras se arrastra', !!lento && !!lento.arrastre && cerca(lento.arrastre.desplazado, 60, 1), lento && JSON.stringify(lento.arrastre))
    comprobar('Drawer (hoja): un arrastre corto y lento vuelve a su sitio, sin cerrar ni emitir onClose', !!lento && lento.abierto === true && cerca(lento.caja.b, lento.vh) && !lento.eventos.includes('onClose'), lento && `${lento.abierto} ${lento.eventos} ${JSON.stringify(lento.caja)}`)
    const arriba = await arrastrar(-60, 6, 100)
    comprobar('Drawer (hoja): hacia arriba no crece ni se mueve', !!arriba && !!arriba.arrastre && arriba.arrastre.desplazado === 0 && arriba.abierto === true, arriba && JSON.stringify(arriba.arrastre))
    // Gesto rápido: el mismo recorrido en dos movimientos seguidos cierra (por encima del umbral de velocidad de DsDrawer); y uno algo
    // más lento que ese umbral, no (fijan el umbral por los dos lados)
    const casiRapido = await arrastrar(60, 2, 150)
    comprobar('Drawer (hoja): un gesto por debajo del umbral de velocidad no cierra', !!casiRapido && casiRapido.abierto === true && !casiRapido.eventos.includes('onClose'), casiRapido && casiRapido.eventos)
    const rapido = await arrastrar(60, 2, 30)
    comprobar('Drawer (hoja): un gesto rápido hacia abajo la cierra y emite onClose', !!rapido && rapido.abierto === false && rapido.eventos.includes('onClose'), rapido && `${rapido.abierto} ${rapido.eventos}`)
    // Pasada la mitad del alto, despacio, también cierra
    await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
    const alto0 = await tras('function(){}', `function(){ return document.querySelector('[data-dsdd-drawer]').offsetHeight }`)
    const mitad = await arrastrar(Math.round(alto0 * 0.6), 12, 100)
    comprobar('Drawer (hoja): arrastrada más de la mitad de su alto, se cierra y emite onClose', !!mitad && mitad.abierto === false && mitad.eventos.includes('onClose'), mitad && `${alto0} ${mitad.abierto} ${mitad.eventos}`)
    // Controlado: el arrastre emite onClose y la hoja sigue abierta y en su sitio
    await medir(h, ABIERTO, '', 'function(){ return true }')
    const ctl = await arrastrar(60, 2, 30)
    comprobar('Drawer (hoja) controlado: el arrastre emite onClose y sigue abierta en su sitio', !!ctl && ctl.abierto === true && ctl.eventos.includes('onClose') && cerca(ctl.caja.b, ctl.vh), ctl && `${ctl.abierto} ${ctl.eventos}`)
    // Sin dismissible: ni asa ni arrastre
    await medir(h, { defaultOpen: true, dismissible: false }, '', 'function(){ return true }')
    const fijo = await tras('function(){}', leer())
    comprobar('Drawer (hoja) dismissible=false: sin asa', !!fijo && fijo.asa === null, fijo && JSON.stringify(fijo.asa))
    const fijoR = await arrastrar(60, 2, 30)
    comprobar('Drawer (hoja) dismissible=false: el arrastre no la mueve ni la cierra', !!fijoR && !!fijoR.arrastre && fijoR.arrastre.desplazado === 0 && fijoR.abierto === true && !fijoR.eventos.includes('onClose'), fijoR && JSON.stringify([fijoR.arrastre, fijoR.eventos]))
  } finally { await ventana() }
  // En el panel lateral no se arrastra
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  const ladoR = await arrastrar(400, 2, 30)
  comprobar('Drawer (panel lateral): no se arrastra (ni se mueve ni se cierra)', !!ladoR && !!ladoR.arrastre && ladoR.arrastre.desplazado === 0 && ladoR.abierto === true && !ladoR.eventos.includes('onClose'), ladoR && JSON.stringify([ladoR.arrastre, ladoR.eventos]))

  // ── Composición (regla 31): cerrar ES el DsIconButton tertiary-neutral md, con el icono close ───────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const x = await asentado(ABIERTO, tema), b = x && x.cerrar, t = tema ? ` [${tema}]` : ''
    comprobar(`Drawer${t}: cerrar es el DsIconButton tertiary-neutral md, con el icono close`,
      !!b && /\bdsdd-icon-button\b/.test(b.clase) && b.alto === px(token('icon-button.size.md.height')) && b.ancho === px(token('icon-button.size.md.height')) && igualColor(b.color, token('icon-button.tertiary-neutral.icon.default', tema)) && igualColor(b.fondo, token('icon-button.tertiary-neutral.bg.default', tema)) && b.trazo === TRAZOS.borrar.d,
      b && `${b.clase} ${b.alto} ${b.color} ${b.fondo}`)
  }

  // ── Accesibilidad: rol, aria-modal, nombre; lo de detrás, oculto ──────────────────────────────────────────────────────────────
  comprobar('Drawer: role=dialog, aria-modal=true y su nombre es el título', !!lado && lado.rol === 'dialog' && lado.modal === 'true' && lado.etiqueta === 'Filtrar', lado && `${lado.rol} ${lado.modal} ${lado.etiqueta}`)
  comprobar('Drawer abierto: lo de detrás queda fuera del árbol de accesibilidad', !!lado && lado.detrasOculto === true, lado && String(lado.detrasOculto))
  const sinT = await asentado({ ...ABIERTO, title: '', 'aria-label': 'Filtros del listado' })
  comprobar('Drawer sin título: el nombre es aria-label y no hay h2', !!sinT && sinT.abierto === true && sinT.nombre === 'Filtros del listado' && sinT.titulo === null, sinT && `${sinT.nombre} ${JSON.stringify(sinT.titulo)}`)
  const antes = avisos.length
  const vacio = await asentado({ ...ABIERTO, title: '', contenido: 'ninguno' })
  comprobar('Drawer con título vacío y sin contenido (límite): se pinta abierto, sin h2', !!vacio && vacio.abierto === true && vacio.titulo === null, vacio && JSON.stringify([vacio.abierto, vacio.titulo]))
  comprobar('Drawer abierto sin title ni aria-label: la consola avisa de la restricción del contrato', avisos.slice(antes).some((x) => /DsDrawer: abierto sin title ni aria-label/.test(x)), avisos.slice(antes).join(' | ').slice(0, 120))

  // ── Teclado real: Enter abre; el foco va al título, queda atrapado y vuelve al cerrar con Escape ────────────────────────────────
  await conTab()
  const abre = await tras('function(){}', leer())
  comprobar('Drawer: Tab llega al disparador', !!abre && abre.foco === 'disparador', abre && abre.foco)
  await tecla('Enter', 'Enter', '\r')
  await espera(400)
  const dentro = await tras('function(){}', leer())
  comprobar('Drawer: Enter en el disparador lo abre y el foco va al título', !!dentro && dentro.abierto === true && dentro.dentro === true && dentro.foco === 'H2', dentro && `${dentro.abierto} ${dentro.foco}`)
  // Desde el título: cerrar, las cuatro casillas, las dos acciones y vuelta a cerrar (el título no está en el orden de Tab)
  const recorrido = []
  for (let i = 0; i < 8; i++) {
    await tecla('Tab', 'Tab', '')
    const x = await tras('function(){}', leer())
    recorrido.push(x && (x.dentro ? x.foco : 'FUERA:' + x.foco))
  }
  comprobar('Drawer: el foco queda atrapado; Tab desde la última acción vuelve a cerrar', recorrido.join(' ') === 'cerrar INPUT INPUT INPUT INPUT ver limpiar cerrar', recorrido.join(' '))
  await tecla('Escape', 'Escape', '')
  await espera(500)
  const fuera = await tras('function(){}', leer())
  comprobar('Drawer: Escape lo cierra, emite onClose y el foco vuelve al disparador', !!fuera && fuera.abierto === false && fuera.eventos.includes('onClose') && fuera.foco === 'disparador', fuera && `${fuera.abierto} ${fuera.eventos} ${fuera.foco}`)
  comprobar('Drawer cerrado: lo de detrás vuelve al árbol de accesibilidad', !!fuera && fuera.detrasOculto === false, fuera && String(fuera.detrasOculto))
  // Una acción lo cierra sin onClose; el foco vuelve
  await conTab()
  await tecla('Enter', 'Enter', '\r')
  await espera(400)
  await tras(`function(){ var x = document.querySelector('[data-dsdd-drawer-accion=ver]'); if (x) x.focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  await espera(500)
  const acc = await tras('function(){}', leer())
  comprobar('Drawer: una acción lo cierra sin emitir onClose, y el foco vuelve al disparador', !!acc && acc.abierto === false && !acc.eventos.includes('onClose') && acc.foco === 'disparador', acc && `${acc.abierto} ${acc.eventos} ${acc.foco}`)
  // Sin título: el foco va al primer control del contenido
  const sinTF = await asentado({ ...ABIERTO, title: '', 'aria-label': 'Filtros' })
  comprobar('Drawer sin título: el foco va al primer control del contenido', !!sinTF && sinTF.dentro === true && sinTF.foco === 'INPUT', sinTF && sinTF.foco)

  // ── Velo, cerrar y dismissible ───────────────────────────────────────────────────────────────────────────────────────────────
  const PULSAR_VELO = `function(){ var t = document.elementFromPoint(8, 8), o = { bubbles: true, cancelable: true, composed: true, pointerType: 'mouse', pointerId: 1, isPrimary: true, button: 0, buttons: 1, clientX: 8, clientY: 8 };
    t.dispatchEvent(new PointerEvent('pointerdown', o)); t.dispatchEvent(new PointerEvent('pointerup', Object.assign({}, o, { buttons: 0 }))); t.dispatchEvent(new MouseEvent('click', o)) }`
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  await tras(PULSAR_VELO, 'function(){ return true }')
  await espera(500)
  const velo = await tras('function(){}', leer())
  comprobar('Drawer: pulsar el velo lo cierra y emite onClose', !!velo && velo.abierto === false && velo.eventos.includes('onClose'), velo && `${velo.abierto} ${velo.eventos}`)
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  await tras(`function(){ var x = document.querySelector('[data-dsdd-drawer-cerrar]'); if (x) x.click() }`, 'function(){ return true }')
  await espera(500)
  const cer = await tras('function(){}', leer())
  comprobar('Drawer sin controlar: cerrar lo cierra él solo y emite onClose', !!cer && cer.abierto === false && cer.eventos.includes('onClose'), cer && `${cer.abierto} ${cer.eventos}`)
  await medir(h, { defaultOpen: true, dismissible: false }, '', 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  await tras(PULSAR_VELO, 'function(){ return true }')
  await espera(400)
  const fijo2 = await tras('function(){}', leer())
  comprobar('Drawer dismissible=false: sin cerrar, y ni Escape ni el velo lo cierran', !!fijo2 && fijo2.abierto === true && fijo2.cerrar === null && !fijo2.eventos.includes('onClose'), fijo2 && `${fijo2.abierto} ${fijo2.eventos}`)
  await porBooleano('Drawer', h, de(c, 'config', 'dismissible'), { args: ABIERTO })

  // ── bindings.open controlado ─────────────────────────────────────────────────────────────────────────────────────────────────
  await medir(h, ABIERTO, '', 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  await tras(`function(){ var x = document.querySelector('[data-dsdd-drawer-cerrar]'); if (x) x.click() }`, 'function(){ return true }')
  await tras(PULSAR_VELO, 'function(){ return true }')
  await espera(300)
  const ctl2 = await tras('function(){}', leer())
  comprobar('Drawer controlado: Escape, cerrar y el velo emiten onClose y sigue abierto mientras open sea true', !!ctl2 && ctl2.abierto === true && (ctl2.eventos.match(/onClose/g) || []).length === 3, ctl2 && `${ctl2.abierto} ${ctl2.eventos}`)
  await porBinding('Drawer', h, de(c, 'bindings', 'open'), true)

  // ── Entrada y salida desde su borde; con «reducir movimiento», no anima ────────────────────────────────────────────────────────
  const ANIMA = `function(v){ var b = document.querySelector('[data-dsdd-drawer]'); if (!b) return null; var s = getComputedStyle(b);
    var conDur = function(d){ return d.split(',').some(function(x){ return parseFloat(x) > 0 }) };
    return ((s.transitionProperty !== 'none' && conDur(s.transitionDuration)) || (s.animationName !== 'none' && conDur(s.animationDuration))) + ' · ' + s.transitionProperty + ' ' + s.transitionDuration + ' · ' + s.animationName }`
  const conMov = await medir(h, ABIERTO, '', ANIMA)
  comprobar('Drawer: el panel entra y sale con desplazamiento de drawer.transition-duration (anima)', typeof conMov === 'string' && conMov.startsWith('true') && /transform/.test(conMov) && conMov.includes(`${token('drawer.transition-duration') / 1000}s`), conMov)
  // Sale hacia su borde: poco después de Escape, el panel lateral sigue a la vista y desplazado hacia la derecha
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  await tras(`function(){ var b = document.querySelector('[data-dsdd-drawer]'); window.__dsddSalida = null;
    new MutationObserver(function(_, o){ if (b.getAttribute('data-state') !== 'closed') return; o.disconnect();
      setTimeout(function(){ var s = getComputedStyle(b); window.__dsddSalida = { disp: s.display, x: new DOMMatrix(s.transform).m41, y: new DOMMatrix(s.transform).m42 } }, ${token('drawer.transition-duration') / 3}) }).observe(b, { attributes: true }) }`, 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  const saliendo = await tras('function(){}', 'function(){ return window.__dsddSalida }')
  comprobar('Drawer (panel lateral): al cerrarse sale hacia la derecha con la transición', !!saliendo && saliendo.disp !== 'none' && saliendo.x > 0 && saliendo.y === 0, saliendo && JSON.stringify(saliendo))
  try {
    await movimiento('reduce')
    const sinMov = await medir(h, ABIERTO, '', ANIMA)
    comprobar('Drawer con «reducir movimiento»: no anima (aparece y desaparece sin desplazarse)', typeof sinMov === 'string' && sinMov.startsWith('false'), sinMov)
  } finally { await movimiento() }

  // ── componentId y accesibilidad, con el panel abierto ───────────────────────────────────────────────────────────────────────
  await porAccesible('Drawer', h, 'componentId', { args: ABIERTO })
  await porAccesible('Drawer', h, 'label', { args: { ...ABIERTO, title: '' } })
  await porAccesible('Drawer', h, 'closeLabel', { args: ABIERTO })

  cubre('drawer', 'events.onClose')
}
