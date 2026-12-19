// Comprobaciones en Chrome del componente vivo «accordion» (DsAccordion, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades. También cubre los campos de «accordion-item» (partOf: accordion, sin historia web propia): config.size, state.open y
// state.disabled, con cubre('accordion-item', …), y su componentId con porAccesible y `hijo: 'accordion-item'`.
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, movimiento }) {
  const c = contrato('accordion'), ci = contrato('accordion-item'), h = 'componentes-contenedores-accordion-web--principal'
  const TEMAS = ['', 'coppel-dark']
  const size = de(c, 'config', 'size')

  // ── Lecturas ────────────────────────────────────────────────────────────────
  // Cada sección: su cabecera (botón, aria-expanded, disabled, caja, colores), su icono (color, caja, giro) y su panel (visible)
  const LEER = `function(v){
    var r = v.querySelector('[data-dsdd-accordion]'); if (!r) return { hay: false };
    var items = [].slice.call(r.querySelectorAll('[data-dsdd-accordion-item]'));
    return { hay: true, ancho: r.getBoundingClientRect().width, foco: document.activeElement && document.activeElement.closest('[data-dsdd-accordion-item]') ? items.indexOf(document.activeElement.closest('[data-dsdd-accordion-item]')) : -1,
      focoEnBoton: !!(document.activeElement && document.activeElement.matches('[data-dsdd-accordion-trigger]')),
      items: items.map(function(it){
        var b = it.querySelector('[data-dsdd-accordion-trigger]'), i = it.querySelector('[data-dsdd-accordion-icon]'), p = it.querySelector('[data-dsdd-accordion-panel]'), t = it.querySelector('[data-dsdd-accordion-title]');
        var sb = getComputedStyle(b), si = getComputedStyle(i), sit = getComputedStyle(it), rb = b.getBoundingClientRect(), ri = i.getBoundingClientRect(), h = b.parentElement;
        return { abierta: b.getAttribute('aria-expanded'), deshab: b.disabled, ancho: rb.width, alto: rb.height, minAlto: sb.minHeight, letra: sb.fontSize, peso: sb.fontWeight, rellenoX: sb.paddingLeft, rellenoY: sb.paddingTop,
          bg: sb.backgroundColor, color: sb.color, icono: si.color, iconoAncho: ri.width, giro: si.transform, panelVisible: !!p && !p.hidden && p.getBoundingClientRect().height > 0,
          separador: sit.borderBottomColor, separadorAncho: sit.borderBottomWidth, separadorEstilo: sit.borderBottomStyle, titulo: t ? t.textContent : null,
          encabezado: h.tagName, testid: it.getAttribute('data-testid') } }) }
  }`
  const PULSAR = (i) => `function(v){ v.querySelectorAll('[data-dsdd-accordion-trigger]')[${i}].click() }`
  const desde = (antes, despues) => (despues || '').slice((antes || '').length)

  // ── Lo que se pinta por defecto: cuatro secciones cerradas, cabeceras h3 que llenan el ancho ──────────────────────────
  const r0 = await medir(h, {}, '', LEER)
  comprobar('Accordion: pinta las cuatro secciones de la historia, todas cerradas', !!r0 && r0.hay && r0.items.length === 4 && r0.items.every((x) => x.abierta === 'false' && !x.panelVisible), r0 && JSON.stringify(r0.items && r0.items.map((x) => x.abierta)))
  comprobar('Accordion: cada cabecera responde en todo el ancho (WCAG 2.5.8: nunca menos de 24 × 24)', !!r0 && r0.items.every((x) => Math.abs(x.ancho - r0.ancho) <= 1 && x.alto >= 24), r0 && JSON.stringify(r0.items.map((x) => [x.ancho, x.alto, r0.ancho])))
  comprobar('Accordion: cada cabecera va dentro de un h3 (headingLevel por defecto)', !!r0 && r0.items.every((x) => x.encabezado === 'H3'), r0 && r0.items.map((x) => x.encabezado).join(','))
  comprobar('AccordionItem: un título largo crece hacia abajo (su cabecera, más alta que el mínimo)', !!r0 && r0.items[2].alto > parseFloat(r0.items[2].minAlto) + 1, r0 && `${r0.items[2].alto} · ${r0.items[2].minAlto}`)

  // ── config.size: alto mínimo, letra, relleno e icono de la cabecera; relleno del panel (accordion-item.size.*) ──────────
  await porValor('accordion', h, size, {
    leer: `function(v){ var b = v.querySelector('[data-dsdd-accordion-trigger]'), s = getComputedStyle(b), i = v.querySelector('[data-dsdd-accordion-icon]').getBoundingClientRect(), d = v.querySelector('[data-dsdd-accordion-panel] > div'), sd = d ? getComputedStyle(d) : {}; return { minAlto: s.minHeight, alto: Math.round(b.getBoundingClientRect().height) + 'px', letra: s.fontSize, rellenoX: s.paddingLeft, rellenoY: s.paddingTop, icono: Math.round(i.width) + 'px', panelX: sd.paddingLeft, panelAbajo: sd.paddingBottom } }`,
    args: { defaultValue: ['what-is'] },
    esperado: (s) => ({
      minAlto: px(token(`accordion-item.size.${s}.min-height`)), letra: px(token(`accordion-item.size.${s}.font-size`)),
      rellenoX: px(token(`accordion-item.size.${s}.padding-horizontal`)), rellenoY: px(token(`accordion-item.size.${s}.padding-vertical`)),
      icono: px(token(`accordion-item.size.${s}.icon-size`)), panelX: px(token(`accordion-item.size.${s}.padding-horizontal`)), panelAbajo: px(token(`accordion-item.size.${s}.panel-padding-bottom`)),
    }),
  })
  // Todas las secciones miden lo mismo: el tamaño lo pone el Accordion (accordion-item.config.size)
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', LEER)
    comprobar(`AccordionItem size=${s}: todas las cabeceras con el mismo alto mínimo`, !!r && r.items.every((x) => x.minAlto === px(token(`accordion-item.size.${s}.min-height`))), r && r.items.map((x) => x.minAlto).join(','))
  }
  cubre('accordion', 'config.size')
  cubre('accordion-item', 'config.size')
  const tipo = await medir(h, {}, '', LEER)
  comprobar('AccordionItem: letra de la cabecera accordion-item.font-weight', !!tipo && String(tipo.items[0].peso) === String(token('accordion-item.font-weight')), tipo && tipo.items[0].peso)

  // ── Colores y separador, en los dos temas ──────────────────────────────────────────────────────────────────────────
  for (const tema of TEMAS) {
    const t = tema || 'claro'
    const r = await medir(h, { itemDisabled: true }, tema, LEER)
    const x = r && r.items[0], d = r && r.items[2]
    comprobar(`AccordionItem [${t}]: texto accordion-item.header.text.default`, !!x && igualColor(x.color, token('accordion-item.header.text.default', tema)), x && x.color)
    comprobar(`AccordionItem [${t}]: fondo accordion-item.header.bg.default`, !!x && igualColor(x.bg, token('accordion-item.header.bg.default', tema)), x && x.bg)
    comprobar(`AccordionItem [${t}]: icono accordion-item.header.icon.default`, !!x && igualColor(x.icono, token('accordion-item.header.icon.default', tema)), x && x.icono)
    comprobar(`Accordion [${t}]: separador accordion.border.default, de accordion.border-width`, !!x && igualColor(x.separador, token('accordion.border.default', tema)) && x.separadorAncho === px(token('accordion.border-width')) && x.separadorEstilo === 'solid', x && `${x.separador} ${x.separadorAncho} ${x.separadorEstilo}`)
    comprobar(`AccordionItem deshabilitada [${t}]: texto e icono accordion-item.header.*.disabled`, !!d && d.deshab && igualColor(d.color, token('accordion-item.header.text.disabled', tema)) && igualColor(d.icono, token('accordion-item.header.icon.disabled', tema)), d && `${d.color} ${d.icono}`)
  }

  // ── CDS-T76: color del texto del cuerpo del panel (accordion-item.panel.text.*) ─────────────────────────────────────
  const LEER_PANEL = `function(v){
    var panels = [].slice.call(v.querySelectorAll('[data-dsdd-accordion-panel]'));
    var abierto = panels.find(function(p){ return p.getBoundingClientRect().height > 0 });
    if (!abierto) return null;
    var body = abierto.querySelector('div');
    return { color: body ? getComputedStyle(body).color : null, deshabBody: body && body.closest('[data-disabled]') !== null }
  }`
  const rPanel = await medir(h, { defaultValue: ['what-is'] }, '', LEER_PANEL)
  comprobar('AccordionItem panel: color accordion-item.panel.text.default', !!rPanel && igualColor(rPanel.color, token('accordion-item.panel.text.default')), rPanel && rPanel.color)
  const rPanelDis = await medir(h, { itemDisabled: true, defaultValue: ['where'] }, '', LEER_PANEL)
  comprobar('AccordionItem panel deshabilitado: color accordion-item.panel.text.disabled', !!rPanelDis && rPanelDis.deshabBody && igualColor(rPanelDis.color, token('accordion-item.panel.text.disabled')), rPanelDis && rPanelDis.color)

  // ── Abrir y cerrar con el ratón: state.open, el chevron gira y el panel se ve; se puede cerrar la abierta ──────────────
  await medir(h, {}, '', 'function(){ return true }')
  const e0 = await tras('function(){}', EVENTOS)
  const a1 = await tras(PULSAR(0), LEER), e1 = await tras('function(){}', EVENTOS)
  comprobar('AccordionItem state.open: pulsar la cabecera la abre (aria-expanded, panel a la vista)', !!a1 && a1.items[0].abierta === 'true' && a1.items[0].panelVisible, a1 && JSON.stringify(a1.items[0]))
  comprobar('AccordionItem state.open: el chevron gira media vuelta (rotate 180°)', !!a1 && /^matrix\(-1, /.test(a1.items[0].giro) && !!r0 && !/^matrix\(-1, /.test(r0.items[0].giro), a1 && `${r0 && r0.items[0].giro} → ${a1.items[0].giro}`)
  comprobar('Accordion onValueChange: abrir emite la lista con la sección', desde(e0, e1).includes('onValueChange:what-is'), desde(e0, e1))
  // Sin multiple, abrir otra cierra la anterior
  const a2 = await tras(PULSAR(1), LEER), e2 = await tras('function(){}', EVENTOS)
  comprobar('Accordion sin multiple: abrir otra cierra la que estaba abierta', !!a2 && a2.items[0].abierta === 'false' && a2.items[1].abierta === 'true', a2 && a2.items.map((x) => x.abierta).join(','))
  comprobar('Accordion sin multiple: onValueChange lleva solo la nueva', desde(e1, e2) === ',onValueChange:who', desde(e1, e2))
  // Cualquier sección abierta se cierra: el Accordion se queda con todas cerradas
  const a3 = await tras(PULSAR(1), LEER), e3 = await tras('function(){}', EVENTOS)
  comprobar('Accordion: la sección abierta se cierra y quedan todas cerradas', !!a3 && a3.items.every((x) => x.abierta === 'false' && !x.panelVisible), a3 && a3.items.map((x) => x.abierta).join(','))
  comprobar('Accordion: cerrar emite la lista vacía', desde(e2, e3) === ',onValueChange:', desde(e2, e3))
  cubre('accordion-item', 'state.open')

  // ── config.multiple: varias abiertas a la vez ───────────────────────────────────────────────────────────────────────
  const DOS = `function(v){ var b = v.querySelectorAll('[data-dsdd-accordion-trigger]'); b[0].click(); setTimeout(function(){ b[1].click() }, 60) }`
  await porBooleano('accordion', h, de(c, 'config', 'multiple'), { accion: DOS })
  await medir(h, { multiple: true }, '', 'function(){ return true }')
  const m0 = await tras('function(){}', EVENTOS)
  const m1 = await tras(DOS, LEER), me = await tras('function(){}', EVENTOS)
  comprobar('Accordion multiple: abrir otra deja abierta la anterior', !!m1 && m1.items[0].abierta === 'true' && m1.items[1].abierta === 'true', m1 && m1.items.map((x) => x.abierta).join(','))
  comprobar('Accordion multiple: onValueChange lleva las dos', desde(m0, me).includes('onValueChange:what-is|who'), desde(m0, me))
  // Límite: sin multiple, un value con dos se queda en la primera y avisa
  const nAv = avisos.length
  const dosSin = await medir(h, { value: ['what-is', 'who'] }, '', LEER)
  comprobar('Accordion sin multiple con dos en value: abre solo la primera', !!dosSin && dosSin.items[0].abierta === 'true' && dosSin.items[1].abierta === 'false', dosSin && dosSin.items.map((x) => x.abierta).join(','))
  comprobar('Accordion sin multiple con dos en value: avisa en la consola', avisos.slice(nAv).some((a) => /DsAccordion: sin multiple solo puede haber una/.test(a)), avisos.slice(nAv).join(' | ').slice(0, 200))

  // ── bindings.value: controlado (porBinding, y pulsar emite sin cambiar) y no controlado (defaultValue) ─────────────────
  await porBinding('accordion', h, de(c, 'bindings', 'value'), ['who'])
  const ctl = await medir(h, { value: ['who'] }, '', LEER)
  comprobar('Accordion controlado: con value [who], la abierta es la segunda', !!ctl && ctl.items[1].abierta === 'true' && ctl.items[1].panelVisible && ctl.items[0].abierta === 'false', ctl && ctl.items.map((x) => x.abierta).join(','))
  const c0 = await tras('function(){}', EVENTOS)
  const ctlR = await tras(PULSAR(0), LEER), c1 = await tras('function(){}', EVENTOS)
  comprobar('Accordion controlado: pulsar otra emite la lista nueva…', desde(c0, c1).includes('onValueChange:what-is'), desde(c0, c1))
  comprobar('Accordion controlado: …y lo abierto sigue siendo lo que dice value', !!ctlR && ctlR.items[1].abierta === 'true' && ctlR.items[0].abierta === 'false', ctlR && ctlR.items.map((x) => x.abierta).join(','))
  const noc = await medir(h, { defaultValue: ['limit'] }, '', LEER)
  comprobar('Accordion no controlado: con defaultValue, empieza con esa abierta', !!noc && noc.items[3].abierta === 'true', noc && noc.items.map((x) => x.abierta).join(','))
  const n0 = await tras('function(){}', EVENTOS)
  const nocR = await tras(PULSAR(0), LEER), n1 = await tras('function(){}', EVENTOS)
  comprobar('Accordion no controlado: pulsar otra la abre, cierra la anterior y emite', !!nocR && nocR.items[0].abierta === 'true' && nocR.items[3].abierta === 'false' && desde(n0, n1).includes('onValueChange:what-is'), nocR && `${nocR.items.map((x) => x.abierta).join(',')} · ${desde(n0, n1)}`)

  // ── state.disabled del Accordion: nada responde, no emite, el foco las salta y las abiertas siguen abiertas ─────────────
  await porBooleano('accordion', h, de(c, 'state', 'disabled'), {})
  const dis = await medir(h, { disabled: true, defaultValue: ['what-is'] }, '', LEER)
  comprobar('Accordion disabled: todas las cabeceras deshabilitadas', !!dis && dis.items.every((x) => x.deshab), dis && dis.items.map((x) => x.deshab).join(','))
  comprobar('Accordion disabled: la abierta sigue abierta', !!dis && dis.items[0].abierta === 'true' && dis.items[0].panelVisible, dis && dis.items[0].abierta)
  const d0 = await tras('function(){}', EVENTOS)
  const disR = await tras(PULSAR(1), LEER), d1 = await tras('function(){}', EVENTOS)
  comprobar('Accordion disabled: pulsar no abre ni emite onValueChange', !!disR && disR.items[1].abierta === 'false' && desde(d0, d1) === '', `${disR && disR.items[1].abierta} · ${desde(d0, d1)}`)
  // El foco salta las cabeceras: desde el punto de partida, Tab llega al enlace del panel abierto. Con algo enfocable detrás a
  // propósito: un Tab que saca el foco de la página la deja sin foco en las navegaciones siguientes, y zag no ve los clics
  await medir(h, { disabled: true, defaultValue: ['what-is'] }, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const disF = await tras('function(){}', `function(v){ var a = document.activeElement; return { cabecera: a.matches('[data-dsdd-accordion-trigger]'), enPanel: !!a.closest('[data-dsdd-accordion-panel]'), tag: a.tagName } }`)
  comprobar('Accordion disabled: el foco salta todas las cabeceras (Tab llega al enlace del panel abierto)', !!disF && !disF.cabecera && disF.enPanel && disF.tag === 'A', disF && JSON.stringify(disF))
  cubre('accordion', 'state.disabled')

  // ── state.disabled de una sección: no responde, no emite y el foco la salta ─────────────────────────────────────────
  const id0 = await medir(h, { itemDisabled: true }, '', LEER)
  comprobar('AccordionItem disabled: solo su cabecera está deshabilitada', !!id0 && id0.items[2].deshab && !id0.items[1].deshab && !id0.items[3].deshab, id0 && id0.items.map((x) => x.deshab).join(','))
  const i0 = await tras('function(){}', EVENTOS)
  const idR = await tras(PULSAR(2), LEER), i1 = await tras('function(){}', EVENTOS)
  comprobar('AccordionItem disabled: pulsarla no la abre ni emite', !!idR && idR.items[2].abierta === 'false' && desde(i0, i1) === '', `${idR && idR.items[2].abierta} · ${desde(i0, i1)}`)
  // Con el teclado: desde la segunda, ↓ salta la deshabilitada y llega a la cuarta
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  await tecla('ArrowDown', 'ArrowDown', '')
  await tecla('ArrowDown', 'ArrowDown', '')
  const idK = await tras('function(){}', LEER)
  comprobar('AccordionItem disabled: ↓ la salta (de la segunda a la cuarta)', !!idK && idK.foco === 3, idK && idK.foco)
  // Una sección deshabilitada que ya estaba abierta sigue abierta
  const idA = await medir(h, { itemDisabled: true, defaultValue: ['where'] }, '', LEER)
  comprobar('AccordionItem disabled y abierta: sigue abierta', !!idA && idA.items[2].abierta === 'true' && idA.items[2].panelVisible && idA.items[2].deshab, idA && JSON.stringify(idA.items[2]))
  cubre('accordion-item', 'state.disabled')

  // ── Teclado (navigate y toggle): Tab llega a la primera con anillo; flechas, Inicio y Fin; Intro y Espacio abren y cierran ──
  await medir(h, {}, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const k0 = await tras('function(){}', `function(v){ var b = document.activeElement, s = getComputedStyle(b); return { cabecera: b.matches('[data-dsdd-accordion-trigger]'), visible: b.matches(':focus-visible'), color: s.outlineColor, ancho: s.outlineWidth, offset: s.outlineOffset, estilo: s.outlineStyle } }`)
  comprobar('Accordion teclado: Tab llega a la primera cabecera con foco de teclado', !!k0 && k0.cabecera && k0.visible, k0 && JSON.stringify(k0))
  comprobar('AccordionItem foco de teclado: anillo accordion-item.header.focus-ring de accordion-item.focus-ring-width, por dentro', !!k0 && k0.estilo === 'solid' && igualColor(k0.color, token('accordion-item.header.focus-ring')) && k0.ancho === px(token('accordion-item.focus-ring-width')) && k0.offset === `-${px(token('accordion-item.focus-ring-width'))}`, k0 && JSON.stringify(k0))
  const t0 = await tras('function(){}', EVENTOS)
  await tecla('Enter', 'Enter', '\r')
  const kE = await tras('function(){}', LEER), tE = await tras('function(){}', EVENTOS)
  comprobar('Accordion teclado: Intro abre la sección con foco y emite', !!kE && kE.items[0].abierta === 'true' && desde(t0, tE).includes('onValueChange:what-is'), kE && `${kE.items[0].abierta} · ${desde(t0, tE)}`)
  await tecla(' ', 'Space', ' ')
  const kS = await tras('function(){}', LEER)
  comprobar('Accordion teclado: Espacio la cierra', !!kS && kS.items[0].abierta === 'false', kS && kS.items[0].abierta)
  await tecla('ArrowDown', 'ArrowDown', '')
  const kD = await tras('function(){}', LEER)
  comprobar('Accordion teclado: ↓ lleva el foco a la cabecera siguiente', !!kD && kD.foco === 1 && kD.focoEnBoton, kD && kD.foco)
  await tecla('End', 'End', '')
  const kF = await tras('function(){}', LEER)
  comprobar('Accordion teclado: Fin lleva a la última', !!kF && kF.foco === 3, kF && kF.foco)
  await tecla('ArrowUp', 'ArrowUp', '')
  const kU = await tras('function(){}', LEER)
  comprobar('Accordion teclado: ↑ lleva a la anterior', !!kU && kU.foco === 2, kU && kU.foco)
  await tecla('Home', 'Home', '')
  const kH = await tras('function(){}', LEER)
  comprobar('Accordion teclado: Inicio lleva a la primera', !!kH && kH.foco === 0, kH && kH.foco)
  // Tab desde una cabecera abierta entra en su panel antes de la cabecera siguiente: el panel sigue a su cabecera en el DOM
  const orden = await medir(h, { defaultValue: ['what-is'] }, '', `function(v){ var it = v.querySelector('[data-dsdd-accordion-item]'), b = it.querySelector('[data-dsdd-accordion-trigger]'), p = it.querySelector('[data-dsdd-accordion-panel]'); return { sigue: !!(b.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING), controla: b.getAttribute('aria-controls') === p.id, region: p.getAttribute('role'), nombrado: p.getAttribute('aria-labelledby') === b.id } }`)
  comprobar('AccordionItem: el panel va tras su cabecera, es una region nombrada por ella y la cabecera lo controla', !!orden && orden.sigue && orden.controla && orden.region === 'region' && orden.nombrado, orden && JSON.stringify(orden))

  // ── accessibility.headingLevel: cada nivel de 2 a 6 llega al árbol de Chrome; fuera de rango, al más cercano ───────────
  await porAccesible('Accordion', h, 'headingLevel', { valores: [2, 3, 4, 5, 6], rol: 'heading', texto: '¿Qué es Coppel Pay?' })
  const nAv2 = avisos.length
  const fuera = await medir(h, { headingLevel: 9 }, '', LEER)
  comprobar('Accordion headingLevel=9: se lleva a h6 y avisa en la consola', !!fuera && fuera.items.every((x) => x.encabezado === 'H6') && avisos.slice(nAv2).some((a) => /headingLevel va de 2 a 6/.test(a)), fuera && fuera.items[0].encabezado)

  // ── Límites: una sola sección, ninguna, y títulos vacíos ────────────────────────────────────────────────────────────
  const una = await medir(h, { secciones: 1 }, '', LEER)
  comprobar('Accordion con una sola sección: se pinta y se abre', !!una && una.items.length === 1, una && una.items && una.items.length)
  const unaA = await tras(PULSAR(0), LEER)
  comprobar('Accordion con una sola sección: se abre al pulsarla', !!unaA && unaA.items[0].abierta === 'true', unaA && unaA.items[0].abierta)
  const cero = await medir(h, { secciones: 0 }, '', `function(v){ var r = v.querySelector('[data-dsdd-accordion]'); return { hay: !!r, items: r ? r.querySelectorAll('[data-dsdd-accordion-item]').length : -1, alto: r ? r.getBoundingClientRect().height : -1 } }`)
  comprobar('Accordion sin secciones: no pinta ninguna y no ocupa alto', !!cero && cero.items === 0 && cero.alto === 0, cero && JSON.stringify(cero))
  const nAv3 = avisos.length
  const vacios = await medir(h, { sinTitulo: true }, '', LEER)
  comprobar('AccordionItem sin título: las cabeceras se pintan con su alto mínimo y se pueden pulsar', !!vacios && vacios.items.every((x) => x.titulo === '' && x.alto >= parseFloat(x.minAlto) - 0.5 && x.ancho > 24), vacios && JSON.stringify(vacios.items.map((x) => [x.titulo, x.alto])))
  comprobar('AccordionItem sin título: avisa en la consola', avisos.slice(nAv3).some((a) => /DsAccordion: la sección «what-is» no tiene título/.test(a)), avisos.slice(nAv3).join(' | ').slice(0, 200))

  // ── «Reducir movimiento»: el chevron y el fundido del panel animan; con reduce, no ───────────────────────────────────
  const TRANS = `function(v){ var i = getComputedStyle(v.querySelector('[data-dsdd-accordion-icon]')), p = getComputedStyle(v.querySelector('[data-dsdd-accordion-panel]')), b = getComputedStyle(v.querySelector('[data-dsdd-accordion-trigger]')); return [i.transitionProperty + ' / ' + i.transitionDuration, p.transitionProperty + ' / ' + p.transitionDuration, b.transitionProperty + ' / ' + b.transitionDuration] }`
  const anima = (x) => typeof x === 'string' && !/^none \//.test(x) && x.split(' / ')[1].split(',').some((d) => parseFloat(d) > 0)
  const con = await medir(h, {}, '', TRANS)
  const dur = `${token('accordion-item.transition-duration') / 1000}s`
  comprobar('Accordion: chevron, panel y cabecera animan, en accordion-item.transition-duration', Array.isArray(con) && con.every(anima) && con.every((x) => x.endsWith(dur)), JSON.stringify(con))
  // El chevron gira de verdad: al abrir lanza su transición
  const CORRE = `function(v){ var i = v.querySelector('[data-dsdd-accordion-icon]'); window.__corre = 0; i.addEventListener('transitionrun', function(){ window.__corre++ }); v.querySelector('[data-dsdd-accordion-trigger]').click() }`
  await medir(h, {}, '', 'function(){ return true }')
  const corre = await tras(CORRE, 'function(){ return window.__corre }')
  await movimiento('reduce')
  const sin = await medir(h, {}, '', TRANS)
  const quieto = await tras(CORRE, 'function(){ return window.__corre }')
  const quietoR = await tras('function(){}', LEER)
  await movimiento()
  comprobar('Accordion: sin reducir, el chevron lanza su transición al abrir', typeof corre === 'number' && corre > 0, corre)
  comprobar('Accordion con «reducir movimiento»: ni el chevron, ni el panel, ni la cabecera animan', Array.isArray(sin) && sin.every((x) => !anima(x)), JSON.stringify(sin))
  comprobar('Accordion con «reducir movimiento»: el chevron no lanza transición y la sección se abre igual', quieto === 0 && !!quietoR && quietoR.items[0].abierta === 'true' && /^matrix\(-1, /.test(quietoR.items[0].giro), `${quieto} · ${quietoR && quietoR.items[0].giro}`)

  // ── Accesibilidad del hijo (accordion-item): componentId en la primera sección ──────────────────────────────────────
  await porAccesible('AccordionItem', h, 'componentId', { hijo: 'accordion-item', prop: 'itemTestId' })
  cubre('accordion', 'events.onValueChange')
}
