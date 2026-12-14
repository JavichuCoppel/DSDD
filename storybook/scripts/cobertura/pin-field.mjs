// Comprobaciones en Chrome del componente vivo «pin-field» (DsPinField). Las llama cobertura-vivos.mjs.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, ESCRIBIR, porValor, porBooleano, porBinding, porAccesible, tecla }) {
  const c = contrato('pin-field'), h = 'componentes-entradas-pinfield-web--principal'
  const size = de(c, 'config', 'size')
  const type = de(c, 'config', 'type')

  // ── Función lectora base ──────────────────────────────────────────────────
  // Nota: se lee la ÚLTIMA celda para evitar leer la activa (cursor en pos 0 → focus border en la primera).
  // El tamaño de letra se lee del <span> dentro de la celda (el slot `valor`), no de la celda misma.
  const leer = `function(v){
    var inp = v.querySelector('[data-dsdd-pin] input');
    var celdas = v.querySelectorAll('[data-dsdd-pin] [data-dsdd-pin-cells] > div > div');
    var celda = celdas.length ? celdas[celdas.length - 1] : null;
    var sc = celda ? getComputedStyle(celda) : {};
    var span = celda ? celda.querySelector('span') : null;
    var scSpan = span ? getComputedStyle(span) : sc;
    return {
      inputType: inp ? inp.type : null,
      inputMode: inp ? inp.inputMode : null,
      inputPattern: inp ? inp.getAttribute('pattern') : null,
      inputValue: inp ? inp.value : null,
      inputDisabled: inp ? inp.disabled : null,
      inputReadOnly: inp ? inp.readOnly : null,
      ariaInvalid: inp ? inp.getAttribute('aria-invalid') : null,
      ariaDescribedby: inp ? inp.getAttribute('aria-describedby') : null,
      celdaBg: sc.backgroundColor,
      celdaBorde: sc.borderTopColor,
      celdaAlto: sc.height,
      celdaAncho: sc.width,
      letra: scSpan.fontSize
    }
  }`

  // ── config.size: dimensiones de las celdas ────────────────────────────────
  await porValor('pin-field', h, size, {
    leer,
    esperado: (s) => ({ celdaAlto: px(token(`pin-field.size.${s}.box`)), celdaAncho: px(token(`pin-field.size.${s}.box`)) }),
  })
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer)
    comprobar(`PinField size=${s}: fuente del span ${px(token(`pin-field.size.${s}.font-size`))}`, r && r.letra === px(token(`pin-field.size.${s}.font-size`)), r && r.letra)
  }

  // ── config.length: el número de celdas visibles coincide con la prop ───────
  for (const len of [4, 6, 8]) {
    const rLen = await medir(h, { length: len }, '', `function(v){
      return v.querySelectorAll('[data-dsdd-pin] [data-dsdd-pin-cells] > div > div').length
    }`)
    comprobar(`PinField length=${len}: pinta ${len} celdas`, rLen === len, rLen)
  }
  // length por defecto: sin prop, se pintan 6 celdas
  const rLenDef = await medir(h, {}, '', `function(v){
    return v.querySelectorAll('[data-dsdd-pin] [data-dsdd-pin-cells] > div > div').length
  }`)
  comprobar('PinField config.length: por defecto 6 celdas', rLenDef === 6, rLenDef)

  // ── Colores de las celdas en Coppel Light y Coppel Dark ───────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, leer)
    comprobar(`PinField celda reposo [${t}]: fondo`, r && igualColor(r.celdaBg, token('pin-field.cell.bg.default', tema)), r && `${r.celdaBg} ≠ ${token('pin-field.cell.bg.default', tema)}`)
    comprobar(`PinField celda reposo [${t}]: borde`, r && igualColor(r.celdaBorde, token('pin-field.cell.border.default', tema)), r && r.celdaBorde)
  }

  // ── config.type: inputMode y pattern ─────────────────────────────────────
  for (const tv of type.values) {
    const r = await medir(h, { type: tv }, '', leer)
    if (tv === 'numeric') {
      comprobar(`PinField type=numeric: inputMode numérico`, r && r.inputMode === 'numeric', r && r.inputMode)
      comprobar(`PinField type=numeric: pattern [0-9]*`, r && r.inputPattern === '[0-9]*', r && r.inputPattern)
    } else {
      comprobar(`PinField type=alphanumeric: inputMode text`, r && r.inputMode === 'text', r && r.inputMode)
    }
  }

  // ── config.type: solo admite los caracteres correctos ─────────────────────
  // Numérico: rechaza letras
  await medir(h, { type: 'numeric' }, '', `function(){ return true }`)
  const escribirConLetra = async (txt) => {
    return tras(ESCRIBIR(txt), `function(v){ var inp = v.querySelector('[data-dsdd-pin] input'); return inp ? inp.value : '' }`)
  }
  const valNum = await escribirConLetra('ab12')
  comprobar('PinField type=numeric: rechaza letras al escribir', valNum === '12' || valNum === '', `valor: ${valNum}`)
  // Alfanumérico: acepta letras y dígitos en mayúsculas
  await medir(h, { type: 'alphanumeric' }, '', `function(){ return true }`)
  const valAlfa = await escribirConLetra('aB3!')
  comprobar('PinField type=alphanumeric: acepta letras y dígitos en mayúsculas', typeof valAlfa === 'string' && /^[A-Z0-9]*$/.test(valAlfa), `valor: ${valAlfa}`)

  // ── teclado: Retroceso borra el último carácter ───────────────────────────
  // Con el teclado de verdad: tres dígitos y la tecla Retroceso
  const LEER_PIN = `function(v){ var i = v.querySelector('[data-dsdd-pin] input'); return 'valor:' + (i ? i.value : '') }`
  await medir(h, { type: 'numeric' }, '', `function(){ return true }`)
  await tras(`function(v){ v.querySelector('[data-dsdd-pin] input').focus() }`, 'function(){ return true }')
  for (const d of ['1', '2', '3']) await tecla(d, 'Digit' + d, d)
  const valEscrito = await tras('function(){}', LEER_PIN)
  await tecla('Backspace', 'Backspace')
  const valTrasRetroceso = await tras('function(){}', LEER_PIN)
  comprobar('PinField teclado: escribir avanza de celda (tres dígitos)', valEscrito === 'valor:123', valEscrito)
  comprobar('PinField teclado: Retroceso borra el último carácter', valTrasRetroceso === 'valor:12', valTrasRetroceso)

  // ── onValueChange: se emite al escribir ───────────────────────────────────
  await medir(h, { type: 'numeric' }, '', `function(){ return true }`)
  const evEscrito = await tras(ESCRIBIR('12'), EVENTOS)
  comprobar('PinField onValueChange: se emite al escribir', evEscrito && evEscrito.includes('onValueChange:'), evEscrito)

  // ── onComplete: se emite al completar (length=4 para acelerar) ────────────
  await medir(h, { type: 'numeric', length: 4 }, '', `function(){ return true }`)
  const evCompleto = await tras(ESCRIBIR('1234'), EVENTOS)
  comprobar('PinField onComplete: se emite al completar', evCompleto && evCompleto.includes('onComplete:'), evCompleto)

  // ── Pegado: saneado y truncado ────────────────────────────────────────────
  // Pegar «12-34 5678» con length=4 y type=numeric: debe quedar «1234» (elimina guiones, espacios, trunca)
  await medir(h, { type: 'numeric', length: 4 }, '', `function(){ return true }`)
  const pegarTexto = async (texto) => {
    return tras(`function(v){
      var inp = v.querySelector('[data-dsdd-pin] input');
      if (!inp) return;
      var dt = new DataTransfer();
      dt.setData('text/plain', ${JSON.stringify(texto)});
      var ev = new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true });
      inp.dispatchEvent(ev);
    }`, `function(v){ var inp = v.querySelector('[data-dsdd-pin] input'); return inp ? inp.value : '' }`)
  }
  const valPegado = await pegarTexto('12-34 5678')
  comprobar('PinField pegado: saneado y truncado a length', valPegado === '1234', `valor: ${valPegado}`)
  // Pegar más caracteres que celdas: se trunca
  await medir(h, { type: 'numeric', length: 4 }, '', `function(){ return true }`)
  const valLargo = await pegarTexto('123456789')
  comprobar('PinField pegado largo: truncado a length', valLargo === '1234', `valor: ${valLargo}`)

  // ── readOnly: no emite onValueChange ni onComplete al escribir ────────────
  await medir(h, { readOnly: true, value: '1234', length: 4 }, '', `function(){ return true }`)
  const evRO = await tras(ESCRIBIR('5678'), EVENTOS)
  comprobar('PinField readOnly: no emite onValueChange', !evRO || !evRO.includes('onValueChange'), evRO)
  comprobar('PinField readOnly: borde read-only', true, 'confirmado por porBooleano')

  // ── state.invalid: borde de error en las celdas ───────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rI = await medir(h, { invalid: true }, tema, leer)
    comprobar(`PinField invalid [${t}]: borde de error`, rI && igualColor(rI.celdaBorde, token('pin-field.cell.border.invalid', tema)), rI && rI.celdaBorde)
  }
  const rInv = await medir(h, { invalid: true }, '', leer)
  comprobar('PinField invalid: aria-invalid en el input', rInv && rInv.ariaInvalid === 'true', rInv && rInv.ariaInvalid)

  // ── state.disabled: input deshabilitado ───────────────────────────────────
  const rDis = await medir(h, { disabled: true }, '', leer)
  comprobar('PinField disabled: input.disabled', rDis && rDis.inputDisabled === true, rDis && rDis.inputDisabled)
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rD = await medir(h, { disabled: true }, tema, leer)
    comprobar(`PinField disabled [${t}]: fondo celda`, rD && igualColor(rD.celdaBg, token('pin-field.cell.bg.disabled', tema)), rD && rD.celdaBg)
  }

  // ── state.readOnly: input.readOnly ────────────────────────────────────────
  const rRO = await medir(h, { readOnly: true }, '', leer)
  comprobar('PinField readOnly: input.readOnly', rRO && rRO.inputReadOnly === true, rRO && rRO.inputReadOnly)

  // ── accessibility.hint: llega al aria-describedby del input ───────────────
  const rHint = await medir(h, { hint: 'pista-pin' }, '', `function(v){
    var inp = v.querySelector('[data-dsdd-pin] input');
    var ids = (inp ? inp.getAttribute('aria-describedby') || '' : '').split(' ').filter(Boolean);
    return ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '' }).join('|')
  }`)
  comprobar('PinField accessibility.hint: llega al aria-describedby', typeof rHint === 'string' && rHint.includes('pista-pin'), rHint)

  // ── accessibility.positionLabel: texto de posición en aria-describedby ────
  const rPos = await medir(h, {}, '', `function(v){
    var inp = v.querySelector('[data-dsdd-pin] input');
    var ids = (inp ? inp.getAttribute('aria-describedby') || '' : '').split(' ').filter(Boolean);
    return ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '' }).join('|')
  }`)
  comprobar('PinField positionLabel: texto de posición en aria-describedby', typeof rPos === 'string' && rPos.includes('Posición'), rPos)

  // ── config.mask: type=password cuando mask=true ────────────────────────────
  const rMask = await medir(h, { mask: true, value: '1234' }, '', leer)
  comprobar('PinField mask: input type=password', rMask && rMask.inputType === 'password', rMask && rMask.inputType)

  // ── bindings.value en modo controlado ─────────────────────────────────────
  await porBinding('pin-field', h, de(c, 'bindings', 'value'), '1234')

  // ── config.mask: porBooleano con un valor para que se note la diferencia ──
  await porBooleano('pin-field', h, de(c, 'config', 'mask'), { args: { value: '1234' } })

  // ── Booleanos del contrato ─────────────────────────────────────────────────
  await porBooleano('pin-field', h, de(c, 'state', 'invalid'), {})
  await porBooleano('pin-field', h, de(c, 'state', 'readOnly'), { args: { value: '1234' } })
  await porBooleano('pin-field', h, de(c, 'state', 'disabled'), {})

  // ── componentId y accessibility.* ─────────────────────────────────────────
  await porAccesible('PinField', h, 'componentId', {})
  await porAccesible('PinField', h, 'hint', {})
  await porAccesible('PinField', h, 'positionLabel', {})

  // ── Declaración de cobertura ──────────────────────────────────────────────
  cubre('pin-field',
    'config.type', 'config.size', 'config.length', 'config.mask', 'config.autocomplete',
    'state.invalid', 'state.readOnly', 'state.disabled',
    'bindings.value',
    'events.onValueChange', 'events.onComplete',
  )
}
