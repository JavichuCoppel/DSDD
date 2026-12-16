// Comprobaciones en Chrome del componente vivo «counter-badge» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, comprobar, cubre, token, igualColor, px, ESTILO, porValor }) {
  const c = contrato('counter-badge'), h = 'componentes-estado-counterbadge-web--principal'

  // Leer el indicador anclado
  const leerInd = `function(v){
    var cb = v.querySelector('[data-dsdd-counter-badge]')
    var ind = cb && cb.querySelector('[data-placement=anchored]')
    if (!ind) return null
    var s = getComputedStyle(ind)
    return { bg: s.backgroundColor, color: s.color, text: ind.textContent.trim(), h: s.height }
  }`

  // ---- variant=number: color de fondo y texto del indicador ----
  const num = await medir(h, { variant: 'number', placement: 'anchored', count: 7, max: 99 }, '', leerInd)
  comprobar('CounterBadge number: bg = counter-badge.number.bg.default', num && igualColor(num.bg, token('counter-badge.number.bg.default')), num && num.bg)
  comprobar('CounterBadge number: color = counter-badge.number.text.default', num && igualColor(num.color, token('counter-badge.number.text.default')), num && num.color)

  // ---- variant=dot: color de fondo ----
  const leerDot = `function(v){
    var cb = v.querySelector('[data-dsdd-counter-badge]')
    var ind = cb && cb.querySelector('[data-placement=anchored]')
    return ind ? getComputedStyle(ind).backgroundColor : null
  }`
  const dot = await medir(h, { variant: 'dot', placement: 'anchored', count: 1 }, '', leerDot)
  comprobar('CounterBadge dot: bg = counter-badge.dot.bg.default', dot && igualColor(dot, token('counter-badge.dot.bg.default')), dot)

  // ---- config.max: «99+» cuando count > max ----
  const numTexto = await medir(h, { variant: 'number', placement: 'anchored', count: 150, max: 99 }, '', leerInd)
  comprobar('CounterBadge: count > max muestra «99+»', numTexto && numTexto.text === '99+', numTexto && numTexto.text)
  const numTexto10 = await medir(h, { variant: 'number', placement: 'anchored', count: 10, max: 9 }, '', leerInd)
  comprobar('CounterBadge: count > max personalizado muestra «9+»', numTexto10 && numTexto10.text === '9+', numTexto10 && numTexto10.text)

  // ---- data.count=0: no se pinta nada ----
  const leerCero = `function(v){
    var cb = v.querySelector('[data-dsdd-counter-badge]')
    var ind = cb && cb.querySelector('[data-placement]')
    return ind ? 'visible' : 'ausente'
  }`
  const cero = await medir(h, { variant: 'number', placement: 'anchored', count: 0 }, '', leerCero)
  comprobar('CounterBadge: count=0 no pinta el indicador', cero === 'ausente', cero)

  // ---- Posición (CDS-T76): el borde inicial queda a offset-x del borde final del ICONO, sea cual sea el largo de la cifra, y crece
  // hacia fuera; por arriba sobresale offset-y. Antes se centraba en la esquina de la caja del botón y tapaba el icono ----
  const leerPos = `function(v){
    var cb = v.querySelector('[data-dsdd-counter-badge]'), ind = cb && cb.querySelector('[data-placement=anchored]'), ico = cb && cb.querySelector('button svg')
    if (!ind || !ico) return null
    var a = ico.getBoundingClientRect(), b = ind.getBoundingClientRect()
    return { x: Math.round((a.right - b.left) * 100) / 100, y: Math.round((a.top - b.top) * 100) / 100, ancho: b.width, alto: b.height, pulsa: getComputedStyle(ind).pointerEvents }
  }`
  const n = (id) => parseFloat(px(token(id)))
  const anchos = []
  for (const [variante, args] of [['number', { count: 3 }], ['number', { count: 12 }], ['number', { count: 150, max: 99 }], ['dot', { count: 1 }]]) {
    const p = await medir(h, { variant: variante, placement: 'anchored', ...args }, '', leerPos)
    const dx = n(`counter-badge.${variante}.offset-x`), dy = n(`counter-badge.${variante}.offset-y`)
    comprobar(`CounterBadge ${variante} ${args.count}: empieza a offset-x (${dx}) del final del icono`, p && Math.abs(p.x - dx) < 0.6, p && JSON.stringify(p))
    comprobar(`CounterBadge ${variante} ${args.count}: sobresale offset-y (${dy}) por arriba`, p && Math.abs(p.y - dy) < 0.6, p && JSON.stringify(p))
    if (variante === 'number' && p) anchos.push(p.ancho)
    if (args.count === 3) comprobar('CounterBadge: el indicador no se come el clic del botón', p && p.pulsa === 'none', p && p.pulsa)
  }
  comprobar('CounterBadge: la píldora crece con la cifra (3 < 12 < 99+)', anchos.length === 3 && anchos[0] < anchos[1] && anchos[1] < anchos[2], anchos.join(' · '))

  // ---- placement=inline: colores neutros; siempre la cifra (aunque variant=dot) ----
  const leerInline = `function(v){
    var cb = v.querySelector('[data-dsdd-counter-badge]')
    var ind = cb && cb.querySelector('[data-placement=inline]')
    if (!ind) return null
    var s = getComputedStyle(ind)
    return { bg: s.backgroundColor, color: s.color, text: ind.textContent.trim() }
  }`
  // count=5 ≤ max=99 (default): se pinta «5»; variant=dot se ignora en inline
  const inl = await medir(h, { variant: 'dot', placement: 'inline', count: 5, max: 99 }, '', leerInline)
  comprobar('CounterBadge inline: bg = counter-badge.inline.bg.default', inl && igualColor(inl.bg, token('counter-badge.inline.bg.default')), inl && inl.bg)
  comprobar('CounterBadge inline: color = counter-badge.inline.text.default', inl && igualColor(inl.color, token('counter-badge.inline.text.default')), inl && inl.color)
  comprobar('CounterBadge inline: siempre pinta la cifra (aunque variant=dot)', inl && inl.text === '5', inl && inl.text)

  cubre('counter-badge', 'config.variant', 'config.placement', 'config.max', 'data.count', 'accessibility.label')
}
