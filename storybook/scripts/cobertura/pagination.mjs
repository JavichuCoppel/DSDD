// Comprobaciones en Chrome del componente vivo «pagination» (DsPagination, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus
// utilidades. También cubre los campos de «pagination-item» (partOf: pagination, sin historia web propia): config.size, state.selected
// y state.disabled, con cubre('pagination-item', …), y su accesibilidad con porAccesible y `hijo: 'pagination-item'`.
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, movimiento }) {
  const c = contrato('pagination'), h = 'componentes-navegación-pagination-web--principal'
  const variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const TEMAS = ['', 'coppel-dark']
  const gIB = contrato('icon-button').config.find((x) => x.name === 'variant').tokenGroups['tertiary-neutral']

  // ── Lecturas ────────────────────────────────────────────────────────────────
  // La fila: cada pieza en orden (flecha, número, elipsis o texto), con lo que la identifica
  const LEER = `function(v){
    var nav = v.querySelector('nav'); if (!nav) return { hay: false, texto: v.textContent };
    var lis = [].slice.call(nav.querySelectorAll('ul > li'));
    var piezas = lis.map(function(li){
      var b = li.querySelector('button, a'), e = li.querySelector('[data-dsdd-pagination-ellipsis]'), t = li.querySelector('[data-dsdd-pagination-page-text]');
      if (e) return { tipo: 'elipsis', oculto: li.getAttribute('aria-hidden') };
      if (t) return { tipo: 'texto', texto: t.textContent };
      var flecha = li.hasAttribute('data-dsdd-pagination-prev') ? 'anterior' : li.hasAttribute('data-dsdd-pagination-next') ? 'siguiente' : null;
      return { tipo: flecha || 'numero', texto: b.textContent, tag: b.tagName, href: b.getAttribute('href'), actual: b.getAttribute('aria-current'), nombre: b.getAttribute('aria-label'),
        apagado: b.disabled === true || b.getAttribute('aria-disabled') === 'true' };
    });
    return { hay: true, nombre: nav.getAttribute('aria-label'), piezas: piezas,
      numeros: piezas.filter(function(p){ return p.tipo === 'numero' }).map(function(p){ return p.texto }).join(' '),
      fila: piezas.map(function(p){ return p.tipo === 'numero' ? p.texto : p.tipo === 'elipsis' ? '…' : p.tipo === 'texto' ? p.texto : p.tipo === 'anterior' ? '<' : '>' }).join(' '),
      actual: piezas.filter(function(p){ return p.actual === 'page' }).map(function(p){ return p.texto }).join(','),
      anterior: piezas[0] && piezas[0].tipo === 'anterior' ? piezas[0] : null, siguiente: piezas[piezas.length - 1] && piezas[piezas.length - 1].tipo === 'siguiente' ? piezas[piezas.length - 1] : null }
  }`
  const NUMERO = (n) => `function(v){ var b = [].slice.call(v.querySelectorAll('[data-dsdd-pagination-item]')).filter(function(x){ return x.textContent === '${n}' })[0]; if (b) b.click() }`
  const FLECHA = (cual) => `function(v){ var b = v.querySelector('[data-dsdd-pagination-${cual === 'anterior' ? 'prev' : 'next'}] button, [data-dsdd-pagination-${cual === 'anterior' ? 'prev' : 'next'}] a'); if (b) b.click() }`
  const desde = (antes, despues) => (despues || '').slice((antes || '').length)

  // ── Lo que se pinta: las páginas que se ven, la elipsis y la actual (siblingCount 1, por defecto) ──────────────────────
  const r1 = await medir(h, {}, '', LEER)
  comprobar('Pagination: la región se llama «Paginación» por defecto (accessibility.label)', !!r1 && r1.nombre === 'Paginación', r1 && r1.nombre)
  comprobar('Pagination página 1 de 10: < 1 2 3 4 5 … 10 >', !!r1 && r1.fila === '< 1 2 3 4 5 … 10 >', r1 && r1.fila)
  comprobar('Pagination: la elipsis está oculta a la tecnología de apoyo', !!r1 && r1.piezas.filter((p) => p.tipo === 'elipsis').every((p) => p.oculto === 'true'), r1 && JSON.stringify(r1.piezas.filter((p) => p.tipo === 'elipsis')))
  comprobar('Pagination: cada número se llama «Página N»', !!r1 && r1.piezas.filter((p) => p.tipo === 'numero').every((p) => p.nombre === `Página ${p.texto}`), r1 && r1.piezas.map((p) => p.nombre).join('|'))
  comprobar('Pagination: la página actual, y solo ella, lleva aria-current="page"', !!r1 && r1.actual === '1', r1 && r1.actual)
  const r5 = await medir(h, { page: 5 }, '', LEER)
  comprobar('Pagination página 5 de 10: < 1 … 4 5 6 … 10 > (siete posiciones como mucho)', !!r5 && r5.fila === '< 1 … 4 5 6 … 10 >', r5 && r5.fila)
  const r10 = await medir(h, { page: 10 }, '', LEER)
  comprobar('Pagination página 10 de 10: < 1 … 6 7 8 9 10 >', !!r10 && r10.fila === '< 1 … 6 7 8 9 10 >', r10 && r10.fila)

  // ── config.siblingCount: cuántas a cada lado de la actual; la primera y la última siempre ───────────────────────────────
  const s0 = await medir(h, { page: 5, siblingCount: 0 }, '', LEER)
  comprobar('Pagination siblingCount=0, página 5: < 1 … 5 … 10 >', !!s0 && s0.fila === '< 1 … 5 … 10 >', s0 && s0.fila)
  const s2 = await medir(h, { page: 5, siblingCount: 2 }, '', LEER)
  comprobar('Pagination siblingCount=2, página 5: < 1 2 3 4 5 6 7 … 10 >', !!s2 && s2.fila === '< 1 2 3 4 5 6 7 … 10 >', s2 && s2.fila)
  const sNeg = await medir(h, { page: 5, siblingCount: -2 }, '', LEER)
  comprobar('Pagination siblingCount negativo: cuenta como 0', !!sNeg && sNeg.fila === '< 1 … 5 … 10 >', sNeg && sNeg.fila)
  cubre('pagination', 'config.siblingCount')

  // ── Colores, medidas y letra del número (pagination-item.*), en los dos temas y en las dos tallas ───────────────────────
  const ITEM = (n) => `function(v){ var b = [].slice.call(v.querySelectorAll('[data-dsdd-pagination-item]')).filter(function(x){ return x.textContent === '${n}' })[0]; if (!b) return null; var s = getComputedStyle(b), r = b.getBoundingClientRect(); return { bg: s.backgroundColor, color: s.color, borde: s.borderTopColor, ancho: r.width, alto: r.height, minAncho: s.minWidth, letra: s.fontSize, peso: s.fontWeight, relleno: s.paddingLeft, radio: s.borderTopLeftRadius } }`
  for (const tema of TEMAS) {
    const t = tema || 'claro'
    const a = await medir(h, {}, tema, ITEM(1)), b = await medir(h, {}, tema, ITEM(2))
    comprobar(`PaginationItem actual [${t}]: relleno, texto y borde pagination-item.selected.*`, !!a && igualColor(a.bg, token('pagination-item.selected.bg.default', tema)) && igualColor(a.color, token('pagination-item.selected.text.default', tema)) && igualColor(a.borde, token('pagination-item.selected.border.default', tema)), a && `${a.bg} ${a.color} ${a.borde}`)
    comprobar(`PaginationItem actual [${t}]: en seminegrita (pagination-item.selected-font-weight)`, !!a && String(a.peso) === String(token('pagination-item.selected-font-weight')), a && a.peso)
    comprobar(`PaginationItem sin elegir [${t}]: transparente, texto pagination-item.unselected.text.default`, !!b && igualColor(b.bg, token('pagination-item.unselected.bg.default', tema)) && igualColor(b.color, token('pagination-item.unselected.text.default', tema)) && String(b.peso) === String(token('pagination-item.font-weight')), b && `${b.bg} ${b.color} ${b.peso}`)
  }
  cubre('pagination-item', 'state.selected')
  await porValor('PaginationItem', h, size, {
    leer: ITEM(2),
    esperado: (s) => ({ alto: token(`pagination-item.size.${s}.height`), minAncho: px(token(`pagination-item.size.${s}.min-width`)), letra: px(token(`pagination-item.size.${s}.font-size`)), relleno: px(token(`pagination-item.size.${s}.padding-horizontal`)), radio: px(token('pagination-item.radius')) }),
  })
  // Con tres o cuatro cifras la píldora crece a lo ancho, sin recortar el número
  const ancha = await medir(h, { totalPages: 1200, page: 1000 }, '', ITEM(1000))
  comprobar('PaginationItem con cuatro cifras: la píldora crece a lo ancho', !!ancha && ancha.ancho > token('pagination-item.size.md.min-width') && Math.abs(ancha.alto - token('pagination-item.size.md.height')) <= 0.5, ancha && `${ancha.ancho} × ${ancha.alto}`)
  cubre('pagination-item', 'config.size')

  // ── Las flechas SON el DsIconButton tertiary-neutral de la talla del Pagination (regla 31) ──────────────────────────────
  const FLECHAS = `function(v){ return ['prev', 'next'].map(function(k){ var b = v.querySelector('[data-dsdd-pagination-' + k + '] > *'); if (!b) return null; var s = getComputedStyle(b), r = b.getBoundingClientRect(), i = b.querySelector('svg'), ri = i && i.getBoundingClientRect();
    return { clase: b.classList.contains('dsdd-icon-button'), ancho: r.width, alto: r.height, bg: s.backgroundColor, color: s.color, borde: s.borderTopColor, icono: ri ? ri.width : 0, iconoOculto: i && i.getAttribute('aria-hidden'), apagado: b.disabled === true || b.getAttribute('aria-disabled') === 'true', nombre: b.getAttribute('aria-label'), trazo: i && i.querySelector('path') ? i.querySelector('path').getAttribute('d') : null, radio: s.borderTopLeftRadius } }) }`
  for (const s of size.values) for (const tema of TEMAS) {
    const t = `${s}${tema ? ' ' + tema : ''}`
    const [ant, sig] = (await medir(h, { size: s }, tema, FLECHAS)) || []
    const lado = token(`icon-button.size.${s}.height`)
    comprobar(`Pagination flechas [${t}]: son el DsIconButton (su receta, dsdd-icon-button)`, !!ant && !!sig && ant.clase && sig.clase, JSON.stringify([ant && ant.clase, sig && sig.clase]))
    comprobar(`Pagination flechas [${t}]: miden icon-button.size.${s}.height y su icono, icon-button.size.${s}.icon-size`, !!ant && !!sig && [ant, sig].every((x) => Math.abs(x.ancho - lado) <= 0.5 && Math.abs(x.alto - lado) <= 0.5 && Math.abs(x.icono - token(`icon-button.size.${s}.icon-size`)) <= 0.5), JSON.stringify([ant, sig].map((x) => x && [x.ancho, x.alto, x.icono])))
    comprobar(`Pagination flecha siguiente [${t}]: colores de ${gIB} (reposo)`, !!sig && igualColor(sig.bg, token(`${gIB}.bg.default`, tema)) && igualColor(sig.color, token(`${gIB}.icon.default`, tema)) && igualColor(sig.borde, token(`${gIB}.border.default`, tema)), sig && `${sig.bg} ${sig.color} ${sig.borde}`)
    comprobar(`Pagination flecha anterior en la página 1 [${t}]: deshabilitada, con los colores de ${gIB} deshabilitado`, !!ant && ant.apagado && igualColor(ant.color, token(`${gIB}.icon.disabled`, tema)) && igualColor(ant.bg, token(`${gIB}.bg.disabled`, tema)), ant && `${ant.apagado} ${ant.color}`)
  }
  const nombres = await medir(h, {}, '', FLECHAS)
  // Los iconos son los de la biblioteca: el trazo pintado es el de «anterior» y el de «siguiente» en generado/componentes/iconos.mjs
  const { TRAZOS } = await import('../../../generado/componentes/iconos.mjs')
  comprobar('Pagination flechas: la anterior lleva el icono «anterior» y la siguiente, «siguiente»', !!nombres && !!TRAZOS.anterior && !!TRAZOS.siguiente && nombres[0].trazo === TRAZOS.anterior.d && nombres[1].trazo === TRAZOS.siguiente.d, nombres && nombres.map((x) => (x.trazo || '').slice(0, 24)).join(' | '))
  comprobar('Pagination flechas: «Página anterior» y «Página siguiente», con el icono oculto al lector', !!nombres && nombres[0].nombre === 'Página anterior' && nombres[1].nombre === 'Página siguiente' && nombres.every((x) => x.iconoOculto === 'true'), nombres && nombres.map((x) => x.nombre).join('|'))
  // En su sitio: la anterior no se mueve entre la página 1 (deshabilitada) y la 2; la siguiente sigue la última en la página 10
  const SITIO = `function(v){ var a = v.querySelector('[data-dsdd-pagination-prev] > *').getBoundingClientRect(), u = v.querySelector('ul').lastElementChild; return { izq: a.left, ultima: u.hasAttribute('data-dsdd-pagination-next') } }`
  const p1 = await medir(h, { page: 1 }, '', SITIO), p2 = await medir(h, { page: 2 }, '', SITIO), p10 = await medir(h, { page: 10 }, '', LEER)
  comprobar('Pagination flecha anterior: deshabilitada en la página 1, en el mismo sitio que en la 2', !!p1 && !!p2 && p1.izq === p2.izq, p1 && p2 && `${p1.izq} y ${p2.izq}`)
  comprobar('Pagination flecha siguiente: deshabilitada en la última página y en su sitio (la última de la fila)', !!p10 && !!p10.siguiente && p10.siguiente.apagado && !!p10.anterior && !p10.anterior.apagado, p10 && JSON.stringify([p10.anterior, p10.siguiente]))

  // ── events.onPageChange y bindings.page, no controlado: un número, la siguiente, la anterior; la actual no emite ───────────
  await medir(h, {}, '', 'function(){ return true }')
  const e3 = await tras(NUMERO(3), EVENTOS), r3 = await tras('function(){}', LEER)
  comprobar('Pagination: pulsar el 3 emite onPageChange:3 y lo marca como actual (no controlado)', typeof e3 === 'string' && e3.includes('onPageChange:3') && !!r3 && r3.actual === '3', `${e3} · ${r3 && r3.actual}`)
  const e3b = await tras(NUMERO(3), EVENTOS)
  comprobar('Pagination: pulsar la página actual no emite', desde(e3, e3b) === '', desde(e3, e3b))
  const eS = await tras(FLECHA('siguiente'), EVENTOS), rS = await tras('function(){}', LEER)
  comprobar('Pagination: la flecha siguiente emite la página de al lado (4)', desde(e3b, eS) === ',onPageChange:4' && !!rS && rS.actual === '4', `${desde(e3b, eS)} · ${rS && rS.actual}`)
  const eA = await tras(FLECHA('anterior'), EVENTOS)
  comprobar('Pagination: la flecha anterior emite la página de al lado (3)', desde(eS, eA) === ',onPageChange:3', desde(eS, eA))
  await medir(h, {}, '', 'function(){ return true }')
  const eD0 = await tras('function(){}', EVENTOS), eD = await tras(FLECHA('anterior'), EVENTOS)
  comprobar('Pagination: la flecha deshabilitada no emite', desde(eD0, eD) === '', desde(eD0, eD))
  const noc = await medir(h, { defaultPage: 7 }, '', LEER)
  comprobar('Pagination no controlado: con defaultPage 7, empieza en la 7', !!noc && noc.actual === '7', noc && noc.actual)
  cubre('pagination', 'events.onPageChange')

  // controlado: porBinding y, al pulsar, se emite sin cambiar la actual
  await porBinding('pagination', h, de(c, 'bindings', 'page'), 4)
  await medir(h, { page: 5 }, '', 'function(){ return true }')
  const eC = await tras(NUMERO(6), EVENTOS), rC = await tras('function(){}', LEER)
  comprobar('Pagination controlado: pulsar el 6 emite onPageChange:6 y la actual sigue siendo la del page que recibe (5)', typeof eC === 'string' && eC.includes('onPageChange:6') && !!rC && rC.actual === '5', `${eC} · ${rC && rC.actual}`)

  // ── Teclado (activate): solo reciben el foco las flechas habilitadas y los números; Intro y Espacio activan ─────────────
  const FOCO = `function(v){ return [].slice.call(v.querySelectorAll('button, a, [tabindex]')).filter(function(e){ return !e.disabled && e.tabIndex >= 0 && (e.tagName !== 'A' || e.hasAttribute('href')) }).map(function(e){ return e.getAttribute('aria-label') }).join('|') }`
  const foco = await medir(h, {}, '', FOCO)
  comprobar('Pagination teclado: reciben el foco los números y la flecha habilitada; ni la elipsis ni la flecha deshabilitada', foco === 'Página 1|Página 2|Página 3|Página 4|Página 5|Página 10|Página siguiente', foco)
  await medir(h, {}, '', 'function(){ return true }')
  await tras(`function(v){ [].slice.call(v.querySelectorAll('[data-dsdd-pagination-item]'))[2].focus() }`, 'function(){ return true }')
  const k0 = await tras('function(){}', EVENTOS)
  await tecla('Enter', 'Enter', '\r')
  const k1 = await tras('function(){}', EVENTOS)
  comprobar('Pagination teclado: Intro sobre el 3 lo activa (onPageChange:3)', desde(k0, k1).includes('onPageChange:3'), desde(k0, k1))
  await tras(`function(v){ [].slice.call(v.querySelectorAll('[data-dsdd-pagination-item]'))[1].focus() }`, 'function(){ return true }')
  await tecla(' ', 'Space', ' ')
  const k2 = await tras('function(){}', EVENTOS)
  comprobar('Pagination teclado: Espacio sobre el 2 lo activa (onPageChange:2)', desde(k1, k2).includes('onPageChange:2'), desde(k1, k2))
  const anillo = await tras('function(){}', `function(){ var s = getComputedStyle(document.activeElement); return { estilo: s.outlineStyle, color: s.outlineColor, ancho: s.outlineWidth, offset: s.outlineOffset } }`)
  comprobar('PaginationItem foco de teclado: anillo pagination-item.selected.focus-ring', !!anillo && anillo.estilo === 'solid' && igualColor(anillo.color, token('pagination-item.selected.focus-ring')) && anillo.ancho === px(token('pagination-item.focus-ring.width')) && anillo.offset === px(token('pagination-item.focus-ring.offset')), anillo && JSON.stringify(anillo))

  // ── state.disabled del número (con getItemProps): no se pulsa, colores de deshabilitado ─────────────────────────────
  const dis = await medir(h, { itemDisabled: true }, '', ITEM(2))
  comprobar('PaginationItem deshabilitado: texto pagination-item.unselected.text.disabled', !!dis && igualColor(dis.color, token('pagination-item.unselected.text.disabled')) && igualColor(dis.bg, token('pagination-item.unselected.bg.disabled')), dis && `${dis.color} ${dis.bg}`)
  const disE0 = await tras('function(){}', EVENTOS), disE = await tras(NUMERO(2), EVENTOS), disR = await tras('function(){}', LEER)
  comprobar('PaginationItem deshabilitado: pulsarlo no emite ni cambia la actual', desde(disE0, disE) === '' && !!disR && disR.actual === '1' && disR.piezas.find((p) => p.texto === '2').apagado, `${desde(disE0, disE)} · ${disR && disR.actual}`)
  cubre('pagination-item', 'state.disabled')

  // ── Con dirección por página (getHref): enlaces; el deshabilitado, sin href y con aria-disabled ──────────────────────
  const enl = await medir(h, { conEnlaces: true }, '', LEER)
  const nums = enl ? enl.piezas.filter((p) => p.tipo === 'numero') : []
  comprobar('Pagination con getHref: cada número es un enlace con su dirección', nums.length > 0 && nums.every((p) => p.tag === 'A' && p.href === `#pagina-${p.texto}`), JSON.stringify(nums.map((p) => [p.tag, p.href])))
  comprobar('Pagination con getHref: la siguiente es un enlace a la página 2 y la anterior, deshabilitada sin dirección', !!enl && !!enl.siguiente && enl.siguiente.tag === 'A' && enl.siguiente.href === '#pagina-2' && !!enl.anterior && enl.anterior.tag === 'A' && enl.anterior.href === null && enl.anterior.apagado, enl && JSON.stringify([enl.anterior, enl.siguiente]))
  const enlR = await medir(h, { conEnlaces: true }, '', ITEM(1))
  comprobar('Pagination con getHref: la actual, rellena (pagination-item.selected.bg.default) y con aria-current', !!enlR && igualColor(enlR.bg, token('pagination-item.selected.bg.default')) && !!enl && enl.actual === '1', enlR && enlR.bg)
  const enlE = await tras(NUMERO(3), EVENTOS)
  comprobar('Pagination con getHref: pulsar un número emite onPageChange', typeof enlE === 'string' && enlE.includes('onPageChange:3'), enlE)
  const enlFoco = await medir(h, { conEnlaces: true }, '', FOCO)
  comprobar('Pagination con getHref: la flecha deshabilitada no recibe el foco', typeof enlFoco === 'string' && !enlFoco.includes('Página anterior') && enlFoco.includes('Página siguiente'), enlFoco)
  await medir(h, { conEnlaces: true, itemDisabled: true }, '', 'function(){ return true }')
  const enlD0 = await tras('function(){}', EVENTOS), enlD = await tras(NUMERO(2), EVENTOS), enlDR = await tras('function(){}', LEER)
  const dos = enlDR && enlDR.piezas.find((p) => p.texto === '2')
  comprobar('PaginationItem enlace deshabilitado: sin dirección, aria-disabled, y pulsarlo no emite', !!dos && dos.href === null && dos.apagado && desde(enlD0, enlD) === '' && enlDR.actual === '1', JSON.stringify(dos) + ' · ' + desde(enlD0, enlD))

  // ── config.variant: numbered y compact ──────────────────────────────────────────────────────────────────────────────
  const COMPACT = `function(v){ var t = v.querySelector('[data-dsdd-pagination-page-text]'); return { numeros: v.querySelectorAll('[data-dsdd-pagination-item]').length, texto: t ? t.textContent : null, color: t ? getComputedStyle(t).color : null, letra: t ? getComputedStyle(t).fontSize : null, oculto: t ? !!t.closest('[aria-hidden=true]') : null } }`
  await porValor('Pagination', h, variant, { temas: TEMAS, args: { page: 3 }, leer: COMPACT,
    esperado: (v) => (v === 'compact' ? { numeros: 0, texto: 'Página 3 de 10', oculto: false } : { numeros: 6, texto: null }) })
  for (const tema of TEMAS) {
    const r = await medir(h, { variant: 'compact', page: 3 }, tema, COMPACT)
    comprobar(`Pagination compact [${tema || 'claro'}]: el texto en pagination.current-page.text.default`, !!r && igualColor(r.color, token('pagination.current-page.text.default', tema)), r && r.color)
  }
  for (const s of size.values) {
    const r = await medir(h, { variant: 'compact', size: s }, '', COMPACT)
    comprobar(`Pagination compact size=${s}: letra pagination.size.${s}.font-size`, !!r && r.letra === px(token(`pagination.size.${s}.font-size`)), r && r.letra)
  }
  const cS = await medir(h, { variant: 'compact', page: 10 }, '', LEER)
  comprobar('Pagination compact: las dos flechas, la siguiente deshabilitada en la última', !!cS && !!cS.anterior && !!cS.siguiente && cS.siguiente.apagado && !cS.anterior.apagado, cS && cS.fila)
  cubre('pagination', 'config.variant', 'config.size')
  // Constraint del contrato: compact con siblingCount avisa; sin siblingCount, no
  const nA = avisos.length
  await medir(h, { variant: 'compact' }, '', 'function(){ return true }')
  const sinAviso = avisos.slice(nA).filter((a) => /siblingCount no hace nada/.test(a)).length
  await medir(h, { variant: 'compact', siblingCount: 2 }, '', 'function(){ return true }')
  const conAviso = avisos.slice(nA).filter((a) => /siblingCount no hace nada/.test(a)).length
  comprobar('Pagination compact con siblingCount: avisa (constraint del contrato); sin siblingCount, no', sinAviso === 0 && conAviso > 0, `${sinAviso} y ${conAviso}`)

  // ── config.fullWidth: las flechas a los extremos y los números centrados ───────────────────────────────────────────
  await porBooleano('pagination', h, de(c, 'config', 'fullWidth'), {})
  const GEO = `function(v){ var nav = v.querySelector('nav').getBoundingClientRect(), caja = v.querySelector('nav').parentElement.getBoundingClientRect(), a = v.querySelector('[data-dsdd-pagination-prev]').getBoundingClientRect(), s = v.querySelector('[data-dsdd-pagination-next]').getBoundingClientRect(), n = [].slice.call(v.querySelectorAll('[data-dsdd-pagination-item]')).map(function(x){ return x.parentElement.getBoundingClientRect() }); var i = Math.min.apply(null, n.map(function(r){ return r.left })), d = Math.max.apply(null, n.map(function(r){ return r.right })); return { nav: nav.width, caja: caja.width, prevIzq: a.left - caja.left, nextDer: caja.right - s.right, huecoIzq: i - a.right, huecoDer: s.left - d } }`
  const fw = await medir(h, { fullWidth: true }, '', GEO), nofw = await medir(h, { fullWidth: false }, '', GEO)
  comprobar('Pagination fullWidth: ocupa el ancho, la anterior al inicio y la siguiente al final', !!fw && Math.abs(fw.nav - fw.caja) <= 1 && Math.abs(fw.prevIzq) <= 1 && Math.abs(fw.nextDer) <= 1, fw && JSON.stringify(fw))
  comprobar('Pagination fullWidth: los números, centrados entre las dos flechas', !!fw && Math.abs(fw.huecoIzq - fw.huecoDer) <= 1 && fw.huecoIzq > token('pagination.gap'), fw && `${fw.huecoIzq} y ${fw.huecoDer}`)
  comprobar('Pagination sin fullWidth: la fila mide lo que su contenido, con pagination.gap entre piezas', !!nofw && nofw.nav < nofw.caja - 10 && Math.abs(nofw.huecoIzq - token('pagination.gap')) <= 0.5, nofw && JSON.stringify(nofw))
  cubre('pagination', 'config.fullWidth')

  // ── Límites: total 0, 1 y no numérico (no se pinta); página fuera de rango o no numérica; sin NaN en ninguna parte ───────
  const NADA = `function(v){ return { navs: v.querySelectorAll('nav').length, texto: v.textContent } }`
  for (const t of [0, 1, -3, 'abc']) {
    const r = await medir(h, { totalPages: t }, '', NADA)
    comprobar(`Pagination totalPages=${t}: no se pinta`, !!r && r.navs === 0, r && JSON.stringify(r))
  }
  const SIN_NAN = `function(v){ var t = v.textContent, a = [].slice.call(v.querySelectorAll('*')).map(function(e){ return [].slice.call(e.attributes).map(function(x){ return x.name + '=' + x.value }).join(' ') }).join(' '); return /NaN|undefined|Infinity/.test(t + ' ' + a) ? (t + ' ' + a).match(/.{0,40}(NaN|undefined|Infinity).{0,20}/)[0] : '' }`
  const casos = [[0, '1'], [-4, '1'], [99, '10'], ['abc', '1'], [2.7, '2']]
  for (const [p, esperado] of casos) for (const v of variant.values) {
    const r = await medir(h, { page: p, variant: v }, '', `function(v){ var t = v.querySelector('[data-dsdd-pagination-page-text]'); var a = v.querySelector('[aria-current=page]'); return { actual: a ? a.textContent : (t ? t.textContent.split(' ')[1] : null), sinNan: (${SIN_NAN})(v), prev: v.querySelector('[data-dsdd-pagination-prev] > *').disabled, next: v.querySelector('[data-dsdd-pagination-next] > *').disabled } }`)
    const apagadas = esperado === '1' ? r && r.prev === true && r.next === false : esperado === '10' ? r && r.next === true && r.prev === false : r && !r.prev && !r.next
    comprobar(`Pagination ${v} page=${p}: se lleva a la ${esperado}, sin NaN, y las flechas en su estado`, !!r && r.actual === esperado && r.sinNan === '' && apagadas === true, r && JSON.stringify(r))
  }
  const nanS = await medir(h, { page: 5, siblingCount: 'abc' }, '', `function(v){ return { fila: (${LEER})(v).fila, sinNan: (${SIN_NAN})(v) } }`)
  comprobar('Pagination siblingCount no numérico: el de por defecto (1), sin NaN', !!nanS && nanS.fila === '< 1 … 4 5 6 … 10 >' && nanS.sinNan === '', nanS && JSON.stringify(nanS))

  // ── «Reducir movimiento»: el número no anima su color ─────────────────────────────────────────────────────────────
  const TRANS = `function(v){ var s = getComputedStyle(v.querySelector('[data-dsdd-pagination-item]')); return s.transitionProperty + ' / ' + s.transitionDuration }`
  const anima = (x) => typeof x === 'string' && !/^none \//.test(x) && x.split(' / ')[1].split(',').some((d) => parseFloat(d) > 0)
  const con = await medir(h, {}, '', TRANS)
  await movimiento('reduce')
  const sin = await medir(h, {}, '', TRANS)
  await movimiento()
  comprobar('PaginationItem: anima el color sin reducir y no anima con «reducir movimiento»', anima(con) && typeof sin === 'string' && !anima(sin), `sin reducir=${con} · reduce=${sin}`)

  // ── Accesibilidad del hijo (pagination-item): componentId y accessibility.label, en la página 1 ────────────────────────
  await porAccesible('PaginationItem', h, 'componentId', { hijo: 'pagination-item', prop: 'itemTestId' })
  await porAccesible('PaginationItem', h, 'label', { hijo: 'pagination-item', prop: 'itemAriaLabel' })
}
