// Comprobaciones en Chrome del componente vivo «checkbox» (CDS-T116 F5, tanda T2). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, tecla, movimiento }) {
  const c = contrato('checkbox'), h = 'componentes-entradas-checkbox-web--principal', size = de(c, 'config', 'size')
  // Lectura del componente pintado: estado visual de la casilla (box = Checkbox.Control) y del input oculto
  const leer = `function(v){
    var caja = v.querySelector('[data-part=control]'), inp = v.querySelector('input[type=checkbox]'),
      lbl = v.querySelector('[data-part=label]'), root = v.querySelector('label[data-scope=checkbox]');
    if (!caja || !inp) return null;
    var s = (${ESTILO})(caja);
    return { borde: s.borde, bg: s.bg, caja: s, raiz: root ? root.getAttribute('data-state') : null,
      invalido: inp.getAttribute('aria-invalid'), requerido: inp.required,
      disabled: inp.disabled, describe: (inp.getAttribute('aria-describedby') || '').split(' ').filter(Boolean) }
  }`
  // leer crudo del data-state (sin filtro null): para verificar el estado tras interacción
  const leerEstado = `function(v){ var r = v.querySelector('label[data-scope=checkbox]'); return r ? r.getAttribute('data-state') : null }`

  // Tamaños: alto de la casilla desde el token
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `checkbox.size.${s}`
    comprobar(`Checkbox ${s}: lado de la casilla`, r && r.caja.alto === px(token(`${p}.box`)), r && r.caja.alto)
  }

  // Colores por estado en tema claro y oscuro. El estado checked se obtiene haciendo clic (modo NO controlado).
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rOff = await medir(h, {}, tema, leer)
    comprobar(`Checkbox unchecked [${t}]: borde`, rOff && igualColor(rOff.borde, token('checkbox.unchecked.border.default', tema)), rOff && rOff.borde)
    comprobar(`Checkbox unchecked [${t}]: fondo`, rOff && igualColor(rOff.bg, token('checkbox.unchecked.bg.default', tema)), rOff && rOff.bg)
    // Clic → checked (modo no controlado)
    await medir(h, {}, tema, leer)
    const rOn = await tras(`function(v){ var r = v.querySelector('label[data-scope=checkbox]'); if (r) r.click() }`, leer)
    comprobar(`Checkbox checked (no controlado) [${t}]: borde`, rOn && igualColor(rOn.borde, token('checkbox.checked.border.default', tema)), rOn && rOn.borde)
    comprobar(`Checkbox checked (no controlado) [${t}]: fondo`, rOn && igualColor(rOn.bg, token('checkbox.checked.bg.default', tema)), rOn && rOn.bg)
  }

  // Estado inválido: colores de error y aria-invalid en el input
  const rInv = await medir(h, { invalid: true }, '', leer)
  comprobar('Checkbox invalid: borde de error', rInv && igualColor(rInv.borde, token('checkbox.unchecked-invalid.border.default')), rInv && rInv.borde)
  comprobar('Checkbox invalid: aria-invalid en el input', rInv && rInv.invalido === 'true', rInv && rInv.invalido)
  // Estado inválido marcado — clic para activar checked (modo no controlado)
  await medir(h, { invalid: true }, '', leer)
  const rInvOn = await tras(`function(v){ var r = v.querySelector('label[data-scope=checkbox]'); if (r) r.click() }`, leer)
  comprobar('Checkbox invalid + checked (no controlado): borde de error marcado', rInvOn && igualColor(rInvOn.borde, token('checkbox.checked-invalid.border.default')), rInvOn && rInvOn.borde)

  // Estado disabled: anula invalid
  const rDis = await medir(h, { disabled: true, invalid: true }, '', leer)
  comprobar('Checkbox disabled: input deshabilitado', rDis && rDis.disabled === true, rDis && rDis.disabled)
  comprobar('Checkbox disabled: anula aria-invalid', rDis && (rDis.invalido === null || rDis.invalido === 'false'), rDis && rDis.invalido)
  comprobar('Checkbox disabled: colores de deshabilitado sin marcar', rDis && igualColor(rDis.borde, token('checkbox.unchecked.border.disabled')), rDis && rDis.borde)

  // Estado indeterminado: data-state=indeterminate, input.indeterminate=true (el browser mapea a aria-checked=mixed)
  const leerInd = `function(v){
    var root = v.querySelector('label[data-scope=checkbox]'), inp = v.querySelector('input[type=checkbox]');
    return { estado: root ? root.getAttribute('data-state') : null, indet: inp ? inp.indeterminate : null }
  }`
  const rInd = await medir(h, { indeterminate: true }, '', leerInd)
  comprobar('Checkbox indeterminate: data-state=indeterminate e input.indeterminate=true', rInd && rInd.estado === 'indeterminate' && rInd.indet === true, rInd && `${rInd.estado} ${rInd.indet}`)

  // aria-describedby: con errorText + invalid → el span de error; con helperText → el span de ayuda
  const leerDesc = `function(v){
    var inp = v.querySelector('input[type=checkbox]'), ids = (inp.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    return ids.length ? ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '?' }).join('|') : ''
  }`
  const rDesc = await medir(h, { helperText: 'texto-de-ayuda', errorText: 'texto-de-error', invalid: false }, '', leerDesc)
  comprobar('Checkbox: aria-describedby hacia el texto de ayuda', rDesc === 'texto-de-ayuda', rDesc)
  const rError = await medir(h, { helperText: 'texto-de-ayuda', errorText: 'texto-de-error', invalid: true }, '', leerDesc)
  comprobar('Checkbox invalid: aria-describedby hacia el texto de error', rError === 'texto-de-error', rError)

  // Requerido
  const rReq = await medir(h, { required: true }, '', leer)
  comprobar('Checkbox required: input requerido', rReq && rReq.requerido === true, rReq && rReq.requerido)

  // Evento onCheckedChange al pulsar con clic y con teclado (Espacio)
  await medir(h, {}, '', leer)
  const pulsado = await tras(`function(v){ var r = v.querySelector('label[data-scope=checkbox]'); if (r) r.click() }`, EVENTOS)
  comprobar('Checkbox: events.onCheckedChange al pulsar', pulsado.startsWith('onCheckedChange:'), pulsado)
  // Espacio: foco en el input → tecla → lee eventos
  await medir(h, {}, '', leer)
  const conFoco = await tras(`function(v){ var i = v.querySelector('input[type=checkbox]'); if (i) i.focus() }`, EVENTOS)
  await tecla(' ', 'Space', ' ')
  const teclaEvt = await tras('function(){}', EVENTOS)
  comprobar('Checkbox: events.onCheckedChange con Espacio (teclado real)', teclaEvt.includes('onCheckedChange:'), teclaEvt)

  // Disabled: no emite onCheckedChange
  await medir(h, { disabled: true }, '', leer)
  const sinEvento = await tras(`function(v){ var r = v.querySelector('label[data-scope=checkbox]'); if (r) r.click() }`, EVENTOS)
  comprobar('Checkbox disabled: no emite onCheckedChange', sinEvento === '' || !sinEvento.includes('onCheckedChange'), sinEvento)

  // accessibility.hint: aria-describedby hacia el span oculto
  await medir(h, { hint: 'pista-de-prueba', helperText: '' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('Checkbox: accessibility.hint por aria-describedby', pista.split('|').includes('pista-de-prueba'), pista)

  // config.labelHidden: la etiqueta no es visible pero sigue en el DOM para el lector de pantalla
  const leerLbl = `function(v){
    var r = v.querySelector('label[data-scope=checkbox]'), lbl = v.querySelector('[data-part=label]');
    var inner = lbl ? lbl.querySelector('*') : null;
    return { visible: lbl ? getComputedStyle(lbl).display !== 'none' : false, innerHidden: inner ? (getComputedStyle(inner).position === 'absolute') : false, text: lbl ? lbl.textContent : '' }
  }`
  const rLblOff = await medir(h, { labelHidden: false }, '', leerLbl)
  const rLblOn = await medir(h, { labelHidden: true }, '', leerLbl)
  comprobar('Checkbox labelHidden=false: etiqueta visible', rLblOff && rLblOff.visible === true, rLblOff)
  comprobar('Checkbox labelHidden=true: texto en el DOM pero visualmente oculto', rLblOn && rLblOn.text !== '' && rLblOn.innerHidden === true, rLblOn)

  // «Reducir movimiento»: la transición de colores no se anima
  await movimiento('reduce')
  const leerAnim = `function(v){ var c = v.querySelector('[data-part=control]'); return c ? getComputedStyle(c).transitionDuration : null }`
  const rReduce = await medir(h, {}, '', leerAnim)
  comprobar('Checkbox «reducir movimiento»: transitionDuration = 0s', rReduce === '0s', rReduce)
  await movimiento()

  // Booleanos del contrato (porBooleano) — se ejecutan ANTES de los tests de modo controlado para que
  // la persistencia de args de Storybook no les afecte (los tests de checked=true/false modifican el
  // estado almacenado por Storybook y podrían alterar la huella de estabilidad).
  await porBooleano('checkbox', h, de(c, 'config', 'labelHidden'), {})
  await porBooleano('checkbox', h, de(c, 'config', 'required'), {})
  await porBooleano('checkbox', h, de(c, 'state', 'indeterminate'), {})
  await porBooleano('checkbox', h, de(c, 'state', 'invalid'), {})
  await porBooleano('checkbox', h, de(c, 'state', 'disabled'), {})

  // bindings.checked — porBinding verifica el modo controlado por huella visual (checked vs default=false).
  // Se ejecuta DESPUÉS de porBooleano para no contaminar la huella de los booleanos con el estado de checked.
  await porBinding('checkbox', h, de(c, 'bindings', 'checked'), true)

  // ── bindings.checked — modo CONTROLADO ────────────────────────────────────────────────────────
  // La historia declara `checked` en argTypes → el arg de la URL llega al componente.
  // El leer devuelve null mientras el estado no sea el esperado → medir reintenta hasta estabilizarse.

  // checked=true controlado: data-state=checked
  const leerCtrlTrue = `function(v){ var r=v.querySelector('label[data-scope=checkbox]'); var s=r?r.getAttribute('data-state'):null; return s==='checked'?s:null }`
  const rCtrlTrue = await medir(h, { checked: true }, '', leerCtrlTrue)
  comprobar('Checkbox controlado checked=true: data-state=checked', rCtrlTrue === 'checked', rCtrlTrue)

  // checked=false controlado: al pulsar emite onCheckedChange pero el componente SIGUE sin marcar
  const leerCtrlFalse = `function(v){ var r=v.querySelector('label[data-scope=checkbox]'); var s=r?r.getAttribute('data-state'):null; return s==='unchecked'?s:null }`
  await medir(h, { checked: false }, '', leerCtrlFalse)
  const rCtrlFalseEvt = await tras(`function(v){ var r=v.querySelector('label[data-scope=checkbox]'); if(r)r.click() }`, EVENTOS)
  comprobar('Checkbox controlado checked=false: emite onCheckedChange al pulsar', rCtrlFalseEvt.includes('onCheckedChange:'), rCtrlFalseEvt)
  const rCtrlFalseState = await tras('function(){}', leerEstado)
  comprobar('Checkbox controlado checked=false: sigue unchecked (controlado no cambia solo)', rCtrlFalseState === 'unchecked', rCtrlFalseState)

  // Modo no controlado (clic): data-state cambia y queda marcado
  await medir(h, {}, '', leerEstado)
  const rNoCtrl = await tras(`function(v){ var r = v.querySelector('label[data-scope=checkbox]'); if (r) r.click() }`, leerEstado)
  comprobar('Checkbox no controlado (clic): data-state=checked tras pulsar', rNoCtrl === 'checked', rNoCtrl)
  // Arranca sin marcar por defecto
  const rNoCtrlOff = await medir(h, {}, '', leerEstado)
  comprobar('Checkbox no controlado (por defecto): data-state=unchecked', rNoCtrlOff === 'unchecked', rNoCtrlOff)

  // bindings.checked lo registra porBinding automáticamente; no se pone aquí.
  cubre('checkbox', 'config.size', 'config.labelHidden', 'config.required',
    'state.indeterminate', 'state.invalid', 'state.disabled', 'events.onCheckedChange')
}
