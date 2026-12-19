// Comprobaciones en Chrome del componente vivo «description-list» (DsDescriptionList, CDS-T116 F5, tanda T5), y de su fila
// «description-list-item» (partOf: description-list, sin historia web propia): sus campos se comprueban aquí y se declaran con
// cubre('description-list-item', …). Las llama cobertura-vivos.mjs con sus utilidades. La historia pinta tres filas: la primera con las
// props de los controles, «Envío · Gratis» y el total destacado.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porAccesible, tecla, letra, avisos }) {
  const c = contrato('description-list'), cf = contrato('description-list-item'), h = 'componentes-contenedores-descriptionlist-web--principal'
  const size = de(c, 'config', 'size'), valueType = de(cf, 'config', 'valueType'), action = de(cf, 'config', 'action')
  // Todo lo que se mide de la lista, en claves planas: el título, el dl y cada fila (f0, f1, f2) con su término, su valor, su acción y su
  // separador. Geometría en px relativos a la fila
  const LEER = `function(v){ var w = v.querySelector('[data-dsdd-description-list]'); if (!w) return null; var dl = w.querySelector('dl'), t = w.querySelector('h1,h2,h3,h4,h5,h6,p'), o = {};
    o.dlTag = dl ? dl.tagName : null; o.dlRol = dl ? dl.getAttribute('role') : null; o.dlEtiqueta = dl ? dl.getAttribute('aria-labelledby') : null; o.testid = dl ? dl.getAttribute('data-testid') : null;
    o.titulo = t ? t.tagName + ':' + t.textContent : null; o.tituloId = t ? t.id : null;
    if (t) { var st = getComputedStyle(t); o.tituloColor = st.color; o.tituloLetra = st.fontSize; o.tituloPeso = st.fontWeight }
    var hijos = dl ? [].slice.call(dl.children) : []; o.filas = hijos.length; o.soloDivs = hijos.every(function(x){ return x.tagName === 'DIV' && x.getAttribute('role') === null });
    hijos.forEach(function(f, i){ var p = 'f' + i, b = f.getBoundingClientRect(), sf = getComputedStyle(f), dt = f.querySelector('dt'), dds = f.querySelectorAll('dd'), dd = dds[0], ac = dds[1],
        bt = dt.getBoundingClientRect(), bd = dd.getBoundingClientRect(), st = getComputedStyle(dt), sd = getComputedStyle(dd), d = f.querySelector('.dsdd-divider'), pr = dd.querySelector('[data-dsdd-price]'), pp = pr && pr.querySelector('[data-parte=price]'),
        a = ac && ac.querySelector('a'), btn = ac && ac.querySelector('button');
      o[p + 'Hijos'] = [].slice.call(f.children).map(function(x){ return x.tagName }).join(',');
      o[p + 'Testid'] = f.getAttribute('data-testid'); o[p + 'Clases'] = f.className;
      o[p + 'Arriba'] = sf.paddingTop; o[p + 'Abajo'] = sf.paddingBottom; o[p + 'Letra'] = sf.fontSize;
      o[p + 'Termino'] = dt.textContent; o[p + 'TerminoColor'] = st.color; o[p + 'TerminoPeso'] = st.fontWeight;
      o[p + 'Valor'] = dd.textContent; o[p + 'ValorColor'] = sd.color; o[p + 'ValorPeso'] = sd.fontWeight; o[p + 'ValorAlinea'] = sd.textAlign;
      o[p + 'Lado'] = Math.round(bd.left - bt.right) >= 0 && Math.abs(bd.top - bt.top) < 1 ? 'al lado' : bd.top >= bt.bottom - 0.5 && Math.abs(bd.left - bt.left) < 1 ? 'debajo' : 'otro';
      o[p + 'Columnas'] = Math.abs(bt.width - bd.width) < 1 ? 'iguales' : 'distintas';
      o[p + 'ValorFin'] = Math.round((ac ? ac.getBoundingClientRect().left - parseFloat(sf.columnGap) : b.right) - (pr ? pr.getBoundingClientRect().right : bd.right));
      o[p + 'Precio'] = pr ? pp.textContent : null; o[p + 'PrecioLetra'] = pp ? getComputedStyle(pp).fontSize : null; o[p + 'PrecioColor'] = pr ? getComputedStyle(pr).color : null;
      o[p + 'Accion'] = a ? 'link' : btn ? 'icon-button' : ac ? 'otro' : 'none';
      if (a) { var sa = getComputedStyle(a), tx = a.querySelector('[data-dsdd-link-texto]'), ba = a.getBoundingClientRect(); o[p + 'Link'] = JSON.stringify({ marca: a.hasAttribute('data-dsdd-link'), texto: a.textContent, color: sa.color, letra: sa.fontSize, raya: tx ? getComputedStyle(tx).textDecorationLine : null, fin: Math.round(b.right - ba.right) }) }
      if (btn) { var sb = getComputedStyle(btn), si = btn.querySelector('svg'); o[p + 'Boton'] = JSON.stringify({ clase: btn.className, nombre: btn.getAttribute('aria-label'), alto: sb.height, color: sb.color, fondo: sb.backgroundColor, fin: Math.round(b.right - btn.getBoundingClientRect().right) }) }
      if (d) { var sdv = getComputedStyle(d), bdv = d.getBoundingClientRect(), oc = d.closest('[aria-hidden=true]');
        o[p + 'Linea'] = JSON.stringify({ color: sdv.borderTopColor, grosor: sdv.borderTopWidth, oculta: !!oc && f.contains(oc), dentroDd: !!d.closest('dd'), abajo: Math.round(b.bottom - bdv.bottom), izq: Math.round(bdv.left - b.left), der: Math.round(b.right - bdv.right) }) }
      else o[p + 'Linea'] = null });
    return o }`
  const linea = (r, p) => (r && r[p + 'Linea'] ? JSON.parse(r[p + 'Linea']) : null)
  const json = (r, k) => (r && r[k] ? JSON.parse(r[k]) : null)

  // --- Semántica: un dl nativo sin rol, nombrado por el título (un h3 por defecto), con una fila div por dato que solo lleva dt y dd
  const base = await medir(h, {}, '', LEER)
  comprobar('DescriptionList: un dl sin rol añadido, con un div por fila (dt y dd dentro)', !!base && base.dlTag === 'DL' && base.dlRol === null && base.filas === 3 && base.soloDivs && base.f0Hijos === 'DT,DD' && base.f2Hijos === 'DT,DD', base && `${base.dlTag} ${base.dlRol} ${base.filas} ${base.f0Hijos}`)
  comprobar('DescriptionList data.title: un h3 con id, y el dl lo cita con aria-labelledby', !!base && base.titulo === 'H3:Resumen de compra' && !!base.tituloId && base.dlEtiqueta === base.tituloId, base && `${base.titulo} ${base.dlEtiqueta}`)
  const sinTitulo = await medir(h, { title: '' }, '', LEER)
  comprobar('DescriptionList título vacío: sin encabezado y sin aria-labelledby', !!sinTitulo && sinTitulo.titulo === null && sinTitulo.dlEtiqueta === null, sinTitulo && `${sinTitulo.titulo} ${sinTitulo.dlEtiqueta}`)
  // --- Colores del título y de las filas, en los dos temas
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, {}, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`DescriptionList${t}: el título con description-list.title.*`, !!r && igualColor(r.tituloColor, token('description-list.title.text.default', tema)) && r.tituloLetra === px(token('description-list.title.font-size')) && r.tituloPeso === String(token('description-list.title.font-weight')), r && `${r.tituloColor} ${r.tituloLetra} ${r.tituloPeso}`)
    comprobar(`DescriptionListItem${t}: el término y el valor con sus colores y la letra de la fila`, !!r && igualColor(r.f0TerminoColor, token('description-list-item.term.text.default', tema)) && igualColor(r.f0ValorColor, token('description-list-item.value.text.default', tema)) && r.f0Letra === px(token('description-list-item.font-size')) && r.f0TerminoPeso === String(token('description-list-item.font-weight')), r && `${r.f0TerminoColor} ${r.f0ValorColor} ${r.f0Letra}`)
  }
  // --- config.size: el relleno de arriba y abajo de cada fila (la lista lo pone en todas)
  await porValor('DescriptionList', h, size, { leer: LEER, esperado: (s) => { const p = px(token(`description-list-item.size.${s}.padding-vertical`)); return { f0Arriba: p, f0Abajo: p, f2Arriba: p, f2Abajo: p } } })
  // --- config.orientation: horizontal, el término y el valor en dos columnas iguales; vertical, el término encima del valor
  await porValor('DescriptionList', h, de(c, 'config', 'orientation'), { leer: LEER, esperado: (o) => (o === 'horizontal' ? { f0Lado: 'al lado', f0Columnas: 'iguales', f1Lado: 'al lado' } : { f0Lado: 'debajo', f1Lado: 'debajo' }) })
  // --- config.valueAlign (solo en horizontal): end lleva el valor al final de su columna, también el Price
  await porValor('DescriptionList', h, de(c, 'config', 'valueAlign'), { leer: LEER, esperado: (a) => (a === 'end' ? { f1ValorAlinea: 'end', f1ValorFin: 0, f2ValorFin: 0 } : { f1ValorAlinea: 'start' }) })
  // Restricción del contrato (warning): en vertical, valueAlign no hace nada y avisa
  let n0 = avisos.length
  const vert = await medir(h, { orientation: 'vertical', valueAlign: 'end' }, '', LEER)
  comprobar('DescriptionList vertical con valueAlign end: el valor sigue al principio y avisa', !!vert && vert.f1ValorAlinea === 'start' && avisos.slice(n0).some((x) => /DsDescriptionList: en vertical el valor va debajo/.test(String(x))), vert && `${vert.f1ValorAlinea} · ${avisos.slice(n0).join(' | ').slice(0, 80)}`)

  // --- config.divider y regla 31: el separador ES un DsDivider subtle (su clase, su color en los dos temas y su grosor), pegado al borde
  // inferior de cada fila salvo la última, de lado a lado, dentro de un dd y oculto al lector
  await porBooleano('DescriptionList', h, de(c, 'config', 'divider'))
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, {}, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    const ok = (l) => !!l && igualColor(l.color, token('divider.subtle.border.default', tema)) && l.grosor === px(token('divider.border-width')) && l.oculta && l.dentroDd && l.abajo === 0 && l.izq === 0 && l.der === 0
    comprobar(`DescriptionList divider${t}: entre filas, un DsDivider subtle al pie de la fila, de lado a lado, oculto al lector`, ok(linea(r, 'f0')) && ok(linea(r, 'f1')), r && `${r.f0Linea} · ${r.f1Linea}`)
    comprobar(`DescriptionList divider${t}: la última fila no lo lleva`, !!r && r.f2Linea === null, r && r.f2Linea)
  }
  const sinLinea = await medir(h, { divider: false }, '', LEER)
  comprobar('DescriptionList divider=false: ninguna fila lo lleva', !!sinLinea && sinLinea.f0Linea === null && sinLinea.f1Linea === null, sinLinea && sinLinea.f0Linea)
  // Con acción, el separador sigue al pie de la fila (va en el dd de la acción)
  const conAccion = await medir(h, { action: 'link' }, '', LEER)
  comprobar('DescriptionList divider con acción: al pie de la fila, de lado a lado', !!linea(conAccion, 'f0') && linea(conAccion, 'f0').abajo === 0 && linea(conAccion, 'f0').izq === 0 && linea(conAccion, 'f0').der === 0, conAccion && conAccion.f0Linea)

  // --- La fila: config.emphasized (negrita y color destacado en el término y el valor) en los dos temas
  await porBooleano('DescriptionListItem', h, de(cf, 'config', 'emphasized'))
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { emphasized: true }, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    const peso = String(token('description-list-item.emphasized.font-weight')), color = token('description-list-item.emphasized.text.default', tema)
    comprobar(`DescriptionListItem emphasized${t}: término y valor en description-list-item.emphasized.*`, !!r && r.f0TerminoPeso === peso && r.f0ValorPeso === peso && igualColor(r.f0TerminoColor, color) && igualColor(r.f0ValorColor, color), r && `${r.f0TerminoPeso} ${r.f0TerminoColor}`)
  }
  // --- config.valueType: text pinta data.value; price, un DsPrice regular sm (md en la fila destacada), con data.value detrás
  const precioSm = letra('price.size.sm.typography').escritorio, precioMd = letra('price.size.md.typography').escritorio
  await porValor('DescriptionListItem', h, valueType, { leer: LEER, args: { value: 'semanales' },
    esperado: (t) => (t === 'price' ? { f0Precio: '$5,300', f0PrecioLetra: precioSm } : { f0Precio: null, f0Valor: 'semanales' }) })
  const pr = await medir(h, { valueType: 'price', value: 'semanales' }, '', LEER)
  comprobar('DescriptionListItem price: el valor es un DsPrice regular sm con el importe, y data.value detrás', !!pr && pr.f0Precio === '$5,300' && pr.f0PrecioLetra === precioSm && /semanales$/.test(pr.f0Valor) && igualColor(pr.f0PrecioColor, token('price.regular.text.default')), pr && `${pr.f0Precio} ${pr.f0PrecioLetra} ${pr.f0Valor}`)
  comprobar('DescriptionListItem price destacada: el DsPrice en md (el total)', !!pr && pr.f2Precio === '$4,800' && pr.f2PrecioLetra === precioMd, pr && `${pr.f2Precio} ${pr.f2PrecioLetra}`)
  // --- config.negative: el DsPrice resta, con su signo
  await porBooleano('DescriptionListItem', h, de(cf, 'config', 'negative'), { args: { valueType: 'price' } })
  const neg = await medir(h, { valueType: 'price', negative: true, value: '' }, '', LEER)
  comprobar('DescriptionListItem negative: el DsPrice escribe el importe en negativo', !!neg && neg.f0Precio === '−$5,300', neg && neg.f0Precio)
  n0 = avisos.length
  const negTexto = await medir(h, { negative: true }, '', LEER)
  comprobar('DescriptionListItem negative con text: no cambia el valor y avisa', !!negTexto && negTexto.f0Valor === '17 de agosto de 2026' && avisos.slice(n0).some((x) => /negative solo vale con valueType price/.test(String(x))), negTexto && negTexto.f0Valor)

  // --- config.action: none, un DsLink md (regla 31: su marca, su color, su letra y su subrayado) con el término para el lector, o un
  // DsIconButton tertiary-neutral sm (su clase de receta, su alto, sus colores), en otro dd al final de la fila; en los dos temas
  await porValor('DescriptionListItem', h, action, { leer: LEER, esperado: (a) => ({ f0Accion: a, f0Hijos: a === 'none' ? 'DT,DD' : 'DT,DD,DD' }) })
  for (const tema of ['', 'coppel-dark']) {
    const t = tema ? ' [' + tema + ']' : ''
    const l = json(await medir(h, { action: 'link' }, tema, LEER), 'f0Link')
    comprobar(`DescriptionListItem action=link${t}: un DsLink md al final, con el término para el lector («Cambiar fecha de entrega»)`,
      !!l && l.marca && l.texto === 'Cambiar fecha de entrega' && igualColor(l.color, token('link.text.default', tema)) && l.letra === px(token('link.size.md.font-size')) && l.raya === 'underline' && l.fin === 0, l && JSON.stringify(l))
    const b = json(await medir(h, { action: 'icon-button' }, tema, LEER), 'f0Boton')
    comprobar(`DescriptionListItem action=icon-button${t}: un DsIconButton tertiary-neutral sm al final, con accessibility.actionLabel`,
      !!b && /\bdsdd-icon-button\b/.test(b.clase) && b.nombre === 'Más información sobre la fecha de entrega' && b.alto === px(token('icon-button.size.sm.height')) && igualColor(b.color, token('icon-button.tertiary-neutral.icon.default', tema)) && igualColor(b.fondo, token('icon-button.tertiary-neutral.bg.default', tema)) && b.fin === 0, b && JSON.stringify(b))
  }
  // --- events.onActionPress: al pulsar el enlace y el botón, y con el teclado (Tab desde el botón de antes, Intro y Espacio)
  const ACTIVAR = (sel) => `function(v){ v.querySelector('[data-dsdd-description-list] dd ${sel}').click() }`
  await medir(h, { action: 'link' }, '', 'function(){ return true }')
  const evLink = await tras(ACTIVAR('a'), EVENTOS)
  comprobar('DescriptionListItem: pulsar el DsLink emite onActionPress y no navega', evLink === 'onActionPress' && await tras('function(){}', 'function(){ return location.hash }') === '', evLink)
  await medir(h, { action: 'icon-button' }, '', 'function(){ return true }')
  comprobar('DescriptionListItem: pulsar el DsIconButton emite onActionPress', (await tras(ACTIVAR('button'), EVENTOS)) === 'onActionPress')
  const conTab = async (args) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
    return tras('function(){}', `function(v){ var d = document.activeElement; return d ? d.tagName + (d.closest('[data-dsdd-description-list]') ? ':dentro' : ':fuera') : null }`)
  }
  comprobar('DescriptionListItem teclado: Tab llega al DsLink de la fila', (await conTab({ action: 'link' })) === 'A:dentro')
  await tecla('Enter', 'Enter', '\r')
  comprobar('DescriptionListItem teclado: Intro en el enlace emite onActionPress', (await tras('function(){}', EVENTOS)) === 'onActionPress')
  comprobar('DescriptionListItem teclado: Tab llega al DsIconButton de la fila', (await conTab({ action: 'icon-button' })) === 'BUTTON:dentro')
  await tecla(' ', 'Space', ' ')
  comprobar('DescriptionListItem teclado: Espacio en el botón emite onActionPress', (await tras('function(){}', EVENTOS)) === 'onActionPress')
  const sinAcciones = await conTab({})
  comprobar('DescriptionList teclado: sin acciones, Tab no se detiene en la lista', sinAcciones === null || /:fuera$/.test(sinAcciones), sinAcciones)

  // --- Restricciones y límites del contrato: cada tipo de valor y cada acción sin su dato avisan (y la acción no se pinta); los textos
  // vacíos y los que pasan de maxWords
  const avisa = async (que, args, patron, extra = () => true) => {
    const n = avisos.length, r = await medir(h, args, '', LEER)
    comprobar(que, !!r && extra(r) && avisos.slice(n).some((x) => patron.test(String(x))), r ? avisos.slice(n).join(' | ').slice(0, 100) : 'no se pintó')
  }
  await avisa('DescriptionListItem text sin valor (texto vacío): avisa', { value: '' }, /una fila de texto necesita su valor/)
  await avisa('DescriptionListItem link sin texto: avisa y no pinta el enlace', { action: 'link', itemLinkLabel: '' }, /un enlace necesita su texto/, (r) => r.f0Accion === 'none')
  await avisa('DescriptionListItem icon-button sin nombre accesible: avisa y no pinta el botón', { action: 'icon-button', itemActionLabel: '' }, /necesita su nombre accesible/, (r) => r.f0Accion === 'none')
  await avisa('DescriptionListItem término vacío: avisa', { term: '' }, /falta el término/)
  await avisa('DescriptionListItem término de siete palabras: avisa (maxWords 6)', { term: 'uno dos tres cuatro cinco seis siete' }, /el término pasa de seis palabras/)
  await avisa('DescriptionListItem enlace de tres palabras: avisa (maxWords 2)', { action: 'link', itemLinkLabel: 'Ver la factura' }, /el texto del enlace pasa de dos palabras/)
  await avisa('DescriptionList título de seis palabras: avisa (maxWords 5)', { title: 'uno dos tres cuatro cinco seis' }, /el título pasa de cinco palabras/)
  n0 = avisos.length
  await medir(h, { title: 'uno dos tres cuatro cinco' }, '', LEER)
  comprobar('DescriptionList título de cinco palabras: no avisa', !avisos.slice(n0).some((x) => /DsDescriptionList: el título/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))

  cubre('description-list', 'config.size', 'config.orientation', 'config.valueAlign')
  // La fila se pinta y se comprueba aquí: lo que la lista le pone (size, orientation, valueAlign) y lo suyo
  cubre('description-list-item', 'config.size', 'config.orientation', 'config.valueAlign', 'config.valueType', 'config.action', 'config.emphasized', 'config.negative', 'events.onActionPress')
  await porAccesible('DescriptionListItem', h, 'componentId', { hijo: 'description-list-item', prop: 'itemTestId' })
  await porAccesible('DescriptionListItem', h, 'actionLabel', { hijo: 'description-list-item', prop: 'itemActionLabel', args: { action: 'icon-button' } })
}
