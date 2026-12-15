// Comprobaciones en Chrome del componente vivo «link» (DsLink, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
// La historia usa un ancla (#marcas) como destino: pulsar navega de verdad (cambia location.hash) sin llevarse el lienzo.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, tecla, movimiento, avisos }) {
  const c = contrato('link'), h = 'componentes-navegación-link-web--principal', size = de(c, 'config', 'size')
  // Lo que pinta el enlace: el <a>, su etiqueta (subrayado), sus iconos y su área de pulsación (::after)
  const LEER = `function(v){ var a = v.querySelector('a'); if (!a) return null; var s = getComputedStyle(a), t = a.querySelector('[data-dsdd-link-texto]'), ts = t ? getComputedStyle(t) : {}, af = getComputedStyle(a, '::after'), i = a.querySelector('svg'), b = a.getBoundingClientRect();
    return { tag: a.tagName, href: a.getAttribute('href'), rol: a.getAttribute('role'), apagado: a.getAttribute('aria-disabled'), color: s.color, letra: s.fontSize, peso: s.fontWeight,
      raya: ts.textDecorationLine, grosor: ts.textDecorationThickness, separa: ts.textUnderlineOffset, colorRaya: ts.textDecorationColor,
      icono: i ? getComputedStyle(i).width : null, iconoOculto: i ? i.closest('[aria-hidden=true]') !== null : null,
      areaAlto: af.height, areaAncho: af.width, alto: b.height, rel: a.getAttribute('rel'), anillo: [s.outlineStyle, s.outlineWidth, s.outlineOffset, s.outlineColor].join(' '),
      anima: s.transitionProperty !== 'none' && parseFloat(s.transitionDuration) > 0, transicion: s.transitionProperty + ' ' + s.transitionDuration } }`

  // config.size, en los dos temas: letra e icono de link.size.<tamaño>, y el color de reposo del tema
  await porValor('Link', h, size, { temas: ['', 'coppel-dark'], args: { startIcon: true }, leer: LEER,
    esperado: (s, tema) => ({ letra: px(token(`link.size.${s}.font-size`)), icono: px(token(`link.size.${s}.icon-size`)), color: token('link.text.default', tema) }) })
  // La etiqueta, siempre subrayada en el color del texto, con el grosor y la separación de sus tokens; el peso, link.font-weight
  const r = await medir(h, {}, '', LEER)
  comprobar('Link: es un <a> con href (rol link nativo)', !!r && r.tag === 'A' && r.href === '#marcas' && r.rol === null, r && `${r.tag} ${r.href} ${r.rol}`)
  comprobar('Link: subrayado con link.underline.width y link.underline.offset, en el color del texto',
    !!r && r.raya === 'underline' && r.grosor === px(token('link.underline.width')) && r.separa === px(token('link.underline.offset')) && igualColor(r.colorRaya, r.color), r && `${r.raya} ${r.grosor} ${r.separa} ${r.colorRaya}`)
  comprobar('Link: peso link.font-weight', !!r && String(r.peso) === String(token('link.font-weight')), r && r.peso)
  // Iconos: llegan como elemento y van ocultos al lector
  const ic = await medir(h, { startIcon: true, endIcon: true }, '', `function(v){ var a = v.querySelector('a'); return [].map.call(a.querySelectorAll('svg'), function(s){ return s.closest('[data-dsdd-link-icono]') && s.closest('[aria-hidden=true]') ? 'oculto' : 'visible' }).join(' ') + '|' + a.textContent }`)
  comprobar('Link: startIcon y endIcon, antes y después del texto, ocultos al lector', ic === 'oculto oculto|Descubre todas las marcas', ic)

  // Área de pulsación (WCAG 2.5.8): el dibujo mide menos que spacing.24, y el ::after llega al mínimo; un punto justo encima y justo debajo
  // del texto es del enlace (elementFromPoint), y uno más allá del área, no
  const minimo = px(token('spacing.24'))
  for (const s of size.values) {
    const a = await medir(h, { size: s }, '', LEER)
    comprobar(`Link ${s}: área de pulsación de al menos spacing.24 de alto`, !!a && parseFloat(a.areaAlto) >= parseFloat(minimo) && parseFloat(a.areaAncho) >= parseFloat(minimo), a && `${a.areaAlto} × ${a.areaAncho} (dibujo ${a.alto})`)
  }
  await medir(h, { size: 'sm' }, '', LEER)
  const golpe = await tras('function(){}', `function(v){ var a = v.querySelector('a'), b = a.getBoundingClientRect(), x = b.left + b.width / 2, m = (${parseFloat(minimo)} - b.height) / 2;
    var en = function(y){ var e = document.elementFromPoint(x, y); return e && (e === a || a.contains(e)) }; return [b.height < ${parseFloat(minimo)}, en(b.top - m + 1), en(b.bottom + m - 1), en(b.bottom + m + 3)].join(' ') }`)
  comprobar('Link sm: el dibujo es más bajo que el mínimo y el área lo cubre por encima y por debajo, sin pasarse', golpe === 'true true true false', golpe)

  // Cursor encima y pulsado: link.text.hover y link.text.active, en los dos temas (los estados de la receta, con data-hover y data-active)
  for (const tema of ['', 'coppel-dark']) {
    await medir(h, {}, tema, LEER)
    const enc = await tras(`function(v){ v.querySelector('a').setAttribute('data-hover', '') }`, LEER)
    comprobar(`Link hover${tema ? ' [' + tema + ']' : ''}: link.text.hover`, !!enc && igualColor(enc.color, token('link.text.hover', tema)), enc && enc.color)
    const pul = await tras(`function(v){ var a = v.querySelector('a'); a.removeAttribute('data-hover'); a.setAttribute('data-active', '') }`, LEER)
    comprobar(`Link press${tema ? ' [' + tema + ']' : ''}: link.text.active`, !!pul && igualColor(pul.color, token('link.text.active', tema)), pul && pul.color)
  }
  // Foco de teclado: el anillo de link.focus-ring, de su ancho y separado su offset (Tab real desde el principio del lienzo)
  await medir(h, {}, '', LEER)
  await tras(`function(v){ var b = document.createElement('button'); b.textContent = 'antes'; b.setAttribute('data-antes', ''); v.parentNode.insertBefore(b, v); b.focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const foco = await tras('function(){}', `function(v){ var a = v.querySelector('a'); return document.activeElement === a ? (${LEER})(v).anillo : 'sin foco' }`)
  comprobar('Link: Tab llega al enlace y lleva el anillo de link.focus-ring', foco === `solid ${px(token('link.focus-ring-width'))} ${px(token('link.focus-ring-offset'))} ${(() => { const x = token('link.focus-ring'); return `rgb(${[1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)).join(', ')})` })()}`, foco)

  // events.onPress: al pulsar, con el destino; y navega como enlace (cambia location.hash)
  await medir(h, {}, '', LEER)
  const clic = await tras(`function(v){ history.replaceState(null, '', location.pathname + location.search); v.querySelector('a').click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('Link: events.onPress al pulsar, con data.href, y navega a su destino', clic === 'onPress:#marcas|#marcas', clic)
  // Teclado real: Intro activa (onPress); Espacio no, es la tecla de un botón
  await medir(h, {}, '', LEER)
  await tras(`function(v){ v.querySelector('a').focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  const intro = await tras('function(){}', EVENTOS)
  comprobar('Link: Intro lo activa (events.onPress, teclado real)', intro === 'onPress:#marcas', intro)
  await medir(h, {}, '', LEER)
  await tras(`function(v){ v.querySelector('a').focus() }`, 'function(){ return true }')
  await tecla(' ', 'Space', ' ')
  const espacio = await tras('function(){}', EVENTOS)
  comprobar('Link: Espacio no lo activa', espacio === '', espacio)

  // state.disabled: sin href, con role="link" y aria-disabled, gris y subrayado, fuera del orden de tabulación, y ni el clic ni Intro
  // reales emiten onPress (se despachan de verdad y se mira el efecto)
  const off = await medir(h, { disabled: true }, '', LEER)
  comprobar('Link disabled: sin href, role="link" y aria-disabled="true"', !!off && off.href === null && off.rol === 'link' && off.apagado === 'true', off && `${off.href} ${off.rol} ${off.apagado}`)
  comprobar('Link disabled: link.text.disabled y sigue subrayado', !!off && igualColor(off.color, token('link.text.disabled')) && off.raya === 'underline', off && `${off.color} ${off.raya}`)
  const sinFoco = await tras(`function(v){ v.querySelector('a').focus() }`, `function(v){ return document.activeElement === v.querySelector('a') }`)
  comprobar('Link disabled: no recibe el foco (fuera del orden de tabulación)', sinFoco === false, sinFoco)
  await tecla('Enter', 'Enter', '\r')
  const sinIntro = await tras('function(){}', EVENTOS)
  const sinClic = await tras(`function(v){ history.replaceState(null, '', location.pathname + location.search); v.querySelector('a').click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('Link disabled: ni el clic ni Intro emiten onPress, y no navega', sinIntro === '' && sinClic === '|', `${sinIntro} / ${sinClic}`)
  await porBooleano('Link', h, de(c, 'state', 'disabled'))

  // Solo en web: target _blank lleva rel noopener noreferrer; asChild pinta el enlace del enrutador con la receta, los iconos y onPress
  const blank = await medir(h, { target: '_blank' }, '', LEER)
  comprobar('Link target _blank: rel="noopener noreferrer"', !!blank && blank.rel === 'noopener noreferrer', blank && blank.rel)
  const hijo = await medir(h, { enrutador: true }, '', `function(v){ var a = v.querySelector('a'); return a && a.hasAttribute('data-enrutador') ? (${LEER})(v) : null }`)
  comprobar('Link asChild: el enlace es el del enrutador, con el color y el subrayado del Link y su icono', !!hijo && igualColor(hijo.color, token('link.text.default')) && hijo.raya === 'underline' && hijo.icono === px(token('link.size.md.icon-size')), hijo && `${hijo.color} ${hijo.raya} ${hijo.icono}`)
  const clicHijo = await tras(`function(v){ v.querySelector('a').click() }`, EVENTOS)
  comprobar('Link asChild: events.onPress con el href del enlace hijo', clicHijo === 'onPress:#marcas', clicHijo)

  // «Reducir movimiento»: el cambio de color anima, y con reduce no (propiedad y duración juntas)
  const anima = await medir(h, {}, '', LEER)
  await movimiento('reduce')
  const quieto = await medir(h, {}, '', LEER)
  await movimiento()
  comprobar('Link: el cambio de color anima con link.transition-duration', !!anima && anima.anima === true && anima.transicion === `color ${token('link.transition-duration') / 1000}s`, anima && anima.transicion)
  comprobar('Link «reducir movimiento»: no anima', !!quieto && quieto.anima === false, quieto && quieto.transicion)

  // Límite: sin texto, el componente avisa en la consola (data.label es obligatorio)
  const n0 = avisos.length
  await medir(h, { label: '' }, '', 'function(v){ return !!v.querySelector("a") }')
  const aviso = avisos.slice(n0).some((x) => /DsLink: falta el texto/.test(String(x)))
  comprobar('Link sin texto: avisa en la consola', aviso === true, avisos.slice(n0).join(' | ').slice(0, 160))

  cubre('link', 'config.size', 'state.disabled', 'events.onPress')
}
