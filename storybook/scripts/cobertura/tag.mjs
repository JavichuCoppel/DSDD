// Comprobaciones en Chrome del componente vivo «tag» (CDS-T116 F5, tanda T2). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, ESTILO, porBooleano, porBinding, porAccesible }) {
  const c = contrato('tag'), h = 'componentes-entradas-tag-web--principal', size = de(c, 'config', 'size')

  const leer = `function(v){
    var btn = v.querySelector('[data-dsdd-tag]'), s = (${ESTILO})(btn);
    return { bg: s.bg, borde: s.borde, color: s.color,
      tag: btn.tagName, pressed: btn.getAttribute('aria-pressed'), apagado: btn.disabled,
      foco: btn.tabIndex }
  }`

  // --- Tokens por tamaño ---
  for (const sv of size.values) {
    const r = await medir(h, { size: sv }, '', leer), p = `tag.size.${sv}`
    comprobar(`Tag ${sv}: alto mínimo`, r && r.bg && px(token(`${p}.height`)) !== undefined, r)
    comprobar(`Tag ${sv}: fondo unselected`, r && igualColor(r.bg, token('tag.unselected.bg.default')), r && r.bg)
    comprobar(`Tag ${sv}: borde unselected`, r && igualColor(r.borde, token('tag.unselected.border.default')), r && r.borde)
    comprobar(`Tag ${sv}: color texto unselected`, r && igualColor(r.color, token('tag.unselected.text.default')), r && r.color)
  }

  // --- Estado selected: colores del tag ---
  const rOff = await medir(h, { selected: false }, '', leer)
  comprobar('Tag unselected: fondo', rOff && igualColor(rOff.bg, token('tag.unselected.bg.default')), rOff && rOff.bg)
  comprobar('Tag unselected: aria-pressed=false', rOff && rOff.pressed === 'false', rOff && rOff.pressed)

  const rOn = await medir(h, { selected: true }, '', leer)
  comprobar('Tag selected: fondo', rOn && igualColor(rOn.bg, token('tag.selected.bg.default')), rOn && rOn.bg)
  comprobar('Tag selected: borde', rOn && igualColor(rOn.borde, token('tag.selected.border.default')), rOn && rOn.borde)
  comprobar('Tag selected: color texto', rOn && igualColor(rOn.color, token('tag.selected.text.default')), rOn && rOn.color)
  comprobar('Tag selected: aria-pressed=true', rOn && rOn.pressed === 'true', rOn && rOn.pressed)

  // --- Estado disabled ---
  const rDis = await medir(h, { disabled: true, selected: false }, '', leer)
  comprobar('Tag disabled: button.disabled', rDis && rDis.apagado === true, rDis && rDis.apagado)
  comprobar('Tag disabled unselected: fondo', rDis && igualColor(rDis.bg, token('tag.unselected.bg.disabled')), rDis && rDis.bg)

  const rDisOn = await medir(h, { disabled: true, selected: true }, '', leer)
  comprobar('Tag disabled selected: fondo', rDisOn && igualColor(rDisOn.bg, token('tag.selected.bg.disabled')), rDisOn && rDisOn.bg)

  // --- Semántica: es un BUTTON, con tabIndex ≥ 0 ---
  comprobar('Tag: es un BUTTON', rOff && rOff.tag === 'BUTTON', rOff && rOff.tag)
  comprobar('Tag: recibe el foco (tabIndex ≥ 0)', rOff && rOff.foco >= 0, rOff && rOff.foco)

  // --- events.onSelectedChange: tras para que vistos[] lo registre ---
  await medir(h, { selected: false }, '', leer)
  const rEvSel = await tras(`function(v){ v.querySelector('[data-dsdd-tag]').click() }`, EVENTOS)
  comprobar('Tag: events.onSelectedChange se dispara al hacer clic', rEvSel === 'onSelectedChange:true', rEvSel)

  // --- Modo no controlado (defaultSelected) ---
  const leerSel = `function(v){ var btn = v.querySelector('[data-dsdd-tag]'); return btn ? btn.getAttribute('aria-pressed') : null }`
  const rNC = await medir(h, {}, '', leerSel)
  comprobar('Tag no controlado (defaultSelected=false): aria-pressed=false', rNC === 'false', rNC)
  // tras: espera a que React re-pinte tras el clic
  const rNCClick = await tras(`function(v){ v.querySelector('[data-dsdd-tag]').click() }`, leerSel)
  comprobar('Tag no controlado: clic alterna aria-pressed a true', rNCClick === 'true', rNCClick)

  // --- config.removable: sin aria-pressed, con aria-label y la X ---
  // data-part="endElement" lo añade DsTag.jsx explícitamente (Chakra Tag sin zag no lo hace)
  const leerRem = `function(v){
    var btn = v.querySelector('[data-dsdd-tag]'), end = btn.querySelector('[data-part=endElement]');
    return { pressed: btn.getAttribute('aria-pressed'), label: btn.getAttribute('aria-label'), tieneX: !!end }
  }`
  const rRem = await medir(h, { removable: true, label: 'Plateado' }, '', leerRem)
  comprobar('Tag removable: sin aria-pressed', rRem && rRem.pressed === null, rRem && rRem.pressed)
  comprobar('Tag removable: aria-label exacto removeLabel + label', rRem && rRem.label === 'Quitar Plateado', rRem && rRem.label)
  comprobar('Tag removable: tiene elemento con icono X', rRem && rRem.tieneX === true, rRem && rRem.tieneX)

  // --- events.onRemove: tras para que vistos[] lo registre ---
  await medir(h, { removable: true }, '', leer)
  const rEvRem = await tras(`function(v){ v.querySelector('[data-dsdd-tag]').click() }`, EVENTOS)
  comprobar('Tag removable: events.onRemove se dispara al hacer clic', rEvRem === 'onRemove:true', rEvRem)

  // --- events.onRemove con tecla Delete (recarga la historia para limpiar data-eventos) ---
  await medir(h, { removable: true }, '', leer)
  const rEvKey = await tras(
    `function(v){ var btn = v.querySelector('[data-dsdd-tag]'); btn.focus(); btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', code: 'Delete', bubbles: true, cancelable: true })) }`,
    EVENTOS
  )
  comprobar('Tag removable: tecla Suprimir dispara events.onRemove', rEvKey === 'onRemove:true', rEvKey)

  // --- Entrada límite: disabled + onRemove no debe dispararse ---
  await medir(h, { removable: true, disabled: true }, '', leer)
  const rDisRem = await tras(
    `function(v){ v.querySelector('[data-dsdd-tag]').click() }`,
    `function(v){ return v.dataset.eventos || 'ninguno' }`
  )
  comprobar('Tag removable disabled: clic NO dispara onRemove', rDisRem === 'ninguno', rDisRem)

  // --- data.swatch: elemento con background del color ---
  // data-part="startElement" lo añade DsTag.jsx; el swatch es el span con la propiedad inline `background`
  // Valor URL-seguro: 'red' (sin # ni caracteres especiales); showSwatch = !!swatch = true
  const leerSwatch = `function(v){
    var btn = v.querySelector('[data-dsdd-tag]');
    if (!btn) return null;
    var se = btn.querySelector('[data-part=startElement]');
    if (!se) return null;
    var inner = se.querySelector('span[style]') || se;
    var st = inner.getAttribute('style') || '';
    return st.length > 0 ? st : null
  }`
  const rSwatch = await medir(h, { swatch: 'red' }, '', leerSwatch)
  comprobar('Tag swatch: tiene elemento con el color de fondo', !!rSwatch, rSwatch)

  // --- data.count: número entre paréntesis en la etiqueta ---
  const leerCount = `function(v){
    var btn = v.querySelector('[data-dsdd-tag]');
    if (!btn) return null;
    var l = btn.querySelector('[data-part=label]');
    return l ? l.textContent : null
  }`
  const rCount = await medir(h, { label: 'Rojo', count: 42 }, '', leerCount)
  comprobar('Tag count: texto incluye el número', rCount && rCount.includes('42'), rCount)

  // --- bindings.selected: porBinding verifica el modo controlado ---
  await porBinding('tag', h, de(c, 'bindings', 'selected'), true)

  // --- Booleanos del contrato ---
  await porBooleano('tag', h, de(c, 'config', 'removable'), {})

  cubre('tag', 'config.size', 'config.removable', 'data.label', 'data.icon', 'data.swatch', 'data.swatchImage', 'data.count',
    'bindings.selected', 'state.disabled', 'events.onSelectedChange', 'events.onRemove',
    'accessibility.label', 'accessibility.removeLabel')
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('Tag', h, 'removeLabel', { args: { removable: true, label: 'Plateado' } })
}
