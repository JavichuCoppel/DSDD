// Comprobaciones en Chrome del componente vivo «number-field» (CDS-T116 F5; tanda T2).
// cobertura-vivos.mjs llama este módulo con sus utilidades.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, tecla, movimiento, porAccesible }) {
  const c = contrato('number-field')
  const h = 'componentes-entradas-numberfield-web--principal'
  const size = de(c, 'config', 'size')

  // Función de lectura base: input, caja, label, aria-describedby
  const leer = `function(v){ var i = v.querySelector('input[role="spinbutton"]'), caja = i && i.parentElement, l = v.querySelector('label'), d = (i && i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    return { caja: (${ESTILO})(caja), letra: i ? getComputedStyle(i).fontSize : '', para: !!(l && i && l.getAttribute('for') === i.id), invalido: i && i.getAttribute('aria-invalid'), requerido: i && i.required,
      lectura: i && i.readOnly, apagado: i && i.disabled, describe: d.length && d.every(function(x){ return !!document.getElementById(x) }),
      describeError: d.some(function(x){ var e = document.getElementById(x); return e && e.getAttribute('data-part') === 'error-text' }),
      describeAviso: d.some(function(x){ var e = document.getElementById(x); return e && e.getAttribute('role') === 'status' }) } }`

  // --- Tamaños ---
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `number-field.size.${s}`
    comprobar(`NumberField ${s} alto mínimo de la caja`, r && r.caja.minAlto === px(token(`${p}.height`)), r && r.caja.minAlto)
    comprobar(`NumberField ${s} fontSize del input`, r && r.letra === px(token(`${p}.font-size`)), r && r.letra)
  }

  // --- Temas ---
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, {}, tema, leer), t = tema || 'claro'
    comprobar(`NumberField [${t}] caja: fondo y borde`, r && igualColor(r.caja.bg, token('number-field.box.bg.default', tema)) && igualColor(r.caja.borde, token('number-field.box.border.default', tema)), r && `${r.caja.bg} ${r.caja.borde}`)
  }

  // --- Accesibilidad base ---
  // required: true está en args por defecto de la historia (igual que text-field); helperText activa aria-describedby
  const r = await medir(h, { helperText: 'texto de ayuda' }, '', leer)
  comprobar('NumberField: label for = id del input, required y aria-describedby al helperText', r && r.para && r.requerido && r.describe, r && `para:${r.para} req:${r.requerido} desc:${r.describe}`)

  // --- config.buttons sides: dec-botón + input + inc-botón ---
  const leerBotones = `function(v){
    var dec = v.querySelector('[data-part="decrement-trigger"], [aria-label="${de(c.accessibility, 'properties', 'decrementLabel').default}"]'),
        inc = v.querySelector('[data-part="increment-trigger"], [aria-label="${de(c.accessibility, 'properties', 'incrementLabel').default}"]'),
        ctrl = v.querySelector('[data-part="control"]');
    return { dec: !!dec, inc: !!inc, ctrl: !!ctrl } }`
  const sides = await medir(h, { buttons: 'sides' }, '', leerBotones)
  comprobar('NumberField buttons=sides: tiene dec-botón e inc-botón y no tiene control de flechas', sides && sides.dec && sides.inc && !sides.ctrl, sides && JSON.stringify(sides))

  // --- config.buttons end: input + control de flechas apiladas ---
  const end = await medir(h, { buttons: 'end' }, '', leerBotones)
  comprobar('NumberField buttons=end: tiene control de flechas e inc/dec dentro de él', end && end.ctrl && end.inc && end.dec, end && JSON.stringify(end))

  // --- config.min: en el mínimo, dec-botón deshabilitado ---
  const leerDec = `function(v){ var dec = v.querySelector('[data-part="decrement-trigger"]'); return dec ? (dec.disabled || dec.getAttribute('data-disabled') === '') + '' : 'sin botón' }`
  const enMin = await medir(h, { value: 1, min: 1 }, '', leerDec)
  comprobar('NumberField config.min: en el mínimo, dec-botón deshabilitado', enMin === 'true', enMin)
  const sobreMin = await medir(h, { value: 2, min: 1 }, '', leerDec)
  comprobar('NumberField config.min: sobre el mínimo, dec-botón habilitado', sobreMin === 'false', sobreMin)

  // --- config.max: en el máximo, inc-botón deshabilitado ---
  const leerInc = `function(v){ var inc = v.querySelector('[data-part="increment-trigger"]'); return inc ? (inc.disabled || inc.getAttribute('data-disabled') === '') + '' : 'sin botón' }`
  const enMax = await medir(h, { value: 50, max: 50 }, '', leerInc)
  comprobar('NumberField config.max: en el máximo, inc-botón deshabilitado', enMax === 'true', enMax)

  // --- config.step: cada pointerdown suma el paso ---
  // zag-js incrementa sincrónicamente en la entry-action de before:spin (TRIGGER.PRESS_DOWN),
  // antes de que la evaluación CDP retorne. Se disparan dentro del lector para evitar tras() y
  // sus posibles v=null por timers de fondo. EVENTOS se lee justo después, en el mismo tick.
  const leerStep = `function(v){
    var inc = v.querySelector('[data-part="increment-trigger"]');
    if (inc){
      inc.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
      inc.dispatchEvent(new PointerEvent('pointerup',   { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
    }
    return v.dataset.eventos || '' }`
  const conPaso = await medir(h, { value: 5, min: 1, max: 50, step: 3 }, '', leerStep)
  comprobar('NumberField config.step: click en inc añade el paso al valor', conPaso === 'onValueChange:8', conPaso)

  // --- config.removable: en el mínimo, dec pasa a ser papelera con removeLabel ---
  const removeLabel = de(c.accessibility, 'properties', 'removeLabel').default
  const leerPapelera = `function(v){ var b = v.querySelector('[aria-label="${removeLabel}"]'); return b ? 'papelera' : 'no papelera' }`
  const noRemovable = await medir(h, { value: 1, min: 1, removable: false }, '', leerPapelera)
  comprobar('NumberField config.removable=false: en mínimo no hay papelera', noRemovable === 'no papelera', noRemovable)
  const conRemovable = await medir(h, { value: 1, min: 1, removable: true }, '', leerPapelera)
  comprobar('NumberField config.removable=true en mínimo: aparece botón con removeLabel', conRemovable === 'papelera', conRemovable)

  // --- state.warning: data-warning en la caja, borde de aviso, warningText con role=status anunciado ---
  const aviso = await medir(h, { warning: true, warningText: 'texto de aviso' }, '', leer)
  comprobar('NumberField state.warning: borde de aviso y warningText accesible (aria-describedby → role=status)',
    aviso && igualColor(aviso.caja.borde, token('number-field.box.border.warning')) && aviso.describeAviso,
    aviso && `${aviso.caja.borde} aviso:${aviso.describeAviso}`)

  // --- state.invalid: aria-invalid, borde de error, errorText descrito ---
  const mal = await medir(h, { invalid: true, errorText: 'texto de error' }, '', leer)
  comprobar('NumberField state.invalid: aria-invalid, borde de error y errorText en aria-describedby',
    mal && mal.invalido === 'true' && igualColor(mal.caja.borde, token('number-field.box.border.invalid')) && mal.describeError,
    mal && `${mal.invalido} ${mal.caja.borde} err:${mal.describeError}`)

  // --- invalid prevalece sobre warning ---
  const malYAviso = await medir(h, { invalid: true, warning: true }, '', leer)
  comprobar('NumberField: invalid anula warning (borde de error)', malYAviso && igualColor(malYAviso.caja.borde, token('number-field.box.border.invalid')), malYAviso && malYAviso.caja.borde)

  // --- state.readOnly: input readOnly, sin botones, borde read-only, anula invalid ---
  const leerReadOnly = `function(v){ var i = v.querySelector('input[role="spinbutton"]'), caja = i && i.parentElement;
    var dec = caja && caja.querySelector('[data-part="decrement-trigger"]'), inc = caja && caja.querySelector('[data-part="increment-trigger"]'), ctrl = caja && caja.querySelector('[data-part="control"]');
    return { lectura: i && i.readOnly, invalido: i && i.getAttribute('aria-invalid'), borde: (${ESTILO})(caja) && (${ESTILO})(caja).borde, noBotones: !dec && !inc && !ctrl } }`
  const lee = await medir(h, { readOnly: true, invalid: true, warning: true }, '', leerReadOnly)
  comprobar('NumberField readOnly: readOnly, sin botones, borde read-only y anula invalid y warning',
    lee && lee.lectura && lee.noBotones && lee.invalido === null && igualColor(lee.borde, token('number-field.box.border.read-only')),
    lee && JSON.stringify(lee))

  // --- state.disabled: input disabled, borde disabled, anula invalid ---
  const off = await medir(h, { disabled: true, invalid: true }, '', leer)
  comprobar('NumberField disabled: deshabilitado, borde disabled y anula invalid',
    off && off.apagado && igualColor(off.caja.borde, token('number-field.box.border.disabled')) && off.invalido === null,
    off && `${off.caja.bg} ${off.invalido}`)

  // Helpers null-safe para tras(): evitan crash si v=null en la segunda pg.ev de tras (el reader no tiene guarda nativa).
  // Se usan solo para capturar dataset.eventos en vistos DESPUÉS de que un medir-combinado ya lo ha llenado.
  const noopSafe = `function(v){ if (!v) return; }`
  const eventosSafe = `function(v){ if (!v) return ''; return v.dataset.eventos || '' }`

  // --- events.onValueChange: pointerdown en inc emite número ---
  // Lector combinado: dispara pointerdown+pointerup sincrónicamente (zag-js incrementa en la entry-action de before:spin).
  // Tras() nulo y seguro a continuación: captura __e='onValueChange:6' en vistos['number-field'] para el check final.
  const leerVc = `function(v){
    var inc = v.querySelector('[data-part="increment-trigger"]');
    if (inc){
      inc.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
      inc.dispatchEvent(new PointerEvent('pointerup',   { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
    }
    return v.dataset.eventos || '' }`
  const cambiado = await medir(h, { value: 5, min: 1, max: 50, step: 1 }, '', leerVc)
  comprobar('NumberField events.onValueChange: click en inc emite el número', cambiado === 'onValueChange:6', cambiado)
  await tras(noopSafe, eventosSafe) // captura onValueChange en vistos via __e

  // --- events.onRemove: click en papelera cuando removable y en mínimo ---
  // chakra.button usa onClick (no onPointerDown). .click() es síncrono: anotar() escribe antes de que el lector retorne.
  // Tras() nulo y seguro a continuación: captura __e='onRemove' en vistos['number-field'] para el check final.
  const leerRemove = `function(v){ var b = v.querySelector('[aria-label="${removeLabel}"]'); if (b) b.click(); return v.dataset.eventos || '' }`
  const removido = await medir(h, { value: 1, min: 1, removable: true }, '', leerRemove)
  comprobar('NumberField events.onRemove: click en papelera emite onRemove', removido === 'onRemove', removido)
  await tras(noopSafe, eventosSafe) // captura onRemove en vistos via __e

  // --- accessibility.hint ---
  // PISTA busca el primer button/input (el input, en DOM order) → lee su aria-describedby → extrae textContent
  // hint genera un <span hidden> referenciado por aria-describedby
  const pista = await medir(h, { hint: 'pista-de-prueba', helperText: '' }, '', PISTA)
  comprobar('NumberField accessibility.hint anunciado por aria-describedby', pista && pista.split('|').includes('pista-de-prueba'), pista)

  // --- porBooleano para config.removable ---
  await porBooleano('number-field', h, de(c, 'config', 'removable'), { args: { value: 1, min: 1 } })

  // --- porBinding para bindings.value: modo controlado ---
  // valor=25 (distinto del default=1 del contrato). args garantiza que 25 está en rango.
  await porBinding('number-field', h, de(c, 'bindings', 'value'), 25, { args: { min: 1, max: 50 } })

  // --- Teclado: flecha arriba y abajo ---
  // Usa modo NO CONTROLADO (sin value): zag-js actualiza el input directamente.
  // En controlado la UI no cambia aunque se pulse la tecla (el value prop prevalece).
  // step=2, min=1, max=50 → arranca sin valor → minEf=1. ArrowUp → 3.
  await medir(h, { min: 1, max: 50, step: 2 }, '', `function(v){ v.querySelector('input').focus(); return true }`)
  await tecla('ArrowUp', 'ArrowUp', '')
  const valArriba = await tras(`function(v){ if (!v) return }`, `function(v){ if (!v) return ''; return v.querySelector('input').value }`)
  comprobar('NumberField teclado ArrowUp (no controlado): sube el valor en un paso', valArriba === '3', valArriba)

  // ArrowDown: el input sigue enfocado y en 3. step=2 → 3-2=1
  await tecla('ArrowDown', 'ArrowDown', '')
  const valAbajo = await tras(`function(v){ if (!v) return }`, `function(v){ if (!v) return ''; return v.querySelector('input').value }`)
  comprobar('NumberField teclado ArrowDown (no controlado): baja el valor en un paso', valAbajo === '1', valAbajo)

  // --- Entradas límite ---
  // min > max: se invierten en silencio → aria-valuemin ≤ aria-valuemax, sin NaN
  const leerRango = `function(v){ var i = v.querySelector('input[role="spinbutton"]'); return i ? i.getAttribute('aria-valuemin') + '|' + i.getAttribute('aria-valuemax') : '' }`
  const rango = await medir(h, { min: 20, max: 5, value: 10 }, '', leerRango)
  const [rMin, rMax] = (rango || '0|0').split('|').map(Number)
  comprobar('NumberField min>max: aria-valuemin <= aria-valuemax (se invierten silenciosamente)', rMin <= rMax, rango)

  // step=0 → trata como 1: inc añade 1 en vez de 0
  const conStepCero = await medir(h, { value: 5, min: 1, max: 50, step: 0 }, '', leerStep)
  comprobar('NumberField step=0 → trata como 1 (inc suma 1)', conStepCero === 'onValueChange:6', conStepCero)

  // step<0 → trata como 1: inc añade 1 en vez de restar
  const conStepNeg = await medir(h, { value: 5, min: 1, max: 50, step: -2 }, '', leerStep)
  comprobar('NumberField step<0 → trata como 1 (inc suma 1)', conStepNeg === 'onValueChange:6', conStepNeg)

  // value no-número (string 'abc' → Number('abc')=NaN): sin NaN en el input ni en aria-valuenow
  const leerNaN = `function(v){ var i = v.querySelector('input[role="spinbutton"]'); return i ? i.value + '|' + (i.getAttribute('aria-valuenow') || '') : '' }`
  const noNum = await medir(h, { value: 'abc', min: 1, max: 50 }, '', leerNaN)
  comprobar('NumberField value no-número (NaN): sin NaN en el input ni en aria-valuenow',
    !!noNum && !noNum.includes('NaN'), noNum)

  // --- Modo no controlado (sin value): usa min como valor inicial, el inc actualiza el estado interno ---
  const noCtrl = await medir(h, {}, '', leerStep)  // sin value → arranca en minEf=1, step=1 → inc → 2
  comprobar('NumberField modo no controlado: inc desde min emite el valor nuevo', noCtrl === 'onValueChange:2', noCtrl)

  // --- Movimiento reducido: la caja no tiene transición con prefers-reduced-motion: reduce ---
  const leerTransicion = `function(v){ var i = v.querySelector('input[role="spinbutton"]'), caja = i && i.parentElement; return caja ? getComputedStyle(caja).transitionProperty : 'no caja' }`
  await movimiento('reduce')
  const transReduce = await medir(h, {}, '', leerTransicion)
  comprobar('NumberField movimiento reducido: sin transición en la caja', transReduce === 'none', transReduce)
  await movimiento()

  cubre('number-field',
    'config.size', 'config.buttons', 'config.removable', 'config.min', 'config.max', 'config.step',
    'state.warning', 'state.invalid', 'state.readOnly', 'state.disabled',
    'bindings.value',
    'events.onValueChange', 'events.onRemove')
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('NumberField', h, 'removeLabel', { args: { value: 1, min: 1, removable: true } })
}
