// Comprobaciones en Chrome del componente vivo «tooltip» (DsTooltip, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus
// utilidades. La capa va junto al control, dentro del lienzo, pero se lee en `document` (como lo vería un producto).
// El cursor se mueve con eventos de puntero de verdad despachados en la página (pointerover, pointermove, pointerout con su
// relatedTarget, tipo «mouse»): React y zag los reciben igual que los del ratón. El teclado, con teclas de Chrome (tecla).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla }) {
  const c = contrato('tooltip'), h = 'componentes-feedback-tooltip-web--principal'
  const placement = de(c, 'config', 'placement'), align = de(c, 'config', 'align')
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  // Más que el retardo de apertura con el cursor y que el de cierre de Chakra (zag): se mide el estado ya asentado
  const ASENTAR = 900

  // Lo que se lee: la burbuja, el control y el pico, con sus cajas
  const LEER = `function(v){
    var b = document.querySelector('[data-dsdd-tooltip]'), t = document.querySelector('[data-dsdd-control]');
    var caja = function(e){ var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } };
    var abierto = !!b && !b.hidden && b.getAttribute('data-state') === 'open';
    var p = b && b.querySelector('[data-dsdd-tooltip-pico]'), s = b && getComputedStyle(b);
    var desc = (t.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    return { abierto: abierto, lado: b && b.getAttribute('data-side'), colocacion: b && b.getAttribute('data-placement'), rol: b && b.getAttribute('role'),
      b: b && abierto ? caja(b) : null, t: caja(t), p: p && abierto ? caja(p) : null, bg: s && s.backgroundColor, color: s && s.color,
      picoBg: p ? getComputedStyle(p).backgroundColor : null, texto: b ? b.textContent : null,
      enlazado: !!b && desc.indexOf(b.id) >= 0, describe: desc.length, foco: document.activeElement === t,
      eventos: v.dataset.eventos || '' } }`
  const leer = () => `function(v){ return (${LEER})(v) }`
  // La geometría se lee con la capa ya asentada. El posicionador es asíncrono: al abrirse, el tooltip pasa un fotograma sin `data-side`
  // y en x = 0, y otro a 4 px de su sitio, hasta que cuenta la flecha (medido en Chrome, 15/12/2026: la puerta paró una versión por leer
  // justo ahí). Por eso se piden el lado y dos lecturas seguidas iguales: con null, `medir` vuelve a mirar, y si no se asienta
  // nunca, agota sus intentos y la comprobación cae con «no se pintó»
  const ASENTADO = `function(v){ var r = (${LEER})(v), s = JSON.stringify([r.lado, r.b, r.p]), igual = window.__dsddGeo === s;
    window.__dsddGeo = s; return r.abierto && (!r.lado || !igual) ? null : r }`

  // El cursor: entra en el control (o en la burbuja) y sale hacia `hacia` (otro elemento o fuera de todo)
  const ENTRA = (sel) => `function(v){ var t = document.querySelector(${JSON.stringify(sel)}), o = { bubbles: true, cancelable: true, pointerType: 'mouse', pointerId: 1, isPrimary: true, relatedTarget: document.body };
    t.dispatchEvent(new PointerEvent('pointerover', o)); t.dispatchEvent(new PointerEvent('pointermove', o)) }`
  // Hacia el tooltip, el destino es lo que hay de verdad bajo su centro (elementFromPoint): si la capa no admite el cursor
  // (pointer-events: none), el cursor llega a lo que haya debajo y no al tooltip
  const SALE = (sel, hacia) => `function(v){ var t = document.querySelector(${JSON.stringify(sel)}), h = document.body;
    if (${JSON.stringify(hacia || '')}) { var d = document.querySelector(${JSON.stringify(hacia || 'body')}).getBoundingClientRect(); h = document.elementFromPoint((d.left + d.right) / 2, (d.top + d.bottom) / 2) || document.body }
    var o = { bubbles: true, cancelable: true, pointerType: 'mouse', pointerId: 1, isPrimary: true };
    t.dispatchEvent(new PointerEvent('pointerout', Object.assign({ relatedTarget: h }, o)));
    if (h !== document.body) { h.dispatchEvent(new PointerEvent('pointerover', Object.assign({ relatedTarget: t }, o))); h.dispatchEvent(new PointerEvent('pointermove', Object.assign({ relatedTarget: t }, o))) } }`
  const CONTROL = '[data-dsdd-control]', BURBUJA = '[data-dsdd-tooltip]'
  // Llegar al control con el teclado: foco en el botón de antes y Tab (así el foco es de teclado, :focus-visible)
  const conTab = async (args = {}) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
  }

  // ── Geometría: cada lado y cada alineación, con flecha y sin ella (cajas medidas en Chrome) ─────────────────────────────────────
  // Lo que dicen los tokens: la punta de la flecha a tooltip.offset del control; la flecha, tooltip.arrow-size de alto y el doble de
  // base; al inicio o al final, separada del borde tooltip.radius; y el tooltip alineado con ese borde del control
  const hueco = token('tooltip.offset'), alto = token('tooltip.arrow-size'), radio = token('tooltip.radius')
  const FISICO = { top: 'top', bottom: 'bottom', start: 'left', end: 'right' } // la historia es de izquierda a derecha
  const cerca = (a, b) => Math.abs(a - b) <= 0.6
  for (const p of placement.values) for (const al of align.values) for (const flecha of [true, false]) {
    const r = await medir(h, { open: true, placement: p, align: al, showArrow: flecha }, '', ASENTADO)
    const nombre = `Tooltip placement=${p} align=${al}${flecha ? '' : ' sin flecha'}`
    if (!r || !r.b) { comprobar(`${nombre}: se pinta abierto`, false, 'no se pintó'); continue }
    const lado = FISICO[p], vertical = lado === 'top' || lado === 'bottom', { b, t } = r
    // Lado: el que se pidió, y el hueco entre la burbuja y el control (offset, más el alto de la flecha si la hay)
    const separacion = { top: t.t - b.b, bottom: b.t - t.b, left: t.l - b.r, right: b.l - t.r }[lado]
    comprobar(`${nombre}: sale en el lado ${lado}`, r.lado === lado, r.lado)
    comprobar(`${nombre}: hueco con el control ${hueco + (flecha ? alto : 0)} px`, cerca(separacion, hueco + (flecha ? alto : 0)), String(separacion))
    // Alineación del tooltip con el control
    const [ini, fin] = vertical ? ['l', 'r'] : ['t', 'b']
    const alineado = al === 'start' ? b[ini] - t[ini] : al === 'end' ? b[fin] - t[fin] : (b[ini] + b[fin]) / 2 - (t[ini] + t[fin]) / 2
    comprobar(`${nombre}: alineado con el ${al === 'center' ? 'centro' : al === 'start' ? 'inicio' : 'final'} del control`, cerca(alineado, 0), String(alineado))
    if (!flecha) { comprobar(`${nombre}: sin flecha`, r.p === null, JSON.stringify(r.p)); continue }
    const { p: k } = r
    if (!k) { comprobar(`${nombre}: tiene flecha`, false, 'sin pico'); continue }
    // La flecha: medidas, pegada al borde que mira al control, la punta a `hueco` del control y su sitio a lo largo del lado
    const [w, hh] = vertical ? [alto * 2, alto] : [alto, alto * 2]
    comprobar(`${nombre}: flecha de ${hh} de alto y ${w} de base`, cerca(k.w, w) && cerca(k.h, hh), `${k.w}×${k.h}`)
    const pegada = { top: k.t - b.b, bottom: b.t - k.b, left: k.l - b.r, right: b.l - k.r }[lado]
    const punta = { top: t.t - k.b, bottom: k.t - t.b, left: t.l - k.r, right: k.l - t.r }[lado]
    comprobar(`${nombre}: la flecha sale del borde y su punta queda a ${hueco} px del control`, cerca(pegada, 0) && cerca(punta, hueco), `${pegada} ${punta}`)
    const sitio = al === 'start' ? k[ini] - b[ini] - radio : al === 'end' ? b[fin] - k[fin] - radio : (k[ini] + k[fin]) / 2 - (b[ini] + b[fin]) / 2
    comprobar(`${nombre}: la flecha va ${al === 'center' ? 'en el centro' : `al ${al === 'start' ? 'inicio' : 'final'}, a tooltip.radius del borde`}`, cerca(sitio, 0), String(sitio))
  }

  // ── Colores en Coppel Light y Coppel Dark: el tema llega a la capa (fondo, texto y flecha) ─────────────────────────────────────
  await porValor('Tooltip', h, placement, { temas: ['', 'coppel-dark'], args: { open: true }, leer: leer(),
    esperado: (v, tema) => ({ bg: token('tooltip.bg.default', tema), color: token('tooltip.text.default', tema), picoBg: token('tooltip.bg.default', tema) }) })

  // ── Rol, texto y aria-describedby ───────────────────────────────────────────────────────────────────────────────────────────────
  const r0 = await medir(h, { open: true, text: 'Compara hasta cuatro productos' }, '', leer())
  comprobar('Tooltip: role=tooltip', !!r0 && r0.rol === 'tooltip', r0 && r0.rol)
  comprobar('Tooltip: lleva data.text', !!r0 && r0.texto === 'Compara hasta cuatro productos', r0 && r0.texto)
  comprobar('Tooltip: el control lo enlaza con aria-describedby', !!r0 && r0.enlazado === true, r0 && JSON.stringify(r0.describe))
  // Un botón de solo icono que ya se llama como el tooltip: no se enlaza (se leería dos veces)
  const r1 = await medir(h, { open: true, disparador: 'icono' }, '', leer())
  comprobar('Tooltip sobre un botón de solo icono con el mismo nombre: sin aria-describedby', !!r1 && r1.abierto === true && r1.describe === 0, r1 && `${r1.abierto} ${r1.describe}`)
  // Texto vacío (límite): se pinta igual, sin error
  const r2 = await medir(h, { open: true, text: '' }, '', leer())
  comprobar('Tooltip con texto vacío: se pinta sin error', !!r2 && r2.abierto === true && r2.texto === '', r2 && JSON.stringify(r2.texto))

  // ── Con el cursor: se abre tras el retardo y emite onOpenChange con true (no controlado) ─────────────────────────────────────────
  await medir(h, {}, '', 'function(){ return true }')
  // Si está abierto poco después de entrar el cursor, antes de que pase el retardo de Chakra; se apunta en la página y se lee después
  const antes = await tras(`function(v){ (${ENTRA(CONTROL)})(v); setTimeout(function(){ var b = document.querySelector('${BURBUJA}'); window.__dsddPronto = !!b && !b.hidden }, 150) }`,
    'function(){ return window.__dsddPronto }')
  comprobar('Tooltip: con el cursor, no se abre sin el retardo de Chakra (control para el foco)', antes === false, String(antes))
  await espera(ASENTAR)
  const hover = await tras('function(){}', leer())
  comprobar('Tooltip: el cursor encima del control lo abre', !!hover && hover.abierto === true, hover && String(hover.abierto))
  comprobar('Tooltip: al abrirse emite onOpenChange con true', !!hover && hover.eventos.includes('onOpenChange:true'), hover && hover.eventos)
  // WCAG 1.4.13, se puede pasar el cursor al tooltip: del control a la burbuja, y sigue abierto
  await tras(SALE(CONTROL, BURBUJA), 'function(){ return true }')
  await espera(ASENTAR)
  const enBurbuja = await tras('function(){}', leer())
  comprobar('Tooltip (WCAG 1.4.13): el cursor pasa del control al tooltip y no se cierra', !!enBurbuja && enBurbuja.abierto === true, enBurbuja && String(enBurbuja.abierto))
  // Y al salir de los dos, se cierra (control positivo: lo anterior no es que no se cierre nunca), con onOpenChange false
  await tras(SALE(BURBUJA), 'function(){ return true }')
  await espera(ASENTAR)
  const fuera = await tras('function(){}', leer())
  comprobar('Tooltip: al salir el cursor del control y del tooltip, se cierra', !!fuera && fuera.abierto === false, fuera && String(fuera.abierto))
  comprobar('Tooltip: al cerrarse emite onOpenChange con false', !!fuera && fuera.eventos.includes('onOpenChange:false'), fuera && fuera.eventos)

  // ── Con el teclado: Tab lo abre sin retardo; Escape lo cierra sin mover el foco ───────────────────────────────────────────────────
  await conTab()
  const tab = await tras('function(){}', leer())
  comprobar('Tooltip: Tab hasta el control lo abre, sin el retardo del cursor', !!tab && tab.foco === true && tab.abierto === true, tab && `${tab.foco} ${tab.abierto}`)
  comprobar('Tooltip: abierto con el teclado, el control lo enlaza', !!tab && tab.enlazado === true, tab && String(tab.describe))
  await tecla('Escape', 'Escape', '')
  const esc = await tras('function(){}', leer())
  comprobar('Tooltip (WCAG 1.4.13): Escape lo cierra', !!esc && esc.abierto === false, esc && String(esc.abierto))
  comprobar('Tooltip: Escape no mueve el foco', !!esc && esc.foco === true, esc && String(esc.foco))
  // Salir del control con Tab lo cierra
  await conTab()
  await tecla('Tab', 'Tab', '')
  const salir = await tras('function(){}', leer())
  comprobar('Tooltip: salir del control con Tab lo cierra', !!salir && salir.foco === false && salir.abierto === false, salir && `${salir.foco} ${salir.abierto}`)

  // ── WCAG 1.4.13, se queda mientras el foco o el cursor siguen encima ──────────────────────────────────────────────────────────────
  // Foco de teclado en el control; el cursor entra y sale: sigue abierto (zag lo cerraría)
  await conTab()
  await tras(ENTRA(CONTROL), 'function(){ return true }')
  await tras(SALE(CONTROL), 'function(){ return true }')
  await espera(ASENTAR)
  const conFoco = await tras('function(){}', leer())
  comprobar('Tooltip (WCAG 1.4.13): con el foco en el control, no se cierra al salir el cursor', !!conFoco && conFoco.foco === true && conFoco.abierto === true, conFoco && `${conFoco.foco} ${conFoco.abierto}`)
  // Cursor encima del control; el foco se va con Tab: sigue abierto. Y al salir el cursor, se cierra
  await conTab()
  await tras(ENTRA(CONTROL), 'function(){ return true }')
  await espera(ASENTAR)
  await tecla('Tab', 'Tab', '')
  await espera(ASENTAR)
  const conCursor = await tras('function(){}', leer())
  comprobar('Tooltip (WCAG 1.4.13): con el cursor encima, no se cierra al irse el foco', !!conCursor && conCursor.foco === false && conCursor.abierto === true, conCursor && `${conCursor.foco} ${conCursor.abierto}`)
  await tras(SALE(CONTROL), 'function(){ return true }')
  await espera(ASENTAR)
  const sinNada = await tras('function(){}', leer())
  comprobar('Tooltip: sin foco ni cursor, se cierra', !!sinNada && sinNada.abierto === false, sinNada && String(sinNada.abierto))
  // Escape cierra también en ese caso (foco y cursor encima, cuando zag ya no escucha Escape)
  await conTab()
  await tras(ENTRA(CONTROL), 'function(){ return true }')
  await tras(SALE(CONTROL), 'function(){ return true }')
  await espera(ASENTAR)
  await tecla('Escape', 'Escape', '')
  const esc2 = await tras('function(){}', leer())
  comprobar('Tooltip: Escape lo cierra también tras salir el cursor con el foco dentro', !!esc2 && esc2.abierto === false && esc2.foco === true, esc2 && `${esc2.abierto} ${esc2.foco}`)
  // Pulsar el control lo cierra
  await medir(h, {}, '', 'function(){ return true }')
  await tras(ENTRA(CONTROL), 'function(){ return true }')
  await espera(ASENTAR)
  const pulsado = await tras(`function(v){ var t = document.querySelector('${CONTROL}'); t.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'mouse', button: 0, buttons: 1 })) }`, leer())
  comprobar('Tooltip: pulsar el control lo cierra', !!pulsado && pulsado.abierto === false, pulsado && String(pulsado.abierto))

  // ── bindings.open controlado: Escape emite false y el tooltip sigue abierto mientras `open` diga true ─────────────────────────────
  await medir(h, { open: true }, '', 'function(){ return true }')
  await tecla('Escape', 'Escape', '')
  const ctl = await tras('function(){}', leer())
  comprobar('Tooltip controlado: Escape emite onOpenChange con false', !!ctl && ctl.eventos.includes('onOpenChange:false'), ctl && ctl.eventos)
  comprobar('Tooltip controlado: sigue abierto mientras open sea true', !!ctl && ctl.abierto === true, ctl && String(ctl.abierto))
  await porBinding('Tooltip', h, de(c, 'bindings', 'open'), true)

  // ── config.showArrow (huella del lienzo, con el tooltip abierto) ─────────────────────────────────────────────────────────────────
  await porBooleano('Tooltip', h, de(c, 'config', 'showArrow'), { args: { open: true } })

  // ── «Reducir movimiento»: el fundido anima o no ──────────────────────────────────────────────────────────────────────────────────
  const ANIMA = `function(v){ var b = document.querySelector('[data-dsdd-tooltip]'); if (!b) return null; var s = getComputedStyle(b);
    var conDur = function(d){ return d.split(',').some(function(x){ return parseFloat(x) > 0 }) };
    return ((s.transitionProperty !== 'none' && conDur(s.transitionDuration)) || (s.animationName !== 'none' && conDur(s.animationDuration))) + ' · ' + s.transitionProperty + ' ' + s.transitionDuration + ' · ' + s.animationName }`
  const conMov = await medir(h, { open: true }, '', ANIMA)
  comprobar('Tooltip: aparece y se va con un fundido (anima)', typeof conMov === 'string' && conMov.startsWith('true') && conMov.includes(`${token('tooltip.transition-duration') / 1000}s`), conMov)
  await movimiento('reduce')
  const sinMov = await medir(h, { open: true }, '', ANIMA)
  await movimiento()
  comprobar('Tooltip con «reducir movimiento»: no anima', typeof sinMov === 'string' && sinMov.startsWith('false'), sinMov)

  // ── componentId: en la burbuja, con el tooltip abierto ───────────────────────────────────────────────────────────────────────────
  await porAccesible('Tooltip', h, 'componentId', { args: { open: true } })

  cubre('tooltip', 'config.placement', 'config.align', 'events.onOpenChange')
}
