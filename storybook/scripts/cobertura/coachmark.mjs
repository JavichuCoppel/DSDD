// Comprobaciones en Chrome del componente vivo «coachmark» (DsCoachmark, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con
// sus utilidades. La capa va junto al elemento señalado, dentro del lienzo, pero se lee en `document`. El modelo es el del Tooltip
// (cobertura/tooltip.mjs): cajas medidas en Chrome por cada lado y alineación, con sus propios tokens coachmark.*.
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, letra, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla, ventana, avisos }) {
  const c = contrato('coachmark'), h = 'componentes-contenedores-coachmark-web--principal'
  const placement = de(c, 'config', 'placement'), align = de(c, 'config', 'align')
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  const ABIERTO = { open: true }
  const sombra = (t) => { const m = String(t).match(/^(.*?)\s*(rgba?\([^)]*\)|#[0-9a-fA-F]+)$/); return m ? `${m[2]} ${m[1]}` : String(t) }

  const LEER = `function(v){
    var b = document.querySelector('[data-dsdd-coachmark]'), t = document.querySelector('[data-dsdd-senalado]'), a = document.activeElement;
    var caja = function(e){ var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } };
    var abierto = !!b && !b.hidden && b.getAttribute('data-state') === 'open' && getComputedStyle(b).display !== 'none';
    var base = { abierto: abierto, foco: a === document.body ? 'body' : a && a.hasAttribute('data-dsdd-disparador') ? 'disparador' : a && (a.hasAttribute('data-dsdd-coachmark-cerrar') ? 'cerrar' : a.hasAttribute('data-dsdd-coachmark-anterior') ? 'anterior' : a.hasAttribute('data-dsdd-coachmark-siguiente') ? 'siguiente' : a.tagName),
      eventos: v.dataset.eventos || '', detrasOculto: document.querySelector('[data-dsdd-antes]').closest('[aria-hidden=true]') !== null };
    if (!b) return base;
    var s = getComputedStyle(b), p = b.querySelector('[data-dsdd-coachmark-pico]'), ti = b.querySelector('[data-part=title]'), de = b.querySelector('[data-part=description]'),
      co = b.querySelector('[data-dsdd-coachmark-contador]'), an = b.querySelector('[data-dsdd-coachmark-anuncio]'), ce = b.querySelector('[data-dsdd-coachmark-cerrar]'),
      ant = b.querySelector('[data-dsdd-coachmark-anterior]'), sig = b.querySelector('[data-dsdd-coachmark-siguiente]');
    var boton = function(e){ if (!e) return null; var x = getComputedStyle(e); return { texto: e.textContent, clase: e.className, alto: x.height, bg: x.backgroundColor, color: x.color, borde: x.borderTopColor, caja: caja(e) } };
    return Object.assign(base, { lado: b.getAttribute('data-side'), colocacion: b.getAttribute('data-placement'), rol: b.getAttribute('role'), modal: b.getAttribute('aria-modal'),
      nombre: b.getAttribute('aria-label'), etiqueta: (document.getElementById(b.getAttribute('aria-labelledby') || '') || {}).textContent || null,
      describe: (document.getElementById(b.getAttribute('aria-describedby') || '') || {}).textContent || null,
      b: abierto ? caja(b) : null, t: caja(t), p: p && abierto ? caja(p) : null, bg: s.backgroundColor, borde: s.borderTopColor, bordeAncho: s.borderTopWidth,
      radio: s.borderTopLeftRadius, relleno: s.paddingTop, sombra: s.boxShadow, z: getComputedStyle(b.parentElement).zIndex,
      picoBg: p ? getComputedStyle(p).backgroundColor : null, picoDentro: p ? getComputedStyle(p, '::before').backgroundColor : null,
      titulo: ti ? { texto: ti.textContent, letra: getComputedStyle(ti).fontSize, color: getComputedStyle(ti).color } : null,
      desc: de ? { texto: de.textContent, letra: getComputedStyle(de).fontSize, color: getComputedStyle(de).color } : null,
      contador: co ? { texto: co.textContent, letra: getComputedStyle(co).fontSize, color: getComputedStyle(co).color, oculto: co.getAttribute('aria-hidden') } : null,
      anuncio: an ? { texto: an.textContent, vivo: an.getAttribute('aria-live'), ancho: an.getBoundingClientRect().width } : null,
      cerrar: ce ? Object.assign(boton(ce), { nombre: ce.getAttribute('aria-label'), icono: getComputedStyle(ce).color, trazo: ce.querySelector('path').getAttribute('d') }) : null,
      anterior: boton(ant), siguiente: boton(sig), dentro: b.contains(a) }) }`
  const leer = () => `function(v){ return (${LEER})(v) }`
  const asentado = async (args, tema = '') => ((await medir(h, args, tema, 'function(){ return true }')) ? tras('function(){}', leer()) : null)
  const conTab = async (args = {}) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
  }
  const pulsar = (sel) => tras(`function(){ var x = document.querySelector('${sel}'); if (x) x.click() }`, leer())

  // ── Geometría: cada lado y cada alineación (cajas medidas en Chrome) ──────────────────────────────────────────────────────────────
  // Lo que dicen los tokens: la punta del pico toca el elemento (el hueco es coachmark.arrow-size); el pico, coachmark.arrow-size de alto
  // fuera de la tarjeta y el doble de base, y su caja, además, el borde de la tarjeta, que tapa; al inicio o al final, a coachmark.radius
  // del borde; la tarjeta alineada con ese borde del elemento
  const alto = token('coachmark.arrow-size'), radio = token('coachmark.radius'), bw = token('coachmark.border-width')
  const FISICO = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' }
  const cerca = (a, b) => Math.abs(a - b) <= 0.6
  for (const p of placement.values) for (const al of align.values) {
    const r = await asentado({ ...ABIERTO, placement: p, align: al })
    const nombre = `Coachmark placement=${p} align=${al}`
    if (!r || !r.b || !r.p) { comprobar(`${nombre}: se pinta abierto, con pico`, false, 'no se pintó'); continue }
    const lado = FISICO[p], vertical = lado === 'top' || lado === 'bottom', { b, t, p: k } = r
    const separacion = { top: t.t - b.b, bottom: b.t - t.b, left: t.l - b.r, right: b.l - t.r }[lado]
    comprobar(`${nombre}: sale en el lado ${lado}`, r.lado === lado, r.lado)
    comprobar(`${nombre}: hueco con el elemento de coachmark.arrow-size`, cerca(separacion, alto), String(separacion))
    const [ini, fin] = vertical ? ['l', 'r'] : ['t', 'b']
    const alineado = al === 'start' ? b[ini] - t[ini] : al === 'end' ? b[fin] - t[fin] : (b[ini] + b[fin]) / 2 - (t[ini] + t[fin]) / 2
    comprobar(`${nombre}: alineado con el ${al === 'center' ? 'centro' : al === 'start' ? 'inicio' : 'final'} del elemento`, cerca(alineado, 0), String(alineado))
    const [w, hh] = vertical ? [(alto + bw) * 2, alto + bw] : [alto + bw, (alto + bw) * 2]
    comprobar(`${nombre}: pico de coachmark.arrow-size de alto fuera de la tarjeta y el doble de base (su caja, más el borde)`, cerca(k.w, w) && cerca(k.h, hh), `${k.w}×${k.h}`)
    const solapa = { top: b.b - k.t, bottom: k.b - b.t, left: b.r - k.l, right: k.r - b.l }[lado]
    const punta = { top: t.t - k.b, bottom: k.t - t.b, left: t.l - k.r, right: k.l - t.r }[lado]
    comprobar(`${nombre}: el pico tapa el borde de la tarjeta y su punta toca el elemento`, cerca(solapa, bw) && cerca(punta, 0), `${solapa} ${punta}`)
    const sitio = al === 'start' ? k[ini] - b[ini] - bw - radio : al === 'end' ? b[fin] - k[fin] - bw - radio : (k[ini] + k[fin]) / 2 - (b[ini] + b[fin]) / 2
    comprobar(`${nombre}: el pico va ${al === 'center' ? 'en el centro' : `al ${al === 'start' ? 'inicio' : 'final'}, a coachmark.radius del borde`}`, cerca(sitio, 0), String(sitio))
  }

  // ── Colores en Coppel Light y Coppel Dark: el tema llega a la capa ────────────────────────────────────────────────────────────────
  await porValor('Coachmark', h, placement, { temas: ['', 'coppel-dark'], args: ABIERTO, leer: leer(),
    esperado: (v, tema) => ({ abierto: true, bg: token('coachmark.bg.default', tema), borde: token('coachmark.border.default', tema), picoBg: token('coachmark.arrow.border', tema), picoDentro: token('coachmark.arrow.fill', tema) }) })
  for (const tema of ['', 'coppel-dark']) {
    const r = await asentado(ABIERTO, tema), t = tema ? ` [${tema}]` : ''
    comprobar(`Coachmark${t}: título, descripción y contador con coachmark.title.text, description.text y counter.text`, !!r && !!r.titulo && !!r.desc && !!r.contador && igualColor(r.titulo.color, token('coachmark.title.text', tema)) && igualColor(r.desc.color, token('coachmark.description.text', tema)) && igualColor(r.contador.color, token('coachmark.counter.text', tema)), r && JSON.stringify([r.titulo, r.desc, r.contador]))
    // Composición (regla 31): cerrar ES un DsIconButton tertiary-neutral md; anterior, un DsButton secondary-neutral md; siguiente, primary md
    const ce = r && r.cerrar
    comprobar(`Coachmark${t}: cerrar es el DsIconButton tertiary-neutral md, con el icono close`, !!ce && /\bdsdd-icon-button\b/.test(ce.clase) && ce.alto === px(token('icon-button.size.md.height')) && igualColor(ce.icono, token('icon-button.tertiary-neutral.icon.default', tema)) && igualColor(ce.bg, token('icon-button.tertiary-neutral.bg.default', tema)) && ce.trazo === TRAZOS.borrar.d, ce && `${ce.clase} ${ce.alto} ${ce.icono}`)
    const sg = r && r.siguiente
    comprobar(`Coachmark${t}: siguiente es un DsButton primary md`, !!sg && /\bdsdd-button\b/.test(sg.clase) && sg.alto === px(token('button.size.md.height')) && igualColor(sg.bg, token('button.primary.bg.default', tema)) && igualColor(sg.color, token('button.primary.text.default', tema)), sg && `${sg.clase} ${sg.alto} ${sg.bg}`)
    const r2 = await asentado({ ...ABIERTO, currentStep: 2 }, tema), an = r2 && r2.anterior
    comprobar(`Coachmark${t}: anterior es un DsButton secondary-neutral md`, !!an && /\bdsdd-button\b/.test(an.clase) && an.alto === px(token('button.size.md.height')) && igualColor(an.bg, token('button.secondary-neutral.bg.default', tema)) && igualColor(an.color, token('button.secondary-neutral.text.default', tema)) && igualColor(an.borde, token('button.secondary-neutral.border.default', tema)), an && `${an.clase} ${an.alto} ${an.bg} ${an.color}`)
  }

  // ── La tarjeta: medidas, capa y letra ───────────────────────────────────────────────────────────────────────────────────────────
  const r0 = await asentado(ABIERTO)
  comprobar('Coachmark: borde, radio, relleno y sombra de coachmark.border-width, radius, padding y shadow', !!r0 && r0.bordeAncho === px(bw) && r0.radio === px(radio) && r0.relleno === px(token('coachmark.padding')) && r0.sombra === sombra(token('coachmark.shadow')), r0 && `${r0.bordeAncho} ${r0.radio} ${r0.relleno} ${r0.sombra}`)
  comprobar('Coachmark: en la capa coachmark.layer y de coachmark.max-width de ancho como mucho', !!r0 && r0.z === String(token('coachmark.layer')) && r0.b.w <= token('coachmark.max-width') + 0.5 && r0.b.w > token('coachmark.max-width') - 1, r0 && `${r0.z} ${r0.b && r0.b.w}`)
  comprobar('Coachmark: título, descripción y contador con su tipografía', !!r0 && r0.titulo.letra === letra('coachmark.title.typography').escritorio && r0.desc.letra === letra('coachmark.description.typography').escritorio && r0.contador.letra === letra('coachmark.counter.typography').escritorio, r0 && `${r0.titulo.letra} ${r0.desc.letra} ${r0.contador.letra}`)
  // Ventana estrecha: como mucho el ancho de la ventana menos coachmark.padding a cada lado
  try {
    await ventana(token('coachmark.max-width'))
    const e = await asentado(ABIERTO)
    comprobar('Coachmark (ventana estrecha): ocupa como mucho el ancho de la ventana menos coachmark.padding a cada lado', !!e && !!e.b && cerca(e.b.w, token('coachmark.max-width') - 2 * token('coachmark.padding')), e && JSON.stringify(e.b))
  } finally { await ventana() }

  // ── Pasos: contador, anterior, siguiente y «Entendido» (currentStep sin controlar) ─────────────────────────────────────────────────
  const p1 = await asentado(ABIERTO)
  comprobar('Coachmark paso 1: «1 de 3», sin anterior y con «Siguiente»', !!p1 && p1.contador.texto === '1 de 3' && p1.anterior === null && p1.siguiente.texto === 'Siguiente', p1 && JSON.stringify([p1.contador.texto, p1.anterior, p1.siguiente && p1.siguiente.texto]))
  const p2 = await pulsar('[data-dsdd-coachmark-siguiente]')
  comprobar('Coachmark: siguiente pasa al paso 2 y emite onStepChange con 2', !!p2 && p2.contador.texto === '2 de 3' && !!p2.anterior && p2.eventos.includes('onStepChange:2'), p2 && `${p2.contador.texto} ${p2.eventos}`)
  comprobar('Coachmark paso 2: anterior y siguiente visibles; el lector anuncia «Paso 2 de 3»', !!p2 && p2.anterior.texto === 'Anterior' && p2.siguiente.texto === 'Siguiente' && p2.anuncio.texto === 'Paso 2 de 3' && p2.anuncio.vivo === 'polite' && p2.contador.oculto === 'true', p2 && JSON.stringify(p2.anuncio))
  const p3 = await pulsar('[data-dsdd-coachmark-siguiente]')
  comprobar('Coachmark último paso: «3 de 3» y «Entendido»', !!p3 && p3.contador.texto === '3 de 3' && p3.siguiente.texto === 'Entendido' && p3.eventos.includes('onStepChange:3'), p3 && `${p3.contador.texto} ${p3.siguiente && p3.siguiente.texto}`)
  const vuelta = await pulsar('[data-dsdd-coachmark-anterior]')
  comprobar('Coachmark: anterior vuelve al paso 2 y emite onStepChange con 2', !!vuelta && vuelta.contador.texto === '2 de 3' && /onStepChange:3,onStepChange:2$/.test(vuelta.eventos), vuelta && vuelta.eventos)
  await pulsar('[data-dsdd-coachmark-siguiente]')
  const fin = await pulsar('[data-dsdd-coachmark-siguiente]')
  comprobar('Coachmark: «Entendido» emite onOpenChange con false', !!fin && fin.eventos.includes('onOpenChange:false'), fin && fin.eventos)
  // Un recorrido de un paso (límite): sin anterior, y «Entendido» desde el principio
  const uno = await asentado({ ...ABIERTO, totalSteps: 1 })
  comprobar('Coachmark de un paso: «1 de 1», sin anterior y con «Entendido»', !!uno && uno.contador.texto === '1 de 1' && uno.anterior === null && uno.siguiente.texto === 'Entendido', uno && JSON.stringify([uno.contador.texto, uno.siguiente && uno.siguiente.texto]))
  // Al volver al paso 1, anterior desaparece con el foco: el foco pasa a siguiente
  await asentado({ defaultOpen: true })
  await pulsar('[data-dsdd-coachmark-siguiente]')
  await tras(`function(){ var x = document.querySelector('[data-dsdd-coachmark-anterior]'); if (x) x.focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  const sinAnt = await tras('function(){}', leer())
  comprobar('Coachmark: al volver al paso 1 con anterior, el foco pasa a siguiente', !!sinAnt && sinAnt.contador.texto === '1 de 3' && sinAnt.foco === 'siguiente', sinAnt && `${sinAnt.contador && sinAnt.contador.texto} ${sinAnt.foco}`)

  // ── bindings.currentStep controlado: los botones emiten el paso nuevo y no lo cambian ─────────────────────────────────────────────
  await asentado({ ...ABIERTO, currentStep: 2 })
  const cs = await pulsar('[data-dsdd-coachmark-siguiente]')
  comprobar('Coachmark con currentStep controlado: siguiente emite onStepChange con 3 y el paso sigue en 2', !!cs && cs.eventos.includes('onStepChange:3') && cs.contador.texto === '2 de 3', cs && `${cs.eventos} ${cs.contador && cs.contador.texto}`)
  const cs2 = await pulsar('[data-dsdd-coachmark-anterior]')
  comprobar('Coachmark con currentStep controlado: anterior emite onStepChange con 1 y el paso sigue en 2', !!cs2 && cs2.eventos.includes('onStepChange:1') && cs2.contador.texto === '2 de 3', cs2 && `${cs2.eventos} ${cs2.contador && cs2.contador.texto}`)
  await porBinding('Coachmark', h, de(c, 'bindings', 'currentStep'), 2, { args: ABIERTO })

  // ── Teclado real: Enter en el disparador abre; el foco va a siguiente, queda atrapado y vuelve al cerrar con Escape ──────────────
  await conTab()
  const disp = await tras('function(){}', leer())
  comprobar('Coachmark: Tab llega al disparador del recorrido', !!disp && disp.foco === 'disparador', disp && disp.foco)
  await tecla('Enter', 'Enter', '\r')
  await espera(300)
  const dentro = await tras('function(){}', leer())
  comprobar('Coachmark: al abrir, el foco va a siguiente (nunca a cerrar)', !!dentro && dentro.abierto === true && dentro.foco === 'siguiente', dentro && `${dentro.abierto} ${dentro.foco}`)
  comprobar('Coachmark: sin modal, lo de detrás sigue en el árbol de accesibilidad (aria-modal=false)', !!dentro && dentro.modal === 'false' && dentro.detrasOculto === false, dentro && `${dentro.modal} ${dentro.detrasOculto}`)
  await tecla('Enter', 'Enter', '\r') // al paso 2: cerrar, anterior y siguiente
  const recorrido = []
  for (let i = 0; i < 3; i++) {
    await tecla('Tab', 'Tab', '')
    const x = await tras('function(){}', leer())
    recorrido.push(x && (x.dentro ? x.foco : 'FUERA:' + x.foco))
  }
  comprobar('Coachmark: el foco queda atrapado; Tab desde siguiente (el último) vuelve a cerrar (el primero)', recorrido.join(' ') === 'cerrar anterior siguiente', recorrido.join(' '))
  await tecla('Escape', 'Escape', '')
  await espera(400)
  const esc = await tras('function(){}', leer())
  comprobar('Coachmark: Escape lo cierra, emite onOpenChange con false y el foco vuelve al disparador', !!esc && esc.abierto === false && esc.eventos.includes('onOpenChange:false') && esc.foco === 'disparador', esc && `${esc.abierto} ${esc.eventos} ${esc.foco}`)
  // Cerrar con el botón cerrar (Enter sobre él): también vuelve el foco
  await conTab()
  await tecla('Enter', 'Enter', '\r')
  await espera(300)
  await tras(`function(){ var x = document.querySelector('[data-dsdd-coachmark-cerrar]'); if (x) x.focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  await espera(400)
  const cer = await tras('function(){}', leer())
  comprobar('Coachmark: Enter en cerrar lo cierra, emite onOpenChange con false y el foco vuelve al disparador', !!cer && cer.abierto === false && cer.eventos.includes('onOpenChange:false') && cer.foco === 'disparador', cer && `${cer.abierto} ${cer.eventos} ${cer.foco}`)

  // ── bindings.open: sin controlar se cierra solo; controlado, emite y sigue abierto ────────────────────────────────────────────────
  await asentado({ defaultOpen: true })
  await tecla('Escape', 'Escape', '')
  await espera(400)
  const libre = await tras('function(){}', leer())
  comprobar('Coachmark sin controlar (defaultOpen): Escape lo cierra él solo y emite onOpenChange con false', !!libre && libre.abierto === false && libre.eventos.includes('onOpenChange:false'), libre && `${libre.abierto} ${libre.eventos}`)
  await asentado(ABIERTO)
  await tecla('Escape', 'Escape', '')
  await pulsar('[data-dsdd-coachmark-cerrar]')
  const ctl = await tras('function(){}', leer())
  comprobar('Coachmark controlado: Escape y cerrar emiten onOpenChange con false y sigue abierto mientras open sea true', !!ctl && ctl.abierto === true && (ctl.eventos.match(/onOpenChange:false/g) || []).length === 2, ctl && `${ctl.abierto} ${ctl.eventos}`)
  await porBinding('Coachmark', h, de(c, 'bindings', 'open'), true)

  // ── Nombre, descripción y límites ─────────────────────────────────────────────────────────────────────────────────────────────
  comprobar('Coachmark: role=dialog; su nombre es el título y su descripción, data.description', !!r0 && r0.rol === 'dialog' && r0.etiqueta === 'Filtros avanzados' && r0.describe === 'Desde aquí filtras por talla, color y precio.', r0 && `${r0.rol} ${r0.etiqueta} | ${r0.describe}`)
  const sinT = await asentado({ ...ABIERTO, title: '', 'aria-label': 'Recorrido de filtros' })
  comprobar('Coachmark sin título: el nombre es aria-label', !!sinT && sinT.abierto === true && sinT.nombre === 'Recorrido de filtros' && sinT.titulo === null, sinT && `${sinT.nombre} ${JSON.stringify(sinT.titulo)}`)
  const antes = avisos.length
  const vacio = await asentado({ ...ABIERTO, title: '', description: '', totalSteps: 0 })
  comprobar('Coachmark con textos vacíos y sin pasos (límite): se pinta abierto, sin título ni descripción, en «1 de 1»', !!vacio && vacio.abierto === true && vacio.titulo === null && vacio.desc === null && vacio.contador.texto === '1 de 1', vacio && JSON.stringify([vacio.abierto, vacio.titulo, vacio.desc, vacio.contador]))
  const dichos = avisos.slice(antes).join(' | ')
  comprobar('Coachmark abierto sin title ni aria-label, y sin totalSteps: la consola avisa de las dos restricciones del contrato', /DsCoachmark: abierto sin title ni aria-label/.test(dichos) && /DsCoachmark: abierto sin totalSteps/.test(dichos), dichos.slice(0, 160))

  // ── «Reducir movimiento»: el fundido anima o no ──────────────────────────────────────────────────────────────────────────────────
  const ANIMA = `function(v){ var b = document.querySelector('[data-dsdd-coachmark]'); if (!b) return null; var s = getComputedStyle(b);
    var conDur = function(d){ return d.split(',').some(function(x){ return parseFloat(x) > 0 }) };
    return ((s.transitionProperty !== 'none' && conDur(s.transitionDuration)) || (s.animationName !== 'none' && conDur(s.animationDuration))) + ' · ' + s.transitionProperty + ' ' + s.transitionDuration + ' · ' + s.animationName }`
  const conMov = await medir(h, ABIERTO, '', ANIMA)
  comprobar('Coachmark: aparece y se va con un fundido de coachmark.transition-duration (anima)', typeof conMov === 'string' && conMov.startsWith('true') && conMov.includes(`${token('coachmark.transition-duration') / 1000}s`), conMov)
  try {
    await movimiento('reduce')
    const sinMov = await medir(h, ABIERTO, '', ANIMA)
    comprobar('Coachmark con «reducir movimiento»: no anima', typeof sinMov === 'string' && sinMov.startsWith('false'), sinMov)
  } finally { await movimiento() }

  // ── componentId y accesibilidad, con el coachmark abierto ─────────────────────────────────────────────────────────────────────
  await porAccesible('Coachmark', h, 'componentId', { args: ABIERTO })
  await porAccesible('Coachmark', h, 'label', { args: { ...ABIERTO, title: '' } })
  await porAccesible('Coachmark', h, 'stepLabel', { args: ABIERTO })
  await porAccesible('Coachmark', h, 'closeLabel', { args: ABIERTO })

  cubre('coachmark', 'config.placement', 'config.align', 'events.onOpenChange', 'events.onStepChange')
}
