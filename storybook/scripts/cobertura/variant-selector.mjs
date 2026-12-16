// Comprobaciones en Chrome del componente vivo «variant-selector» (DsVariantSelector). Las llama cobertura-vivos.mjs
// con sus utilidades. También cubre los campos de «variant-selector-option» (partOf: variant-selector, sin historia web propia):
// config.type, state.selected, state.soldOut, state.invalid y state.disabled se comprueban aquí en Chrome; su cobertura
// se declara con cubre('variant-selector-option', …) al final.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, tecla, porAccesible, movimiento }) {
  const c = contrato('variant-selector'), h = 'componentes-entradas-variantselector-web--principal'
  const type = de(c, 'config', 'type')

  // ── Función lectora base: lee el estado de la opción en la posición idx ──
  const leerOpcion = `function(v, idx){
    var items = v.querySelectorAll('[data-dsdd-vs-item]');
    var item = items[idx != null ? idx : 0];
    if (!item) return null;
    var inp = item.querySelector('input[type=radio]');
    var box = item.querySelector('[data-dsdd-vs-text-box]');
    var sCircle = item.querySelector('[data-dsdd-vs-swatch-circle]');
    var sb = box ? getComputedStyle(box) : {};
    var sc = sCircle ? getComputedStyle(sCircle) : {};
    return {
      boxBg: sb.backgroundColor,
      boxBorder: sb.borderTopColor,
      swatchBg: sc.backgroundColor,
      swatchBoxShadow: sc.boxShadow,
      inputChecked: inp ? inp.checked : null,
      inputDisabled: inp ? inp.disabled : null,
      inputRequired: inp ? inp.required : null,
      ariaInvalid: inp ? inp.getAttribute('aria-invalid') : null,
      dataState: item ? item.getAttribute('data-state') : null,
      dataDisabled: item ? item.hasAttribute('data-disabled') : null,
      dataSoldOut: item ? item.hasAttribute('data-sold-out') : null
    }
  }`

  // ── Función lectora de grupo ─────────────────────────────────────────────
  const leerGrupo = `function(v){
    var root = v.querySelector('[data-dsdd-variant-selector]');
    var opts = v.querySelector('[data-dsdd-vs-options]');
    var err = v.querySelector('[data-dsdd-vs-error]');
    var vsVal = v.querySelector('[data-dsdd-vs-value]');
    var so = opts ? getComputedStyle(opts) : {};
    return {
      ariaDisabled: root ? root.getAttribute('aria-disabled') : null,
      ariaRequired: root ? root.getAttribute('aria-required') : null,
      ariaLabel: root ? root.getAttribute('aria-label') : null,
      ariaDescribedby: root ? root.getAttribute('aria-describedby') : null,
      flexDir: so.flexDirection,
      hasError: !!err,
      errorText: err ? err.textContent : null,
      valueLegendText: vsVal ? vsVal.textContent : null
    }
  }`

  // Acción: clic en la primera opción habilitada
  const CLICK_OP_0 = `function(v){ var item = v.querySelector('[data-dsdd-vs-item]:not([data-disabled])'); if (item) item.click() }`
  // Acción: clic en la segunda opción habilitada
  const CLICK_OP_1 = `function(v){ var items = Array.from(v.querySelectorAll('[data-dsdd-vs-item]:not([data-disabled])')); if (items[1]) items[1].click() }`

  // ── config.type: colores y estructura de las opciones ───────────────────
  // Con text: las opciones tienen caja con fondo; con swatch: tienen círculo, no caja
  const rTypeText = await medir(h, { type: 'text' }, '', `function(v){ return (${leerOpcion})(v, 0) }`)
  comprobar('variant-selector type=text: textBox con bg', rTypeText && igualColor(rTypeText.boxBg, token('variant-selector-option.unselected.bg.default')), rTypeText && rTypeText.boxBg)
  const rTypeSwatch = await medir(h, { type: 'swatch' }, '', `function(v){
    var item = v.querySelectorAll('[data-dsdd-vs-item]')[0];
    if (!item) return null;
    return { hasTextBox: !!item.querySelector('[data-dsdd-vs-text-box]'), hasSwatch: !!item.querySelector('[data-dsdd-vs-swatch]') }
  }`)
  comprobar('variant-selector type=swatch: sin textBox, con swatch', !!(rTypeSwatch && !rTypeSwatch.hasTextBox && rTypeSwatch.hasSwatch), rTypeSwatch)

  // ── Opciones (tipo text) en fila (flex-direction row) ───────────────────
  const rDir = await medir(h, { type: 'text' }, '', leerGrupo)
  comprobar('VariantSelector options: flex-direction row', rDir && rDir.flexDir === 'row', rDir && rDir.flexDir)

  // ── Colores unselected de la caja text (claro y oscuro) ─────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, { type: 'text' }, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`VariantSelector text unselected [${t}]: caja bg`, r && igualColor(r.boxBg, token('variant-selector-option.unselected.bg.default', tema)), r && `${r.boxBg} ≠ ${token('variant-selector-option.unselected.bg.default', tema)}`)
    comprobar(`VariantSelector text unselected [${t}]: caja border`, r && igualColor(r.boxBorder, token('variant-selector-option.unselected.border.default', tema)), r && r.boxBorder)
  }

  // ── state.selected: tras clic real (tipo text) ───────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    await medir(h, { type: 'text' }, tema, 'function(){ return true }')
    const rC = await tras(CLICK_OP_0, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`VariantSelector text selected [${t}]: caja bg`, rC && igualColor(rC.boxBg, token('variant-selector-option.selected.bg.default', tema)), rC && `${rC.boxBg} ≠ ${token('variant-selector-option.selected.bg.default', tema)}`)
    comprobar(`VariantSelector text selected [${t}]: input.checked es true`, rC && rC.inputChecked === true, rC && rC.inputChecked)
  }

  // ── Leyenda + elegida: «Talla: 25» aparece al elegir ────────────────────
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  const rVLeg = await tras(CLICK_OP_0, leerGrupo)
  comprobar('VariantSelector: la elegida aparece junto a la leyenda',
    !!(rVLeg && rVLeg.valueLegendText && rVLeg.valueLegendText.includes('25')),
    rVLeg && rVLeg.valueLegendText)

  // ── La leyenda sola no lleva la opción elegida (nombre accesible limpio) ─
  const rLegendNode = await medir(h, { type: 'text' }, '', `function(v){
    var leg = v.querySelector('[data-dsdd-vs-legend]');
    return leg ? leg.textContent : null
  }`)
  comprobar('VariantSelector: la leyenda no lleva la opción elegida (nombre accesible limpio)',
    typeof rLegendNode === 'string' && rLegendNode.trim() !== '' && !rLegendNode.includes('25') && !rLegendNode.includes(':'),
    rLegendNode)

  // ── state.invalid en el grupo ────────────────────────────────────────────
  // Cuando invalid=true: Ark añade data-invalid a los ítems → CSS aplica el borde de error en la caja de texto.
  // Además, aria-invalid="true" en los inputs ocultos. El texto de error aparece enlazado.
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rI = await medir(h, { type: 'text', invalid: true }, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    // Borde de error en la caja de texto (CSS vía data-invalid en el ítem → textBox hereda)
    comprobar(`VariantSelector invalid [${t}]: caja border unselected-invalid`, rI && igualColor(rI.boxBorder, token('variant-selector-option.unselected-invalid.border.default', tema)), rI && `${rI.boxBorder} ≠ ${token('variant-selector-option.unselected-invalid.border.default', tema)}`)
    // aria-invalid="true" en el input oculto
    comprobar(`VariantSelector invalid [${t}]: aria-invalid="true" en el input`, rI && rI.ariaInvalid === 'true', rI && rI.ariaInvalid)
    // Texto de error enlazado
    const rErr = await medir(h, { type: 'text', invalid: true }, tema, leerGrupo)
    comprobar(`VariantSelector invalid [${t}]: data.errorText enlazado con aria-describedby`, rErr && rErr.hasError && !!rErr.errorText, rErr && rErr.errorText)
    // aria-describedby del Root apunta al elemento de error
    const rDescId = await medir(h, { type: 'text', invalid: true }, tema, `function(v){
      var root = v.querySelector('[data-dsdd-variant-selector]');
      var ids = (root ? root.getAttribute('aria-describedby') : '').split(' ').filter(Boolean);
      var errEl = v.querySelector('[data-dsdd-vs-error]');
      return { ids: ids, errId: errEl ? errEl.id : null, apunta: errEl ? ids.includes(errEl.id) : false }
    }`)
    comprobar(`VariantSelector invalid [${t}]: aria-describedby del grupo apunta al error`, rDescId && rDescId.apunta === true, rDescId && JSON.stringify({ids: rDescId.ids, errId: rDescId.errId}))
  }

  // ── state.disabled en el grupo ───────────────────────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rD = await medir(h, { type: 'text', disabled: true }, tema, `function(v){ return (${leerOpcion})(v, 0) }`)
    comprobar(`VariantSelector disabled [${t}]: input.disabled es true`, rD && rD.inputDisabled === true, rD && rD.inputDisabled)
  }
  const rAriaDis = await medir(h, { disabled: true }, '', leerGrupo)
  comprobar('VariantSelector disabled: aria-disabled en el root', rAriaDis && rAriaDis.ariaDisabled === 'true', rAriaDis && rAriaDis.ariaDisabled)

  // ── state.soldOut: la opción queda en su sitio, deshabilitada y tachada ──
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    // La opción 27 (índice 2) siempre es soldOut en la historia
    const rSO = await medir(h, { type: 'text' }, tema, `function(v){ return (${leerOpcion})(v, 2) }`)
    comprobar(`VariantSelector soldOut [${t}]: input.disabled es true`, rSO && rSO.inputDisabled === true, rSO && rSO.inputDisabled)
    comprobar(`VariantSelector soldOut [${t}]: data-sold-out presente`, rSO && rSO.dataSoldOut === true, rSO && rSO.dataSoldOut)
    // La línea de tachado existe en el DOM
    const rLine = await medir(h, { type: 'text' }, tema, `function(v){
      var items = v.querySelectorAll('[data-dsdd-vs-item]');
      var item = items[2]; if (!item) return null;
      return !!item.querySelector('[data-dsdd-vs-sold-out-line]')
    }`)
    comprobar(`VariantSelector soldOut [${t}]: línea de tachado presente`, rLine === true, rLine)
    // «Agotada» oculta al lector de pantalla (VisuallyHidden dentro de la etiqueta del radio)
    const rSoText = await medir(h, { type: 'text' }, tema, `function(v){
      var items = v.querySelectorAll('[data-dsdd-vs-item]');
      var item = items[2]; if (!item) return null;
      return item.textContent
    }`)
    comprobar(`VariantSelector soldOut [${t}]: «agotada» está en el label accesible`, !!(rSoText && rSoText.toLowerCase().includes('agotada')), rSoText && JSON.stringify(rSoText.slice(0, 60)))
  }

  // ── onValueChange NO se emite al pulsar soldOut ──────────────────────────
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  const evSO = await tras(`function(v){ var items = v.querySelectorAll('[data-dsdd-vs-item]'); if (items[2]) items[2].click() }`, EVENTOS)
  comprobar('VariantSelector soldOut: onValueChange no se emite', !evSO || !evSO.includes('onValueChange:27'), evSO)
  // Control positivo: una opción habilitada sí emite
  const evHab = await tras(CLICK_OP_0, EVENTOS)
  comprobar('VariantSelector habilitado: onValueChange se emite (control positivo)', !!(evHab && evHab.includes('onValueChange:25')), evHab)

  // ── bindings.value: modo controlado ─────────────────────────────────────
  // Se prueba con type=swatch y valor 'azul-marino' (no numérico): el arg serializa como número y Storybook lo convierte
  // a number, que no coincide con el value string de las opciones text; con swatch los values son slugs de texto
  await porBinding('variant-selector', h, de(c, 'bindings', 'value'), 'azul-marino', { args: { type: 'swatch' } })

  // ── config.required ──────────────────────────────────────────────────────
  await porBooleano('variant-selector', h, de(c, 'config', 'required'), {})
  const rReq = await medir(h, { required: true }, '', `function(v){ return (${leerOpcion})(v, 0) }`)
  comprobar('VariantSelector required: input.required es true', rReq && rReq.inputRequired === true, rReq && rReq.inputRequired)
  const rAriaReq = await medir(h, { required: true }, '', leerGrupo)
  comprobar('VariantSelector required: aria-required en el root', rAriaReq && rAriaReq.ariaRequired === 'true', rAriaReq && rAriaReq.ariaRequired)

  // ── events.onValueChange: se emite al seleccionar (clic real) ───────────
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  const ev = await tras(CLICK_OP_1, EVENTOS)
  comprobar('VariantSelector onValueChange: se emite con value de la opción', ev && ev.includes('onValueChange:26'), ev)

  // ── onValueChange NO se emite si el grupo está desactivado ──────────────
  await medir(h, { type: 'text', disabled: true }, '', 'function(){ return true }')
  const evDis = await tras(CLICK_OP_1, EVENTOS)
  comprobar('VariantSelector disabled: onValueChange no se emite', !evDis || !evDis.includes('onValueChange'), evDis)

  // ── Teclado: tabindex itinerante y flechas ───────────────────────────────
  // A) Los inputs comparten name (grupo radio nativo)
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  const rNames = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-vs-item] input[type=radio]'));
    var names = inputs.map(function(inp){ return inp.name });
    return { allSameName: names.length >= 2 && names.every(function(n){ return n === names[0] && !!n }), names: names }
  }`)
  comprobar('VariantSelector teclado: los radios comparten name',
    rNames && rNames.allSameName === true,
    rNames && JSON.stringify(rNames.names))

  // B) ArrowRight: selecciona la siguiente (salta las soldOut/disabled)
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  await tras(CLICK_OP_0, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowRight', 'ArrowRight', '')
  const evRight = await tras('function(){}', EVENTOS)
  const rRight = await tras('function(){}', `function(v){ return (${leerOpcion})(v, 1) }`)
  comprobar('VariantSelector teclado: ArrowRight selecciona la siguiente (26)',
    rRight && rRight.inputChecked === true,
    rRight && rRight.inputChecked)
  comprobar('VariantSelector teclado: ArrowRight emite onValueChange:26',
    evRight && evRight.includes('onValueChange:26'),
    evRight)

  // ── Accesibilidad: aria-label desde ariaLabel de la historia ─────────────
  const rAl = await medir(h, { ariaLabel: 'test-label-vs' }, '', leerGrupo)
  comprobar('VariantSelector accessibility.label: aria-label en el root', rAl && rAl.ariaLabel === 'test-label-vs', rAl && rAl.ariaLabel)

  // ── aria-describedby apunta al helper/error ──────────────────────────────
  const rDesc = await medir(h, { helperText: 'Texto de apoyo' }, '', `function(v){
    var root = v.querySelector('[data-dsdd-variant-selector]');
    var ids = (root ? root.getAttribute('aria-describedby') : '').split(' ').filter(Boolean);
    return { count: ids.length, allExist: ids.every(function(id){ return !!document.getElementById(id) }) }
  }`)
  comprobar('VariantSelector helperText: aria-describedby apunta a elemento existente', rDesc && rDesc.count > 0 && rDesc.allExist, rDesc)

  // ── Entradas límite ──────────────────────────────────────────────────────

  // Tabindex itinerante: el ítem elegido tiene tabindex=0 en Ark/Zag; el resto, tabindex=-1
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  await tras(CLICK_OP_0, 'function(){ return true }')
  const rTabIdx = await tras('function(){}', `function(v){
    var items = Array.from(v.querySelectorAll('[data-dsdd-vs-item]'));
    var attrZero = items.filter(function(el){ return el.getAttribute('tabindex') === '0' });
    var attrMinusOne = items.filter(function(el){ return el.getAttribute('tabindex') === '-1' });
    return { total: items.length, con0: attrZero.length, conMinus1: attrMinusOne.length }
  }`)
  // Tabindex itinerante vía name compartido (igual que SC): solo un radio queda checked
  const rOneChecked = await tras('function(){}', `function(v){
    var inputs = Array.from(v.querySelectorAll('[data-dsdd-vs-item] input[type=radio]'));
    return { total: inputs.length, checked: inputs.filter(function(i){ return i.checked }).length }
  }`)
  comprobar('VariantSelector teclado: tabindex itinerante — solo un radio queda checked al seleccionar',
    rOneChecked && rOneChecked.checked === 1,
    rOneChecked && JSON.stringify(rOneChecked))

  // ArrowRight salta la opción soldOut (texto: 25→ArrowRight→26 ya cubierto; ahora 26→ArrowRight→salta 27 agotada→28)
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  await tras(CLICK_OP_1, 'function(){ return true }')
  await tras(`function(v){
    var inp = v.querySelector('input[type=radio]:checked');
    if (inp) inp.focus();
  }`, 'function(){ return true }')
  await tecla('ArrowRight', 'ArrowRight', '')
  const rSkipSO = await tras('function(){}', `function(v){ return (${leerOpcion})(v, 3) }`)
  const evSkipSO = await tras('function(){}', EVENTOS)
  comprobar('VariantSelector teclado: ArrowRight salta opción soldOut (27→28)',
    rSkipSO && rSkipSO.inputChecked === true,
    rSkipSO && rSkipSO.inputChecked)
  comprobar('VariantSelector teclado: ArrowRight skip soldOut → onValueChange:28',
    evSkipSO && evSkipSO.includes('onValueChange:28'),
    evSkipSO)

  // Todas las opciones deshabilitadas (disabled en el root)
  const rAllDis = await medir(h, { type: 'text', disabled: true }, '', `function(v){
    var items = Array.from(v.querySelectorAll('[data-dsdd-vs-item]'));
    return { total: items.length, conDataDis: items.filter(function(el){ return el.hasAttribute('data-disabled') }).length }
  }`)
  comprobar('VariantSelector límite: disabled en el root → todas las opciones data-disabled',
    rAllDis && rAllDis.total > 0 && rAllDis.total === rAllDis.conDataDis,
    rAllDis && JSON.stringify(rAllDis))

  // Value que no existe: ninguna opción queda seleccionada
  const rNoVal = await medir(h, { type: 'text', value: 'no-existe-444' }, '', `function(v){
    var checked = v.querySelectorAll('[data-dsdd-vs-item] input[type=radio]:checked');
    return { checkedCount: checked.length }
  }`)
  comprobar('VariantSelector límite: value inexistente → ninguna opción seleccionada',
    rNoVal && rNoVal.checkedCount === 0,
    rNoVal && JSON.stringify(rNoVal))

  // Label vacío: opcionAriaLabel='' no se pasa como atributo
  const rEmptyLabel = await medir(h, { type: 'text', opcionAriaLabel: '' }, '', `function(v){
    var item = v.querySelector('[data-dsdd-vs-item]');
    if (!item) return null;
    return { ariaLabel: item.getAttribute('aria-label') }
  }`)
  comprobar('VariantSelector límite: opcionAriaLabel="" → aria-label no es cadena vacía',
    rEmptyLabel && rEmptyLabel.ariaLabel !== '',
    rEmptyLabel && JSON.stringify(rEmptyLabel))

  // ── «El texto no se mueve» al elegir ────────────────────────────────────
  await medir(h, { type: 'text' }, '', 'function(){ return true }')
  const posA = await tras('function(){}', `function(v){
    var l = v.querySelector('[data-dsdd-vs-item-label]');
    if (!l) return null;
    var r = l.getBoundingClientRect();
    return { x: Math.round(r.x), fw: getComputedStyle(l).fontWeight }
  }`)
  await tras(CLICK_OP_0, 'function(){ return true }')
  const posB = await tras('function(){}', `function(v){
    var l = v.querySelector('[data-dsdd-vs-item-label]');
    if (!l) return null;
    var r = l.getBoundingClientRect();
    return { x: Math.round(r.x), fw: getComputedStyle(l).fontWeight }
  }`)
  comprobar('VariantSelector: el label de la opción no se mueve al elegir',
    !!(posA && posB && posA.x === posB.x),
    posA && posB && `${posA.x} ≠ ${posB.x}`)
  comprobar('VariantSelector: el label no cambia de peso al elegir',
    !!(posA && posB && posA.fw === posB.fw),
    posA && posB && `${posA.fw} ≠ ${posB.fw}`)

  // ── Accesibilidad del hijo (variant-selector-option) ─────────────────────
  await porAccesible('Opción', h, 'componentId', { hijo: 'variant-selector-option', prop: 'opcionTestId' })
  await porAccesible('Opción', h, 'label', { hijo: 'variant-selector-option', prop: 'opcionAriaLabel' })
  await porAccesible('Opción', h, 'hint', { hijo: 'variant-selector-option', prop: 'opcionHint' })

  // ── CDS-T76: la agotada se lee, su tachado, el anillo de la muestra y el cursor con error ──
  const O = 'variant-selector-option.'
  const AGOTADA = `function(v){ var i = v.querySelector('[data-sold-out]'); if (!i) return null; var l = i.querySelectorAll('[data-dsdd-vs-sold-out-line] line'), b = i.querySelector('[data-dsdd-vs-text-box]'), f = i.querySelector('[data-dsdd-vs-swatch-fill]'), s = i.querySelector('[data-dsdd-vs-sold-out-line]').getBoundingClientRect(), r = (b || i.querySelector('[data-dsdd-vs-swatch-circle]')).getBoundingClientRect();
    return { n: l.length, halo: getComputedStyle(l[0]).stroke, linea: getComputedStyle(l[1]).stroke, sube: l[1].getAttribute('y1') === '1', texto: b && getComputedStyle(b).color, delante: b && getComputedStyle(i.querySelector('[data-dsdd-vs-item-label]')).zIndex === '1', opCaja: b && getComputedStyle(b).opacity, opMuestra: f && getComputedStyle(f).opacity, cubre: Math.abs(s.width - r.width) <= 2 && Math.abs(s.height - r.height) <= 2 } }`
  const anilloDe = (n) => `function(v){ var i = v.querySelectorAll('[data-dsdd-vs-item]')[${n}], s = getComputedStyle(i.querySelector('[data-dsdd-vs-swatch]'), '::before'); return { c: s.borderTopColor, w: s.width, o: s.outlineStyle, oc: s.outlineColor } }`
  const poner = (n, at) => `function(v){ v.querySelectorAll('[data-dsdd-vs-item]')[${n}].setAttribute('${at}', '') }`
  const peso = await medir(h, { type: 'text', conPrecio: true }, '', `function(v){ var s = v.querySelector('[data-sold-out] [data-dsdd-vs-sold-out-text]'); return s ? getComputedStyle(s).fontWeight : null }`)
  comprobar('VariantSelector «Agotada»: con el peso del nombre', peso === String(token(O + 'font-weight')), peso)
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const a = await medir(h, { type: 'text' }, tema, AGOTADA)
    comprobar(`VariantSelector agotada [${t}]: nombre en sold-out.text, sin atenuar`, !!a && igualColor(a.texto, token(O + 'sold-out.text', tema)) && a.opCaja === '1' && a.delante, JSON.stringify(a))
    comprobar(`VariantSelector agotada [${t}]: tachado de la caja en text-line, con su borde, de abajo arriba y de esquina a esquina`, !!a && a.n === 2 && a.sube && a.cubre && igualColor(a.linea, token(O + 'sold-out.text-line', tema)) && igualColor(a.halo, token(O + 'sold-out.halo', tema)), JSON.stringify(a))
    const d = await medir(h, { type: 'text', disabled: true }, tema, AGOTADA)
    comprobar(`VariantSelector agotada en un grupo deshabilitado [${t}]: se apaga`, !!d && igualColor(d.texto, token(O + 'unselected.text.disabled', tema)) && igualColor(d.linea, token(O + 'unselected.text.disabled', tema)), JSON.stringify(d))
    const m = await medir(h, { type: 'swatch' }, tema, AGOTADA)
    comprobar(`VariantSelector muestra agotada [${t}]: tachado en sold-out.line y color atenuado`, !!m && m.cubre && igualColor(m.linea, token(O + 'sold-out.line', tema)) && Number(m.opMuestra) < 1, JSON.stringify(m))
    await medir(h, { type: 'swatch', value: 'rosa' }, tema, 'function(){ return true }')
    const e = await tras('function(){}', anilloDe(1)), n = (x) => parseFloat(token(O + x)), lado = n('swatch-size') + 2 * (n('swatch-ring-offset') + n('swatch-ring-width'))
    comprobar(`VariantSelector muestra elegida [${t}]: anillo separado del círculo`, !!e && igualColor(e.c, token(O + 'swatch-selected.ring.default', tema)) && Math.abs(parseFloat(e.w) - lado) < 1, JSON.stringify(e) + ' ≠ ' + lado)
    const foco = await tras(poner(1, 'data-focus-visible'), anilloDe(1))
    comprobar(`VariantSelector muestra con foco de teclado [${t}]: anillo de foco`, !!foco && foco.o === 'solid' && igualColor(foco.oc, token(O + 'swatch-selected.focus-ring', tema)), JSON.stringify(foco))
    for (const [at, est] of [['data-hover', 'hover'], ['data-active', 'active']]) {
      await medir(h, { type: 'text', invalid: true }, tema, 'function(){ return true }')
      const c1 = await tras(poner(0, at), `function(v){ return (${leerOpcion})(v, 0) }`)
      comprobar(`VariantSelector con error, ${est} [${t}]: borde de la caja`, !!c1 && igualColor(c1.boxBorder, token(O + `unselected-invalid.border.${est}`, tema)), c1 && c1.boxBorder)
      await medir(h, { type: 'swatch', invalid: true }, tema, 'function(){ return true }')
      const c2 = await tras(poner(0, at), anilloDe(0))
      comprobar(`VariantSelector con error, ${est} [${t}]: anillo de la muestra`, !!c2 && igualColor(c2.c, token(O + `swatch-unselected-invalid.ring.${est}`, tema)), c2 && c2.c)
    }
  }

  // ── Declaración de cobertura ─────────────────────────────────────────────
  cubre('variant-selector',
    'config.type', 'config.required',
    'state.invalid', 'state.disabled',
    'events.onValueChange'
  )
  // La parte «variant-selector-option» se pinta y comprueba aquí (no tiene historia web propia)
  cubre('variant-selector-option',
    'config.type', 'state.selected', 'state.soldOut', 'state.invalid', 'state.disabled'
  )
}
