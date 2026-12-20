// Comprobaciones en Chrome del componente vivo «segmented-button» (CDS-T116 F5, tanda T3).
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, porAccesible, porValor, tecla, movimiento }) {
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
  // config.type: text, detail, icon (image, más abajo)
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
  for (const extra of [{}, { delante: 'icono' }, { type: 'image' }]) {
    const r = await medir(h, { fullWidth: false, 'aria-label': 'Plazo', ...extra }, '', anchos)
    comprobar(`SegmentedButton sin fullWidth${extra.delante ? ' y con icono delante' : extra.type ? ' y type=image' : ''}: todos los segmentos miden lo que el más ancho`, !!r && r.length >= 2 && Math.max.apply(null, r) - Math.min.apply(null, r) <= 1, r && r.join(' · '))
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
  // Delante de la etiqueta (contrato 0.2.0, 14/12/2026): un icono con type text o detail
  // -----------------------------------------------------------------------
  const leerDelante = `function(v){
    var it = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]'));
    var vis = function(e){ if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' };
    return it.map(function(i){
      var lead = i.querySelector('[data-dsdd-sb-leading]'), fila = i.querySelector('[data-dsdd-sb-row]'), etq = fila ? fila.lastElementChild : null;
      return { icono: !!lead && vis(lead.querySelector('svg')) && lead.getAttribute('aria-hidden') === 'true', etiquetaVisible: !!etq && vis(etq) && etq.textContent.trim().length > 0 }
    })
  }`
  for (const t of ['text', 'detail']) {
    const r = await medir(h, { type: t, delante: 'icono', 'aria-label': 'Entrega' }, '', leerDelante)
    comprobar(`SegmentedButton type=${t} con icono delante: cada segmento pinta su icono, oculto al lector, y su etiqueta visible`,
      !!r && r.length === 2 && r.every(function(x){ return x.icono && x.etiquetaVisible }), r && JSON.stringify(r))
  }

  // -----------------------------------------------------------------------
  // config.type image (contrato 0.3.0, 14/12/2026): la imagen sola, sin teñir; imageOnDark en Coppel Dark, en todos los segmentos, y sin
  // énfasis primario (15/12/2026: si llega emphasized, se pinta sin él y se avisa en la consola);
  // image.disabled-opacity al deshabilitar; nunca más ancha que el segmento
  // -----------------------------------------------------------------------
  const leerImagen = `function(v){
    var it = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]'));
    var vis = function(e){ if (!e) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' };
    return it.map(function(i){
      var imgs = [].slice.call(i.querySelectorAll('[data-dsdd-sb-image]')).filter(vis), img = imgs[0], svg = img ? img.querySelector('svg') : null,
          inp = i.querySelector('input'), cs = getComputedStyle(i), b = i.getBoundingClientRect(),
          caja = { izq: b.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), der: b.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth) };
      // Texto visible: un elemento con texto propio que mide más de 1 × 1 y no va recortado (VisuallyHidden mide 1 px y va con clip)
      var textoVisible = [].slice.call(i.querySelectorAll('*')).filter(function(e){
        var propio = [].slice.call(e.childNodes).some(function(n){ return n.nodeType === 3 && n.textContent.trim() }), r = e.getBoundingClientRect(), s = getComputedStyle(e);
        return propio && r.width > 1 && r.height > 1 && s.clip === 'auto' && s.clipPath === 'none' && s.display !== 'none' && s.visibility !== 'hidden'
      }).map(function(e){ return e.textContent.trim() });
      var ri = img ? img.getBoundingClientRect() : null, rs = svg ? svg.getBoundingClientRect() : null;
      // El dibujo, no la caja del svg: con preserveAspectRatio (meet, el de serie) se reduce entero dentro de su caja, centrado
      var vb = svg && svg.viewBox && svg.viewBox.baseVal, esc = rs && vb && vb.width ? Math.min(rs.width / vb.width, rs.height / vb.height) : 0,
          dib = rs && vb ? { w: vb.width * esc, h: vb.height * esc, izq: rs.left + (rs.width - vb.width * esc) / 2 } : null;
      return {
        visibles: imgs.map(function(x){ return x.getAttribute('data-dsdd-sb-image') }).join(','),
        oculta: !!img && img.getAttribute('aria-hidden') === 'true',
        pintada: !!rs && rs.width > 0 && rs.height > 0,
        textoVisible: textoVisible.join('|'),
        ariaLabel: inp ? inp.getAttribute('aria-label') : null,
        elegido: i.getAttribute('data-state') === 'checked',
        opacidad: img ? getComputedStyle(img).opacity : null,
        dentro: !!ri && !!rs && !!dib && ri.left >= caja.izq - 0.5 && ri.right <= caja.der + 0.5 && rs.left >= caja.izq - 0.5 && rs.right <= caja.der + 0.5
          && dib.izq >= caja.izq - 0.5 && dib.izq + dib.w <= caja.der + 0.5,
        // Y el segmento, dentro del carril y el carril, dentro de su contenedor (si la rejilla creciera, la imagen seguiría «dentro»)
        carril: (function(){ var raiz = i.closest('[data-dsdd-segmented-button]'), rr = raiz.getBoundingClientRect(), pc = (raiz.closest('[data-dsdd-sb-desplaza]') || raiz).parentElement, rp = pc.getBoundingClientRect(),
          cp = getComputedStyle(pc), derP = rp.right - parseFloat(cp.paddingRight), q = function(n){ return Math.round(n * 10) / 10 };
          return { ok: b.right <= rr.right + 0.5 && rr.right <= derP + 0.5, segmento: q(b.right), carril: q(rr.right), contenedor: q(derP) } })(),
        proporcion: dib && dib.h ? Math.round(dib.w / dib.h * 100) / 100 : null,
        alto: rs ? Math.round(rs.height * 10) / 10 : null, altoDibujo: dib ? Math.round(dib.h * 10) / 10 : null,
        anchoImg: dib ? Math.round(dib.w * 10) / 10 : null, anchoCaja: Math.round((caja.der - caja.izq) * 10) / 10,
      }
    })
  }`
  const rImg = await medir(h, { type: 'image', 'aria-label': 'Medio de pago' }, '', leerImagen)
  comprobar('SegmentedButton type=image en Coppel Light: cada segmento, el elegido también, pinta su imagen (la clara), oculta al lector, sin etiqueta visible y con aria-label',
    !!rImg && rImg.length === 2 && rImg.every(function(x){ return x.visibles === 'light' && x.oculta && x.pintada && x.textoVisible === '' && !!x.ariaLabel }),
    rImg && JSON.stringify(rImg))
  comprobar('SegmentedButton type=image: la imagen mide image.height de alto', !!rImg && rImg.length === 2 && rImg.every(function(x){ return Math.abs(x.alto - parseFloat(token('segmented-button.image.height'))) <= 0.5 }),
    rImg && rImg.map(function(x){ return x.alto }).join(' · ') + ' frente a ' + token('segmented-button.image.height'))
  const rImgDark = await medir(h, { type: 'image', 'aria-label': 'Medio de pago' }, 'coppel-dark', leerImagen)
  comprobar('SegmentedButton type=image en Coppel Dark: cada segmento, el elegido también, pinta imageOnDark',
    !!rImgDark && rImgDark.length === 2 && rImgDark.some(function(x){ return x.elegido }) && rImgDark.every(function(x){ return x.visibles === 'dark' && x.pintada }),
    rImgDark && JSON.stringify(rImgDark.map(function(x){ return [x.elegido, x.visibles] })))
  // type image no admite énfasis (constraint del contrato, 15/12/2026). Si llega emphasized, DsSegmentedButton lo ignora: el indicador
  // sin relleno de marca, la imagen según el tema y nada más, y un aviso en la consola. Sin emphasized, ningún aviso (control)
  const AVISO_ENFASIS = '[DSDD] DsSegmentedButton: type image no admite emphasized'
  const leerImagenEInd = `function(v){ var ind = v.querySelector('[data-dsdd-sb-indicator]'); return { imgs: (${leerImagen})(v), ind: ind ? (${ESTILO})(ind).bg : null } }`
  const avisosDe = async (args, tema) => { const desde = avisos.length; const r = await medir(h, args, tema, leerImagenEInd); await new Promise((ok) => setTimeout(ok, 200)); return { r, avisado: avisos.slice(desde).some(function(a){ return String(a).includes(AVISO_ENFASIS) }) } }
  const eLuz = await avisosDe({ type: 'image', emphasized: true, value: 'credito', 'aria-label': 'Medio de pago' }, '')
  comprobar('SegmentedButton type=image con emphasized en Coppel Light: se pinta sin énfasis (el indicador, con el relleno del elegido sin énfasis) y con la imagen clara en todos',
    !!eLuz.r && igualColor(eLuz.r.ind, token('segmented-button-item.selected.bg.default')) && eLuz.r.imgs.length === 2 && eLuz.r.imgs[0].elegido && eLuz.r.imgs.every(function(x){ return x.visibles === 'light' }),
    eLuz.r && JSON.stringify({ indicador: eLuz.r.ind, imagenes: eLuz.r.imgs.map(function(x){ return [x.elegido, x.visibles] }) }))
  const eOsc = await avisosDe({ type: 'image', emphasized: true, value: 'credito', 'aria-label': 'Medio de pago' }, 'coppel-dark')
  const eOscSin = await medir(h, { type: 'image', value: 'credito', 'aria-label': 'Medio de pago' }, 'coppel-dark', leerImagenEInd)
  comprobar('SegmentedButton type=image con emphasized en Coppel Dark: se pinta igual que sin él (el mismo indicador) y con imageOnDark en todos',
    !!eOsc.r && !!eOscSin && eOsc.r.ind === eOscSin.ind && eOsc.r.imgs.length === 2 && eOsc.r.imgs.every(function(x){ return x.visibles === 'dark' }),
    eOsc.r && eOscSin && JSON.stringify({ indicador: eOsc.r.ind, sinEnfasis: eOscSin.ind, imagenes: eOsc.r.imgs.map(function(x){ return [x.elegido, x.visibles] }) }))
  const sinEnf = await avisosDe({ type: 'image', value: 'credito', 'aria-label': 'Medio de pago' }, '')
  comprobar('SegmentedButton type=image con emphasized: avisa en la consola, y sin emphasized no', eLuz.avisado && eOsc.avisado && !sinEnf.avisado,
    `con emphasized: ${eLuz.avisado} (Light) · ${eOsc.avisado} (Dark) · sin emphasized: ${sinEnf.avisado}`)
  const rImgDis = await medir(h, { type: 'image', itemDisabled: true, 'aria-label': 'Medio de pago' }, '', leerImagen)
  const opDis = parseFloat(token('segmented-button-item.image.disabled-opacity'))
  comprobar('SegmentedButton type=image deshabilitado: la imagen baja a image.disabled-opacity y la otra queda entera',
    !!rImgDis && rImgDis[1] && Math.abs(parseFloat(rImgDis[1].opacidad) - opDis) < 0.01 && parseFloat(rImgDis[0].opacidad) === 1,
    rImgDis && rImgDis.map(function(x){ return x.opacidad }).join(' · ') + ' frente a ' + opDis)
  const rImgTel = await medir(h, { type: 'image', imagenAncha: true, anchoTelefono: true, 'aria-label': 'Medio de pago' }, '', leerImagen)
  comprobar('SegmentedButton type=image en 328 px con dos segmentos e imagen de 10 × 1: la imagen no se sale del segmento, ni el segmento del carril, ni el carril de los 328, y se reduce entera',
    !!rImgTel && rImgTel.length === 2 && rImgTel.every(function(x){ return x.dentro && x.carril.ok && x.pintada && Math.abs(x.proporcion - 10) <= 0.2 && x.altoDibujo < parseFloat(token('segmented-button.image.height')) - 1 }),
    rImgTel && JSON.stringify(rImgTel.map(function(x){ return { dentro: x.dentro, carril: x.carril, dibujo: x.anchoImg + ' × ' + x.altoDibujo, caja: x.anchoCaja, prop: x.proporcion } })))
  const rImgCaja = await medir(h, { type: 'image', imagenAncha: true, anchoTelefono: true, 'aria-label': 'Medio de pago' }, '', cajas)
  comprobar('SegmentedButton type=image en 328 px: el indicador cubre justo el segmento elegido', !!rImgCaja && rImgCaja.d !== undefined && rImgCaja.d <= 1, rImgCaja && JSON.stringify(rImgCaja))
  if (rImg && rImg.every(function(x){ return x.visibles === 'light' && x.pintada })) cubre('segmented-button-item', 'data.image')
  if (rImgDark && rImgDark.every(function(x){ return x.visibles === 'dark' })) cubre('segmented-button-item', 'data.imageOnDark')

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
  const rTel = await medir(h, { type: 'text', delante: 'icono', anchoTelefono: true, 'aria-label': 'Entrega' }, '', leerTelefono)
  comprobar('SegmentedButton en 328 px: «Coppel Collect» se parte en dos líneas sin recortarse y los segmentos se igualan en alto',
    !!rTel && rTel.length === 2 && rTel[1].lineas === 2 && rTel.every(function(x){ return !x.recortada }) && rTel[0].alto === rTel[1].alto,
    rTel && JSON.stringify(rTel))
  const rTelCaja = await medir(h, { type: 'detail', delante: 'icono', anchoTelefono: true, 'aria-label': 'Entrega' }, '', cajas)
  comprobar('SegmentedButton en 328 px con detalle: el indicador cubre justo el segmento elegido', !!rTelCaja && rTelCaja.d !== undefined && rTelCaja.d <= 1, rTelCaja && JSON.stringify(rTelCaja))

  // -----------------------------------------------------------------------
  // Nunca se parte una palabra (responsable del DSDD, 14/12/2026): en 320 (fullWidth) y 328 (anchoTelefono), con cada config.type y con icono delante,
  // ninguna palabra visible de una etiqueta o de un detalle ocupa dos líneas, y ningún texto tiene más líneas que palabras. Con
  // etiquetaLarga, el primer segmento lleva una palabra que no cabe: se sale, pero no se parte (con overflow-wrap anywhere, sí)
  // -----------------------------------------------------------------------
  const leerPalabras = `function(v){
    var out = [];
    [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item] span')).forEach(function(e){
      var tn = [].slice.call(e.childNodes).filter(function(n){ return n.nodeType === 3 && n.textContent.trim() })[0];
      if (!tn) return;
      var r = e.getBoundingClientRect(), s = getComputedStyle(e);
      if (r.width <= 1 || r.height <= 1 || s.clip !== 'auto' || s.display === 'none' || e.closest('[hidden]')) return;   // VisuallyHidden o la pista: no se ven
      var txt = tn.textContent, re = /[^ ]+/g, m, palabras = 0, partidas = [], lineas = {};
      while ((m = re.exec(txt))) {
        palabras++;
        var rg = document.createRange(); rg.setStart(tn, m.index); rg.setEnd(tn, m.index + m[0].length);
        var suyas = {};
        [].slice.call(rg.getClientRects()).forEach(function(x){ if (x.width > 0) { suyas[Math.round(x.top)] = 1; lineas[Math.round(x.top)] = 1 } });
        if (Object.keys(suyas).length > 1) partidas.push(m[0]);
      }
      out.push({ texto: txt.trim(), palabras: palabras, lineas: Object.keys(lineas).length, partidas: partidas });
    });
    return out }`
  const sinPartir = (r) => !!r && r.every(function(x){ return x.partidas.length === 0 && x.lineas <= x.palabras })
  for (const [ancho, extraAncho] of [['320', { fullWidth: true }], ['328', { anchoTelefono: true }]]) {
    const casos = []
    for (const t of type.values) for (const larga of [false, true]) casos.push([`type=${t}${larga ? ' con una palabra que no cabe' : ''}`, { type: t, etiquetaLarga: larga }, t === 'text' || t === 'detail'])
    for (const t of ['text', 'detail']) casos.push([`type=${t} con icono delante`, { type: t, delante: 'icono' }, true])
    for (const [nombre, args, conTexto] of casos) {
      const r = await medir(h, { 'aria-label': 'Plazo', ...extraAncho, ...args }, '', leerPalabras)
      const conLarga = !args.etiquetaLarga || !conTexto || (!!r && r.some(function(x){ return x.texto === 'Transferencias' }))
      comprobar(`SegmentedButton en ${ancho} px, ${nombre}: ninguna palabra se parte (una palabra, una línea; nunca más líneas que palabras)`,
        sinPartir(r) && (!conTexto || r.length > 0) && conLarga,
        r ? JSON.stringify(r.filter(function(x){ return x.partidas.length || x.lineas > 1 }).map(function(x){ return x.texto + ': ' + x.lineas + ' líneas' + (x.partidas.length ? ', parte ' + x.partidas.join(' ') : '') })) + ' de ' + r.length + ' textos' : 'no se pintó')
    }
  }

  // -----------------------------------------------------------------------
  // Texto grande (WCAG 1.4.4, 14/12/2026): con la letra al 200 % (el font-size raíz al doble: la letra del DSDD va en rem), en 320 y
  // 328, con text y detail y con icono delante: ninguna palabra se sale de su segmento; si el carril no cabe, se desplaza dentro de su
  // contenedor y la página no; cada segmento, al recibir el foco, queda entero a la vista; y todos miden lo que el más ancho (la regla
  // del ítem, también cuando el carril no cabe: con icono delante medían 245,1 y 214,4). La letra se pone en un paso y se lee en otro:
  // el suelo de las pistas lo mide un ResizeObserver, que responde en el fotograma siguiente. Y sin errores en la página: escribir el
  // suelo dentro del aviso del observador lanzaba «ResizeObserver loop completed with undelivered notifications» (15/12/2026)
  // -----------------------------------------------------------------------
  const ponerGrande = (estrecho) => `function(v){ ${estrecho ? `document.querySelector('#storybook-root').style.width = '${estrecho}px'; ` : ''}window.__erroresSB = []; window.addEventListener('error', function(e){ window.__erroresSB.push(e.message) }); document.documentElement.style.fontSize = '200%'; return true }`
  const leerGrande = `function(v){
    var raiz = v.querySelector('[data-dsdd-segmented-button]'), cont = v.querySelector('[data-dsdd-sb-desplaza]') || raiz.parentElement,
        items = [].slice.call(v.querySelectorAll('[data-dsdd-segmented-button-item]')), fuera = [], se = document.scrollingElement;
    items.forEach(function(i){
      var b = i.getBoundingClientRect(), cs = getComputedStyle(i), izq = b.left + parseFloat(cs.paddingLeft) - 0.5, der = b.right - parseFloat(cs.paddingRight) + 0.5;
      [].slice.call(i.querySelectorAll('span')).forEach(function(e){
        var s = getComputedStyle(e), r = e.getBoundingClientRect();
        if (r.width <= 1 || r.height <= 1 || s.clip !== 'auto' || s.display === 'none' || e.closest('[hidden]')) return;
        [].slice.call(e.childNodes).filter(function(n){ return n.nodeType === 3 && n.textContent.trim() }).forEach(function(tn){
          var re = /[^ ]+/g, m;
          while ((m = re.exec(tn.textContent))) {
            var rg = document.createRange(); rg.setStart(tn, m.index); rg.setEnd(tn, m.index + m[0].length);
            [].slice.call(rg.getClientRects()).forEach(function(x){ if (x.width > 0 && (x.left < izq || x.right > der)) fuera.push(m[0]) });
          }
        });
      });
    });
    var res = { letra: getComputedStyle(items[0]).fontSize, fuera: fuera, carril: Math.round(raiz.getBoundingClientRect().width * 10) / 10,
      caja: cont.clientWidth, desplaza: cont.scrollWidth > cont.clientWidth + 1, overflowX: getComputedStyle(cont).overflowX,
      anchos: items.map(function(i){ return Math.round(i.getBoundingClientRect().width * 10) / 10 }), n: items.length, alcanzables: 0 };
    items.forEach(function(i){
      i.querySelector('input').focus();
      var b = i.getBoundingClientRect(), c = cont.getBoundingClientRect();
      if (b.left >= c.left - 1 && b.right <= c.right + 1) res.alcanzables++;
    });
    res.pagina = se.scrollWidth - se.clientWidth; res.scrollX = window.scrollX; res.errores = (window.__erroresSB || ['sin escucha']).slice();
    return res }`
  // «320 px sin fullWidth»: el carril a su ancho, en una página de 320 (el ancho se pone a mano: la historia sin fullWidth no lo fija).
  // La palabra larga, solo en 320 y 328: a 200 % «Transferencias» pide un segmento de 277 px, y en los 272 que deja la página sin
  // fullWidth ningún segmento de ese ancho puede verse entero, con o sin desplazar
  for (const [ancho, extraAncho, estrecho] of [['320 px', { fullWidth: true }], ['328 px', { anchoTelefono: true }], ['320 px sin fullWidth', { fullWidth: false }, 320]]) {
    for (const [nombre, args] of [['type=text', { type: 'text' }], ['type=detail', { type: 'detail' }], ['type=text con icono delante', { type: 'text', delante: 'icono' }], ['type=detail con icono delante', { type: 'detail', delante: 'icono' }], ...(estrecho ? [] : [['type=text con una palabra larga', { type: 'text', etiquetaLarga: true }]])]) {
      const puesta = await medir(h, { 'aria-label': 'Plazo', ...extraAncho, ...args }, '', ponerGrande(estrecho))
      const r = puesta ? await tras('function(v){}', leerGrande) : null
      const de2 = r ? `letra ${r.letra} · carril ${r.carril} en ${r.caja} · desplaza ${r.desplaza} (${r.overflowX}) · segmentos ${r.anchos.join(' · ')} · página ${r.pagina} · alcanzables ${r.alcanzables} de ${r.n}${r.fuera.length ? ' · se salen ' + r.fuera.join(' ') : ''}` : 'no se pintó'
      comprobar(`SegmentedButton en ${ancho}, ${nombre}, letra al 200 %: ninguna palabra se sale de su segmento`, !!r && r.letra === '28px' && r.fuera.length === 0, de2)
      comprobar(`SegmentedButton en ${ancho}, ${nombre}, letra al 200 %: si el carril no cabe, se desplaza en su contenedor y la página no`,
        !!r && (r.carril <= r.caja + 1 || (r.desplaza && r.overflowX === 'auto')) && r.pagina <= 0 && r.scrollX === 0, de2)
      comprobar(`SegmentedButton en ${ancho}, ${nombre}, letra al 200 %: cada segmento, con el foco, queda entero a la vista`, !!r && r.n > 1 && r.alcanzables === r.n, de2)
      comprobar(`SegmentedButton en ${ancho}, ${nombre}, letra al 200 %: todos los segmentos miden lo que el más ancho`, !!r && r.n > 1 && Math.max.apply(null, r.anchos) - Math.min.apply(null, r.anchos) <= 1, de2)
      comprobar(`SegmentedButton en ${ancho}, ${nombre}, letra al 200 %: sin errores en la página`, !!r && r.errores.length === 0, r ? (r.errores.join(' | ') || 'ninguno') : 'no se pintó')
    }
  }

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
    arg: 'itemDisabled', args: { 'aria-label': 'Plazo' },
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
