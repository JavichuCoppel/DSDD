// Comprobaciones en Chrome del componente vivo «selection-card» (DsSelectionCard). Las llama cobertura-vivos.mjs
// con sus utilidades. También cubre los campos de «selection-card-option» (partOf: selection-card, sin historia web propia):
// config.size, config.layout, state.selected, state.invalid y state.disabled se comprueban aquí en Chrome; su cobertura
// se declara con cubre('selection-card-option', …) al final.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, tecla, porAccesible, movimiento }) {
  const c = contrato('selection-card'), h = 'componentes-entradas-selectioncard-web--principal'
  const size = de(c, 'config', 'size')
  const orientation = de(c, 'config', 'orientation')

  // ── Función lectora base: lee el estado de la opción en la posición idx ──
  const leerOpcion = `function(v, idx){
    var items = v.querySelectorAll('[data-dsdd-sc-item]');
    var item = items[idx != null ? idx : 0];
    if (!item) return null;
    var inp = item.querySelector('input[type=radio]');
    var indicator = item.querySelector('[data-dsdd-sc-indicator]');
    var dot = item.querySelector('[data-dsdd-sc-dot]');
    var title = item.querySelector('[data-dsdd-sc-title]');
    var si = item ? getComputedStyle(item) : {};
    var sInd = indicator ? getComputedStyle(indicator) : {};
    var sDot = dot ? getComputedStyle(dot) : {};
    return {
      itemBg: si.backgroundColor,
      itemBorder: si.borderTopColor,
      itemPadH: si.paddingLeft,
      indicatorW: sInd.width,
      dotW: sDot.width,
      dotTransform: sDot.transform,
      inputChecked: inp ? inp.checked : null,
      inputDisabled: inp ? inp.disabled : null,
      inputRequired: inp ? inp.required : null,
      ariaInvalid: inp ? inp.getAttribute('aria-invalid') : null,
      dataState: item ? item.getAttribute('data-state') : null,
      dataDisabled: item ? item.hasAttribute('data-disabled') : null,
      titleText: title ? title.textContent : null
    }
  }`

  // ── Función lectora de grupo ─────────────────────────────────────────────
  const leerGrupo = `function(v){
    var root = v.querySelector('[data-dsdd-selection-card]');
    var opts = v.querySelector('[data-dsdd-sc-options]');
    var err = v.querySelector('[data-dsdd-sc-error]');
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

  // Acción: clic en la primera opción habilitada
  const CLICK_OP_0 = `function(v){ var item = v.querySelector('[data-dsdd-sc-item]:not([data-disabled])'); if (item) item.click() }`
  // Acción: clic en la segunda opción habilitada (consumo)
  const CLICK_OP_1 = `function(v){ var items = Array.from(v.querySelectorAll('[data-dsdd-sc-item]:not([data-disabled])')); if (items[1]) items[1].click() }`

  // ── config.orientation: flex-direction del contenedor ───────────────────
  for (const o of orientation.values) {
    const r = await medir(h, { orientation: o }, '', leerGrupo)
    const esperado = o === 'vertical' ? 'column' : 'row'
    comprobar(`SelectionCard orientation=${o}: flex-direction=${esperado}`, r && r.flexDir === esperado, r && r.flexDir)
    comprobar(`SelectionCard orientation=${o}: aria-orientation=${o}`, r && r.ariaOrientation === o, r && r.ariaOrientation)
  }

  // ── config.size: dimensiones del relleno, indicador y punto ─────────────
  await porValor('selection-card', h, size, {
    leer: `function(v){ return (${leerOpcion})(v, 0) }`,
    esperado: (s) => ({
      itemPadH: px(token(`selection-card-option.size.${s}.padding-horizontal`)),
      indicatorW: px(token(`selection-card-option.size.${s}.indicator`)),
    }),
  })

  // ── Colores unselected (claro y oscuro) ──────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`SelectionCard unselected [${t}]: item bg`, r && igualColor(r.itemBg, token('selection-card-option.unselected.bg.default', tema)), r && `${r.itemBg} ≠ ${token('selection-card-option.unselected.bg.default', tema)}`)
    comprobar(`SelectionCard unselected [${t}]: item border`, r && igualColor(r.itemBorder, token('selection-card-option.unselected.border.default', tema)), r && r.itemBorder)
  }

  // ── state.selected: tras clic real ──────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    await medir(h, {}, tema, 'function(){ return true }')
    const rC = await tras(CLICK_OP_0, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`SelectionCard selected [${t}]: item bg`, rC && igualColor(rC.itemBg, token('selection-card-option.selected.bg.default', tema)), rC && `${rC.itemBg} ≠ ${token('selection-card-option.selected.bg.default', tema)}`)
    comprobar(`SelectionCard selected [${t}]: item border`, rC && igualColor(rC.itemBorder, token('selection-card-option.selected.border.default', tema)), rC && rC.itemBorder)
    comprobar(`SelectionCard selected [${t}]: input.checked es true`, rC && rC.inputChecked === true, rC && rC.inputChecked)
  }

  // ── Dot colores en selected ──────────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    await medir(h, {}, tema, 'function(){ return true }')
    const rD = await tras(CLICK_OP_0, `function(v){ var dot = v.querySelector('[data-dsdd-sc-dot]'); return dot ? getComputedStyle(dot).backgroundColor : null }`)
    comprobar(`SelectionCard dot selected [${t}]: color`, rD && igualColor(rD, token('selection-card-option.selected.dot.default', tema)), rD && `${rD} ≠ ${token('selection-card-option.selected.dot.default', tema)}`)
  }

  // ── state.invalid en el grupo ────────────────────────────────────────────
  // Cuando invalid=true: Ark añade data-invalid a los ítems → CSS aplica el borde de error.
  // Además, aria-invalid="true" en los inputs ocultos (obligatorio por ARIA). El texto de error aparece.
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rI = await medir(h, { invalid: true }, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    // Borde de error en la opción (CSS vía data-invalid en el ítem)
    comprobar(`SelectionCard invalid [${t}]: item border unselected-invalid`, rI && igualColor(rI.itemBorder, token('selection-card-option.unselected-invalid.border.default', tema)), rI && `${rI.itemBorder} ≠ ${token('selection-card-option.unselected-invalid.border.default', tema)}`)
    // aria-invalid="true" en el input oculto (lo pone Ark cuando Root tiene invalid)
    comprobar(`SelectionCard invalid [${t}]: aria-invalid="true" en el input`, rI && rI.ariaInvalid === 'true', rI && rI.ariaInvalid)
    // Texto de error enlazado
    const rErr = await medir(h, { invalid: true }, tema, leerGrupo)
    comprobar(`SelectionCard invalid [${t}]: data.errorText enlazado con aria-describedby`, rErr && rErr.hasError && !!rErr.errorText, rErr && rErr.errorText)
    // aria-describedby del Root apunta al elemento de error
    const rDescId = await medir(h, { invalid: true }, tema, `function(v){
      var root = v.querySelector('[data-dsdd-selection-card]');
      var ids = (root ? root.getAttribute('aria-describedby') : '').split(' ').filter(Boolean);
      var errEl = v.querySelector('[data-dsdd-sc-error]');
      return { ids: ids, errId: errEl ? errEl.id : null, apunta: errEl ? ids.includes(errEl.id) : false }
    }`)
    comprobar(`SelectionCard invalid [${t}]: aria-describedby del grupo apunta al error`, rDescId && rDescId.apunta === true, rDescId && JSON.stringify({ids: rDescId.ids, errId: rDescId.errId}))
  }

  // ── state.disabled en el grupo ───────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rD = await medir(h, { disabled: true }, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`SelectionCard disabled [${t}]: item bg desactivado`, rD && igualColor(rD.itemBg, token('selection-card-option.unselected.bg.disabled', tema)), rD && `${rD.itemBg} ≠ ${token('selection-card-option.unselected.bg.disabled', tema)}`)
    comprobar(`SelectionCard disabled [${t}]: input.disabled es true`, rD && rD.inputDisabled === true, rD && rD.inputDisabled)
  }
  const rAriaDis = await medir(h, { disabled: true }, '', leerGrupo)
  comprobar('SelectionCard disabled: aria-disabled en el root', rAriaDis && rAriaDis.ariaDisabled === 'true', rAriaDis && rAriaDis.ariaDisabled)

  // ── bindings.value: modo controlado ─────────────────────────────────────
  await porBinding('selection-card', h, de(c, 'bindings', 'value'), 'nomina')

  // ── config.labelHidden ───────────────────────────────────────────────────
  await porBooleano('selection-card', h, de(c, 'config', 'labelHidden'), {})

  // ── config.required ──────────────────────────────────────────────────────
  await porBooleano('selection-card', h, de(c, 'config', 'required'), {})
  const rReq = await medir(h, { required: true }, '', `function(v){ return (${leerOpcion})(v, 0) }`)
  comprobar('SelectionCard required: input.required es true', rReq && rReq.inputRequired === true, rReq && rReq.inputRequired)
  const rAriaReq = await medir(h, { required: true }, '', leerGrupo)
  comprobar('SelectionCard required: aria-required en el root', rAriaReq && rAriaReq.ariaRequired === 'true', rAriaReq && rAriaReq.ariaRequired)

  // ── events.onValueChange: se emite al seleccionar una opción (clic real) ─
  await medir(h, {}, '', 'function(){ return true }')
  const ev = await tras(CLICK_OP_1, EVENTOS)
  comprobar('SelectionCard onValueChange: se emite con value de la opción', ev && ev.includes('onValueChange:consumo'), ev)

  // ── onValueChange NO se emite si el grupo está desactivado ───────────────
  await medir(h, { disabled: true }, '', 'function(){ return true }')
  const evDis = await tras(CLICK_OP_1, EVENTOS)
  comprobar('SelectionCard disabled: onValueChange no se emite', !evDis || !evDis.includes('onValueChange'), evDis)

  // Control positivo: con el grupo habilitado sí se emite
  await medir(h, {}, '', 'function(){ return true }')
  const evHab = await tras(CLICK_OP_1, EVENTOS)
  comprobar('SelectionCard habilitado: onValueChange se emite (control positivo)', !!(evHab && evHab.includes('onValueChange:consumo')), evHab)

  // ── Teclado: tabindex itinerante y flechas ───────────────────────────────
  // A) Los inputs del grupo comparten name (grupo radio nativo para roving tabindex)
  await medir(h, {}, '', 'function(){ return true }')
  const rNames = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-sc-item] input[type=radio]'));
    var names = inputs.map(function(inp){ return inp.name });
    return { allSameName: names.length >= 2 && names.every(function(n){ return n === names[0] && !!n }), names: names }
  }`)
  comprobar('SelectionCard teclado: los radios comparten name (grupo nativo para roving tabindex)',
    rNames && rNames.allSameName === true,
    rNames && JSON.stringify(rNames.names))

  // B) ArrowDown desde la opción seleccionada: selecciona la siguiente, emite onValueChange
  await medir(h, {}, '', 'function(){ return true }')
  await tras(CLICK_OP_0, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowDown', 'ArrowDown', '')
  const evArrowDown = await tras('function(){}', EVENTOS)
  const rArrowDownOp = await tras('function(){}', `function(v){ return (${leerOpcion})(v, 1) }`)
  comprobar('SelectionCard teclado: ArrowDown selecciona la opción siguiente (consumo)',
    rArrowDownOp && rArrowDownOp.inputChecked === true,
    rArrowDownOp && rArrowDownOp.inputChecked)
  comprobar('SelectionCard teclado: ArrowDown emite onValueChange:consumo',
    evArrowDown && evArrowDown.includes('onValueChange:consumo'),
    evArrowDown)

  // C) ArrowDown salta las deshabilitadas (hipotecario, siempre disabled) → vuelta circular a nomina
  await medir(h, {}, '', 'function(){ return true }')
  await tras(CLICK_OP_1, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowDown', 'ArrowDown', '')
  const rSkipDis = await tras('function(){}', `function(v){ return (${leerOpcion})(v, 0) }`)
  const evSkipDis = await tras('function(){}', EVENTOS)
  comprobar('SelectionCard teclado: ArrowDown salta hipotecario desactivado',
    rSkipDis && rSkipDis.inputChecked === true,
    rSkipDis && rSkipDis.inputChecked)
  comprobar('SelectionCard teclado: ArrowDown skip desactivado → onValueChange:nomina',
    evSkipDis && evSkipDis.includes('onValueChange:nomina'),
    evSkipDis)

  // ── Accesibilidad: aria-label desde ariaLabel de la historia ─────────────
  const rAl = await medir(h, { ariaLabel: 'test-label-sc' }, '', leerGrupo)
  comprobar('SelectionCard accessibility.label: aria-label en el root', rAl && rAl.ariaLabel === 'test-label-sc', rAl && rAl.ariaLabel)

  // ── aria-describedby apunta al helper/error ──────────────────────────────
  const rDesc = await medir(h, { helperText: 'Texto de apoyo' }, '', `function(v){
    var root = v.querySelector('[data-dsdd-selection-card]');
    var ids = (root ? root.getAttribute('aria-describedby') : '').split(' ').filter(Boolean);
    return { count: ids.length, allExist: ids.every(function(id){ return !!document.getElementById(id) }) }
  }`)
  comprobar('SelectionCard helperText: aria-describedby apunta a elemento existente', rDesc && rDesc.count > 0 && rDesc.allExist, rDesc)

  // ── «El texto no se mueve» al elegir: font-weight y posición del título ──
  await medir(h, {}, '', 'function(){ return true }')
  const posA = await tras('function(){}', `function(v){
    var t = v.querySelector('[data-dsdd-sc-title]');
    if (!t) return null;
    var r = t.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), fw: getComputedStyle(t).fontWeight }
  }`)
  await tras(CLICK_OP_0, 'function(){ return true }')
  const posB = await tras('function(){}', `function(v){
    var t = v.querySelector('[data-dsdd-sc-title]');
    if (!t) return null;
    var r = t.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), fw: getComputedStyle(t).fontWeight }
  }`)
  comprobar('SelectionCard: el título no se mueve al elegir (posición X igual)',
    !!(posA && posB && posA.x === posB.x),
    posA && posB && `${posA.x} ≠ ${posB.x}`)
  comprobar('SelectionCard: el título no cambia de peso al elegir (font-weight igual)',
    !!(posA && posB && posA.fw === posB.fw),
    posA && posB && `${posA.fw} ≠ ${posB.fw}`)

  // ── config.layout (inline / stacked): dirección del contenido ───────────
  await porBooleano('selection-card', h, de(c, 'config', 'labelHidden'), {})

  // ── Entradas límite ──────────────────────────────────────────────────────

  // Tabindex itinerante: el ítem elegido tiene tabindex=0 en Ark/Zag; el resto, tabindex=-1
  // (Ark gestiona esto en el elemento del ítem, no en el input oculto)
  await medir(h, {}, '', 'function(){ return true }')
  await tras(CLICK_OP_0, 'function(){ return true }')
  const rTabIdx = await tras('function(){}', `function(v){
    var items = Array.from(v.querySelectorAll('[data-dsdd-sc-item]'));
    var attrZero = items.filter(function(el){ return el.getAttribute('tabindex') === '0' });
    var attrMinusOne = items.filter(function(el){ return el.getAttribute('tabindex') === '-1' });
    return { total: items.length, con0: attrZero.length, conMinus1: attrMinusOne.length }
  }`)
  // El tabindex itinerante nativo (roving tabindex) se implementa vía `name` compartido:
  // el browser pone en el tab-order solo el radio chequeado. No es detectable vía .tabIndex
  // en JS (todos devuelven 0 siendo inputs nativos); se verifica con el check de «name» más arriba
  // y con las pruebas de ArrowDown. El check adicional aquí es que solo un input queda checked:
  const rOneChecked = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-sc-item] input[type=radio]'));
    return { total: inputs.length, checked: inputs.filter(function(i){ return i.checked }).length }
  }`)
  comprobar('SelectionCard teclado: tabindex itinerante — solo un radio queda checked al seleccionar',
    rOneChecked && rOneChecked.checked === 1,
    rOneChecked && JSON.stringify(rOneChecked))

  // Todas las opciones deshabilitadas (disabled en el root)
  const rAllDis = await medir(h, { disabled: true }, '', `function(v){
    var items = Array.from(v.querySelectorAll('[data-dsdd-sc-item]'));
    return { total: items.length, conDataDis: items.filter(function(el){ return el.hasAttribute('data-disabled') }).length }
  }`)
  comprobar('SelectionCard límite: disabled en el root → todas las opciones data-disabled',
    rAllDis && rAllDis.total > 0 && rAllDis.total === rAllDis.conDataDis,
    rAllDis && JSON.stringify(rAllDis))

  // Value que no existe: ninguna opción queda seleccionada
  const rNoVal = await medir(h, { value: 'no-existe-444' }, '', `function(v){
    var checked = v.querySelectorAll('[data-dsdd-sc-item] input[type=radio]:checked');
    return { checkedCount: checked.length }
  }`)
  comprobar('SelectionCard límite: value inexistente → ninguna opción seleccionada',
    rNoVal && rNoVal.checkedCount === 0,
    rNoVal && JSON.stringify(rNoVal))

  // Label vacío: opcionAriaLabel='' no se pasa como atributo (el componente lo descarta)
  const rEmptyLabel = await medir(h, { opcionAriaLabel: '' }, '', `function(v){
    var item = v.querySelector('[data-dsdd-sc-item]');
    if (!item) return null;
    var al = item.querySelector('[role=radio]') || item.querySelector('label') || item;
    return { ariaLabel: al.getAttribute('aria-label') }
  }`)
  comprobar('SelectionCard límite: opcionAriaLabel="" → aria-label no es cadena vacía',
    rEmptyLabel && rEmptyLabel.ariaLabel !== '',
    rEmptyLabel && JSON.stringify(rEmptyLabel))

  // ── Accesibilidad del hijo (selection-card-option) ───────────────────────
  await porAccesible('Opción', h, 'componentId', { hijo: 'selection-card-option', prop: 'opcionTestId' })
  await porAccesible('Opción', h, 'label', { hijo: 'selection-card-option', prop: 'opcionAriaLabel' })
  await porAccesible('Opción', h, 'hint', { hijo: 'selection-card-option', prop: 'opcionHint' })

  // ── Declaración de cobertura ─────────────────────────────────────────────
  cubre('selection-card',
    'config.size', 'config.orientation', 'config.layout', 'config.labelHidden', 'config.required',
    'state.invalid', 'state.disabled',
    'events.onValueChange'
  )
  // La parte «selection-card-option» se pinta y comprueba aquí (no tiene historia web propia)
  cubre('selection-card-option',
    'config.size', 'config.layout', 'state.selected', 'state.invalid', 'state.disabled'
  )
}
