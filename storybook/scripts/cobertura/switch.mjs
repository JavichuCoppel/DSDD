// Comprobaciones en Chrome del componente vivo «switch» (CDS-T116 F5, tanda T2). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, tecla, movimiento }) {
  const c = contrato('switch'), h = 'componentes-entradas-switch-web--principal', size = de(c, 'config', 'size')

  // leer: v = [data-dsdd-vivo] (wrapper del story); sw = el DsSwitch real (<label>).
  // Zag usa type="checkbox" en el input; role="switch" lo ponemos nosotros (accesibility.role del contrato).
  const leer = `function(v){
    var sw = v.querySelector('[data-dsdd-switch]') || v,
        carril = sw.querySelector('[data-part=control]'), pulgar = sw.querySelector('[data-part=thumb]'),
        inp = sw.querySelector('input');
    var cs = (${ESTILO})(carril), ps = carril ? getComputedStyle(pulgar) : {};
    return { carrilBg: cs.bg, carrilBorde: cs.borde,
      carrilAncho: carril ? getComputedStyle(carril).width : null,
      pulgarBg: ps.backgroundColor, pulgarTransform: ps.transform,
      pulgarDur: ps.transitionDuration,
      inpType: inp && inp.type, inpRole: inp && inp.getAttribute('role'),
      ariaChecked: inp && inp.getAttribute('aria-checked'),
      checked: inp && inp.checked,
      apagado: inp && inp.disabled,
      tag: sw.tagName }
  }`

  // --- Tokens por tamaño ---
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `switch.size.${s}`
    // carrilAncho viene del DOM (Chrome); px(token(...)) lo convierte en Node.js
    comprobar(`Switch ${s} carril ancho`, r && r.carrilAncho && r.carrilAncho === px(token(`${p}.width`)), r && r.carrilAncho)
    // Colores del carril no seleccionado
    const r2 = await medir(h, { size: s, checked: false }, '', leer)
    comprobar(`Switch ${s} unchecked: fondo del carril`, r2 && igualColor(r2.carrilBg, token('switch.unchecked.bg.default')), r2 && r2.carrilBg)
    comprobar(`Switch ${s} unchecked: borde del carril`, r2 && igualColor(r2.carrilBorde, token('switch.unchecked.border.default')), r2 && r2.carrilBorde)
  }

  // --- La primera línea de la etiqueta, centrada con el carril (switch.size.<tamaño>.content-offset, CDS-T76) ---
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', `function(v){ var k = v.querySelector('[data-part=control]'), e = v.querySelector('[data-part=label]'); if (!k || !e) return null; var a = k.getBoundingClientRect(), b = e.getBoundingClientRect(); return { d: Math.round((a.top + a.height / 2 - b.top - parseFloat(getComputedStyle(e).lineHeight) / 2) * 100) / 100, alto: v.querySelector('[data-dsdd-switch]').getBoundingClientRect().height } }`)
    comprobar(`Switch ${s}: la etiqueta, a la altura del carril`, r && Math.abs(r.d) <= 1, r && r.d)
    comprobar(`Switch ${s}: la fila llega al área mínima de 24 px`, r && r.alto >= 24, r && r.alto)
  }

  // --- Estado checked: colores del carril y del pulgar ---
  const rOff = await medir(h, { checked: false }, '', leer)
  comprobar('Switch unchecked: fondo carril', rOff && igualColor(rOff.carrilBg, token('switch.unchecked.bg.default')), rOff && rOff.carrilBg)
  comprobar('Switch unchecked: pulgar', rOff && igualColor(rOff.pulgarBg, token('switch.unchecked.thumb.default')), rOff && rOff.pulgarBg)

  const rOn = await medir(h, { checked: true }, '', leer)
  comprobar('Switch checked: fondo carril', rOn && igualColor(rOn.carrilBg, token('switch.checked.bg.default')), rOn && rOn.carrilBg)
  comprobar('Switch checked: borde carril', rOn && igualColor(rOn.carrilBorde, token('switch.checked.border.default')), rOn && rOn.carrilBorde)
  comprobar('Switch checked: pulgar blanco', rOn && igualColor(rOn.pulgarBg, token('switch.checked.thumb.default')), rOn && rOn.pulgarBg)
  // El pulgar debe haberse movido (transform ≠ matrix(1,0,0,1,0,0) que es translateX(0))
  comprobar('Switch checked: pulgar desplazado a la derecha', rOn && rOn.pulgarTransform !== 'none' && rOn.pulgarTransform !== 'matrix(1, 0, 0, 1, 0, 0)', rOn && rOn.pulgarTransform)

  // --- Estado disabled ---
  const rDis = await medir(h, { disabled: true, checked: false }, '', leer)
  comprobar('Switch disabled: input.disabled', rDis && rDis.apagado === true, rDis && rDis.apagado)
  comprobar('Switch disabled unchecked: fondo carril', rDis && igualColor(rDis.carrilBg, token('switch.unchecked.bg.disabled')), rDis && rDis.carrilBg)
  comprobar('Switch disabled unchecked: borde carril', rDis && igualColor(rDis.carrilBorde, token('switch.unchecked.border.disabled')), rDis && rDis.carrilBorde)
  comprobar('Switch disabled unchecked: pulgar', rDis && igualColor(rDis.pulgarBg, token('switch.unchecked.thumb.disabled')), rDis && rDis.pulgarBg)

  const rDisOn = await medir(h, { disabled: true, checked: true }, '', leer)
  comprobar('Switch disabled checked: fondo carril', rDisOn && igualColor(rDisOn.carrilBg, token('switch.checked.bg.disabled')), rDisOn && rDisOn.carrilBg)
  comprobar('Switch disabled checked: pulgar', rDisOn && igualColor(rDisOn.pulgarBg, token('switch.checked.thumb.disabled')), rDisOn && rDisOn.pulgarBg)

  // --- Semántica: input type=checkbox + role=switch (exige accessibility.role del contrato); raíz es LABEL ---
  const rBase = await medir(h, { checked: false }, '', leer)
  comprobar('Switch: input es type=checkbox', rBase && rBase.inpType === 'checkbox', rBase && rBase.inpType)
  comprobar('Switch: role=switch en el input', rBase && rBase.inpRole === 'switch', rBase && rBase.inpRole)
  comprobar('Switch: raíz es LABEL', rBase && rBase.tag === 'LABEL', rBase && rBase.tag)

  // --- Teclado: Espacio alterna el switch (exige accessibility.keyboard del contrato) ---
  await medir(h, {}, '', leer)
  await tras(`function(v){ v.querySelector('[data-dsdd-switch] input').focus() }`, `function(){ return true }`)
  await tecla(' ', 'Space', ' ')
  const rEsp = await tras(`function(){}`, EVENTOS)
  comprobar('Switch: Espacio dispara onCheckedChange', rEsp === 'onCheckedChange:true', rEsp)

  // Con helperText: aria-describedby debe apuntar a un elemento que existe.
  // inp = input dentro del DsSwitch (sw = [data-dsdd-switch])
  const rDesc = await medir(h, { helperText: 'Texto de ayuda' }, '',
    `function(v){ var sw = v.querySelector('[data-dsdd-switch]') || v, inp = sw.querySelector('input'), ids = (inp.getAttribute('aria-describedby') || '').split(' ').filter(Boolean); return ids.length > 0 && ids.every(function(x){ return !!document.getElementById(x) }) }`)
  comprobar('Switch helperText: aria-describedby apunta a elementos que existen', rDesc === true, rDesc)

  // --- accessibility.hint: el span oculto es accesible vía aria-describedby del input ---
  // Se lee inline (sin PISTA) para garantizar que se busca DENTRO de [data-dsdd-switch]
  const rHint = await medir(h, { hint: 'pista-prueba-switch' }, '',
    `function(v){
      var sw = v.querySelector('[data-dsdd-switch]') || v,
          inp = sw.querySelector('input'),
          ids = inp ? (inp.getAttribute('aria-describedby') || '').split(' ').filter(Boolean) : [],
          spans = ids.map(function(x){ return document.getElementById(x) }).filter(Boolean),
          texts = spans.map(function(s){ return s.textContent });
      return texts.join('|') || ''
    }`)
  comprobar('Switch: accessibility.hint por aria-describedby', rHint && rHint.split('|').includes('pista-prueba-switch'), rHint)

  // --- bindings.checked: porBinding verifica el modo controlado ---
  await porBinding('switch', h, de(c, 'bindings', 'checked'), true)

  // --- events.onCheckedChange: clic dispara el callback (tras para que vistos[] lo registre) ---
  await medir(h, {}, '', leer)
  const rEvento = await tras(`function(v){ var sw = v.querySelector('[data-dsdd-switch]') || v; sw.click() }`, EVENTOS)
  comprobar('Switch: events.onCheckedChange se dispara al alternar', rEvento === 'onCheckedChange:true', rEvento)

  // --- Reducir movimiento: sin transición en el pulgar ---
  await movimiento('reduce')
  const rMov = await medir(h, { checked: false }, '', leer)
  comprobar('Switch reduce-motion: transitionDuration del pulgar es 0s', rMov && (rMov.pulgarDur === '0s' || rMov.pulgarDur === '0ms'), rMov && rMov.pulgarDur)
  await movimiento()

  // --- labelHidden: la etiqueta es SR-only (1px×1px) ---
  // Switch.Label de zag tiene data-part="label"; se busca dentro de [data-dsdd-switch]
  const leerLabel = `function(v){ var sw = v.querySelector('[data-dsdd-switch]') || v, l = sw.querySelector('[data-part=label]'); if (!l) return null; var s = getComputedStyle(l); return s.position + ' ' + s.width + ' ' + s.height }`
  const rVis = await medir(h, { labelHidden: false }, '', leerLabel)
  comprobar('Switch labelHidden=false: etiqueta visible (no position:absolute)', rVis && !rVis.includes('absolute'), rVis)
  const rHid = await medir(h, { labelHidden: true }, '', leerLabel)
  comprobar('Switch labelHidden=true: etiqueta SR-only (position:absolute, 1px)', rHid && rHid.includes('absolute') && rHid.includes('1px'), rHid)

  // --- Booleanos del contrato ---
  await porBooleano('switch', h, de(c, 'config', 'labelHidden'), {})

  cubre('switch', 'config.size', 'config.labelHidden', 'data.label', 'data.helperText',
    'bindings.checked', 'state.disabled', 'events.onCheckedChange', 'accessibility.label', 'accessibility.hint')
}
