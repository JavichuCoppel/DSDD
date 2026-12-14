// Comprobaciones en Chrome del componente vivo «radio-group» (DsRadioGroup). Las llama cobertura-vivos.mjs
// con sus utilidades. También cubre los campos de «radio» (partOf: radio-group, sin historia web propia):
// config.size, state.checked, state.invalid y state.disabled se comprueban aquí en Chrome; su cobertura
// se declara con cubre('radio', …) al final.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, tecla, porAccesible }) {
  const c = contrato('radio-group'), h = 'componentes-entradas-radiogroup-web--principal'
  const size = de(c, 'config', 'size')
  const orientation = de(c, 'config', 'orientation')

  // ── Función lectora base: lee el estado del radio en la posición idx ──────
  const leerRadio = `function(v, idx){
    var items = v.querySelectorAll('[data-dsdd-radio-item]');
    var item = items[idx != null ? idx : 0];
    if (!item) return null;
    var ctrl = item.querySelector('[data-dsdd-radio-control]');
    var dot = item.querySelector('[data-dsdd-radio-dot]');
    var inp = item.querySelector('input[type=radio]');
    var label = item.querySelector('[data-part=item-text]');
    var sc = ctrl ? getComputedStyle(ctrl) : {};
    var sd = dot ? getComputedStyle(dot) : {};
    return {
      ctrlBg: sc.backgroundColor,
      ctrlBorder: sc.borderTopColor,
      ctrlW: sc.width,
      ctrlShadow: sc.boxShadow,
      dotBg: sd.backgroundColor,
      dotW: sd.width,
      dotTransform: sd.transform,
      inputChecked: inp ? inp.checked : null,
      inputDisabled: inp ? inp.disabled : null,
      inputRequired: inp ? inp.required : null,
      ariaInvalid: inp ? inp.getAttribute('aria-invalid') : null,
      dataState: ctrl ? ctrl.getAttribute('data-state') : null,
      dataDisabled: ctrl ? ctrl.hasAttribute('data-disabled') : null,
      labelText: label ? label.textContent : null
    }
  }`

  // ── Función lectora de grupo ──────────────────────────────────────────────
  const leerGrupo = `function(v){
    var root = v.querySelector('[data-dsdd-radio-group]');
    var opts = v.querySelector('[data-dsdd-radio-options]');
    var err = v.querySelector('[data-dsdd-radio-error]');
    var so = opts ? getComputedStyle(opts) : {};
    return {
      ariaOrientation: root ? root.getAttribute('aria-orientation') : null,
      ariaDisabled: root ? root.getAttribute('aria-disabled') : null,
      ariaRequired: root ? root.getAttribute('aria-required') : null,
      ariaLabel: root ? root.getAttribute('aria-label') : null,
      ariaDescribedby: root ? root.getAttribute('aria-describedby') : null,
      flexDir: so.flexDirection,
      hasError: !!err,
      errorText: err ? err.textContent : null
    }
  }`

  // Acción: clic en el primer radio habilitado
  const CLICK_RADIO_0 = `function(v){ var item = v.querySelector('[data-dsdd-radio-item]:not([data-disabled])'); if (item) item.click() }`
  // Acción: clic en el segundo radio habilitado (express)
  const CLICK_RADIO_1 = `function(v){ var items = Array.from(v.querySelectorAll('[data-dsdd-radio-item]:not([data-disabled])')); if (items[1]) items[1].click() }`

  // ── config.orientation: flex-direction del contenedor de opciones ─────────
  for (const o of orientation.values) {
    const r = await medir(h, { orientation: o }, '', leerGrupo)
    const esperado = o === 'vertical' ? 'column' : 'row'
    comprobar(`RadioGroup orientation=${o}: flex-direction=${esperado}`, r && r.flexDir === esperado, r && r.flexDir)
    comprobar(`RadioGroup orientation=${o}: aria-orientation=${o}`, r && r.ariaOrientation === o, r && r.ariaOrientation)
  }

  // ── config.size: dimensiones del control y del punto ─────────────────────
  await porValor('radio-group', h, size, {
    leer: `function(v){ return (${leerRadio})(v, 0) }`,
    esperado: (s) => ({
      ctrlW: px(token(`radio.size.${s}.box`)),
      dotW: px(token(`radio.size.${s}.dot`)),
    }),
  })
  // Fuente del label por tamaño
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', `function(v){ var items = v.querySelectorAll('[data-dsdd-radio-item]'); var l = items[0] && items[0].querySelector('[data-part=item-text]'); return l ? getComputedStyle(l).fontSize : null }`)
    const esperado = px(token(`radio.size.${s}.font-size`))
    comprobar(`RadioGroup size=${s}: fuente del label ${esperado}`, r === esperado, r)
  }

  // ── Colores unchecked (claro y oscuro) ────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, `function(v){ return (${leerRadio})(v, 0) }`)
    comprobar(`RadioGroup unchecked [${t}]: ctrl bg`, r && igualColor(r.ctrlBg, token('radio.unchecked.bg.default', tema)), r && `${r.ctrlBg} ≠ ${token('radio.unchecked.bg.default', tema)}`)
    comprobar(`RadioGroup unchecked [${t}]: ctrl border`, r && igualColor(r.ctrlBorder, token('radio.unchecked.border.default', tema)), r && r.ctrlBorder)
  }

  // ── state.checked: tras clic real que Zag procesa ────────────────────────
  // Se navega primero al tema con medir(), luego se actúa con tras()
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    await medir(h, {}, tema, 'function(){ return true }')
    const rC = await tras(CLICK_RADIO_0, `function(v){ return (${leerRadio})(v, 0) }`)
    comprobar(`RadioGroup checked [${t}]: ctrl bg`, rC && igualColor(rC.ctrlBg, token('radio.checked.bg.default', tema)), rC && `${rC.ctrlBg} ≠ ${token('radio.checked.bg.default', tema)}`)
    comprobar(`RadioGroup checked [${t}]: ctrl border`, rC && igualColor(rC.ctrlBorder, token('radio.checked.border.default', tema)), rC && rC.ctrlBorder)
    comprobar(`RadioGroup checked [${t}]: input.checked es true`, rC && rC.inputChecked === true, rC && rC.inputChecked)
    comprobar(`RadioGroup checked [${t}]: data-state=checked en control`, rC && rC.dataState === 'checked', rC && rC.dataState)
  }

  // ── Dot colores en checked ────────────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    await medir(h, {}, tema, 'function(){ return true }')
    const rD = await tras(CLICK_RADIO_0, `function(v){ var ctrl = v.querySelector('[data-dsdd-radio-control]'); var dot = ctrl ? ctrl.querySelector('[data-dsdd-radio-dot]') : null; return dot ? getComputedStyle(dot).backgroundColor : null }`)
    comprobar(`RadioGroup dot checked [${t}]: color`, rD && igualColor(rD, token('radio.checked.dot.default', tema)), rD && `${rD} ≠ ${token('radio.checked.dot.default', tema)}`)
  }

  // ── state.invalid en el grupo ─────────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rI = await medir(h, { invalid: true }, tema, `function(v){ return (${leerRadio})(v, 0) }`)
    comprobar(`RadioGroup invalid [${t}]: ctrl bg unchecked-invalid`, rI && igualColor(rI.ctrlBg, token('radio.unchecked-invalid.bg.default', tema)), rI && `${rI.ctrlBg} ≠ ${token('radio.unchecked-invalid.bg.default', tema)}`)
    comprobar(`RadioGroup invalid [${t}]: ctrl border unchecked-invalid`, rI && igualColor(rI.ctrlBorder, token('radio.unchecked-invalid.border.default', tema)), rI && rI.ctrlBorder)
    // errorText se muestra con el default de la historia
    const rErr = await medir(h, { invalid: true }, tema, leerGrupo)
    comprobar(`RadioGroup invalid [${t}]: muestra data.errorText`, rErr && rErr.hasError && !!rErr.errorText, rErr && rErr.errorText)
  }

  // ── state.disabled en el grupo ────────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rD = await medir(h, { disabled: true }, tema, `function(v){ return (${leerRadio})(v, 0) }`)
    comprobar(`RadioGroup disabled [${t}]: ctrl bg desactivado`, rD && igualColor(rD.ctrlBg, token('radio.unchecked.bg.disabled', tema)), rD && `${rD.ctrlBg} ≠ ${token('radio.unchecked.bg.disabled', tema)}`)
    comprobar(`RadioGroup disabled [${t}]: input.disabled es true`, rD && rD.inputDisabled === true, rD && rD.inputDisabled)
  }
  const rAriaDis = await medir(h, { disabled: true }, '', leerGrupo)
  comprobar('RadioGroup disabled: aria-disabled en el root', rAriaDis && rAriaDis.ariaDisabled === 'true', rAriaDis && rAriaDis.ariaDisabled)

  // ── bindings.value: modo controlado ──────────────────────────────────────
  // Valor URL-safe: solo letras ASCII, números y guiones
  await porBinding('radio-group', h, de(c, 'bindings', 'value'), 'estandar')

  // ── config.labelHidden ────────────────────────────────────────────────────
  await porBooleano('radio-group', h, de(c, 'config', 'labelHidden'), {})

  // ── config.required ───────────────────────────────────────────────────────
  await porBooleano('radio-group', h, de(c, 'config', 'required'), {})
  const rReq = await medir(h, { required: true }, '', `function(v){ return (${leerRadio})(v, 0) }`)
  comprobar('RadioGroup required: input.required es true', rReq && rReq.inputRequired === true, rReq && rReq.inputRequired)
  const rAriaReq = await medir(h, { required: true }, '', leerGrupo)
  comprobar('RadioGroup required: aria-required en el root', rAriaReq && rAriaReq.ariaRequired === 'true', rAriaReq && rAriaReq.ariaRequired)

  // ── events.onValueChange: se emite al seleccionar una opción (clic real) ──
  await medir(h, {}, '', 'function(){ return true }')
  const ev = await tras(CLICK_RADIO_1, EVENTOS)
  comprobar('RadioGroup onValueChange: se emite con value del radio', ev && ev.includes('onValueChange:express'), ev)

  // ── onValueChange NO se emite si el grupo está desactivado ───────────────
  await medir(h, { disabled: true }, '', 'function(){ return true }')
  const evDis = await tras(CLICK_RADIO_1, EVENTOS)
  comprobar('RadioGroup disabled: onValueChange no se emite', !evDis || !evDis.includes('onValueChange'), evDis)

  // ── Teclado: tabindex itinerante y navegación con flechas ─────────────────
  // Zag usa el comportamiento nativo del navegador: todos los inputs ocultos comparten el mismo
  // atributo «name», lo que crea un grupo radio nativo. El navegador gestiona el roving tabindex
  // internamente (no lo refleja en el atributo tabindex del DOM). La prueba verifica que el
  // name compartido (prerequisito) y la navegación real con teclado funcionan.

  // A) Todos los inputs comparten el mismo name: son un grupo nativo (prerrequisito del roving tabindex)
  await medir(h, {}, '', 'function(){ return true }')
  const rNames = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-radio-item] input[type=radio]'));
    var names = inputs.map(function(inp){ return inp.name });
    return { allSameName: names.length >= 2 && names.every(function(n){ return n === names[0] && !!n }), names: names }
  }`)
  comprobar('RadioGroup teclado: los radios comparten name (grupo nativo para roving tabindex)',
    rNames && rNames.allSameName === true,
    rNames && JSON.stringify(rNames.names))

  // B) ArrowDown desde el radio seleccionado: selecciona el siguiente, foco migra, emite onValueChange
  // Foco via input:checked (Zag no pone atributo tabindex en los inputs; el navegador lo gestiona nativamente)
  await medir(h, {}, '', 'function(){ return true }')
  await tras(CLICK_RADIO_0, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowDown', 'ArrowDown', '')
  const evArrowDown = await tras('function(){}', EVENTOS)
  const rArrowDownRadio = await tras('function(){}', `function(v){ return (${leerRadio})(v, 1) }`)
  const rArrowDownFocus = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-radio-item] input[type=radio]'));
    return inputs.indexOf(document.activeElement)
  }`)
  comprobar('RadioGroup teclado: ArrowDown selecciona el radio siguiente (express)',
    rArrowDownRadio && rArrowDownRadio.inputChecked === true,
    rArrowDownRadio && rArrowDownRadio.inputChecked)
  comprobar('RadioGroup teclado: ArrowDown emite onValueChange:express',
    evArrowDown && evArrowDown.includes('onValueChange:express'),
    evArrowDown)
  comprobar('RadioGroup teclado: ArrowDown mueve el foco al radio siguiente (índice 1)',
    rArrowDownFocus === 1,
    'foco en índice ' + rArrowDownFocus)

  // C) ArrowUp: vuelve al radio anterior
  // Delta de eventos para no confundir el onValueChange:estandar del clic inicial (B)
  const evBeforeUp = await tras('function(){}', EVENTOS)
  await tecla('ArrowUp', 'ArrowUp', '')
  const evAfterUp = await tras('function(){}', EVENTOS)
  const rArrowUpRadio = await tras('function(){}', `function(v){ return (${leerRadio})(v, 0) }`)
  const evDeltaUp = (evAfterUp && evBeforeUp !== undefined) ? evAfterUp.slice(evBeforeUp.length) : evAfterUp
  comprobar('RadioGroup teclado: ArrowUp vuelve al radio anterior (estandar)',
    rArrowUpRadio && rArrowUpRadio.inputChecked === true,
    rArrowUpRadio && rArrowUpRadio.inputChecked)
  comprobar('RadioGroup teclado: ArrowUp emite onValueChange:estandar (nuevo evento)',
    !!(evDeltaUp && evDeltaUp.includes('onValueChange:estandar')),
    'delta: ' + evDeltaUp)

  // D) La flecha salta items desactivados: desde express (1), ArrowDown salta programado (2, siempre
  // disabled) y llega a estandar (0) por vuelta circular
  await medir(h, {}, '', 'function(){ return true }')
  await tras(CLICK_RADIO_1, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowDown', 'ArrowDown', '')
  const rSkipDis = await tras('function(){}', `function(v){ return (${leerRadio})(v, 0) }`)
  const evSkipDis = await tras('function(){}', EVENTOS)
  comprobar('RadioGroup teclado: ArrowDown salta item desactivado (programado)',
    rSkipDis && rSkipDis.inputChecked === true,
    rSkipDis && rSkipDis.inputChecked)
  comprobar('RadioGroup teclado: ArrowDown skip desactivado → onValueChange:estandar',
    evSkipDis && evSkipDis.includes('onValueChange:estandar'),
    evSkipDis)

  // ── Accesibilidad: aria-label desde ariaLabel de la historia ─────────────
  const rAl = await medir(h, { ariaLabel: 'test-label-accesible' }, '', leerGrupo)
  comprobar('RadioGroup accessibility.label: aria-label en el root', rAl && rAl.ariaLabel === 'test-label-accesible', rAl && rAl.ariaLabel)

  // ── Accesibilidad: aria-describedby apunta al helper/error ───────────────
  const rDesc = await medir(h, { helperText: 'Texto de apoyo' }, '', `function(v){
    var root = v.querySelector('[data-dsdd-radio-group]');
    var ids = (root ? root.getAttribute('aria-describedby') : '').split(' ').filter(Boolean);
    return { count: ids.length, allExist: ids.every(function(id){ return !!document.getElementById(id) }) }
  }`)
  comprobar('RadioGroup helperText: aria-describedby apunta a elemento existente', rDesc && rDesc.count > 0 && rDesc.allExist, rDesc)

  // ── radio accessibility.hint: la pista oculta entra en el aria-describedby del input de su opción ──
  const rHint = await medir(h, {}, '', `function(v){
    var inp = v.querySelectorAll('input[type=radio]')[1];
    var ids = (inp ? inp.getAttribute('aria-describedby') || '' : '').split(' ').filter(Boolean);
    return ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '' }).join('|')
  }`)
  comprobar('Radio accessibility.hint: el aria-describedby del input lleva la pista', typeof rHint === 'string' && rHint.includes('Llega en 24 horas'), rHint)

  // ── radio state.disabled individual ──────────────────────────────────────
  const rItemDis = await medir(h, { itemDisabled: true }, '', `function(v){ return (${leerRadio})(v, 1) }`)
  comprobar('Radio state.disabled individual: input.disabled es true', rItemDis && rItemDis.inputDisabled === true, rItemDis && rItemDis.inputDisabled)
  comprobar('Radio state.disabled individual: data-disabled en control', rItemDis && rItemDis.dataDisabled === true, rItemDis && rItemDis.dataDisabled)
  comprobar('Radio state.disabled individual: ctrl bg desactivado', rItemDis && igualColor(rItemDis.ctrlBg, token('radio.unchecked.bg.disabled')), rItemDis && rItemDis.ctrlBg)

  // ── Declaración de cobertura ──────────────────────────────────────────────
  cubre('radio-group',
    'config.size', 'config.orientation', 'config.labelHidden', 'config.required',
    'state.invalid', 'state.disabled',
    'events.onValueChange'
  )
  // La parte «radio» se pinta y comprueba aquí (no tiene historia web propia)
  cubre('radio',
    'config.size', 'state.checked', 'state.invalid', 'state.disabled'
  )
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('Radio', h, 'componentId', { hijo: 'radio', prop: 'radioTestId' })
  await porAccesible('Radio', h, 'label', { hijo: 'radio', prop: 'radioAriaLabel' })
  await porAccesible('Radio', h, 'hint', { hijo: 'radio', prop: 'radioHint' })
}
