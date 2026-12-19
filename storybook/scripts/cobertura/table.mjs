// Comprobaciones en Chrome del componente vivo «table» (DsTable, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades. También cubre los campos de sus partes, sin historia web propia: «table-header-cell» (config.size, align, sortable y
// compact; state.sort y disabled; su componentId y accessibility.label) y «table-row» (config.size, striped, selectable y rowHeader;
// state.selected; su componentId y accessibility.selectionLabel), con cubre(…) y porAccesible con `hijo`.
// La composición (regla 31): la casilla ES el DsCheckbox, el pie el DsPagination, la carga el DsSkeleton, el dato principal el DsLink y
// las acciones el DsIconButton tertiary-neutral, todos del tamaño de la tabla; se mira su clase de receta y sus medidas.
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, movimiento, ventana, MOVIL, CENTINELA }) {
  const c = contrato('table'), ch = contrato('table-header-cell'), cr = contrato('table-row'), h = 'componentes-contenedores-table-web--principal'
  const TEMAS = ['', 'coppel-dark']
  const size = de(c, 'config', 'size')
  const desde = (antes, despues) => (despues || '').slice((antes || '').length)

  // ── Lecturas ────────────────────────────────────────────────────────────────
  const LEER = `function(v){
    var raiz = v.querySelector('[data-dsdd-table]'); if (!raiz) return { hay: false };
    var t = raiz.querySelector('table'), cap = t.querySelector('caption'), hs = [].slice.call(t.querySelectorAll('thead th')), rs = [].slice.call(t.querySelectorAll('tbody tr'));
    var est = function(e){ var s = getComputedStyle(e), r = e.getBoundingClientRect(); return { bg: s.backgroundColor, color: s.color, alto: r.height, ancho: r.width, arriba: r.top, izq: r.left, letra: s.fontSize, peso: s.fontWeight, pl: s.paddingLeft, pt: s.paddingTop, alinea: s.textAlign, borde: s.borderBottomColor, bordeAncho: s.borderBottomWidth, display: s.display, sombra: s.boxShadow, posicion: s.position, nums: s.fontVariantNumeric, blanco: s.whiteSpace } };
    var foco = document.activeElement;
    return { hay: true, tag: t.tagName, rol: t.getAttribute('role'), ocupada: t.getAttribute('aria-busy'), testid: t.getAttribute('data-testid'),
      titulo: cap && cap.querySelector('[data-dsdd-table-title]') ? cap.querySelector('[data-dsdd-table-title]').textContent : null, capLado: cap ? getComputedStyle(cap).captionSide : null,
      tituloEst: cap ? est(cap.querySelector('[data-dsdd-table-title]')) : null, descEst: cap && cap.querySelector('[data-dsdd-table-description-text]') ? est(cap.querySelector('[data-dsdd-table-description-text]')) : null,
      cabeceras: hs.map(function(x){ var b = x.querySelector('button[data-dsdd-table-sort]'), i = x.querySelector('[data-dsdd-table-sort-icon]'); return Object.assign(est(x), { texto: x.textContent, scope: x.getAttribute('scope'), sort: x.getAttribute('aria-sort'), boton: !!b, deshab: b ? b.disabled : null, icono: i ? i.getAttribute('data-sort') : null, iconoColor: i ? getComputedStyle(i).color : null, iconoAncho: i ? i.getBoundingClientRect().width : null, nombre: x.getAttribute('aria-label') || (b && b.getAttribute('aria-label')), botonEst: b ? est(b) : null, oculta: x.getBoundingClientRect().width <= 1 }) }),
      filas: rs.map(function(r){ return Object.assign(est(r), { value: r.getAttribute('data-value'), marcada: r.hasAttribute('data-selected'), cargando: r.hasAttribute('data-dsdd-table-loading-row'), vacia: r.hasAttribute('data-dsdd-table-empty-row'), testid: r.getAttribute('data-testid'),
        celdas: [].slice.call(r.children).map(function(d){ return Object.assign(est(d), { tag: d.tagName, scope: d.getAttribute('scope'), texto: d.textContent, colspan: d.colSpan, etiqueta: d.getAttribute('data-label'), antes: getComputedStyle(d, '::before').content }) }) }) }),
      casillas: [].slice.call(t.querySelectorAll('input[type=checkbox]')).map(function(i){ return { marcada: i.checked, mixta: i.indeterminate || i.closest('[data-state]') && i.closest('[data-state]').getAttribute('data-state') === 'indeterminate', deshab: i.disabled } }),
      pie: raiz.querySelector('[data-dsdd-table-footer]') ? { rango: raiz.querySelector('[data-dsdd-table-range]').textContent, vivo: raiz.querySelector('[data-dsdd-table-range]').getAttribute('aria-live'), paginacion: !!raiz.querySelector('[data-dsdd-pagination]'), actual: (raiz.querySelector('[aria-current=page]') || {}).textContent, numeros: raiz.querySelectorAll('[data-dsdd-pagination-item]').length } : null,
      aviso: (raiz.querySelector('[data-dsdd-table-aviso]') || {}).textContent, esqueletos: raiz.querySelectorAll('[data-dsdd-skeleton]').length,
      foco: foco ? { tag: foco.tagName, texto: (foco.textContent || '').trim().slice(0, 30), sort: !!foco.closest('[data-dsdd-table-sort]'), casilla: foco.type === 'checkbox', visible: foco.matches(':focus-visible') } : null }
  }`
  const PULSAR_ORDEN = (col) => `function(v){ var h = [].slice.call(v.querySelectorAll('thead th')).filter(function(x){ return x.textContent.indexOf(${JSON.stringify(col)}) >= 0 })[0]; h.querySelector('button').click() }`
  const MARCAR = (i) => `function(v){ v.querySelectorAll('tbody input[type=checkbox]')[${i}].click() }`
  const MARCAR_TODAS = `function(v){ v.querySelector('thead input[type=checkbox]').click() }`
  // Las columnas de la historia: Pedido, Cliente, Fecha, Importe, Entregado, Acciones (con selección, la casilla va antes)
  const COL = { pedido: 0, cliente: 1, fecha: 2, importe: 3, entregado: 4, acciones: 5 }

  // ── Lo que se pinta por defecto: marcado nativo, título y descripción arriba, una cabecera por columna, las filas ─────────
  const r0 = await medir(h, {}, '', LEER)
  comprobar('Table: marcado nativo (<table>, sin role grid), con caption arriba y el título', !!r0 && r0.hay && r0.tag === 'TABLE' && r0.rol === null && r0.titulo === 'Pedidos recientes' && r0.capLado === 'top', r0 && JSON.stringify([r0.tag, r0.rol, r0.titulo, r0.capLado]))
  comprobar('Table: una cabecera <th scope="col"> por columna y las cinco filas de la página', !!r0 && r0.cabeceras.length === 6 && r0.cabeceras.every((x) => x.scope === 'col') && r0.filas.length === 5, r0 && `${r0.cabeceras.length} · ${r0.filas.length}`)
  comprobar('Table: sin ordenar, ninguna columna lleva aria-sort ni flecha', !!r0 && r0.cabeceras.every((x) => x.sort === null && x.icono === null), r0 && r0.cabeceras.map((x) => x.sort).join(','))

  // ── config.size: alto de la cabecera y de las filas, letra, rellenos (table-header-cell.size.*, table-row.size.*, table.size.*) ──
  await porValor('table', h, size, {
    leer: LEER.replace('return { hay: true', 'var __o = { hay: true').replace(/\}\n  \}$/, '}; var hh = __o.cabeceras, ff = __o.filas[0].celdas; return { cabAlto: Math.round(hh[1].alto) + "px", cabLetra: hh[1].letra, cabRelleno: hh[1].pl, cabCompacta: hh[0].pl, ordenAlto: Math.round(hh[2].botonEst.alto) + "px", ordenRelleno: hh[2].botonEst.pl, filaAlto: Math.round(__o.filas[1].alto) + "px", letra: ff[1].letra, rellenoY: ff[1].pt, rellenoX: ff[1].pl, compacta: ff[2].pl } }'),
    esperado: (s) => ({
      cabAlto: px(token(`table-header-cell.size.${s}.height`) + token('table.header.border-width')), cabLetra: px(token(`table-header-cell.size.${s}.font-size`)), cabRelleno: px(token(`table.size.${s}.padding-horizontal`)),
      cabCompacta: px(token(`table.size.${s}.padding-horizontal-compact`)), ordenAlto: px(token(`table-header-cell.size.${s}.height`)), ordenRelleno: px(token(`table.size.${s}.padding-horizontal-compact`)),
      letra: px(token(`table-row.size.${s}.font-size`)), rellenoY: px(token(`table-row.size.${s}.padding-vertical`)), rellenoX: px(token(`table.size.${s}.padding-horizontal`)), compacta: px(token(`table.size.${s}.padding-horizontal-compact`)),
    }),
  })
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', LEER)
    // La fila sin dato secundario: el alto de table-row.size.<tamaño>.height como mínimo (la de cliente lleva dos líneas)
    const filaMin = token(`table-row.size.${s}.height`)
    comprobar(`TableRow size=${s}: cada fila mide al menos table-row.size.${s}.height`, !!r && r.filas.every((f) => f.alto >= filaMin - 0.5), r && r.filas.map((f) => f.alto).join(','))
    const sec = await medir(h, { size: s }, '', `function(v){ var d = v.querySelector('[data-dsdd-table-description]'), m = v.querySelector('[data-dsdd-table-main]'); return { letra: getComputedStyle(d).fontSize, color: getComputedStyle(d).color, peso: getComputedStyle(m).fontWeight, debajo: d.getBoundingClientRect().top >= m.getBoundingClientRect().bottom - 0.5, hueco: Math.round((d.getBoundingClientRect().top - m.getBoundingClientRect().bottom) * 10) / 10 } }`)
    comprobar(`TableRow size=${s}: el dato secundario va debajo, en table-row.size.${s}.secondary-font-size, separado table-row.description-gap`, !!sec && sec.letra === px(token(`table-row.size.${s}.secondary-font-size`)) && sec.debajo && Math.abs(sec.hueco - token('table-row.description-gap')) <= 0.5, sec && JSON.stringify(sec))
    comprobar(`TableRow size=${s}: en una celda combinada, el dato principal en table-row.emphasis-font-weight`, !!sec && String(sec.peso) === String(token('table-row.emphasis-font-weight')), sec && sec.peso)
  }
  cubre('table-header-cell', 'config.size')
  cubre('table-row', 'config.size')

  // ── Colores, en los dos temas: cabecera, filas, título, descripción, la línea de la cabecera y la de las filas, ✓ y ✗ ──────
  for (const tema of TEMAS) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, LEER)
    const hc = r && r.cabeceras[1], hb = r && r.cabeceras[2].botonEst, f = r && r.filas[0], d = f && f.celdas[1]
    comprobar(`TableHeaderCell [${t}]: fondo y texto table-header-cell.*.default`, !!hc && igualColor(hc.bg, token('table-header-cell.bg.default', tema)) && igualColor(hc.color, token('table-header-cell.text.default', tema)), hc && `${hc.bg} ${hc.color}`)
    comprobar(`TableHeaderCell que ordena [${t}]: el botón con fondo y texto table-header-cell.*.default`, !!hb && igualColor(hb.bg, token('table-header-cell.bg.default', tema)) && igualColor(hb.color, token('table-header-cell.text.default', tema)), hb && `${hb.bg} ${hb.color}`)
    comprobar(`Table [${t}]: la línea bajo la cabecera, table.header.border de table.header.border-width`, !!hc && igualColor(hc.borde, token('table.header.border.default', tema)) && hc.bordeAncho === px(token('table.header.border-width')), hc && `${hc.borde} ${hc.bordeAncho}`)
    comprobar(`TableRow [${t}]: fondo y texto table-row.default.*`, !!f && igualColor(f.bg, token('table-row.default.bg.default', tema)) && igualColor(f.color, token('table-row.default.text.default', tema)), f && `${f.bg} ${f.color}`)
    comprobar(`TableRow [${t}]: la línea de debajo, table-row.default.border de table-row.border-width`, !!d && igualColor(d.borde, token('table-row.default.border.default', tema)) && d.bordeAncho === px(token('table-row.border-width')), d && `${d.borde} ${d.bordeAncho}`)
    comprobar(`Table [${t}]: título table.caption.* y descripción table.description.*`, !!r && igualColor(r.tituloEst.color, token('table.caption.text.default', tema)) && r.tituloEst.letra === px(token('table.caption.font-size')) && String(r.tituloEst.peso) === String(token('table.caption.font-weight')) && igualColor(r.descEst.color, token('table.description.text.default', tema)) && r.descEst.letra === px(token('table.description.font-size')), r && JSON.stringify([r.tituloEst.color, r.tituloEst.letra, r.descEst.color]))
    const fondo = await medir(h, {}, tema, `function(v){ return getComputedStyle(v.querySelector('table')).backgroundColor }`)
    comprobar(`Table [${t}]: fondo table.bg.default`, igualColor(fondo, token('table.bg.default', tema)), fondo)
    const iconos = await medir(h, {}, tema, `function(v){ var s = v.querySelector('[data-dsdd-table-check][data-incluido]'), n = v.querySelector('[data-dsdd-table-check][data-excluido]'); return { si: getComputedStyle(s).color, no: getComputedStyle(n).color, siD: s.querySelector('path').getAttribute('d'), noD: n.querySelector('path').getAttribute('d'), ocultos: [s, n].map(function(x){ return x.getAttribute('aria-hidden') + ':' + x.nextElementSibling.textContent + ':' + x.nextElementSibling.getBoundingClientRect().width }), ancho: s.getBoundingClientRect().width } }`)
    comprobar(`TableRow celda de sí o no [${t}]: ✓ en table-row.included.icon y ✗ en table-row.excluded.icon`, !!iconos && igualColor(iconos.si, token('table-row.included.icon.default', tema)) && igualColor(iconos.no, token('table-row.excluded.icon.default', tema)), iconos && `${iconos.si} ${iconos.no}`)
    comprobar(`TableRow celda de sí o no [${t}]: el icono, oculto al lector, y su texto, solo para él`, !!iconos && iconos.ocultos[0] === 'true:Entregado:1' && iconos.ocultos[1] === 'true:No entregado:1', iconos && iconos.ocultos.join(' · '))
    comprobar(`TableRow descripción [${t}]: table-row.description.text`, igualColor((await medir(h, {}, tema, `function(v){ return getComputedStyle(v.querySelector('[data-dsdd-table-description]')).color }`)), token('table-row.description.text.default', tema)), '')
  }
  const ic = await medir(h, {}, '', `function(v){ var s = v.querySelector('[data-dsdd-table-check][data-incluido] path').getAttribute('d'), n = v.querySelector('[data-dsdd-table-check][data-excluido] path').getAttribute('d'), w = v.querySelector('[data-dsdd-table-check]').getBoundingClientRect().width; return { distintos: s !== n, ancho: w } }`)
  comprobar('TableRow celda de sí o no: ✓ y ✗ son iconos distintos, de table-row.size.md.icon-size', !!ic && ic.distintos && Math.abs(ic.ancho - token('table-row.size.md.icon-size')) <= 0.5, ic && JSON.stringify(ic))

  // ── config.align: end alinea la cabecera y sus celdas al final, con cifras de ancho fijo ────────────────────────────
  const al = await medir(h, {}, '', LEER)
  const imp = al && al.cabeceras[COL.importe], celImp = al && al.filas[0].celdas[COL.importe], celCli = al && al.filas[0].celdas[COL.cliente]
  comprobar('TableHeaderCell align=end: la cabecera y sus celdas, a la derecha y con tabular-nums', !!imp && imp.botonEst && (al.cabeceras[COL.importe].alinea === 'end' || al.cabeceras[COL.importe].alinea === 'right') && (celImp.alinea === 'end' || celImp.alinea === 'right') && celImp.nums === 'tabular-nums', al && JSON.stringify([imp.alinea, celImp.alinea, celImp.nums]))
  const importeDerecha = await medir(h, {}, '', `function(v){ var th = v.querySelectorAll('thead th')[3], b = th.querySelector('button'), l = b.querySelector('[data-dsdd-table-header-label]'); var td = v.querySelectorAll('tbody tr')[0].children[3]; var rng = document.createRange(); rng.selectNodeContents(td); var rt = rng.getBoundingClientRect(); return { etiqueta: Math.round(th.getBoundingClientRect().right - l.getBoundingClientRect().right), dato: Math.round(td.getBoundingClientRect().right - rt.right) } }`)
  comprobar('TableHeaderCell align=end: el título y el dato quedan pegados al final de su celda (con el relleno compacto)', !!importeDerecha && importeDerecha.dato === token('table.size.md.padding-horizontal-compact') && importeDerecha.etiqueta <= token('table.size.md.padding-horizontal-compact') + token('table-header-cell.size.md.icon-size') + token('table-header-cell.gap') + 1, importeDerecha && JSON.stringify(importeDerecha))
  comprobar('TableHeaderCell align=start: Cliente, a la izquierda', !!celCli && (celCli.alinea === 'start' || celCli.alinea === 'left'), celCli && celCli.alinea)
  cubre('table-header-cell', 'config.align')

  // ── config.compact (de la cabecera): relleno reducido y sin partir el dato ─────────────────────────────────────────
  await porBooleano('table', h, de(ch, 'config', 'compact'), { args: { ancho: 1400 } })
  const comp = await medir(h, { compact: true }, '', LEER), noComp = await medir(h, { compact: false }, '', LEER)
  comprobar('TableHeaderCell compact: cabecera y celdas con table.size.md.padding-horizontal-compact y sin partir', !!comp && comp.cabeceras[COL.fecha].botonEst.pl === px(token('table.size.md.padding-horizontal-compact')) && comp.filas[0].celdas[COL.fecha].pl === px(token('table.size.md.padding-horizontal-compact')) && comp.filas[0].celdas[COL.fecha].blanco === 'nowrap', comp && JSON.stringify([comp.cabeceras[COL.fecha].botonEst.pl, comp.filas[0].celdas[COL.fecha].pl, comp.filas[0].celdas[COL.fecha].blanco]))
  comprobar('TableHeaderCell sin compact: el relleno de table.size.md.padding-horizontal', !!noComp && noComp.filas[0].celdas[COL.fecha].pl === px(token('table.size.md.padding-horizontal')) && noComp.filas[0].celdas[COL.fecha].blanco !== 'nowrap', noComp && noComp.filas[0].celdas[COL.fecha].pl)
  cubre('table-header-cell', 'config.compact')

  // ── config.sortable y state.sort: ordenar, invertir y cambiar de columna; aria-sort y la flecha ───────────────────────
  await porBooleano('table', h, de(ch, 'config', 'sortable'), {})
  const noOrd = await medir(h, { sortable: false }, '', LEER)
  comprobar('TableHeaderCell sin sortable: la cabecera es texto, sin botón', !!noOrd && noOrd.cabeceras.every((x) => !x.boton), noOrd && noOrd.cabeceras.map((x) => x.boton).join(','))
  await medir(h, {}, '', 'function(){ return true }')
  const o0 = await tras('function(){}', EVENTOS)
  const o1 = await tras(PULSAR_ORDEN('Fecha'), LEER), oe1 = await tras('function(){}', EVENTOS)
  comprobar('TableHeaderCell: pulsar Fecha la ordena en ascending (aria-sort y flecha chevron-up)', !!o1 && o1.cabeceras[COL.fecha].sort === 'ascending' && o1.cabeceras[COL.fecha].icono === 'ascending' && o1.cabeceras.filter((x) => x.sort).length === 1, o1 && JSON.stringify(o1.cabeceras.map((x) => [x.sort, x.icono])))
  comprobar('Table onSortColumnChange: se emite con la columna (y no el sentido, que ya era ascending)', desde(o0, oe1) === 'onSortColumnChange:fecha', desde(o0, oe1))
  const o2 = await tras(PULSAR_ORDEN('Fecha'), LEER), oe2 = await tras('function(){}', EVENTOS)
  comprobar('TableHeaderCell: pulsar la ordenada invierte el sentido (descending, chevron-down)', !!o2 && o2.cabeceras[COL.fecha].sort === 'descending' && o2.cabeceras[COL.fecha].icono === 'descending', o2 && o2.cabeceras[COL.fecha].sort)
  comprobar('Table onSortDirectionChange: se emite con el sentido nuevo, sin cambiar la columna', desde(oe1, oe2) === ',onSortDirectionChange:descending', desde(oe1, oe2))
  const o3 = await tras(PULSAR_ORDEN('Importe'), LEER), oe3 = await tras('function(){}', EVENTOS)
  comprobar('TableHeaderCell: pulsar otra la ordena en ascending y quita el orden de la anterior', !!o3 && o3.cabeceras[COL.importe].sort === 'ascending' && o3.cabeceras[COL.fecha].sort === null && o3.cabeceras[COL.fecha].icono === null, o3 && JSON.stringify(o3.cabeceras.map((x) => x.sort)))
  comprobar('Table: ordenar por otra emite la columna y el sentido que vuelve a ascending', desde(oe2, oe3) === ',onSortColumnChange:importe,onSortDirectionChange:ascending', desde(oe2, oe3))
  // La flecha: chevron-up en ascending y chevron-down en descending, de table-header-cell.size.md.icon-size y table-header-cell.icon
  const flecha = await medir(h, { defaultSortColumn: 'fecha', defaultSortDirection: 'descending' }, '', `function(v){ var i = v.querySelector('[data-dsdd-table-sort-icon]'); return { d: i.querySelector('path').getAttribute('d'), color: getComputedStyle(i).color, ancho: i.getBoundingClientRect().width, oculta: i.getAttribute('aria-hidden'), detras: i.getBoundingClientRect().left >= i.previousElementSibling.getBoundingClientRect().right } }`)
  const flechaA = await medir(h, { defaultSortColumn: 'fecha' }, '', `function(v){ return v.querySelector('[data-dsdd-table-sort-icon] path').getAttribute('d') }`)
  comprobar('TableHeaderCell state.sort: la flecha va detrás del título, oculta al lector, de table-header-cell.size.md.icon-size y table-header-cell.icon.default', !!flecha && flecha.detras && flecha.oculta === 'true' && Math.abs(flecha.ancho - token('table-header-cell.size.md.icon-size')) <= 0.5 && igualColor(flecha.color, token('table-header-cell.icon.default')), flecha && JSON.stringify(flecha))
  comprobar('TableHeaderCell state.sort: ascending y descending llevan flechas distintas', !!flecha && typeof flechaA === 'string' && flechaA !== flecha.d, `${flechaA && flechaA.slice(0, 20)} · ${flecha && flecha.d.slice(0, 20)}`)
  // Las rows llegan ordenadas por la historia: la tabla no reordena, pero su orden se ve en los datos que recibe
  cubre('table-header-cell', 'config.sortable', 'state.sort')

  // ── bindings.sortColumn y sortDirection: controlados (porBinding, y pulsar emite sin cambiar) y no controlados ────────
  await porBinding('table', h, de(c, 'bindings', 'sortColumn'), 'fecha')
  await porBinding('table', h, de(c, 'bindings', 'sortDirection'), 'descending', { args: { sortColumn: 'fecha' } })
  await medir(h, { sortColumn: 'fecha', sortDirection: 'ascending' }, '', 'function(){ return true }')
  const s0 = await tras('function(){}', EVENTOS)
  const sR = await tras(PULSAR_ORDEN('Importe'), LEER), s1 = await tras('function(){}', EVENTOS)
  comprobar('Table sortColumn controlado: pulsar otra emite su columna…', desde(s0, s1).includes('onSortColumnChange:importe'), desde(s0, s1))
  comprobar('Table sortColumn controlado: …y la ordenada sigue siendo la del valor que recibe', !!sR && sR.cabeceras[COL.fecha].sort === 'ascending' && sR.cabeceras[COL.importe].sort === null, sR && JSON.stringify(sR.cabeceras.map((x) => x.sort)))
  const sD = await tras(PULSAR_ORDEN('Fecha'), LEER), s2 = await tras('function(){}', EVENTOS)
  comprobar('Table sortDirection controlado: pulsar la ordenada emite descending y sigue en ascending', desde(s1, s2).includes('onSortDirectionChange:descending') && !!sD && sD.cabeceras[COL.fecha].sort === 'ascending', `${desde(s1, s2)} · ${sD && sD.cabeceras[COL.fecha].sort}`)
  const sNoC = await medir(h, { defaultSortColumn: 'importe', defaultSortDirection: 'descending' }, '', LEER)
  comprobar('Table no controlada: defaultSortColumn y defaultSortDirection fijan el orden de partida', !!sNoC && sNoC.cabeceras[COL.importe].sort === 'descending', sNoC && sNoC.cabeceras[COL.importe].sort)

  // ── state.disabled de la cabecera: no ordena, no avisa, y su color es el de deshabilitada ─────────────────────────────
  for (const tema of TEMAS) {
    const r = await medir(h, { headerDisabled: true }, tema, LEER)
    const b = r && r.cabeceras[COL.fecha]
    comprobar(`TableHeaderCell disabled [${tema || 'claro'}]: botón deshabilitado con el texto table-header-cell.text.disabled`, !!b && b.deshab === true && igualColor(b.botonEst.color, token('table-header-cell.text.disabled', tema)), b && `${b.deshab} ${b.botonEst && b.botonEst.color}`)
  }
  await medir(h, { headerDisabled: true }, '', 'function(){ return true }')
  const hd0 = await tras('function(){}', EVENTOS)
  const hdR = await tras(PULSAR_ORDEN('Fecha'), LEER), hd1 = await tras('function(){}', EVENTOS)
  comprobar('TableHeaderCell disabled: pulsarla no ordena ni emite', !!hdR && hdR.cabeceras[COL.fecha].sort === null && desde(hd0, hd1) === '', desde(hd0, hd1))
  cubre('table-header-cell', 'state.disabled')

  // ── config.selectionMode, config.selectable y la casilla (DsCheckbox): marcar una, todas y el estado mixto ──────────────
  await porValor('table', h, de(c, 'config', 'selectionMode'), {
    leer: `function(v){ return { casillas: v.querySelectorAll('input[type=checkbox]').length, columnas: v.querySelectorAll('thead th').length } }`,
    esperado: (m) => (m === 'multiple' ? { casillas: 6, columnas: 7 } : { casillas: 0, columnas: 6 }),
  })
  await porBooleano('table', h, de(cr, 'config', 'selectable'), {})
  cubre('table-row', 'config.selectable')
  const CASILLA = `function(v){ var r = []; [].slice.call(v.querySelectorAll('[data-dsdd-table-select-row], [data-dsdd-table-select-all]')).forEach(function(c){ var k = c.querySelector('[data-dsdd-checkbox]'), ctl = k && k.querySelector('[data-part=control]'), ro = k && k.querySelector('[data-part=root]'); r.push({ es: !!k && !!ro, caja: ctl ? getComputedStyle(ctl).height : '', oculta: k ? k.querySelector('[data-part=label]').getBoundingClientRect().width <= 1 : null }) }); return r }`
  for (const s of size.values) {
    const k = await medir(h, { selectionMode: 'multiple', size: s }, '', CASILLA)
    comprobar(`Table selección size=${s}: cada casilla ES un DsCheckbox ${s} (su marca y su caja checkbox.size.${s}.box), con la etiqueta oculta`, Array.isArray(k) && k.length === 6 && k.every((x) => x.es && x.caja === px(token(`checkbox.size.${s}.box`)) && x.oculta), JSON.stringify(k && k[0]))
  }
  await medir(h, { selectionMode: 'multiple' }, '', 'function(){ return true }')
  const m0 = await tras('function(){}', EVENTOS)
  const m1 = await tras(MARCAR(0), LEER), me1 = await tras('function(){}', EVENTOS)
  comprobar('TableRow state.selected: marcar la casilla selecciona la fila (data-selected y casilla marcada)', !!m1 && m1.filas[0].marcada && m1.casillas[1].marcada && !m1.filas[1].marcada, m1 && JSON.stringify(m1.filas.map((f) => f.marcada)))
  comprobar('Table onSelectionChange: se emite con la lista nueva', desde(m0, me1) === 'onSelectionChange:1042', desde(m0, me1))
  comprobar('Table selección: seleccionar todo queda mixto con una de cinco', !!m1 && m1.casillas[0].mixta && !m1.casillas[0].marcada, m1 && JSON.stringify(m1.casillas[0]))
  for (const tema of TEMAS) {
    await medir(h, { selectionMode: 'multiple', defaultSelectedRows: ['1042'] }, tema, 'function(){ return true }')
    const r = await tras('function(){}', LEER)
    const f = r && r.filas[0]
    comprobar(`TableRow seleccionada [${tema || 'claro'}]: fondo y texto table-row.selected.*`, !!f && f.marcada && igualColor(f.bg, token('table-row.selected.bg.default', tema)) && igualColor(f.color, token('table-row.selected.text.default', tema)), f && `${f.bg} ${f.color}`)
    comprobar(`TableRow seleccionada [${tema || 'claro'}]: la franja de inicio, table-row.indicator de table-row.indicator-width`, !!f && typeof f.celdas[0].sombra === 'string' && igualColor((f.celdas[0].sombra.match(/rgba?\([^)]*\)/) || [''])[0], token('table-row.indicator.default', tema)) && f.celdas[0].sombra.includes(`${token('table-row.indicator-width')}px 0px 0px 0px inset`), f && f.celdas[0].sombra)
  }
  await medir(h, { selectionMode: 'multiple' }, '', 'function(){ return true }')
  const a0 = await tras('function(){}', EVENTOS)
  const aT = await tras(MARCAR_TODAS, LEER), ae1 = await tras('function(){}', EVENTOS)
  comprobar('Table seleccionar todo: marca las filas de la página', !!aT && aT.filas.every((f) => f.marcada) && aT.casillas[0].marcada, aT && JSON.stringify(aT.filas.map((f) => f.marcada)))
  comprobar('Table seleccionar todo: onSelectionChange con las cinco', desde(a0, ae1) === 'onSelectionChange:1042|1043|1044|1045|1046', desde(a0, ae1))
  const aN = await tras(MARCAR_TODAS, LEER), ae2 = await tras('function(){}', EVENTOS)
  comprobar('Table seleccionar todo, otra vez: las desmarca y emite la lista vacía', !!aN && aN.filas.every((f) => !f.marcada) && desde(ae1, ae2) === ',onSelectionChange:', desde(ae1, ae2))
  const nomTodo = await medir(h, { selectionMode: 'multiple' }, '', `function(v){ var i = v.querySelector('thead input[type=checkbox]'); return i.labels && i.labels[0] ? i.labels[0].textContent : (i.closest('label') || {}).textContent }`)
  comprobar('Table seleccionar todo: su nombre es «Seleccionar todo»', nomTodo === 'Seleccionar todo', nomTodo)
  // Teclado (toggle): Espacio sobre la casilla de una fila la marca
  await medir(h, { selectionMode: 'multiple' }, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelectorAll('tbody input[type=checkbox]')[1].focus() }`, 'function(){ return true }')
  const k0 = await tras('function(){}', EVENTOS)
  await tecla(' ', 'Space', ' ')
  const kS = await tras('function(){}', LEER), k1 = await tras('function(){}', EVENTOS)
  comprobar('Table teclado: Espacio en la casilla de una fila la marca y emite', !!kS && kS.filas[1].marcada && desde(k0, k1) === 'onSelectionChange:1043', desde(k0, k1))

  // ── bindings.selectedRows: controlado (porBinding, y marcar emite sin cambiar) y no controlado ──────────────────────
  await porBinding('table', h, de(c, 'bindings', 'selectedRows'), ['1043'], { args: { selectionMode: 'multiple' } })
  await medir(h, { selectionMode: 'multiple', selectedRows: ['1043'] }, '', 'function(){ return true }')
  const c0 = await tras('function(){}', EVENTOS)
  const cR = await tras(MARCAR(0), LEER), c1 = await tras('function(){}', EVENTOS)
  comprobar('Table selectedRows controlado: marcar otra emite la lista con las dos…', desde(c0, c1) === 'onSelectionChange:1043|1042', desde(c0, c1))
  comprobar('Table selectedRows controlado: …y sigue marcada solo la que dice el valor', !!cR && !cR.filas[0].marcada && cR.filas[1].marcada, cR && JSON.stringify(cR.filas.map((f) => f.marcada)))
  const nAv = avisos.length
  await medir(h, { selectedRows: ['1043'] }, '', 'function(){ return true }')
  comprobar('Table selectedRows sin multiple: avisa en la consola (restricción del contrato)', avisos.slice(nAv).some((a) => /DsTable: sin selectionMode multiple/.test(a)), avisos.slice(nAv).join(' | ').slice(0, 200))
  cubre('table-row', 'state.selected')

  // ── config.striped (de la Table y de la fila): una de cada dos con table-row.striped ───────────────────────────────
  await porBooleano('table', h, de(c, 'config', 'striped'), {})
  for (const tema of TEMAS) {
    const r = await medir(h, { striped: true }, tema, LEER)
    const par = r && r.filas[1], impar = r && r.filas[0]
    comprobar(`TableRow striped [${tema || 'claro'}]: la segunda fila con table-row.striped.* y la primera sin bandas`, !!par && igualColor(par.bg, token('table-row.striped.bg.default', tema)) && igualColor(par.color, token('table-row.striped.text.default', tema)) && igualColor(impar.bg, token('table-row.default.bg.default', tema)), par && `${par.bg} ${impar.bg}`)
  }
  cubre('table-row', 'config.striped')
  // Sin bandas, el cursor resalta la fila (table-row.default.bg.hover); con bandas, no: la regla está en la hoja y excluye las tablas con bandas
  const reglaHover = await medir(h, {}, '', `function(){ var n = []; function ver(l){ [].slice.call(l || []).forEach(function(x){ var t = x.selectorText || ''; if (t.indexOf(':not([data-striped])') >= 0 && t.indexOf(':hover') >= 0 && t.indexOf('data-selected') >= 0) n.push(t); if (x.cssRules) ver(x.cssRules) }) } [].slice.call(document.styleSheets).forEach(function(h){ try { ver(h.cssRules) } catch (e) {} }); return n.length }`)
  comprobar('TableRow: el resaltado del cursor está en la hoja, solo sin bandas y sin seleccionar', typeof reglaHover === 'number' && reglaHover > 0, reglaHover)

  // ── config.rowHeader (de la Table y de la fila): la primera celda es th scope="row", en seminegrita ───────────────────
  await porBooleano('table', h, de(c, 'config', 'rowHeader'), {})
  const rh = await medir(h, { rowHeader: true }, '', LEER), rhNo = await medir(h, {}, '', LEER)
  comprobar('TableRow rowHeader: la primera celda es <th scope="row"> en table-row.emphasis-font-weight', !!rh && rh.filas.every((f) => f.celdas[0].tag === 'TH' && f.celdas[0].scope === 'row' && String(f.celdas[0].peso) === String(token('table-row.emphasis-font-weight'))), rh && JSON.stringify(rh.filas[0].celdas[0]).slice(0, 120))
  comprobar('TableRow sin rowHeader: todas las celdas son <td>', !!rhNo && rhNo.filas.every((f) => f.celdas.every((x) => x.tag === 'TD')), '')
  const rhSel = await medir(h, { rowHeader: true, selectionMode: 'multiple' }, '', LEER)
  comprobar('TableRow rowHeader con selección: la cabecera de fila es la primera celda de datos, tras la casilla', !!rhSel && rhSel.filas[0].celdas[0].tag === 'TD' && rhSel.filas[0].celdas[1].scope === 'row', rhSel && rhSel.filas[0].celdas.map((x) => x.tag).join(','))
  cubre('table-row', 'config.rowHeader')

  // ── config.stickyHeader: en un marco que se desplaza, la cabecera se queda arriba (table.header.layer) ───────────────────
  await porBooleano('table', h, de(c, 'config', 'stickyHeader'), { args: { alto: 260 } })
  const FIJA = `function(v){ var m = v.querySelector('[data-dsdd-table-marco]'); m.scrollTop = 160; }`
  const LEER_FIJA = `function(v){ var m = v.querySelector('[data-dsdd-table-marco]'), th = v.querySelector('thead th'); return { marco: Math.round(m.getBoundingClientRect().top), cab: Math.round(th.getBoundingClientRect().top), z: getComputedStyle(th).zIndex, pos: getComputedStyle(th).position, desplazado: m.scrollTop } }`
  await medir(h, { alto: 260, stickyHeader: true }, '', 'function(){ return true }')
  const fija = await tras(FIJA, LEER_FIJA)
  await medir(h, { alto: 260 }, '', 'function(){ return true }')
  const suelta = await tras(FIJA, LEER_FIJA)
  comprobar('Table stickyHeader: desplazado el marco, la cabecera sigue arriba, en table.header.layer', !!fija && fija.desplazado > 0 && fija.cab === fija.marco && fija.pos === 'sticky' && String(fija.z) === String(token('table.header.layer')), fija && JSON.stringify(fija))
  comprobar('Table sin stickyHeader: la cabecera se va con el desplazamiento', !!suelta && suelta.desplazado > 0 && suelta.cab < suelta.marco, suelta && JSON.stringify(suelta))

  // ── config.showPagination, config.pageSize, data.totalRows y bindings.page: el pie con el rango y el DsPagination ─────────
  await porBooleano('table', h, de(c, 'config', 'showPagination'), {})
  const p0 = await medir(h, { showPagination: true }, '', LEER)
  comprobar('Table showPagination: el rango «1–5 de 23», que se anuncia (aria-live polite)', !!p0 && !!p0.pie && p0.pie.rango === '1–5 de 23' && p0.pie.vivo === 'polite', p0 && JSON.stringify(p0.pie))
  comprobar('Table showPagination: el Pagination con las páginas de totalRows y pageSize (5), en la 1', !!p0 && !!p0.pie && p0.pie.paginacion && p0.pie.actual === '1' && p0.pie.numeros === 5, p0 && JSON.stringify(p0.pie))
  const PAG = `function(v){ var p = v.querySelector('[data-dsdd-table-footer] [data-dsdd-pagination]'), b = p && p.querySelector('[data-dsdd-pagination-next-button]'), n = p && p.querySelector('[data-dsdd-pagination-item]'), pie = v.querySelector('[data-dsdd-table-footer]'), r = v.querySelector('[data-dsdd-table-range]'); return { es: !!p, flecha: b ? Math.round(b.getBoundingClientRect().height) : 0, flechaClase: b ? b.className : '', numero: n ? Math.round(n.getBoundingClientRect().height) : 0, rangoIzq: r.getBoundingClientRect().left <= p.getBoundingClientRect().left, letra: getComputedStyle(r).fontSize, color: getComputedStyle(r).color, hueco: Math.round(pie.getBoundingClientRect().top - v.querySelector('table').getBoundingClientRect().bottom) } }`
  for (const s of size.values) {
    const r = await medir(h, { showPagination: true, size: s }, '', PAG)
    comprobar(`Table pie size=${s}: es el DsPagination ${s} (su marca, flechas DsIconButton de icon-button.size.${s}.height y números de pagination-item.size.${s}.height)`, !!r && r.es && r.flecha === token(`icon-button.size.${s}.height`) && /\bdsdd-icon-button\b/.test(r.flechaClase) && r.numero === token(`pagination-item.size.${s}.height`), r && JSON.stringify(r))
  }
  for (const tema of TEMAS) {
    const r = await medir(h, { showPagination: true }, tema, PAG)
    comprobar(`Table pie [${tema || 'claro'}]: el rango al inicio, en table.range.*, separado de la tabla table.gap`, !!r && r.rangoIzq && r.letra === px(token('table.range.font-size')) && igualColor(r.color, token('table.range.text.default', tema)) && r.hueco === token('table.gap'), r && JSON.stringify(r))
  }
  await medir(h, { showPagination: true }, '', 'function(){ return true }')
  const g0 = await tras('function(){}', EVENTOS)
  const g1 = await tras(`function(v){ v.querySelector('[data-dsdd-pagination-next-button]').click() }`, LEER), ge1 = await tras('function(){}', EVENTOS)
  comprobar('Table onPageChange: la flecha siguiente emite 2, el rango pasa a «6–10 de 23» y las filas son las de la página 2', desde(g0, ge1) === 'onPageChange:2' && !!g1 && g1.pie.rango === '6–10 de 23' && g1.filas[0].value === '1047', `${desde(g0, ge1)} · ${g1 && g1.pie.rango} · ${g1 && g1.filas[0].value}`)
  const ult = await medir(h, { showPagination: true, defaultPage: 5 }, '', LEER)
  comprobar('Table no controlada: defaultPage 5 es la última, con el rango «21–23 de 23»', !!ult && ult.pie.rango === '21–23 de 23' && ult.pie.actual === '5', ult && ult.pie.rango)
  const pg10 = await medir(h, { showPagination: true, pageSize: 10, filas: 10 }, '', LEER)
  comprobar('Table config.pageSize 10: tres páginas y el rango «1–10 de 23»', !!pg10 && pg10.pie.rango === '1–10 de 23' && pg10.pie.numeros === 3, pg10 && JSON.stringify(pg10.pie))
  cubre('table', 'config.pageSize')
  await porBinding('table', h, de(c, 'bindings', 'page'), 3, { args: { showPagination: true } })
  await medir(h, { showPagination: true, page: 3 }, '', 'function(){ return true }')
  const pc0 = await tras('function(){}', EVENTOS)
  const pcR = await tras(`function(v){ v.querySelector('[data-dsdd-pagination-next-button]').click() }`, LEER), pc1 = await tras('function(){}', EVENTOS)
  comprobar('Table page controlado: la flecha emite 4 y la página sigue siendo la 3', desde(pc0, pc1) === 'onPageChange:4' && !!pcR && pcR.pie.actual === '3' && pcR.pie.rango === '11–15 de 23', `${desde(pc0, pc1)} · ${pcR && pcR.pie.actual}`)
  // Restricción del contrato: con showPagination y sin totalRows, sin pie y un aviso
  const nAv2 = avisos.length
  const sinTotal = await medir(h, { showPagination: true, totalRows: null }, '', LEER)
  comprobar('Table showPagination sin totalRows: no pinta el pie y avisa en la consola', !!sinTotal && sinTotal.pie === null && avisos.slice(nAv2).some((a) => /DsTable: con showPagination hace falta totalRows/.test(a)), sinTotal && JSON.stringify(sinTotal.pie))
  cubre('table', 'data.totalRows')

  // ── state.loading: filas de DsSkeleton text, aria-busy y nada responde ────────────────────────────────────────────────
  await porBooleano('table', h, de(c, 'state', 'loading'), {})
  const ld = await medir(h, { loading: true, selectionMode: 'multiple', showPagination: true }, '', LEER)
  comprobar('Table loading: tres filas de esqueleto en lugar de los datos, con la cabecera a la vista', !!ld && ld.filas.length === 3 && ld.filas.every((f) => f.cargando) && ld.cabeceras.length === 7, ld && ld.filas.length)
  comprobar('Table loading: aria-busy en la tabla', !!ld && ld.ocupada === 'true', ld && ld.ocupada)
  comprobar('Table loading: las cabeceras que ordenan y la casilla de seleccionar todo, deshabilitadas', !!ld && ld.cabeceras.filter((x) => x.boton).every((x) => x.deshab) && ld.casillas.length === 1 && ld.casillas[0].deshab, ld && JSON.stringify(ld.casillas))
  const esq = await medir(h, { loading: true }, '', `function(v){ var s = [].slice.call(v.querySelectorAll('[data-dsdd-table-loading-row] [data-dsdd-skeleton]')); var l = s[0] && s[0].querySelector('span'); return { n: s.length, todos: s.every(function(x){ var y = x.querySelectorAll('span'); return y.length === 1 && y[0].getAttribute('aria-hidden') === 'true' }), alto: l ? Math.round(l.getBoundingClientRect().height) : 0, fondo: l ? getComputedStyle(l).backgroundColor : '' } }`)
  comprobar('Table loading: cada celda ES un DsSkeleton text de una línea (su marca, skeleton.text.height y skeleton.text.bg, oculto al lector)', !!esq && esq.n === 18 && esq.todos && esq.alto === token('skeleton.text.height') && igualColor(esq.fondo, token('skeleton.text.bg.default')), esq && JSON.stringify(esq))
  await medir(h, { loading: true, showPagination: true }, '', 'function(){ return true }')
  const l0 = await tras('function(){}', EVENTOS)
  await tras(PULSAR_ORDEN('Fecha'), 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-pagination-next-button]').click() }`, 'function(){ return true }')
  const l1 = await tras('function(){}', EVENTOS)
  comprobar('Table loading: ni ordenar ni cambiar de página responden', desde(l0, l1) === '', desde(l0, l1))
  // Al terminar de cargar se anuncia cuántas filas hay: se cambia el arg sin navegar, como lo haría quien la usa
  const id = h
  await medir(h, { loading: true }, '', 'function(){ return true }')
  const tras0 = await tras(`function(){ window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId: ${JSON.stringify(id)}, updatedArgs: { loading: false } }) }`, LEER)
  comprobar('Table al terminar de cargar: pinta las filas y anuncia «5 filas» (aria-live polite)', !!tras0 && tras0.filas.length === 5 && !tras0.filas[0].cargando && tras0.aviso === '5 filas', tras0 && `${tras0.filas.length} · «${tras0.aviso}»`)
  await medir(h, { loading: true, filas: 0 }, '', 'function(){ return true }')
  const tras1 = await tras(`function(){ window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId: ${JSON.stringify(id)}, updatedArgs: { loading: false } }) }`, LEER)
  comprobar('Table al terminar de cargar sin filas: anuncia el mensaje de vacía', !!tras1 && tras1.aviso === 'Aún no tienes pedidos', tras1 && tras1.aviso)
  cubre('table', 'state.loading')

  // ── data.emptyMessage: la tabla sin filas, con el mensaje centrado bajo la cabecera ───────────────────────────────────
  for (const tema of TEMAS) {
    const r = await medir(h, { filas: 0 }, tema, LEER)
    const cel = r && r.filas[0] && r.filas[0].celdas[0]
    comprobar(`Table sin filas [${tema || 'claro'}]: una fila con el mensaje en una celda de todas las columnas, centrado, en table.empty-message.*`, !!cel && r.filas.length === 1 && r.filas[0].vacia && cel.texto === 'Aún no tienes pedidos' && cel.colspan === 6 && cel.alinea === 'center' && cel.letra === px(token('table.empty-message.font-size')) && igualColor(cel.color, token('table.empty-message.text.default', tema)) && cel.pt === px(token('table.empty-message.padding-vertical')), cel && JSON.stringify(cel).slice(0, 200))
  }
  const vaciaSel = await medir(h, { filas: 0, selectionMode: 'multiple' }, '', LEER)
  comprobar('Table sin filas con selección: el mensaje ocupa también la columna de la casilla, y seleccionar todo queda deshabilitada', !!vaciaSel && vaciaSel.filas[0].celdas[0].colspan === 7 && vaciaSel.casillas[0].deshab, vaciaSel && JSON.stringify(vaciaSel.casillas))
  const porDefecto = await medir(h, { filas: 0, emptyMessage: '' }, '', LEER)
  comprobar('Table sin filas y con un mensaje vacío: no se queda sin texto (o se ve vacía)', !!porDefecto && porDefecto.filas.length === 1, porDefecto && porDefecto.filas.length)
  cubre('table', 'data.emptyMessage')

  // ── Composición: el dato principal ES un DsLink md y las acciones SON DsIconButton tertiary-neutral del tamaño de la tabla ──
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', `function(v){ var td = v.querySelector('tbody tr').children; var a = td[0].querySelector('a'), bs = [].slice.call(td[5].querySelectorAll('button')); return { link: !!a && a.hasAttribute('data-dsdd-link') && a.getAttribute('href') === '#pedido-1042', letraLink: a ? getComputedStyle(a).fontSize : '', acciones: bs.length, iconBtn: bs.every(function(b){ return /\\bdsdd-icon-button\\b/.test(b.className) && !!b.getAttribute('aria-label') }), alto: bs[0] ? Math.round(bs[0].getBoundingClientRect().height) : 0, fondo: bs[0] ? getComputedStyle(bs[0]).backgroundColor : '', icono: bs[0] ? getComputedStyle(bs[0]).color : '' } }`)
    comprobar(`TableRow size=${s}: el dato principal ES un DsLink md (su marca y su letra link.size.md)`, !!r && r.link && r.letraLink === px(token('link.size.md.font-size')), r && JSON.stringify(r))
    comprobar(`TableRow size=${s}: las acciones SON DsIconButton tertiary-neutral ${s} (su receta, icon-button.size.${s}.height y los colores de tertiary-neutral), con su nombre`, !!r && r.acciones === 2 && r.iconBtn && r.alto === token(`icon-button.size.${s}.height`) && igualColor(r.fondo, token('icon-button.tertiary-neutral.bg.default')) && igualColor(r.icono, token('icon-button.tertiary-neutral.icon.default')), r && JSON.stringify(r))
  }

  // ── config.mobileLayout, por debajo del breakpoint sm: stacked (pares cabecera–valor) y scroll (a lo ancho, la primera fija) ──
  await ventana(MOVIL)
  const ancho = await medir(h, {}, '', `function(){ return { ancho: window.innerWidth, sm: window.matchMedia('(max-width: ${token('breakpoint.sm') - 0.02}px)').matches } }`)
  comprobar('Table en el teléfono: la ventana está por debajo de breakpoint.sm', !!ancho && ancho.sm && ancho.ancho < token('breakpoint.sm'), ancho && JSON.stringify(ancho))
  await porValor('table', h, de(c, 'config', 'mobileLayout'), {
    args: { ancho: 360 },
    leer: `function(v){ var r = v.querySelector('tbody tr'), td = r.children[1], s = v.querySelector('[data-dsdd-table-scroll]'); return { fila: getComputedStyle(r).display, antes: getComputedStyle(td, '::before').content, desplaza: s ? s.scrollWidth > s.clientWidth : false } }`,
    esperado: (m) => (m === 'stacked' ? { fila: 'flex', antes: '"Cliente"', desplaza: false } : { fila: 'table-row', antes: 'none', desplaza: true }),
  })
  const ap = await medir(h, { ancho: 360, selectionMode: 'multiple' }, '', LEER)
  const visibles = ap && ap.cabeceras.filter((x) => !x.oculta).map((x) => x.texto)
  comprobar('Table stacked en el teléfono: de la cabecera solo se ven seleccionar todo y las que ordenan; las demás siguen para el lector', !!ap && visibles.length === 3 && visibles.includes('Fecha') && visibles.includes('Importe') && ap.cabeceras.filter((x) => x.oculta).every((x) => x.texto.length > 0), visibles && visibles.join(','))
  const pares = await medir(h, { ancho: 360 }, '', `function(v){ var r = v.querySelector('tbody tr'), s = getComputedStyle(r), td = r.children[1], b = getComputedStyle(td, '::before'); return { pad: s.paddingTop, gap: s.rowGap, par: getComputedStyle(td).rowGap, color: b.color, ancho: Math.round(r.getBoundingClientRect().width), marco: Math.round(v.querySelector('[data-dsdd-table-marco]').getBoundingClientRect().width) } }`)
  comprobar('Table stacked: cada registro con table.stacked.padding y table.stacked.gap; cada par con table.stacked.pair-gap y la etiqueta en table.stacked.label.text, sin desbordar', !!pares && pares.pad === px(token('table.stacked.padding')) && pares.gap === px(token('table.stacked.gap')) && pares.par === px(token('table.stacked.pair-gap')) && igualColor(pares.color, token('table.stacked.label.text.default')) && pares.ancho <= pares.marco, pares && JSON.stringify(pares))
  const sc = await medir(h, { ancho: 360, mobileLayout: 'scroll' }, '', `function(v){ var s = v.querySelector('[data-dsdd-table-scroll]'), td = v.querySelector('tbody tr').children[0]; var izq0 = td.getBoundingClientRect().left; s.scrollLeft = 120; return { rol: s.getAttribute('role'), tab: s.getAttribute('tabindex'), nombre: s.getAttribute('aria-label'), pos: getComputedStyle(td).position, quieta: Math.abs(td.getBoundingClientRect().left - izq0) <= 1, otra: v.querySelector('tbody tr').children[1].getBoundingClientRect().left } }`)
  comprobar('Table scroll en el teléfono: el contenedor se desplaza con el teclado (tabindex 0, region con el título) y la primera columna queda fija', !!sc && sc.rol === 'region' && sc.tab === '0' && sc.nombre === 'Pedidos recientes' && sc.pos === 'sticky' && sc.quieta, sc && JSON.stringify(sc))
  await ventana()
  const esc = await medir(h, { mobileLayout: 'scroll' }, '', `function(v){ var s = v.querySelector('[data-dsdd-table-scroll]'); return { tab: s.getAttribute('tabindex'), fila: getComputedStyle(v.querySelector('tbody tr')).display, pos: getComputedStyle(v.querySelector('tbody td')).position } }`)
  const escS = await medir(h, {}, '', `function(v){ return { fila: getComputedStyle(v.querySelector('tbody tr')).display, antes: getComputedStyle(v.querySelector('tbody td'), '::before').content } }`)
  comprobar('Table en escritorio: scroll no se desplaza (sin tabindex) ni fija la columna; stacked es una tabla normal', !!esc && esc.tab === null && esc.fila === 'table-row' && esc.pos !== 'sticky' && !!escS && escS.fila === 'table-row' && escS.antes === 'none', JSON.stringify([esc, escS]))

  // ── Teclado (activate): Tab llega a la primera cabecera que ordena con su anillo; Intro y Espacio ordenan ──────────────
  await medir(h, {}, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const t1 = await tras('function(){}', `function(v){ var b = document.activeElement, s = getComputedStyle(b); return { orden: !!b.closest('[data-dsdd-table-sort]'), texto: b.textContent, visible: b.matches(':focus-visible'), color: s.outlineColor, ancho: s.outlineWidth, offset: s.outlineOffset, estilo: s.outlineStyle } }`)
  comprobar('Table teclado: Tab llega primero a la cabecera Fecha, con foco de teclado', !!t1 && t1.orden && t1.texto === 'Fecha' && t1.visible, t1 && JSON.stringify(t1))
  comprobar('TableHeaderCell foco de teclado: anillo table-header-cell.focus-ring de table-header-cell.focus-ring-width, dentro de la celda', !!t1 && t1.estilo === 'solid' && igualColor(t1.color, token('table-header-cell.focus-ring')) && t1.ancho === px(token('table-header-cell.focus-ring-width')) && t1.offset === px(token('table-header-cell.focus-ring-offset')), t1 && JSON.stringify(t1))
  const tk0 = await tras('function(){}', EVENTOS)
  await tecla('Enter', 'Enter', '\r')
  const tk1 = await tras('function(){}', EVENTOS)
  comprobar('Table teclado: Intro en la cabecera la ordena', desde(tk0, tk1) === 'onSortColumnChange:fecha', desde(tk0, tk1))
  await tecla(' ', 'Space', ' ')
  const tk2 = await tras('function(){}', EVENTOS)
  comprobar('Table teclado: Espacio en la ordenada invierte el sentido', desde(tk1, tk2) === ',onSortDirectionChange:descending', desde(tk1, tk2))
  await tecla('Tab', 'Tab', '')
  await tecla('Tab', 'Tab', '')
  const t3 = await tras('function(){}', `function(v){ var a = document.activeElement, f = v.querySelector('tbody tr'); return { tag: a.tagName, enPrimera: f.contains(a), texto: a.textContent } }`)
  comprobar('Table teclado: tras las cabeceras, Tab llega al enlace del primer registro (el primero tras ordenar)', !!t3 && t3.tag === 'A' && t3.enPrimera, t3 && JSON.stringify(t3))
  // Con selección, la casilla de seleccionar todo es lo primero
  await medir(h, { selectionMode: 'multiple' }, '', 'function(){ return true }')
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const t4 = await tras('function(){}', LEER)
  comprobar('Table teclado con selección: Tab llega primero a seleccionar todo', !!t4 && t4.foco && t4.foco.casilla, t4 && JSON.stringify(t4.foco))

  // ── Accesibilidad: el nombre de la tabla es su título; el de la cabecera y la casilla, de los hijos ────────────────────
  const nAv3 = avisos.length
  const sinT = await medir(h, { sinTitulo: true }, '', LEER)
  comprobar('Table sin título: se pinta igual y avisa en la consola de que no tiene nombre', !!sinT && sinT.filas.length === 5 && avisos.slice(nAv3).some((a) => /DsTable: sin título/.test(a)), avisos.slice(nAv3).join(' | ').slice(0, 160))
  await porAccesible('TableHeaderCell', h, 'componentId', { hijo: 'table-header-cell', prop: 'headerTestId' })
  await porAccesible('TableHeaderCell', h, 'label', { hijo: 'table-header-cell', prop: 'headerAriaLabel' })
  await porAccesible('TableHeaderCell sin ordenar', h, 'label', { hijo: 'table-header-cell', prop: 'headerAriaLabel', args: { sortable: false } })
  await porAccesible('TableRow', h, 'componentId', { hijo: 'table-row', prop: 'rowTestId' })
  await porAccesible('TableRow', h, 'selectionLabel', { hijo: 'table-row', prop: 'rowSelectionLabel', args: { selectionMode: 'multiple' } })

  // ── «Reducir movimiento»: el color de la cabecera que ordena y el de la fila animan; con reduce, no ────────────────────
  const TRANS = `function(v){ var b = getComputedStyle(v.querySelector('[data-dsdd-table-sort]')), r = getComputedStyle(v.querySelector('tbody tr')); return [b.transitionProperty + ' / ' + b.transitionDuration, r.transitionProperty + ' / ' + r.transitionDuration] }`
  const anima = (x) => typeof x === 'string' && !/^none \//.test(x) && x.split(' / ')[1].split(',').some((d) => parseFloat(d) > 0)
  const con = await medir(h, {}, '', TRANS)
  await movimiento('reduce')
  const sin = await medir(h, {}, '', TRANS)
  await movimiento()
  comprobar('Table: la cabecera que ordena y la fila animan su color (table-header-cell y table-row.transition-duration)', Array.isArray(con) && con.every(anima) && con[0].endsWith(`${token('table-header-cell.transition-duration') / 1000}s`) && con[1].endsWith(`${token('table-row.transition-duration') / 1000}s`), JSON.stringify(con))
  comprobar('Table con «reducir movimiento»: no animan', Array.isArray(sin) && sin.every((x) => !anima(x)), JSON.stringify(sin))

  // ── CDS-T76: «Acciones» es visible en escritorio; la celda de acciones usa table-row.actions.padding-vertical ─────────────
  const rAccH = await medir(h, {}, '', `function(v){
    var cabs = [].slice.call(v.querySelectorAll('[data-dsdd-table-header-cell]'));
    var cab = cabs.find(function(c){ return c.textContent.trim() === 'Acciones' });
    if (!cab) return null;
    var r = cab.getBoundingClientRect();
    return { w: r.width, clip: getComputedStyle(cab).overflow }
  }`)
  comprobar('TableHeaderCell «Acciones»: visible en escritorio (ancho > 1 px, sin recorte)', !!rAccH && rAccH.w > 1, rAccH && JSON.stringify(rAccH))
  const rAccC = await medir(h, { size: 'md' }, '', `function(v){
    var celdas = [].slice.call(v.querySelectorAll('[data-dsdd-table-cell][data-con-acciones]'));
    if (!celdas.length) return null;
    return { paddingBlock: getComputedStyle(celdas[0]).paddingBlock }
  }`)
  comprobar('TableRow celda de acciones: paddingBlock table-row.actions.padding-vertical', !!rAccC && rAccC.paddingBlock === px(token('table-row.actions.padding-vertical')), rAccC && rAccC.paddingBlock)

  cubre('table', 'config.size', 'config.selectionMode', 'config.mobileLayout', 'events.onSortColumnChange', 'events.onSortDirectionChange', 'events.onSelectionChange', 'events.onPageChange')
}
