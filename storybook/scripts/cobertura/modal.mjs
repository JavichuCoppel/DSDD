// Comprobaciones en Chrome del componente vivo «modal» (DsModal, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades. La capa va en un Portal junto al componente (hereda el tema), pero todo se lee en `document`, como lo vería un producto.
// La historia nace cerrada y la abre un DsButton (el disparador); con `open` en la URL queda controlada y no lo cambia; con
// `defaultOpen`, sin controlar. El teclado, con teclas de Chrome (tecla): Shift+Tab no se puede pulsar con esa utilidad.
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, letra, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla, ventana, MOVIL, avisos }) {
  const c = contrato('modal'), h = 'componentes-contenedores-modal-web--principal'
  const variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const ICONO = { info: 'info', success: 'checkmark', warning: 'aviso', error: 'error' }
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  const ABIERTO = { open: true }

  // Lo que se lee: la caja, el velo, la posición, sus partes y el foco
  const LEER = `function(v){
    var c = document.querySelector('[data-dsdd-modal]'), ve = document.querySelector('[data-dsdd-modal-velo]'), a = document.activeElement;
    var caja = function(e){ if (!e) return null; var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } };
    var visible = function(e){ return !!e && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' };
    if (!c) return { existe: false, foco: a && a.hasAttribute('data-dsdd-disparador') ? 'disparador' : a && a.tagName, eventos: v.dataset.eventos || '' };
    var s = getComputedStyle(c), ic = c.querySelector('[data-dsdd-modal-icono] svg'), t = c.querySelector('h2'), d = c.querySelector('[data-part=description]'),
      b = c.querySelector('[data-dsdd-modal-cerrar]'), cu = c.querySelector('[data-dsdd-modal-cuerpo]'), pie = c.querySelector('[data-dsdd-modal-acciones]');
    var botones = pie ? [].map.call(pie.children, function(x){ return { texto: x.textContent, caja: caja(x) } }) : [];
    return { existe: true, abierto: c.getAttribute('data-state') === 'open' && !c.hidden && visible(c), rol: c.getAttribute('role'), modal: c.getAttribute('aria-modal'),
      nombre: c.getAttribute('aria-label'), etiqueta: (document.getElementById(c.getAttribute('aria-labelledby') || '') || {}).textContent || null,
      describe: (document.getElementById(c.getAttribute('aria-describedby') || '') || {}).textContent || null,
      bg: s.backgroundColor, borde: s.borderTopColor, bordeAncho: s.borderTopWidth, radio: s.borderTopLeftRadius, relleno: s.paddingTop, sombra: s.boxShadow, maxAncho: s.maxWidth,
      caja: caja(c), velo: visible(ve) ? caja(ve) : null, veloBg: ve ? getComputedStyle(ve).backgroundColor : null,
      zVelo: ve ? getComputedStyle(ve).zIndex : null, zCaja: getComputedStyle(c.parentElement).zIndex,
      icono: ic ? getComputedStyle(ic).color : null, iconoLado: ic ? getComputedStyle(ic).width : null, trazo: ic ? ic.querySelector('path').getAttribute('d') : null,
      titulo: t ? { texto: t.textContent, letra: getComputedStyle(t).fontSize, color: getComputedStyle(t).color } : null,
      desc: d ? { color: getComputedStyle(d).color, letra: getComputedStyle(d).fontSize } : null,
      descColor: d ? getComputedStyle(d).color : null,
      // color del div cuerpo verificando que tiene regla propia (no herencia): anulamos temporalmente el color del padre
      cuerpColor: cu ? (function(){ var p = cu.parentElement, ant = p.style.color; p.style.color = 'rgb(1, 2, 3)'; var c = getComputedStyle(cu).color; p.style.color = ant; return c })() : null,
      cerrar: b ? { nombre: b.getAttribute('aria-label'), clase: b.className, alto: getComputedStyle(b).height, ancho: getComputedStyle(b).width, color: getComputedStyle(b).color, fondo: getComputedStyle(b).backgroundColor, trazo: b.querySelector('path').getAttribute('d'), caja: caja(b) } : null,
      cuerpo: cu ? { caja: caja(cu), desborda: cu.scrollHeight > cu.clientHeight + 1, overflow: getComputedStyle(cu).overflowY } : null,
      pie: pie ? { caja: caja(pie), dir: getComputedStyle(pie).flexDirection } : null, botones: botones,
      foco: a === document.body ? 'body' : a && a.hasAttribute('data-dsdd-disparador') ? 'disparador' : a && (a.getAttribute('data-dsdd-modal-accion') || (a.hasAttribute('data-dsdd-modal-cerrar') ? 'cerrar' : a.tagName)),
      dentro: c.contains(a), detrasOculto: (document.querySelector('[data-dsdd-antes]') || {}).getAttribute && document.querySelector('[data-dsdd-antes]').closest('[aria-hidden=true]') !== null,
      vw: innerWidth, vh: innerHeight, eventos: v.dataset.eventos || '' } }`
  const leer = () => `function(v){ return (${LEER})(v) }`
  const conTab = async (args = {}) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
  }
  // Abre la historia y lee cuando la entrada ha terminado (tras espera más que modal.transition-duration): las cajas ya no se mueven
  const asentado = async (args, tema = '') => ((await medir(h, args, tema, 'function(){ return true }')) ? tras('function(){}', leer()) : null)
  const cerca = (a, b, m = 0.6) => Math.abs(a - b) <= m
  // Una sombra del token («0px 16px 32px 0px rgba(…)») como la escribe getComputedStyle: el color delante
  const sombra = (t) => { const m = String(t).match(/^(.*?)\s*(rgba?\([^)]*\)|#[0-9a-fA-F]+)$/); return m ? `${m[2]} ${m[1]}` : String(t) }

  // ── config.variant en Coppel Light y Coppel Dark: el tema llega a la capa (caja, borde, icono, descColor y cuerpColor) ─────────────
  // La descripción usa modal.description.text.default (fijo, no de variante); el contenido hereda modal.<variante>.text.default del cuerpo
  await porValor('Modal', h, variant, { temas: ['', 'coppel-dark'], args: { ...ABIERTO, contenido: 'largo' }, leer: leer(),
    esperado: (v, tema) => {
      const g = variant.tokenGroups[v], e = { abierto: true, bg: token(`${g}.bg.default`, tema), borde: token(`${g}.border.default`, tema), veloBg: token('modal.scrim.bg.default', tema),
        descColor: token('modal.description.text.default', tema), cuerpColor: token(`${g}.text.default`, tema) }
      if (ICONO[v]) e.icono = token(`${g}.icon.default`, tema)
      return e
    } })
  // El título y la descripción, en cada variante y tema
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const r = await medir(h, { ...ABIERTO, variant: v }, tema, leer()), t = tema ? ` [${tema}]` : ''
    // Desde 0.6.0: la descripción usa modal.description.text.default (fijo); el título, modal.title.text.default
    comprobar(`Modal ${v}${t}: título con modal.title.text y descripción con modal.description.text (fijo, no de variante)`, !!r && !!r.titulo && !!r.desc && igualColor(r.titulo.color, token('modal.title.text.default', tema)) && igualColor(r.desc.color, token('modal.description.text.default', tema)), r && JSON.stringify([r.titulo, r.desc]))
    // El icono del tipo: ninguno en default; en las demás, el de la biblioteca, de modal.icon-size y con aria-hidden
    comprobar(`Modal ${v}${t}: ${ICONO[v] ? `el icono ${ICONO[v]} de la biblioteca, de modal.icon-size` : 'sin icono'}`, !!r && (ICONO[v] ? r.trazo === TRAZOS[ICONO[v]].d && r.iconoLado === px(token('modal.icon-size')) : r.trazo === null), r && `${String(r.trazo).slice(0, 12)} ${r.iconoLado}`)
  }

  // ── config.size: el ancho máximo de la caja (y el ancho que pinta, a 900 px de ventana) ───────────────────────────────────────────
  await porValor('Modal', h, size, { args: ABIERTO, leer: leer(), esperado: (s) => ({ maxAncho: px(token(`modal.size.${s}.max-width`)) }) })
  for (const s of size.values) {
    const r = await asentado({ ...ABIERTO, size: s })
    comprobar(`Modal size=${s}: la caja mide modal.size.${s}.max-width de ancho y está centrada en la ventana`, !!r && !!r.caja && cerca(r.caja.w, token(`modal.size.${s}.max-width`)) && cerca(r.caja.l, r.vw - r.caja.r) && cerca(r.caja.t, r.vh - r.caja.b), r && JSON.stringify(r.caja))
  }

  // ── La capa: el velo cubre toda la ventana, con sus capas; la caja, con sus medidas ───────────────────────────────────────────────
  const r0 = await asentado(ABIERTO)
  comprobar('Modal: el velo cubre toda la ventana (ningún antepasado encierra el position: fixed)', !!r0 && !!r0.velo && r0.velo.l === 0 && r0.velo.t === 0 && r0.velo.w === r0.vw && r0.velo.h === r0.vh, r0 && JSON.stringify(r0.velo))
  comprobar('Modal: el velo en la capa modal.scrim.layer y la caja en modal.layer', !!r0 && r0.zVelo === String(token('modal.scrim.layer')) && r0.zCaja === String(token('modal.layer')), r0 && `${r0.zVelo} ${r0.zCaja}`)
  comprobar('Modal: borde, radio, relleno y sombra de modal.border-width, modal.radius, modal.padding y modal.shadow', !!r0 && r0.bordeAncho === px(token('modal.border-width')) && r0.radio === px(token('modal.radius')) && r0.relleno === px(token('modal.padding')) && r0.sombra === sombra(token('modal.shadow')), r0 && `${r0.bordeAncho} ${r0.radio} ${r0.relleno} ${r0.sombra}`)
  comprobar('Modal: el título con modal.title.typography', !!r0 && !!r0.titulo && r0.titulo.letra === letra('modal.title.typography').escritorio, r0 && r0.titulo && r0.titulo.letra)
  comprobar('Modal: la descripción con modal.description.typography', !!r0 && !!r0.desc && r0.desc.letra === letra('modal.description.typography').escritorio, r0 && r0.desc && r0.desc.letra)
  // Las acciones, en fila y a la derecha, con la primary (la última) al final, desde breakpoint.sm
  const bs = r0 && r0.botones
  comprobar('Modal (ventana ancha): acciones en fila, a la derecha, con la última al final', !!bs && bs.length === 2 && r0.pie.dir === 'row' && cerca(bs[0].caja.t, bs[1].caja.t) && bs[0].caja.r < bs[1].caja.l && cerca(bs[1].caja.r, r0.pie.caja.r), bs && JSON.stringify(bs.map((x) => x.caja)))

  // ── Teléfono (ventana de MOVIL px): la caja ocupa el ancho menos modal.margin; acciones apiladas a todo el ancho, la primary arriba ─
  try {
    await ventana(MOVIL)
    const m = await asentado(ABIERTO), mb = m && m.botones, margen = token('modal.margin')
    comprobar(`Modal (teléfono): la caja ocupa el ancho de la ventana menos modal.margin a cada lado`, !!m && !!m.caja && cerca(m.caja.l, margen) && cerca(m.caja.w, m.vw - 2 * margen), m && JSON.stringify(m.caja))
    comprobar('Modal (teléfono): acciones apiladas a todo el ancho, con la última («Sí, eliminar») arriba', !!mb && mb.length === 2 && m.pie.dir === 'column-reverse' && mb[1].caja.b <= mb[0].caja.t && cerca(mb[0].caja.w, m.pie.caja.w) && cerca(mb[1].caja.w, m.pie.caja.w), mb && JSON.stringify(mb.map((x) => x.caja)))
    comprobar('Modal (teléfono): el título con el tamaño de móvil de modal.title.typography', !!m && !!m.titulo && m.titulo.letra === letra('modal.title.typography').movil, m && m.titulo && m.titulo.letra)
  } finally { await ventana() }

  // ── Contenido largo: la caja crece hasta la ventana menos modal.margin y solo se desplaza el cuerpo ─────────────────────────────
  const lg = await asentado({ ...ABIERTO, contenido: 'largo' })
  comprobar('Modal con contenido largo: la caja no pasa del alto de la ventana menos modal.margin arriba y abajo', !!lg && !!lg.caja && cerca(lg.caja.t, token('modal.margin')) && cerca(lg.caja.b, lg.vh - token('modal.margin')), lg && JSON.stringify(lg.caja))
  comprobar('Modal con contenido largo: solo se desplaza el cuerpo; cerrar y las acciones siguen a la vista', !!lg && !!lg.cuerpo && lg.cuerpo.desborda === true && lg.cuerpo.overflow === 'auto' && lg.cerrar.caja.t >= lg.caja.t && lg.pie.caja.b <= lg.caja.b, lg && JSON.stringify({ cu: lg.cuerpo, pie: lg.pie && lg.pie.caja }))

  // ── Composición (regla 31): cerrar ES el DsIconButton tertiary-neutral md, con el icono close ──────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const x = await medir(h, ABIERTO, tema, leer()), b = x && x.cerrar, t = tema ? ` [${tema}]` : ''
    comprobar(`Modal${t}: cerrar es el DsIconButton tertiary-neutral md, con el icono close`,
      !!b && /\bdsdd-icon-button\b/.test(b.clase) && b.alto === px(token('icon-button.size.md.height')) && b.ancho === px(token('icon-button.size.md.height')) && igualColor(b.color, token('icon-button.tertiary-neutral.icon.default', tema)) && igualColor(b.fondo, token('icon-button.tertiary-neutral.bg.default', tema)) && b.trazo === TRAZOS.borrar.d,
      b && `${b.clase} ${b.alto} ${b.color} ${b.fondo}`)
  }

  // ── Accesibilidad del diálogo: rol, aria-modal, nombre y descripción; lo de detrás, oculto ─────────────────────────────────────
  comprobar('Modal: role=dialog y aria-modal=true', !!r0 && r0.rol === 'dialog' && r0.modal === 'true', r0 && `${r0.rol} ${r0.modal}`)
  comprobar('Modal: su nombre es el título (aria-labelledby) y su descripción, data.description (aria-describedby)', !!r0 && r0.etiqueta === '¿Eliminar “Sala Oslo”?' && r0.describe === 'Se quitará de tus salas y no podrás recuperarla.', r0 && `${r0.etiqueta} | ${r0.describe}`)
  comprobar('Modal abierto: lo de detrás queda fuera del árbol de accesibilidad (aria-hidden)', !!r0 && r0.detrasOculto === true, r0 && String(r0.detrasOculto))
  const urg = await medir(h, { ...ABIERTO, urgent: true }, '', leer())
  comprobar('Modal urgent: role=alertdialog', !!urg && urg.rol === 'alertdialog', urg && urg.rol)
  // Sin título: el nombre es accessibility.label. Y título vacío sin label (límite): se pinta y la consola avisa de la restricción
  const sinT = await medir(h, { ...ABIERTO, title: '', 'aria-label': 'Confirmar borrado' }, '', leer())
  comprobar('Modal sin título: el nombre es aria-label y no hay h2', !!sinT && sinT.abierto === true && sinT.nombre === 'Confirmar borrado' && sinT.titulo === null, sinT && `${sinT.nombre} ${JSON.stringify(sinT.titulo)}`)
  const antes = avisos.length
  const vacio = await medir(h, { ...ABIERTO, title: '', description: '' }, '', leer())
  comprobar('Modal con título y descripción vacíos (límite): se pinta abierto, sin h2 ni descripción', !!vacio && vacio.abierto === true && vacio.titulo === null && vacio.desc === null, vacio && JSON.stringify([vacio.abierto, vacio.titulo, vacio.desc]))
  comprobar('Modal abierto sin title ni aria-label: la consola avisa de la restricción del contrato', avisos.slice(antes).some((x) => /DsModal: abierto sin title ni aria-label/.test(x)), avisos.slice(antes).join(' | ').slice(0, 120))

  // ── Teclado real: Tab hasta el disparador, Enter abre; el foco entra, queda atrapado y vuelve al cerrar con Escape ─────────────────
  await conTab()
  const abre = await tras(`function(){}`, leer())
  comprobar('Modal: Tab llega al disparador', !!abre && abre.foco === 'disparador', abre && abre.foco)
  await tecla('Enter', 'Enter', '\r')
  await espera(300)
  const dentro = await tras('function(){}', leer())
  comprobar('Modal: Enter en el disparador lo abre y el foco entra en la caja, en el primer control de las acciones', !!dentro && dentro.abierto === true && dentro.dentro === true && dentro.foco === 'conservar', dentro && `${dentro.abierto} ${dentro.foco}`)
  // Tab recorre los tres controles (Conservar, Sí, eliminar y cerrar) y desde el último vuelve al primero, sin salir de la caja
  const recorrido = []
  for (let i = 0; i < 3; i++) {
    await tecla('Tab', 'Tab', '')
    const x = await tras('function(){}', leer())
    recorrido.push(x && (x.dentro ? x.foco : 'FUERA:' + x.foco))
  }
  comprobar('Modal: el foco queda atrapado; Tab desde el último (cerrar) vuelve al primero', recorrido.join(' ') === 'eliminar cerrar conservar', recorrido.join(' '))
  await tecla('Escape', 'Escape', '')
  await espera(400)
  const fuera = await tras('function(){}', leer())
  comprobar('Modal: Escape lo cierra y emite onClose', !!fuera && fuera.abierto === false && fuera.eventos.includes('onClose'), fuera && `${fuera.abierto} ${fuera.eventos}`)
  comprobar('Modal: al cerrarse, el foco vuelve al disparador', !!fuera && fuera.foco === 'disparador', fuera && fuera.foco)
  comprobar('Modal cerrado: lo de detrás vuelve al árbol de accesibilidad', !!fuera && fuera.detrasOculto === false, fuera && String(fuera.detrasOculto))
  // Cerrar con el botón cerrar (Enter sobre él) y con una acción: también vuelve el foco
  await conTab()
  await tecla('Enter', 'Enter', '\r')
  await espera(300)
  await tras(`function(){ var x = document.querySelector('[data-dsdd-modal-cerrar]'); if (x) x.focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  await espera(400)
  const cerr = await tras('function(){}', leer())
  comprobar('Modal: Enter en cerrar lo cierra, emite onClose y devuelve el foco al disparador', !!cerr && cerr.abierto === false && cerr.eventos.includes('onClose') && cerr.foco === 'disparador', cerr && `${cerr.abierto} ${cerr.eventos} ${cerr.foco}`)
  await conTab()
  await tecla('Enter', 'Enter', '\r')
  await espera(300)
  await tecla('Enter', 'Enter', '\r') // sobre «Conservar», que tiene el foco: la acción lo cierra
  await espera(400)
  const acc = await tras('function(){}', leer())
  comprobar('Modal: una acción lo cierra sin emitir onClose, y el foco vuelve al disparador', !!acc && acc.abierto === false && !acc.eventos.includes('onClose') && acc.foco === 'disparador', acc && `${acc.abierto} ${acc.eventos} ${acc.foco}`)
  // El foco al abrir va al primer control del contenido (un campo) antes que a las acciones; sin acciones ni contenido, a cerrar
  const campo = await medir(h, { ...ABIERTO, contenido: 'campo' }, '', leer())
  comprobar('Modal con un campo en el contenido: el foco va al campo al abrir', !!campo && campo.dentro === true && campo.foco === 'INPUT', campo && campo.foco)
  const solo = await medir(h, { ...ABIERTO, acciones: false }, '', leer())
  comprobar('Modal sin acciones ni contenido: el foco va a cerrar', !!solo && solo.dentro === true && solo.foco === 'cerrar', solo && solo.foco)

  // ── Pulsar el velo lo cierra (con dismissible) ────────────────────────────────────────────────────────────────────────────────
  // Ark bloquea el puntero fuera de la caja mientras está abierto: lo que hay bajo un punto del velo es lo que recibe la pulsación
  const PULSAR_VELO = `function(){ var t = document.elementFromPoint(8, 8), o = { bubbles: true, cancelable: true, composed: true, pointerType: 'mouse', pointerId: 1, isPrimary: true, button: 0, buttons: 1, clientX: 8, clientY: 8 };
    t.dispatchEvent(new PointerEvent('pointerdown', o)); t.dispatchEvent(new PointerEvent('pointerup', Object.assign({}, o, { buttons: 0 }))); t.dispatchEvent(new MouseEvent('click', o)) }`
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  const velo = await tras(PULSAR_VELO, leer())
  await espera(400)
  const velo2 = await tras('function(){}', leer())
  comprobar('Modal: pulsar el velo lo cierra y emite onClose', !!velo && !!velo2 && velo2.abierto === false && velo2.eventos.includes('onClose'), velo2 && `${velo2.abierto} ${velo2.eventos}`)

  // ── config.dismissible=false: sin cerrar, y ni Escape ni el velo lo cierran ───────────────────────────────────────────────────────
  await medir(h, { defaultOpen: true, dismissible: false }, '', 'function(){ return true }')
  const fijo = await tras('function(){}', leer())
  comprobar('Modal dismissible=false: sin cerrar', !!fijo && fijo.abierto === true && fijo.cerrar === null, fijo && JSON.stringify(fijo.cerrar))
  await tecla('Escape', 'Escape', '')
  await tras(PULSAR_VELO, 'function(){ return true }')
  await espera(400)
  const fijo2 = await tras('function(){}', leer())
  comprobar('Modal dismissible=false: ni Escape ni el velo lo cierran, y no emite onClose', !!fijo2 && fijo2.abierto === true && !fijo2.eventos.includes('onClose'), fijo2 && `${fijo2.abierto} ${fijo2.eventos}`)
  // Control positivo: lo mismo con dismissible (sin controlar) sí lo cierra con Escape
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  await espera(400)
  const libre = await tras('function(){}', leer())
  comprobar('Modal sin controlar (defaultOpen): Escape lo cierra él solo y emite onClose', !!libre && libre.abierto === false && libre.eventos.includes('onClose'), libre && `${libre.abierto} ${libre.eventos}`)
  await porBooleano('Modal', h, de(c, 'config', 'dismissible'), { args: ABIERTO })

  // ── bindings.open controlado: Escape, cerrar y el velo emiten onClose y el modal sigue abierto mientras `open` sea true ─────────────
  await medir(h, ABIERTO, '', 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  await espera(300)
  const ctl = await tras('function(){}', leer())
  comprobar('Modal controlado: Escape emite onClose', !!ctl && ctl.eventos.includes('onClose'), ctl && ctl.eventos)
  comprobar('Modal controlado: sigue abierto mientras open sea true (Escape)', !!ctl && ctl.abierto === true, ctl && String(ctl.abierto))
  await tras(`function(){ var x = document.querySelector('[data-dsdd-modal-cerrar]'); if (x) x.click() }`, 'function(){ return true }')
  await tras(PULSAR_VELO, 'function(){ return true }')
  await espera(300)
  const ctl2 = await tras('function(){}', leer())
  comprobar('Modal controlado: cerrar y el velo emiten onClose y sigue abierto', !!ctl2 && ctl2.abierto === true && (ctl2.eventos.match(/onClose/g) || []).length === 3, ctl2 && `${ctl2.abierto} ${ctl2.eventos}`)
  const cerrado = await medir(h, { open: false }, '', leer())
  comprobar('Modal controlado con open=false: no se ve', !!cerrado && (cerrado.existe === false || cerrado.abierto === false), cerrado && JSON.stringify(cerrado.abierto))
  await porBinding('Modal', h, de(c, 'bindings', 'open'), true)

  // ── Entrada y salida: anima con modal.transition-duration; con «reducir movimiento», no ───────────────────────────────────────────
  const ANIMA = `function(v){ var b = document.querySelector('[data-dsdd-modal]'); if (!b) return null; var s = getComputedStyle(b);
    var conDur = function(d){ return d.split(',').some(function(x){ return parseFloat(x) > 0 }) };
    return ((s.transitionProperty !== 'none' && conDur(s.transitionDuration)) || (s.animationName !== 'none' && conDur(s.animationDuration))) + ' · ' + s.transitionProperty + ' ' + s.transitionDuration + ' · ' + s.animationName }`
  const conMov = await medir(h, ABIERTO, '', ANIMA)
  comprobar('Modal: la caja entra y sale con desplazamiento y fundido de modal.transition-duration (anima)', typeof conMov === 'string' && conMov.startsWith('true') && /opacity, transform/.test(conMov) && conMov.includes(`${token('modal.transition-duration') / 1000}s`), conMov)
  // Al cerrar, sale de verdad: poco después de Escape aún se ve, a medio fundir y desplazada (se apunta en la página al cambiar el estado)
  await medir(h, { defaultOpen: true }, '', 'function(){ return true }')
  await tras(`function(){ var b = document.querySelector('[data-dsdd-modal]'); window.__dsddSalida = null;
    new MutationObserver(function(_, o){ if (b.getAttribute('data-state') !== 'closed') return; o.disconnect();
      setTimeout(function(){ var s = getComputedStyle(b); window.__dsddSalida = { disp: s.display, op: parseFloat(s.opacity), tr: s.transform } }, ${token('modal.transition-duration') / 4}) }).observe(b, { attributes: true }) }`, 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  const saliendo = await tras('function(){}', 'function(){ return window.__dsddSalida }')
  comprobar('Modal: al cerrarse sale con la transición (a un cuarto de modal.transition-duration aún se ve, a medio fundir y desplazada)', !!saliendo && saliendo.disp !== 'none' && saliendo.op > 0 && saliendo.op < 1 && saliendo.tr !== 'none', saliendo && JSON.stringify(saliendo))
  try {
    await movimiento('reduce')
    const sinMov = await medir(h, ABIERTO, '', ANIMA)
    comprobar('Modal con «reducir movimiento»: no anima (ni se desplaza ni funde)', typeof sinMov === 'string' && sinMov.startsWith('false'), sinMov)
  } finally { await movimiento() }

  // ── componentId y accesibilidad, con el modal abierto ─────────────────────────────────────────────────────────────────────────
  await porAccesible('Modal', h, 'componentId', { args: ABIERTO })
  await porAccesible('Modal', h, 'label', { args: { ...ABIERTO, title: '' } })
  await porAccesible('Modal', h, 'closeLabel', { args: ABIERTO })
  await porAccesible('Modal', h, 'urgent', { args: ABIERTO, rol: 'alertdialog' })

  cubre('modal', 'config.variant', 'config.size', 'events.onClose')
}
