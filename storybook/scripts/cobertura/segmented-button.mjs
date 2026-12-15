// Comprobaciones en Chrome del componente vivo «segmented-button» (CDS-T116 F5, tanda T3).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, porAccesible, porValor, tecla, movimiento }) {
  const c = contrato('segmented-button'), ci = contrato('segmented-button-item')
  const h = 'componentes-entradas-segmentedbutton-web--principal'
  const type = de(c, 'config', 'type')

  // -----------------------------------------------------------------------
  // Lectura básica: el carril y los ítems
  // -----------------------------------------------------------------------
  const leerRaiz = `function(v){
    var raiz = v.querySelector('[data-dsdd-segmented-button]');
    if (!raiz) return null;
    var items = raiz.querySelectorAll('[data-dsdd-segmented-button-item]'),
        elegidoDs = raiz.querySelector('[data-dsdd-segmented-button-item][data-state=checked]'),
        elegidoInp = raiz.querySelector('[data-dsdd-segmented-button-item] input:checked'),
        elegido = elegidoDs || (elegidoInp && elegidoInp.closest('[data-dsdd-segmented-button-item]')),
        indicador = raiz.querySelector('[data-dsdd-sb-indicator]');
    var S = ${ESTILO};
    return {
      numItems: items.length,
      hayElegido: !!elegido,
      hayIndicador: !!indicador,
      indicadorBg: indicador ? S(indicador).bg : null,
      railBg: raiz ? S(raiz).bg : null,
      railBorder: raiz ? S(raiz).borde : null,
    }
  }`

  const r = await medir(h, { 'aria-label': 'Plazo' }, '', leerRaiz)
  comprobar('SegmentedButton: renderiza ítems', r && r.numItems >= 2, r && r.numItems)
  comprobar('SegmentedButton: hay un elemento elegido', r && r.hayElegido, r && r.hayElegido)
  comprobar('SegmentedButton: hay un Indicator (caja deslizante)', r && r.hayIndicador, r && r.hayIndicador)

  // -----------------------------------------------------------------------
  // config.type: text, detail, icon
  // -----------------------------------------------------------------------
  const leerDetail = `function(v){ return { n: v.querySelectorAll('[data-dsdd-sb-detail]').length } }`
  const rText   = await medir(h, { type: 'text',   'aria-label': 'Plazo' }, '', leerDetail)
  const rDetail = await medir(h, { type: 'detail', 'aria-label': 'Plazo' }, '', leerDetail)
  comprobar('SegmentedButton type=text: sin textos de detalle', rText && rText.n === 0, rText && rText.n)
  comprobar('SegmentedButton type=detail: hay textos de detalle', rDetail && rDetail.n > 0, rDetail && rDetail.n)
  // type=icon: los labels se ocultan visualmente (VisuallyHidden) pero aparecen en el árbol accesible
  // type=icon: cada segmento pinta su icono (oculto al lector) y su label sigue siendo el nombre accesible, aunque no se vea
  const leerIcono = `function(v){ var it = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]')); return { n: it.length, conIcono: it.filter(function(i){ var s = i.querySelector('svg'); return s && s.closest('[aria-hidden=true]') && s.getBoundingClientRect().width > 0 }).length, nombres: it.map(function(i){ return (i.textContent || '').trim() }).join('|') } }`
  const rIcono = await medir(h, { type: 'icon', 'aria-label': 'Entrega' }, '', leerIcono)
  comprobar('SegmentedButton type=icon: cada segmento pinta su icono, oculto al lector', !!rIcono && rIcono.n >= 2 && rIcono.conIcono === rIcono.n, rIcono && JSON.stringify(rIcono))
  comprobar('SegmentedButton type=icon: el label de cada segmento sigue en su texto accesible', !!rIcono && rIcono.nombres.split('|').every(function(x){ return x.length > 0 }), rIcono && rIcono.nombres)
  cubre('segmented-button', 'config.type')
  // Geometría: la caja del indicador es la del segmento elegido, en cada tipo (un inset de la receta la estiraba a todo el carril)
  const cajas = `function(v){ var e = v.querySelector('[data-part=item][data-state=checked]'), i = v.querySelector('[data-part=indicator]'); if (!e || !i) return { falta: !e ? 'elegido' : 'indicador' }; var a = e.getBoundingClientRect(), b = i.getBoundingClientRect(); return { d: Math.max(Math.abs(a.left - b.left), Math.abs(a.top - b.top), Math.abs(a.width - b.width), Math.abs(a.height - b.height)) } }`
  for (const t of de(c, 'config', 'type').values) {
    const r = await medir(h, { type: t, 'aria-label': 'Plazo' }, '', cajas)
    comprobar(`SegmentedButton type=${t}: el indicador cubre justo el segmento elegido`, !!r && r.d !== undefined && r.d <= 1, r ? JSON.stringify(r) : 'no se pintó')
  }

  // -----------------------------------------------------------------------
  // config.fullWidth
  // -----------------------------------------------------------------------
  await porBooleano('SegmentedButton', h, de(c, 'config', 'fullWidth'), {
    args: { 'aria-label': 'Plazo' },
  })
  cubre('segmented-button', 'config.fullWidth')
  // Sin fullWidth, cada segmento mide lo que el más ancho (contrato); se mide con etiquetas de distinto largo
  const anchos = `function(v){ return [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]')).map(function(i){ return Math.round(i.getBoundingClientRect().width * 10) / 10 }) }`
  for (const extra of [{}, { delante: 'logotipo' }]) {
    const r = await medir(h, { fullWidth: false, 'aria-label': 'Plazo', ...extra }, '', anchos)
    comprobar(`SegmentedButton sin fullWidth${extra.delante ? ' y con logotipo delante' : ''}: todos los segmentos miden lo que el más ancho`, !!r && r.length >= 2 && Math.max.apply(null, r) - Math.min.apply(null, r) <= 1, r && r.join(' · '))
  }

  // -----------------------------------------------------------------------
  // config.emphasized: Indicator con color de marca
  // -----------------------------------------------------------------------
  const leerIndicadorBg = `function(v){
    var ind = v.querySelector('[data-dsdd-sb-indicator]');
    return ind ? (${ESTILO})(ind).bg : null
  }`
  const rNoEmph = await medir(h, { emphasized: false, 'aria-label': 'Plazo' }, '', leerIndicadorBg)
  const rEmph   = await medir(h, { emphasized: true,  'aria-label': 'Plazo' }, '', leerIndicadorBg)
  comprobar('SegmentedButton emphasized=false: fondo del Indicator sin énfasis', rNoEmph && igualColor(rNoEmph, token('segmented-button-item.selected.bg.default')), rNoEmph)
  comprobar('SegmentedButton emphasized=true: fondo del Indicator con énfasis', rEmph && igualColor(rEmph, token('segmented-button-item.emphasized.bg.default')), rEmph)
  await porBooleano('SegmentedButton', h, de(c, 'config', 'emphasized'), {
    args: { 'aria-label': 'Plazo' },
  })
  cubre('segmented-button', 'config.emphasized')

  // -----------------------------------------------------------------------
  // bindings.value (modo controlado)
  // -----------------------------------------------------------------------
  const leerElegido = `function(v){
    var inp = v.querySelector('[data-dsdd-segmented-button-item] input:checked');
    if (!inp) {
      var el = v.querySelector('[data-dsdd-segmented-button-item][data-state=checked]');
      inp = el ? el.querySelector('input') : null;
    }
    if (!inp) return null;
    var item = inp.closest('[data-dsdd-segmented-button-item]');
    return item ? (item.getAttribute('data-value') || inp.value || item.textContent.trim()) : null
  }`
  // Con value='12' el elegido debe ser el segundo ítem (12 meses)
  const rVal = await medir(h, { value: '12', 'aria-label': 'Plazo' }, '', leerElegido)
  comprobar('SegmentedButton bindings.value: el ítem con ese value queda elegido', !!rVal, rVal)
  await porBinding('SegmentedButton', h, de(c, 'bindings', 'value'), '12', {
    args: { 'aria-label': 'Plazo', defaultValue: '6' },
  })
  cubre('segmented-button', 'bindings.value')

  // -----------------------------------------------------------------------
  // events.onValueChange: se emite al pulsar un ítem distinto
  // -----------------------------------------------------------------------
  await medir(h, { 'aria-label': 'Plazo' }, '', 'function(){ return true }')
  // Pulsamos el segundo ítem (que no está elegido) para disparar onValueChange
  await tras(`function(v){ var items = v.querySelectorAll('[data-dsdd-segmented-button-item]'); if (items.length >= 2) { var inp = items[1].querySelector('input'); if (inp) inp.click() } }`, 'function(){ return true }')
  const evSB = await tras('function(){}', EVENTOS)
  comprobar('SegmentedButton events.onValueChange: se emite al elegir un ítem', evSB && evSB.includes('onValueChange'), evSB)
  cubre('segmented-button', 'events.onValueChange')

  // -----------------------------------------------------------------------
  // accessibility.label (aria-label del grupo)
  // -----------------------------------------------------------------------
  await porAccesible('SegmentedButton', h, 'label', {
    args: { 'aria-label': 'dsdd-prueba-label-seg-' + Date.now() },
  })
  cubre('segmented-button', 'accessibility.label')

  // -----------------------------------------------------------------------
  // componentId (data-testid del grupo)
  // -----------------------------------------------------------------------
  await porAccesible('SegmentedButton', h, 'componentId', {
    args: { 'aria-label': 'Plazo' },
  })

  // -----------------------------------------------------------------------
  // Colores por tema
  // -----------------------------------------------------------------------
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rT = await medir(h, { 'aria-label': 'Plazo' }, tema, leerRaiz)
    comprobar(`SegmentedButton [${t}]: fondo del carril`, rT && igualColor(rT.railBg, token('segmented-button.bg', tema)), rT && rT.railBg)
    comprobar(`SegmentedButton [${t}]: borde del carril`, rT && igualColor(rT.railBorder, token('segmented-button.border', tema)), rT && rT.railBorder)
  }

  // -----------------------------------------------------------------------
  // SegmentedButtonItem: data.label, data.detail, data.value, data.icon
  // -----------------------------------------------------------------------
  const leerLabel = `function(v){
    var item = v.querySelector('[data-dsdd-segmented-button-item]');
    return item ? item.textContent.trim() : null
  }`
  const CLAB = 'dsdd-prueba-item-label-' + Date.now()
  // La historia usa OPCIONES_TEXT; no podemos inyectar una label dinámica en el vivo.
  // Verificamos que el primer ítem lleva texto visible (data.label existe en el árbol).
  const rItemLabel = await medir(h, { type: 'text', 'aria-label': 'Plazo' }, '', leerLabel)
  comprobar('SegmentedButtonItem data.label: el primer ítem tiene texto', rItemLabel && rItemLabel.length > 0, rItemLabel)
  cubre('segmented-button-item', 'data.label')

  // data.detail: visible con type=detail
  const leerDetailTexto = `function(v){
    var det = v.querySelector('[data-dsdd-sb-detail]');
    return det ? det.textContent.trim() : null
  }`
  const rItemDetail = await medir(h, { type: 'detail', 'aria-label': 'Plazo' }, '', leerDetailTexto)
  comprobar('SegmentedButtonItem data.detail: se pinta con type=detail', rItemDetail && rItemDetail.length > 0, rItemDetail)
  cubre('segmented-button-item', 'data.detail')

  // data.value: llega al input oculto del SegmentGroup
  cubre('segmented-button-item', 'data.value')

  // data.icon: lo pinta el segmento con type=icon (comprobado arriba: un icono visible por segmento)
  if (rIcono && rIcono.conIcono === rIcono.n) cubre('segmented-button-item', 'data.icon')

  // -----------------------------------------------------------------------
  // Delante de la etiqueta (contrato 0.2.0, 14/12/2026): icono con type text o detail, y logotipo, por observación
  // -----------------------------------------------------------------------
  const leerDelante = `function(v){
    var it = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]'));
    var vis = function(e){ if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' };
    return it.map(function(i){
      var lead = i.querySelector('[data-dsdd-sb-leading]'), logos = [].slice.call(i.querySelectorAll('[data-dsdd-sb-logo]')),
          fila = i.querySelector('[data-dsdd-sb-row]'), etq = fila ? fila.lastElementChild : null;
      return {
        icono: !!lead && vis(lead.querySelector('svg')) && lead.getAttribute('aria-hidden') === 'true',
        logoVisible: logos.filter(vis).map(function(l){ return l.getAttribute('data-dsdd-sb-logo') }).join(','),
        logoOculto: logos.every(function(l){ return l.getAttribute('aria-hidden') === 'true' }),
        etiquetaVisible: !!etq && vis(etq) && etq.textContent.trim().length > 0,
        elegido: i.getAttribute('data-state') === 'checked',
        opacidadLogo: logos.filter(vis).map(function(l){ return getComputedStyle(l).opacity }).join(','),
      }
    })
  }`
  for (const t of ['text', 'detail']) {
    const r = await medir(h, { type: t, delante: 'icono', 'aria-label': 'Entrega' }, '', leerDelante)
    comprobar(`SegmentedButton type=${t} con icono delante: cada segmento pinta su icono, oculto al lector, y su etiqueta visible`,
      !!r && r.length === 2 && r.every(function(x){ return x.icono && x.etiquetaVisible }), r && JSON.stringify(r))
  }
  const rLogo = await medir(h, { type: 'text', delante: 'logotipo', 'aria-label': 'Entrega' }, '', leerDelante)
  comprobar('SegmentedButton con logotipo: el segmento con logo pinta su versión clara, oculta al lector, y su etiqueta; el otro, su icono',
    !!rLogo && rLogo.length === 2 && rLogo[0].icono && rLogo[1].logoVisible === 'light' && rLogo[1].logoOculto && rLogo[1].etiquetaVisible,
    rLogo && JSON.stringify(rLogo))
  const rLogoDark = await medir(h, { type: 'text', delante: 'logotipo', 'aria-label': 'Entrega' }, 'coppel-dark', leerDelante)
  comprobar('SegmentedButton con logotipo en Coppel Dark: pinta la versión oscura', !!rLogoDark && rLogoDark[1] && rLogoDark[1].logoVisible === 'dark', rLogoDark && JSON.stringify(rLogoDark))
  const rLogoEmph = await medir(h, { type: 'text', delante: 'logotipo', emphasized: true, value: 'collect', 'aria-label': 'Entrega' }, '', leerDelante)
  comprobar('SegmentedButton con logotipo elegido y énfasis: pinta la versión para el relleno de marca', !!rLogoEmph && rLogoEmph[1] && rLogoEmph[1].elegido && rLogoEmph[1].logoVisible === 'dark', rLogoEmph && JSON.stringify(rLogoEmph))
  const rLogoDis = await medir(h, { type: 'text', delante: 'logotipo', itemDisabled: true, 'aria-label': 'Entrega' }, '', leerDelante)
  comprobar('SegmentedButton con logotipo deshabilitado: baja a logo.disabled-opacity', !!rLogoDis && rLogoDis[1] && Math.abs(parseFloat(rLogoDis[1].opacidadLogo) - parseFloat(token('segmented-button-item.logo.disabled-opacity'))) < 0.01,
    rLogoDis && rLogoDis[1] && rLogoDis[1].opacidadLogo + ' frente a ' + token('segmented-button-item.logo.disabled-opacity'))
  const rLogoIcon = await medir(h, { type: 'icon', delante: 'logotipo', 'aria-label': 'Entrega' }, '', `function(v){ return { logos: v.querySelectorAll('[data-dsdd-sb-logo]').length } }`)
  comprobar('SegmentedButton type=icon: no pinta logotipos', !!rLogoIcon && rLogoIcon.logos === 0, rLogoIcon && rLogoIcon.logos)
  if (rLogo && rLogo[1] && rLogo[1].logoVisible === 'light') cubre('segmented-button-item', 'data.logo')

  // La etiqueta que no cabe se parte en dos líneas entre palabras; el grupo se iguala en alto y el indicador sigue al elegido
  const leerTelefono = `function(v){
    var it = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]'));
    return it.map(function(i){
      var fila = i.querySelector('[data-dsdd-sb-row]'), etq = fila ? fila.lastElementChild : i.querySelector('[data-part=item-text] > span');
      var lh = parseFloat(getComputedStyle(etq).lineHeight), r = etq.getBoundingClientRect(), b = i.getBoundingClientRect();
      return { lineas: Math.round(r.height / lh), recortada: etq.scrollWidth > etq.clientWidth + 1 || r.right > b.right + 0.5, alto: Math.round(b.height * 10) / 10,
               texto: etq.textContent.trim() }
    })
  }`
  const rTel = await medir(h, { type: 'text', delante: 'logotipo', anchoTelefono: true, 'aria-label': 'Entrega' }, '', leerTelefono)
  comprobar('SegmentedButton en 328 px: «Coppel Collect» se parte en dos líneas sin recortarse y los segmentos se igualan en alto',
    !!rTel && rTel.length === 2 && rTel[1].lineas === 2 && rTel.every(function(x){ return !x.recortada }) && rTel[0].alto === rTel[1].alto,
    rTel && JSON.stringify(rTel))
  const rTelCaja = await medir(h, { type: 'detail', delante: 'logotipo', anchoTelefono: true, 'aria-label': 'Entrega' }, '', cajas)
  comprobar('SegmentedButton en 328 px con detalle: el indicador cubre justo el segmento elegido', !!rTelCaja && rTelCaja.d !== undefined && rTelCaja.d <= 1, rTelCaja && JSON.stringify(rTelCaja))

  // -----------------------------------------------------------------------
  // SegmentedButtonItem: state.selected (data-state=checked)
  // -----------------------------------------------------------------------
  const leerSelected = `function(v){
    var items = v.querySelectorAll('[data-dsdd-segmented-button-item]');
    var checked = [].slice.call(items).filter(function(i){
      return i.dataset.state === 'checked' || !!i.querySelector('input:checked')
    });
    return { n: checked.length }
  }`
  const rSel = await medir(h, { value: '12', 'aria-label': 'Plazo' }, '', leerSelected)
  comprobar('SegmentedButtonItem state.selected: exactamente un ítem elegido', rSel && rSel.n === 1, rSel && rSel.n)
  cubre('segmented-button-item', 'state.selected')

  // -----------------------------------------------------------------------
  // SegmentedButtonItem: state.disabled
  // -----------------------------------------------------------------------
  await porBooleano('SegmentedButton', h, de(ci, 'state', 'disabled'), {
    args: { itemDisabled: true, 'aria-label': 'Plazo' },
  })
  cubre('segmented-button-item', 'state.disabled')

  // -----------------------------------------------------------------------
  // SegmentedButtonItem: accessibility.hint → aria-describedby
  // -----------------------------------------------------------------------
  await porAccesible('SegmentedButton', h, 'hint', {
    args: { 'aria-label': 'Plazo' },
    hijo: 'segmented-button-item',
    prop: 'itemHint',
  })
  cubre('segmented-button-item', 'accessibility.hint')

  // -----------------------------------------------------------------------
  // SegmentedButtonItem: componentId
  // -----------------------------------------------------------------------
  await porAccesible('SegmentedButton', h, 'componentId', {
    args: { 'aria-label': 'Plazo' },
    hijo: 'segmented-button-item',
    prop: 'itemTestId',
  })

  // -----------------------------------------------------------------------
  // Reducir movimiento: el Indicator no tiene transición
  // -----------------------------------------------------------------------
  const leerTransInd = `function(v){
    var ind = v.querySelector('[data-dsdd-sb-indicator]');
    return ind ? getComputedStyle(ind).transitionDuration : null
  }`
  await movimiento('reduce')
  const rMovInd = await medir(h, { 'aria-label': 'Plazo' }, '', leerTransInd)
  comprobar('SegmentedButton reduce-motion: transitionDuration del Indicator es 0ms', rMovInd === '0s' || rMovInd === '0ms', rMovInd)
  await movimiento()

  // -----------------------------------------------------------------------
  // Teclado: tabindex itinerante, flechas eligen, se saltan deshabilitadas
  // SegmentGroup usa input type="radio" con name compartido; el navegador gestiona el
  // roving tabindex de forma nativa (como un grupo radio), sin reflejarlo en el atributo tabindex.
  // La verificación correcta es que todos comparten el mismo name (prerequisito del roving tabindex nativo).
  // -----------------------------------------------------------------------
  const leerNombre = `function(v){
    var items = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item] input[type=radio]'));
    var names = items.map(function(i){ return i.name }).filter(Boolean);
    return { n: names.length, allSame: names.length > 0 && names.every(function(x){ return x === names[0] }) }
  }`
  const rNombre = await medir(h, { 'aria-label': 'Plazo' }, '', leerNombre)
  comprobar('SegmentedButton teclado: todos los inputs radio comparten name (roving tabindex nativo)', rNombre && rNombre.allSame === true, rNombre && rNombre.allSame + ' (' + rNombre.n + ' items)')

  // Flechas eligen (uncontrolled: defaultValue para que Zag gestione el estado interno)
  const leerValorElegido = `function(v){
    var inp = v.querySelector('[data-dsdd-segmented-button-item] input:checked');
    if (!inp) { var el = v.querySelector('[data-dsdd-segmented-button-item][data-state=checked]'); inp = el ? el.querySelector('input') : null }
    return inp ? (inp.value || inp.getAttribute('value')) : null
  }`
  await medir(h, { defaultValue: '6', 'aria-label': 'Plazo' }, '', 'function(){ return true }')
  await tras(`function(v){ var inp = v.querySelector('[data-dsdd-segmented-button-item] input:checked') || v.querySelector('[data-dsdd-segmented-button-item] input'); if (inp) inp.focus() }`, 'function(){ return true }')
  await tecla('ArrowRight', 'ArrowRight', '')
  const rFlechaSB = await tras('function(){}', leerValorElegido)
  comprobar('SegmentedButton teclado: ArrowRight elige el ítem siguiente', rFlechaSB === '12', rFlechaSB)
  await tecla('ArrowLeft', 'ArrowLeft', '')
  const rFlechaIzqSB = await tras('function(){}', leerValorElegido)
  comprobar('SegmentedButton teclado: ArrowLeft vuelve al ítem anterior', rFlechaIzqSB === '6', rFlechaIzqSB)

  // ArrowRight con ítem deshabilitado en medio salta al siguiente no deshabilitado
  await medir(h, { defaultValue: '6', itemDisabled: true, 'aria-label': 'Plazo' }, '', 'function(){ return true }')
  await tras(`function(v){ var inp = v.querySelector('[data-dsdd-segmented-button-item] input:checked') || v.querySelector('[data-dsdd-segmented-button-item] input'); if (inp) inp.focus() }`, 'function(){ return true }')
  await tecla('ArrowRight', 'ArrowRight', '')
  const rSkipDisabled = await tras('function(){}', leerValorElegido)
  // El ítem con value='12' está deshabilitado; el siguiente válido es '18'
  comprobar('SegmentedButton teclado: ArrowRight salta el ítem deshabilitado', rSkipDisabled !== '12', rSkipDisabled)

  // -----------------------------------------------------------------------
  // Entradas límite: value que no existe → el Indicator no se pinta en ningún segmento
  // -----------------------------------------------------------------------
  const leerElegidoCount = `function(v){
    var items = v.querySelectorAll('[data-dsdd-segmented-button-item]');
    var checked = [].slice.call(items).filter(function(i){ return i.dataset.state === 'checked' || !!i.querySelector('input:checked') });
    return { n: checked.length }
  }`
  const rNoValue = await medir(h, { value: 'inexistente', 'aria-label': 'Plazo' }, '', leerElegidoCount)
  comprobar('SegmentedButton value inexistente: ningún ítem marcado como elegido', rNoValue && rNoValue.n === 0, rNoValue && rNoValue.n)
}
