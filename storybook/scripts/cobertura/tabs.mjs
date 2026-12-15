// Comprobaciones en Chrome del componente vivo «tabs» (DsTabs, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus
// utilidades. También cubre los campos de «tab» (partOf: tabs, sin historia web propia): state.selected, el contador (data.count,
// que ES el DsCounterBadge en línea) y su accesibilidad, con cubre('tab', …) y porAccesible con `hijo: 'tab'`.
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porBooleano, porBinding, porAccesible, tecla, movimiento }) {
  const c = contrato('tabs'), h = 'componentes-navegación-tabs-web--principal'
  const TEMAS = ['', 'coppel-dark']

  // ── Lecturas ────────────────────────────────────────────────────────────────
  // Las pestañas: valor, elegida, tabindex, caja y colores; y la caja del indicador frente a la de la elegida
  const LEER = `function(v){
    var l = v.querySelector('[role=tablist]'); if (!l) return { hay: false };
    var tabs = [].slice.call(l.querySelectorAll('[role=tab]')), i = l.querySelector('[data-scope=tabs][data-part=indicator]');
    var el = tabs.filter(function(t){ return t.getAttribute('aria-selected') === 'true' });
    var a = el[0] ? el[0].getBoundingClientRect() : null, b = i ? i.getBoundingClientRect() : null, sl = l.getBoundingClientRect();
    return { hay: true,
      tabs: tabs.map(function(t){ var s = getComputedStyle(t), r = t.getBoundingClientRect(); return { v: t.getAttribute('data-value'), sel: t.getAttribute('aria-selected'), ti: t.getAttribute('tabindex'), ancho: r.width, alto: r.height, izq: r.left, der: r.right, bg: s.backgroundColor, color: s.color } }),
      elegidas: el.length, tabulables: tabs.filter(function(t){ return t.getAttribute('tabindex') === '0' }).map(function(t){ return t.getAttribute('data-value') }),
      elegida: el[0] ? el[0].getAttribute('data-value') : null,
      foco: document.activeElement && document.activeElement.getAttribute('data-value'),
      ind: b && a ? { dIzq: Math.abs(a.left - b.left), dAncho: Math.abs(a.width - b.width), dAbajo: Math.abs(a.bottom - b.bottom), alto: b.height, oculto: i.hidden, visible: b.left >= sl.left - 1 && b.right <= sl.right + 1 } : null,
      indBg: i ? getComputedStyle(i).backgroundColor : null,
      lista: { ancho: sl.width, izq: sl.left, der: sl.right, scroll: l.scrollLeft, sombra: getComputedStyle(l).boxShadow } }
  }`
  const PULSAR = (valor) => `function(v){ var t = v.querySelector('[role=tab][data-value=${valor}]'); if (t) t.click() }`
  const ENFOCAR_ELEGIDA = `function(v){ var t = v.querySelector('[role=tab][aria-selected=true]'); if (t) t.focus() }`
  // Lo que se emitió desde una marca: los eventos de data-eventos que llegaron después
  const desde = (antes, despues) => (despues || '').slice((antes || '').length)

  // ── Lo que se pinta por defecto: una sola elegida, la primera, y solo ella tabulable ──────────────────────────────────
  const r0 = await medir(h, {}, '', LEER)
  comprobar('Tabs: pinta las pestañas de la historia (tres)', !!r0 && r0.hay && r0.tabs.length === 3, r0 && JSON.stringify(r0.tabs && r0.tabs.length))
  comprobar('Tabs: sin value ni defaultValue, la elegida es la primera', !!r0 && r0.elegida === 'descripcion' && r0.elegidas === 1, r0 && r0.elegida)
  comprobar('Tabs: tabindex itinerante, solo la elegida es tabulable', !!r0 && r0.tabulables.length === 1 && r0.tabulables[0] === r0.elegida, r0 && r0.tabulables.join(','))

  // ── Medidas y colores de la pestaña (tab.*), en los dos temas ──────────────────────────────────────────────────────────
  for (const tema of TEMAS) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, LEER)
    const sel = r && r.tabs.find((x) => x.sel === 'true'), no = r && r.tabs.find((x) => x.sel === 'false')
    comprobar(`Tab elegida [${t}]: texto tab.selected.text.default`, !!sel && igualColor(sel.color, token('tab.selected.text.default', tema)), sel && sel.color)
    comprobar(`Tab elegida [${t}]: fondo tab.selected.bg.default`, !!sel && igualColor(sel.bg, token('tab.selected.bg.default', tema)), sel && sel.bg)
    comprobar(`Tab sin elegir [${t}]: texto tab.unselected.text.default`, !!no && igualColor(no.color, token('tab.unselected.text.default', tema)), no && no.color)
    comprobar(`Tab sin elegir [${t}]: fondo tab.unselected.bg.default`, !!no && igualColor(no.bg, token('tab.unselected.bg.default', tema)), no && no.bg)
    comprobar(`Tabs indicador [${t}]: color tab.selected.indicator.default`, !!r && igualColor(r.indBg, token('tab.selected.indicator.default', tema)), r && r.indBg)
    comprobar(`Tabs [${t}]: la línea divisoria es tabs.border, de tabs.border-width`, !!r && typeof r.lista.sombra === 'string' && igualColor((r.lista.sombra.match(/rgba?\([^)]*\)/) || [''])[0], token('tabs.border', tema)) && r.lista.sombra.includes(`-${token('tabs.border-width')}px`), r && r.lista.sombra)
  }
  cubre('tab', 'state.selected')
  const tipo = await medir(h, {}, '', `function(v){ var t = v.querySelector('[role=tab]'), s = getComputedStyle(t); return { alto: t.getBoundingClientRect().height, letra: s.fontSize, peso: s.fontWeight, relleno: s.paddingLeft, blanco: s.whiteSpace } }`)
  comprobar('Tab: alto tab.height', !!tipo && Math.abs(tipo.alto - token('tab.height')) <= 0.5, tipo && tipo.alto)
  comprobar('Tab: letra tab.font-size y tab.font-weight', !!tipo && tipo.letra === px(token('tab.font-size')) && String(tipo.peso) === String(token('tab.font-weight')), tipo && `${tipo.letra} ${tipo.peso}`)
  comprobar('Tab: relleno lateral tab.padding-horizontal y texto en una línea', !!tipo && tipo.relleno === px(token('tab.padding-horizontal')) && tipo.blanco === 'nowrap', tipo && `${tipo.relleno} ${tipo.blanco}`)

  // ── Geometría del indicador: bajo la elegida, con su ancho, y se mueve al cambiar (T3: uno cubría todo el carril) ──────
  for (const fw of [false, true]) {
    await medir(h, { fullWidth: fw }, '', 'function(){ return true }')
    for (const valor of ['descripcion', 'opiniones', 'especificaciones']) {
      const r = await tras(PULSAR(valor), LEER)
      const ok = !!r && r.elegida === valor && !!r.ind && !r.ind.oculto && r.ind.dIzq <= 1 && r.ind.dAncho <= 1 && r.ind.dAbajo <= 1
      comprobar(`Tabs${fw ? ' fullWidth' : ''}: el indicador queda bajo «${valor}», con su ancho, pegado abajo`, ok, r && JSON.stringify(r.ind))
      comprobar(`Tabs${fw ? ' fullWidth' : ''}: el indicador de «${valor}» mide tab.indicator-height y es más estrecho que la fila`, !!r && !!r.ind && Math.abs(r.ind.alto - token('tab.indicator-height')) <= 0.5 && r.tabs.find((x) => x.v === valor).ancho < r.lista.ancho - 1, r && JSON.stringify({ alto: r.ind && r.ind.alto, fila: r.lista.ancho }))
    }
  }

  // ── config.fullWidth: true y false se ven distintos; con true, las pestañas miden lo mismo y llenan la fila ─────────────
  await porBooleano('tabs', h, de(c, 'config', 'fullWidth'), {})
  const anchos = async (fw) => { const r = await medir(h, { fullWidth: fw }, '', LEER); return r && r.tabs.map((x) => x.ancho) }
  const conFW = await anchos(true), sinFW = await anchos(false), fila = await medir(h, {}, '', `function(v){ return v.querySelector('[role=tablist]').clientWidth }`)
  comprobar('Tabs fullWidth: las pestañas miden lo mismo y llenan la fila', !!conFW && Math.max(...conFW) - Math.min(...conFW) <= 1 && Math.abs(conFW.reduce((a, b) => a + b, 0) - fila) <= 1.5, conFW && `${conFW.join(' · ')} de ${fila}`)
  comprobar('Tabs sin fullWidth: cada pestaña mide lo que su texto (distintas) y no llenan la fila', !!sinFW && Math.max(...sinFW) - Math.min(...sinFW) > 5 && sinFW.reduce((a, b) => a + b, 0) < fila - 5, sinFW && sinFW.join(' · '))
  // fullWidth no recorta: con cinco pestañas en 240 px, cada una sigue midiendo lo que su texto y la fila se desplaza
  const estrecha = await medir(h, { fullWidth: true, pestanas: 5, ancho: 240 }, '', `function(v){ var l = v.querySelector('[role=tablist]'); return { ancho: l.clientWidth, todo: l.scrollWidth, cortadas: [].slice.call(l.querySelectorAll('[data-dsdd-tab-label]')).filter(function(s){ return s.scrollWidth > s.clientWidth + 1 || s.getBoundingClientRect().width > s.parentElement.getBoundingClientRect().width }).length } }`)
  comprobar('Tabs fullWidth sin sitio: la fila se desplaza y ninguna etiqueta se recorta', !!estrecha && estrecha.todo > estrecha.ancho && estrecha.cortadas === 0, estrecha && JSON.stringify(estrecha))
  // El tramo de en medio: las cinco caben con su ancho natural, pero no todas con el de la más ancha. El contrato reparte «solo cuando
  // caben todas sin recortar ninguna»: ahí la fila queda como sin fullWidth. La prueba mide antes que está en ese tramo
  const NAT = `function(v){ var l = v.querySelector('[role=tablist]'); return { anchos: [].slice.call(l.querySelectorAll('[role=tab]')).map(function(t){ return Math.round(t.getBoundingClientRect().width * 10) / 10 }), fila: l.clientWidth, todo: l.scrollWidth } }`
  const tramo = { pestanas: 5, ancho: 780 }
  const natural = await medir(h, { ...tramo, fullWidth: false }, '', NAT), repartida = await medir(h, { ...tramo, fullWidth: true }, '', NAT)
  const suma = natural ? natural.anchos.reduce((a, b) => a + b, 0) : 0, mayor = natural ? Math.max(...natural.anchos) : 0
  comprobar('Tabs fullWidth, tramo de en medio: la prueba está en él (caben con su ancho natural, no con el de la más ancha)', !!natural && suma <= natural.fila && mayor * 5 > natural.fila, natural && JSON.stringify({ suma, mayor, fila: natural.fila }))
  comprobar('Tabs fullWidth, tramo de en medio: no reparte, cada pestaña mide lo que sin fullWidth y ninguna se recorta', !!natural && !!repartida && repartida.anchos.every((x, i) => Math.abs(x - natural.anchos[i]) <= 1) && repartida.todo <= repartida.fila, repartida && `${repartida.anchos.join(' · ')} frente a ${natural && natural.anchos.join(' · ')}`)
  cubre('tabs', 'config.fullWidth')
  // El color del indicador en el cursor y al pulsar va con :has() sobre la fila: Chrome no puede simularlos aquí, pero sí se comprueba
  // que la regla llegó a la hoja de estilos (un selector que el navegador no entiende se descarta entero, sin avisar)
  const reglaHas = await medir(h, {}, '', `function(){ var n = []; function ver(lista){ [].slice.call(lista || []).forEach(function(x){ var t = x.selectorText || ''; if (t.indexOf(':has(') >= 0 && t.indexOf('aria-selected') >= 0 && t.indexOf('indicator') >= 0) n.push(t.indexOf(':hover') >= 0 ? 'hover' : t.indexOf(':active') >= 0 ? 'active' : '?'); if (x.cssRules) ver(x.cssRules) }) } [].slice.call(document.styleSheets).forEach(function(h){ try { ver(h.cssRules) } catch (e) {} }); return n.filter(function(x, i){ return n.indexOf(x) === i }).sort().join(',') }`)
  comprobar('Tabs indicador: las reglas de cursor y pulsado (con :has) están en la hoja de estilos', reglaHas === 'active,hover', reglaHas)

  // ── Pulsar: emite el value nuevo; la que ya está elegida no emite ──────────────────────────────────────────────────
  await medir(h, {}, '', 'function(){ return true }')
  const ev1 = await tras(PULSAR('opiniones'), EVENTOS)
  comprobar('Tabs onValueChange: pulsar «Opiniones» emite su value', typeof ev1 === 'string' && ev1.includes('onValueChange:opiniones'), ev1)
  const ev2 = await tras(PULSAR('opiniones'), EVENTOS)
  comprobar('Tabs onValueChange: pulsar la que ya está elegida no emite', typeof ev2 === 'string' && desde(ev1, ev2) === '', desde(ev1, ev2))
  cubre('tabs', 'events.onValueChange')

  // ── bindings.value: controlado (porBinding, y pulsar emite sin cambiar la elegida) y no controlado (defaultValue) ───────
  await porBinding('tabs', h, de(c, 'bindings', 'value'), 'opiniones')
  const ctl = await medir(h, { value: 'opiniones' }, '', LEER)
  comprobar('Tabs controlado: con value «opiniones», la elegida es Opiniones', !!ctl && ctl.elegida === 'opiniones', ctl && ctl.elegida)
  const ctlE = await tras(PULSAR('descripcion'), EVENTOS), ctlR = await tras('function(){}', LEER)
  comprobar('Tabs controlado: pulsar otra emite su value…', typeof ctlE === 'string' && ctlE.includes('onValueChange:descripcion'), ctlE)
  comprobar('Tabs controlado: …y la elegida sigue siendo la del value que recibe', !!ctlR && ctlR.elegida === 'opiniones', ctlR && ctlR.elegida)
  const noc = await medir(h, { defaultValue: 'especificaciones' }, '', LEER)
  comprobar('Tabs no controlado: con defaultValue, empieza en esa pestaña', !!noc && noc.elegida === 'especificaciones', noc && noc.elegida)
  const nocE = await tras(PULSAR('opiniones'), EVENTOS), nocR = await tras('function(){}', LEER)
  comprobar('Tabs no controlado: pulsar otra la elige y emite su value', !!nocR && nocR.elegida === 'opiniones' && typeof nocE === 'string' && nocE.includes('onValueChange:opiniones'), nocR && `${nocR.elegida} · ${nocE}`)

  // ── Teclado (navigate y activate): flechas en círculo, Inicio y Fin; automatic elige al llegar, manual con Intro o Espacio ──
  await medir(h, {}, '', 'function(){ return true }')
  await tras(ENFOCAR_ELEGIDA, 'function(){ return true }')
  const k0 = await tras('function(){}', EVENTOS)
  await tecla('ArrowRight', 'ArrowRight', '')
  const k1 = await tras('function(){}', LEER), k1e = await tras('function(){}', EVENTOS)
  comprobar('Tabs teclado: → lleva el foco a la siguiente y la elige (automatic)', !!k1 && k1.foco === 'especificaciones' && k1.elegida === 'especificaciones', k1 && `${k1.foco} · ${k1.elegida}`)
  comprobar('Tabs teclado: → emite onValueChange con el value nuevo', desde(k0, k1e).includes('onValueChange:especificaciones'), desde(k0, k1e))
  comprobar('Tabs teclado: tras →, la única tabulable es la nueva elegida', !!k1 && k1.tabulables.join() === 'especificaciones', k1 && k1.tabulables.join())
  await tecla('End', 'End', '')
  const kFin = await tras('function(){}', LEER)
  comprobar('Tabs teclado: Fin va a la última', !!kFin && kFin.foco === 'opiniones' && kFin.elegida === 'opiniones', kFin && kFin.foco)
  await tecla('ArrowRight', 'ArrowRight', '')
  const kCirc = await tras('function(){}', LEER)
  comprobar('Tabs teclado: → desde la última vuelve a la primera (en círculo)', !!kCirc && kCirc.foco === 'descripcion' && kCirc.elegida === 'descripcion', kCirc && kCirc.foco)
  await tecla('ArrowLeft', 'ArrowLeft', '')
  const kIzq = await tras('function(){}', LEER)
  comprobar('Tabs teclado: ← desde la primera va a la última (en círculo)', !!kIzq && kIzq.foco === 'opiniones', kIzq && kIzq.foco)
  await tecla('Home', 'Home', '')
  const kIni = await tras('function(){}', LEER)
  comprobar('Tabs teclado: Inicio va a la primera', !!kIni && kIni.foco === 'descripcion' && kIni.elegida === 'descripcion', kIni && kIni.foco)
  // El anillo de foco del teclado: por dentro de la pestaña (offset negativo), del color de su situación
  const anillo = await tras('function(){}', `function(v){ var t = document.activeElement, s = getComputedStyle(t); return { color: s.outlineColor, ancho: s.outlineWidth, offset: s.outlineOffset, estilo: s.outlineStyle } }`)
  comprobar('Tab foco de teclado: anillo tab.selected.focus-ring, por dentro', !!anillo && anillo.estilo === 'solid' && igualColor(anillo.color, token('tab.selected.focus-ring')) && anillo.ancho === px(token('tab.focus-ring.width')) && anillo.offset === `-${px(token('tab.focus-ring.offset'))}`, anillo && JSON.stringify(anillo))

  // manual: las flechas solo mueven el foco; Intro y Espacio eligen
  await medir(h, { activationMode: 'manual' }, '', 'function(){ return true }')
  await tras(ENFOCAR_ELEGIDA, 'function(){ return true }')
  const m0 = await tras('function(){}', EVENTOS)
  await tecla('ArrowRight', 'ArrowRight', '')
  const m1 = await tras('function(){}', LEER), m1e = await tras('function(){}', EVENTOS)
  comprobar('Tabs manual: → mueve el foco sin elegir ni emitir', !!m1 && m1.foco === 'especificaciones' && m1.elegida === 'descripcion' && desde(m0, m1e) === '', m1 && `${m1.foco} · ${m1.elegida} · ${desde(m0, m1e)}`)
  await tecla('Enter', 'Enter', '\r')
  const m2 = await tras('function(){}', LEER), m2e = await tras('function(){}', EVENTOS)
  comprobar('Tabs manual: Intro elige la pestaña con foco y emite', !!m2 && m2.elegida === 'especificaciones' && desde(m0, m2e).includes('onValueChange:especificaciones'), m2 && `${m2.elegida} · ${desde(m0, m2e)}`)
  await tecla('ArrowRight', 'ArrowRight', '')
  await tecla(' ', 'Space', ' ')
  const m3 = await tras('function(){}', LEER)
  comprobar('Tabs manual: Espacio elige la pestaña con foco', !!m3 && m3.elegida === 'opiniones', m3 && m3.elegida)

  // ── Límites: un value que no existe, sin pestañas, todas sin etiqueta ──────────────────────────────────────────────
  const nAvisos = avisos.length
  const raro = await medir(h, { value: 'inexistente' }, '', LEER)
  comprobar('Tabs con un value que no es de ninguna pestaña: elige la primera y sigue siendo tabulable', !!raro && raro.elegida === 'descripcion' && raro.tabulables.join() === 'descripcion', raro && `${raro.elegida} · ${raro.tabulables}`)
  comprobar('Tabs con un value que no es de ninguna pestaña: avisa en la consola', avisos.slice(nAvisos).some((a) => /DsTabs: el value «inexistente»/.test(a)), avisos.slice(nAvisos).join(' | ').slice(0, 200))
  const nAv2 = avisos.length
  const cero = await medir(h, { pestanas: 0 }, '', `function(v){ return { tablist: v.querySelectorAll('[role=tablist]').length, paneles: v.querySelectorAll('[role=tabpanel]').length } }`)
  comprobar('Tabs sin pestañas: no pinta la fila (ni un tablist vacío)', !!cero && cero.tablist === 0 && cero.paneles === 0, cero && JSON.stringify(cero))
  comprobar('Tabs sin pestañas: avisa en la consola', avisos.slice(nAv2).some((a) => /DsTabs: sin pestañas/.test(a)), avisos.slice(nAv2).join(' | ').slice(0, 200))
  const nAv3 = avisos.length
  const vacias = await medir(h, { sinEtiquetas: true, conteo: 0 }, '', LEER)
  comprobar('Tabs sin etiquetas: se pintan, con su alto y un ancho que se puede pulsar, y el indicador bajo la elegida', !!vacias && vacias.tabs.length === 3 && vacias.tabs.every((x) => Math.abs(x.alto - token('tab.height')) <= 0.5 && x.ancho >= 24) && !!vacias.ind && vacias.ind.dIzq <= 1 && vacias.ind.dAncho <= 1, vacias && JSON.stringify(vacias.tabs.map((x) => [x.ancho, x.alto])))
  comprobar('Tabs sin etiquetas: avisa en la consola', avisos.slice(nAv3).some((a) => /DsTabs: ninguna pestaña tiene etiqueta/.test(a)), avisos.slice(nAv3).join(' | ').slice(0, 200))
  const vaciasE = await tras(PULSAR('opiniones'), LEER)
  comprobar('Tabs sin etiquetas: se puede elegir otra y el indicador la sigue', !!vaciasE && vaciasE.elegida === 'opiniones' && !!vaciasE.ind && vaciasE.ind.dIzq <= 1, vaciasE && JSON.stringify(vaciasE.ind))

  // ── El contador ES el DsCounterBadge en línea, con max 999 (regla 31) ───────────────────────────────────────────────
  const CONTADOR = `function(v){ var t = v.querySelector('[role=tab][data-value=opiniones]'), b = t && t.querySelector('[data-dsdd-counter-badge]'), n = b && b.querySelector('[data-placement]');
    if (!n) return { hay: false, otros: v.querySelectorAll('[data-dsdd-counter-badge]').length };
    var s = getComputedStyle(n), e = t.querySelector('[data-dsdd-tab-label]').getBoundingClientRect(), r = n.getBoundingClientRect();
    return { hay: true, texto: n.textContent, colocacion: n.getAttribute('data-placement'), nombre: n.getAttribute('aria-label'), bg: s.backgroundColor, color: s.color, alto: r.height, letra: s.fontSize, radio: s.borderTopLeftRadius,
      detras: r.left >= e.right, separacion: Math.round((r.left - e.right) * 10) / 10, gapTab: getComputedStyle(t).columnGap } }`
  for (const tema of TEMAS) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, CONTADOR)
    comprobar(`Tab contador [${t}]: es un CounterBadge en línea (data-placement inline) con la cifra`, !!r && r.hay && r.colocacion === 'inline' && r.texto === '128', r && JSON.stringify(r))
    comprobar(`Tab contador [${t}]: pinta con la receta del CounterBadge (fondo y texto counter-badge.inline.*)`, !!r && r.hay && igualColor(r.bg, token('counter-badge.inline.bg.default', tema)) && igualColor(r.color, token('counter-badge.inline.text.default', tema)), r && `${r.bg} ${r.color}`)
  }
  const forma = await medir(h, {}, '', CONTADOR)
  comprobar('Tab contador: la forma del CounterBadge number (alto counter-badge.number.height, letra y radio de su receta)', !!forma && forma.hay && Math.abs(forma.alto - token('counter-badge.number.height')) <= 0.5 && forma.letra === px(token('counter-badge.font-size')) && forma.radio === px(token('counter-badge.radius')), forma && JSON.stringify(forma))
  comprobar('Tab contador: detrás de la etiqueta, separado por tab.gap', !!forma && forma.hay && forma.detras && forma.gapTab === px(token('tab.gap')) && Math.abs(forma.separacion - token('tab.gap')) <= 0.5, forma && `${forma.separacion} · ${forma.gapTab}`)
  const tope = await medir(h, { conteo: 1500 }, '', CONTADOR)
  comprobar('Tab contador: con 1500 enseña «999+» (max 999)', !!tope && tope.hay && tope.texto === '999+', tope && tope.texto)
  const justo = await medir(h, { conteo: 999 }, '', CONTADOR)
  comprobar('Tab contador: con 999 enseña «999»', !!justo && justo.hay && justo.texto === '999', justo && justo.texto)
  const sinC = await medir(h, { conteo: 0 }, '', CONTADOR)
  comprobar('Tab contador: con 0 no se pinta ningún contador', !!sinC && !sinC.hay && sinC.otros === 0, sinC && JSON.stringify(sinC))
  const nombreC = await medir(h, { tabCountLabel: 'Ciento veintiocho opiniones' }, '', CONTADOR)
  comprobar('Tab contador: countLabel es el nombre accesible del CounterBadge', !!nombreC && nombreC.nombre === 'Ciento veintiocho opiniones', nombreC && nombreC.nombre)
  // Con un nombre propio en la pestaña (accessibility.label), lo que cuenta el contador se le suma detrás
  const conNombre = await medir(h, { tabAriaLabel: 'Comentarios', tabCountLabel: '128 comentarios' }, '', `function(v){ return v.querySelector('[role=tab][data-value=opiniones]').getAttribute('aria-label') }`)
  comprobar('Tab con aria-label y contador: el nombre lleva también lo que cuenta («Comentarios, 128 comentarios»)', conNombre === 'Comentarios, 128 comentarios', conNombre)
  cubre('tab', 'data.count')

  // ── Las vistas: role tabpanel, enlazada con su pestaña, y solo se ve la de la elegida ─────────────────────────────────
  const vista = await medir(h, { defaultValue: 'opiniones' }, '', `function(v){ var t = v.querySelector('[role=tab][aria-selected=true]'), p = document.getElementById(t.getAttribute('aria-controls')); return { hay: !!p, rol: p && p.getAttribute('role'), por: p && p.getAttribute('aria-labelledby') === t.id, visibles: [].slice.call(v.querySelectorAll('[role=tabpanel]')).filter(function(x){ return !x.hidden }).length } }`)
  comprobar('Tabs: la elegida apunta a su vista (aria-controls), un tabpanel con su nombre, y solo esa se ve', !!vista && vista.hay && vista.rol === 'tabpanel' && vista.por && vista.visibles === 1, vista && JSON.stringify(vista))

  // ── Fila desplazable: al elegir una pestaña que está fuera, la fila se mueve hasta enseñarla entera ────────────────────
  const fueraArgs = { pestanas: 5, ancho: 240 }
  await medir(h, fueraArgs, '', 'function(){ return true }')
  await tras(ENFOCAR_ELEGIDA, 'function(){ return true }')
  await tecla('End', 'End', '')
  const fuera = await tras('function(){}', LEER)
  const ult = fuera && fuera.tabs[fuera.tabs.length - 1]
  comprobar('Tabs fila desplazable: al elegir la última, la fila se desplaza y la enseña entera', !!ult && fuera.lista.scroll > 0 && ult.izq >= fuera.lista.izq - 1 && ult.der <= fuera.lista.der + 1, fuera && JSON.stringify({ scroll: fuera.lista.scroll, izq: ult && ult.izq, der: ult && ult.der, fila: [fuera.lista.izq, fuera.lista.der] }))
  comprobar('Tabs fila desplazable: el indicador sigue bajo la elegida tras desplazarse', !!fuera && !!fuera.ind && fuera.ind.dIzq <= 1 && fuera.ind.dAncho <= 1 && fuera.ind.visible, fuera && JSON.stringify(fuera.ind))
  const pagina = await tras('function(){}', `function(){ return document.scrollingElement.scrollLeft }`)
  comprobar('Tabs fila desplazable: se mueve la fila, no la página', pagina === 0, pagina)
  await tecla('Home', 'Home', '')
  const vuelta = await tras('function(){}', LEER)
  comprobar('Tabs fila desplazable: al volver a la primera, la fila vuelve al principio', !!vuelta && vuelta.lista.scroll === 0, vuelta && vuelta.lista.scroll)
  // Se desplaza con tabs.scroll-duration: a mitad de camino (la mitad de la duración) aún no ha llegado
  await medir(h, fueraArgs, '', 'function(){ return true }')
  // Muestras de scrollLeft en cada fotograma durante 400 ms desde el clic en la última: [ms, scrollLeft]
  const MUESTRAS = `function(v){ var l = v.querySelector('[role=tablist]'); window.__muestras = []; var t0 = performance.now(); (function paso(){ window.__muestras.push([performance.now() - t0, l.scrollLeft]); if (performance.now() - t0 < 400) requestAnimationFrame(paso) })(); v.querySelector('[role=tab][data-value=envio]').click() }`
  const dur = token('tabs.scroll-duration')
  const recorrido = (m) => { if (!m || !m.length) return null; const fin = m[m.length - 1][1]; return { fin, intermedias: m.filter(([, x]) => x > 0 && x < fin).length, llega: m.some(([t, x]) => t >= dur + 50 && x === fin), muestras: m.length } }
  await new Promise((ok) => setTimeout(ok, 200))
  const mitad = recorrido(await tras(MUESTRAS, `function(){ return window.__muestras }`))
  comprobar('Tabs fila desplazable: se desplaza con movimiento, en tabs.scroll-duration', !!mitad && mitad.fin > 0 && mitad.intermedias > 0 && mitad.llega, JSON.stringify(mitad))

  // ── «Reducir movimiento»: ni el indicador ni la fila se animan; el color de la pestaña, sin transición ────────────────
  const CORRE = `function(v){ var i = v.querySelector('[data-scope=tabs][data-part=indicator]'); window.__corre = 0; i.addEventListener('transitionrun', function(){ window.__corre++ }); v.querySelector('[role=tab][data-value=opiniones]').click() }`
  const TRANS = `function(v){ var s = getComputedStyle(v.querySelector('[role=tab]')); return s.transitionProperty + ' / ' + s.transitionDuration }`
  const anima = (x) => typeof x === 'string' && !/^none \//.test(x) && x.split(' / ')[1].split(',').some((d) => parseFloat(d) > 0)
  await medir(h, {}, '', 'function(){ return true }')
  const corre = await tras(CORRE, 'function(){ return window.__corre }')
  const transCon = await medir(h, {}, '', TRANS)
  await movimiento('reduce')
  await medir(h, {}, '', 'function(){ return true }')
  const quieto = await tras(CORRE, 'function(){ return window.__corre }')
  const quietoR = await tras('function(){}', LEER)
  const transSin = await medir(h, {}, '', TRANS)
  await medir(h, fueraArgs, '', 'function(){ return true }')
  await new Promise((ok) => setTimeout(ok, 200))
  const salto = recorrido(await tras(MUESTRAS, `function(){ return window.__muestras }`))
  await movimiento()
  comprobar('Tabs indicador: sin reducir, se desliza (lanza su transición)', typeof corre === 'number' && corre > 0, corre)
  comprobar('Tabs indicador: con «reducir movimiento», salta (ninguna transición)', quieto === 0, quieto)
  comprobar('Tabs indicador: con «reducir movimiento», queda igual bajo la elegida', !!quietoR && quietoR.elegida === 'opiniones' && !!quietoR.ind && quietoR.ind.dIzq <= 1 && quietoR.ind.dAncho <= 1, quietoR && JSON.stringify(quietoR.ind))
  comprobar('Tab color: anima sin reducir y no anima con «reducir movimiento»', anima(transCon) && typeof transSin === 'string' && !anima(transSin), `sin reducir=${transCon} · reduce=${transSin}`)
  comprobar('Tabs fila con «reducir movimiento»: salta a la última sin pasos intermedios', !!salto && salto.fin > 0 && salto.intermedias === 0, JSON.stringify(salto))

  // ── Accesibilidad del hijo (tab): componentId, accessibility.label y countLabel, en la pestaña con contador ─────────────
  await porAccesible('Tab', h, 'componentId', { hijo: 'tab', prop: 'tabTestId' })
  await porAccesible('Tab', h, 'label', { hijo: 'tab', prop: 'tabAriaLabel' })
  await porAccesible('Tab', h, 'countLabel', { hijo: 'tab', prop: 'tabCountLabel' })
}
