// Comprobaciones en Chrome del componente vivo «select» (DsSelect). Las llama cobertura-vivos.mjs
// con sus utilidades. También cubre los campos de «select-option» (partOf: select, sin historia web propia).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla }) {
  const c = contrato('select'), h = 'componentes-entradas-select-web--principal'
  const size = de(c, 'config', 'size')

  // ── Función lectora base: lee el estado de la caja del Select ──────────────
  const leerCaja = `function(v){
    var trigger = v.querySelector('[data-part=trigger]');
    if (!trigger) return null;
    var s = getComputedStyle(trigger);
    return {
      bg: s.backgroundColor,
      borde: s.borderTopColor,
      minAlto: s.minHeight,
      cursor: s.cursor,
      ariaInvalid: trigger.getAttribute('aria-invalid'),
      ariaRequired: trigger.getAttribute('aria-required'),
      ariaExpanded: trigger.getAttribute('aria-expanded'),
      ariaDescribedby: trigger.getAttribute('aria-describedby'),
      testId: trigger.getAttribute('data-testid'),
      disabled: trigger.hasAttribute('disabled') || trigger.getAttribute('aria-disabled') === 'true'
    }
  }`

  // ── Función lectora de la lista (en document, ya que va en Portal) ─────────
  // data-state='open' en vez de CSS display/visibility: Chakra anima la salida, así que durante la
  // animación display puede no ser 'none' aunque el Select ya haya cerrado. data-state='open' es fiable.
  const leerLista = `function(){
    var lista = document.querySelector('[data-dsdd-select-lista]');
    if (!lista) return { visible: false };
    var s = getComputedStyle(lista);
    return {
      visible: lista.getAttribute('data-state') === 'open',
      bg: s.backgroundColor,
      borde: s.borderTopColor,
    }
  }`

  // ── config.size: alto de la caja y tamaño de la letra ─────────────────────
  await porValor('select', h, size, {
    leer: leerCaja,
    esperado: (s) => ({ minAlto: px(token(`select.size.${s}.height`)) }),
  })
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', `function(v){ var vt = v.querySelector('[data-part=value-text]'); return vt ? getComputedStyle(vt).fontSize : null }`)
    comprobar(`Select size=${s}: fuente del valor ${px(token(`select.size.${s}.font-size`))}`, r === px(token(`select.size.${s}.font-size`)), r)
  }

  // ── Colores de la caja en Coppel Light y Coppel Dark ──────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, leerCaja)
    comprobar(`Select caja reposo [${t}]: fondo`, r && igualColor(r.bg, token('select.box.bg.default', tema)), r && `${r.bg} ≠ ${token('select.box.bg.default', tema)}`)
    comprobar(`Select caja reposo [${t}]: borde`, r && igualColor(r.borde, token('select.box.border.default', tema)), r && r.borde)
  }

  // ── Colores de la lista en Coppel Light y Coppel Dark (con la lista abierta) ──
  // La lista va en document (Portal): se lee con document
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    // Abrir con open=true controlado para evitar interacción
    await medir(h, { open: true }, tema, `function(){ return true }`)
    const rL = await tras('function(){}', `function(){ return (${leerLista})() }`)
    comprobar(`Select lista [${t}]: fondo`, rL && igualColor(rL.bg, token('select.list.bg', tema)), rL && `${rL.bg} ≠ ${token('select.list.bg', tema)}`)
  }

  // ── state.invalid: borde de error y aria-invalid ───────────────────────────
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rI = await medir(h, { invalid: true }, tema, leerCaja)
    comprobar(`Select invalid [${t}]: borde de error`, rI && igualColor(rI.borde, token('select.box.border.invalid', tema)), rI && rI.borde)
  }
  const rInv = await medir(h, { invalid: true }, '', leerCaja)
  comprobar('Select invalid: aria-invalid en el trigger', rInv && rInv.ariaInvalid === 'true', rInv && rInv.ariaInvalid)

  // ── state.readOnly: borde, cursor y la lista no se abre ────────────────────
  const rRO = await medir(h, { readOnly: true, value: 'nl' }, '', leerCaja)
  comprobar('Select readOnly: borde read-only', rRO && igualColor(rRO.borde, token('select.box.border.read-only')), rRO && rRO.borde)
  comprobar('Select readOnly: fondo read-only', rRO && igualColor(rRO.bg, token('select.box.bg.read-only')), rRO && rRO.bg)
  // readOnly: la lista no se abre al pulsarla
  await medir(h, { readOnly: true, value: 'nl' }, '', `function(){ return true }`)
  const rROLista = await tras(`function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.click() }`, `function(){ return (${leerLista})() }`)
  comprobar('Select readOnly: la lista no se abre', !rROLista || !rROLista.visible, rROLista && rROLista.visible)

  // ── state.disabled: cursor y atributo disabled ─────────────────────────────
  const rDis = await medir(h, { disabled: true }, '', leerCaja)
  comprobar('Select disabled: cursor not-allowed o disabled', rDis && (rDis.disabled || rDis.cursor === 'not-allowed'), rDis && rDis.cursor)

  // ── onValueChange: se emite al elegir una opción (la lista se abre y se elige) ──
  // Abrir la lista y hacer clic en la primera opción habilitada
  await medir(h, {}, '', `function(){ return true }`)
  const eventosClic = await tras(
    `function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.click() }`,
    `function(){ return true }`,
  )
  // Esperar a que se pinte la lista y elegir la primera opción
  const evCambio = await tras(
    `function(){
      var opciones = document.querySelectorAll('[data-dsdd-select-lista] [data-part=item]:not([data-disabled])');
      if (opciones.length) opciones[0].click();
    }`,
    EVENTOS,
  )
  comprobar('Select onValueChange: se emite al elegir', evCambio && evCambio.includes('onValueChange:'), evCambio)

  // ── onOpenChange: se emite al abrir y al cerrar ────────────────────────────
  await medir(h, {}, '', `function(){ return true }`)
  await tras(`function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.click() }`, `function(){ return true }`)
  const evOpen = await tras('function(){}', EVENTOS)
  comprobar('Select onOpenChange al abrir: se emite con true', evOpen && evOpen.includes('onOpenChange:true'), evOpen)
  // Cerrar con Escape
  await tecla('Escape', 'Escape', '')
  const evClose = await tras('function(){}', EVENTOS)
  comprobar('Select onOpenChange al cerrar: se emite con false', evClose && evClose.includes('onOpenChange:false'), evClose)

  // ── Icono chevron gira con la lista abierta (animation) ───────────────────
  await medir(h, {}, '', `function(){ return true }`)
  const iconoReposo = await tras('function(){}', `function(v){ var i = v.querySelector('[data-part=trigger] svg'); return i ? getComputedStyle(i.parentElement).transform : null }`)
  await tras(`function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.click() }`, `function(){ return true }`)
  const iconoAbierto = await tras('function(){}', `function(v){ var i = v.querySelector('[data-part=trigger] svg'); return i ? getComputedStyle(i.parentElement).transform : null }`)
  comprobar('Select chevron: gira al abrir la lista (transform distinto)', typeof iconoReposo === 'string' && typeof iconoAbierto === 'string' && iconoReposo !== iconoAbierto, `reposo=${iconoReposo} abierto=${iconoAbierto}`)

  // ── Reducir movimiento: el chevron no anima con prefers-reduced-motion ─────
  await movimiento('reduce')
  await medir(h, {}, '', `function(){ return true }`)
  // Hay animación si alguna propiedad tiene duración > 0: transition-property «none» o duración 0 la quitan (las dos valen)
  const tRed = await tras('function(){}', `function(v){ var i = v.querySelector('[data-part=trigger] svg'); if (!i) return null; var s = getComputedStyle(i.parentElement); return s.transitionProperty + ' / ' + s.transitionDuration }`)
  comprobar('Select reducir movimiento: el chevron no anima (transition-property none o duración 0)', typeof tRed === 'string' && (/^none \//.test(tRed) || tRed.split(' / ')[1].split(',').every((d) => parseFloat(d) === 0)), tRed)
  await movimiento()

  // ── Teclado: Intro abre; flechas recorren; Intro elige; Escape cierra ──────
  // Enfocar el trigger y abrir con Enter
  await medir(h, {}, '', `function(){ return true }`)
  await tras(`function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.focus() }`, `function(){ return true }`)
  await tecla('Enter', 'Enter', '')
  const listaAbierta = await tras('function(){}', `function(){ return (${leerLista})() }`)
  comprobar('Select teclado: Enter abre la lista', listaAbierta && listaAbierta.visible === true, listaAbierta && listaAbierta.visible)

  // Flecha abajo y Enter para elegir
  await tecla('ArrowDown', 'ArrowDown', '')
  await tecla('Enter', 'Enter', '')
  const evTeclado = await tras('function(){}', EVENTOS)
  comprobar('Select teclado: flechas + Enter elige la opción', evTeclado && evTeclado.includes('onValueChange:'), evTeclado)

  // Escape cierra sin elegir de nuevo
  await medir(h, {}, '', `function(){ return true }`)
  await tras(`function(v){ var t = v.querySelector('[data-part=trigger]'); if (t) t.focus() }`, `function(){ return true }`)
  await tecla('Enter', 'Enter', '')
  await tecla('Escape', 'Escape', '')
  const listaEsc = await tras('function(){}', `function(){ return (${leerLista})() }`)
  comprobar('Select teclado: Escape cierra la lista', !listaEsc || !listaEsc.visible, listaEsc && listaEsc.visible)

  // ── Entrada límite: lista vacía ────────────────────────────────────────────
  // Con la lista vacía, la historia se pinta con el default; aquí comprobamos que la caja existe
  const rVacio = await medir(h, { value: 'no-existe' }, '', leerCaja)
  comprobar('Select valor no encontrado: la caja se pinta', !!rVacio, 'no se pintó')

  // ── bindings.value en modo controlado ─────────────────────────────────────
  await porBinding('select', h, de(c, 'bindings', 'value'), 'nl')

  // ── bindings.open en modo controlado ──────────────────────────────────────
  await porBinding('select', h, de(c, 'bindings', 'open'), true)

  // ── config.required ───────────────────────────────────────────────────────
  await porBooleano('select', h, de(c, 'config', 'required'), {})

  // ── state.invalid ─────────────────────────────────────────────────────────
  await porBooleano('select', h, de(c, 'state', 'invalid'), {})

  // ── state.readOnly ────────────────────────────────────────────────────────
  await porBooleano('select', h, de(c, 'state', 'readOnly'), { args: { value: 'nl' } })

  // ── state.disabled ────────────────────────────────────────────────────────
  await porBooleano('select', h, de(c, 'state', 'disabled'), {})

  // ── Accesibilidad del hijo (select-option): porAccesible ──────────────────
  // componentId del hijo: data-testid en la opción abierta (Portal → document)
  // La cobertura busca en `v` (el lienzo), pero la opción está en document.body (Portal).
  // Se prueba con el trigger abierto y se informa en el apartado 4 si no llega.
  await porAccesible('Select', h, 'hint', {})
  await porAccesible('Opción', h, 'componentId', { hijo: 'select-option', prop: 'optionTestId' })
  await porAccesible('Opción', h, 'hint', { hijo: 'select-option', prop: 'optionHint' })

  // ── select-option: config.size ─────────────────────────────────────────────
  // Las opciones están en el Portal (document); se leen de ahí con open=true
  for (const s of size.values) {
    await medir(h, { open: true, size: s }, '', `function(){ return true }`)
    const rO = await tras('function(){}', `function(){
      var item = document.querySelector('[data-dsdd-select-lista] [data-part=item]');
      return item ? getComputedStyle(item).minHeight : null
    }`)
    comprobar(`select-option size=${s}: alto del item`, rO === px(token(`select-option.size.${s}.height`)), rO && `${rO} ≠ ${px(token(`select-option.size.${s}.height`))}`)
  }

  // ── select-option: state.selected (check visible en la elegida) ────────────
  // Elegir nl y abrir: el check de nl debe verse
  await medir(h, { open: true, value: 'nl' }, '', `function(){ return true }`)
  const rSel = await tras('function(){}', `function(){
    var items = document.querySelectorAll('[data-dsdd-select-lista] [data-part=item]');
    var checked = Array.from(items).find(function(i){ return i.getAttribute('data-state') === 'checked' });
    var checkEl = checked && checked.querySelector('svg');
    return { hay: !!checked, checkVisible: checkEl ? getComputedStyle(checkEl.parentElement).visibility !== 'hidden' : false }
  }`)
  comprobar('select-option state.selected: check visible en la opción elegida', rSel && rSel.hay && rSel.checkVisible === true, rSel && JSON.stringify(rSel))

  // ── select-option: state.disabled ─────────────────────────────────────────
  await medir(h, { open: true, optionDisabled: true }, '', `function(){ return true }`)
  const rODis = await tras('function(){}', `function(){
    var items = document.querySelectorAll('[data-dsdd-select-lista] [data-part=item]');
    var jalisco = Array.from(items).find(function(i){ var t = i.querySelector('[data-part=item-text]'); return t && t.textContent.includes('Jalisco') });
    return jalisco ? { disabled: jalisco.getAttribute('data-disabled') !== null || jalisco.hasAttribute('aria-disabled') } : null
  }`)
  comprobar('select-option state.disabled: la opción lleva data-disabled', rODis && rODis.disabled === true, rODis && JSON.stringify(rODis))

  // ── Declaración de cobertura ──────────────────────────────────────────────
  // Solo lectura y vacío, y el check de una elegida deshabilitada (CDS-T76)
  for (const tema of ['', 'coppel-dark']) {
    for (const [args, clave] of [[{}, 'placeholder'], [{ readOnly: true }, 'placeholder-read-only'], [{ disabled: true }, 'disabled']]) {
      const rv = await medir(h, args, tema, `function(v){ var i = v.querySelector('[data-dsdd-select] [data-part=trigger] [data-part=value-text]'); return i ? getComputedStyle(i).color : null }`)
      comprobar(`Select vacío ${JSON.stringify(args)} [${tema || 'claro'}]: value.text.${clave}`, !!rv && igualColor(rv, token('select.value.text.' + clave, tema)), rv)
    }
    await medir(h, { value: 'nl' }, tema, 'function(){ return true }')
    const ck = await tras(`function(){ var o = document.querySelector('[data-dsdd-select-lista] [data-part=item][data-state=checked]'); if (o) o.setAttribute('data-disabled', '') }`,
      `function(){ var s = document.querySelector('[data-dsdd-select-lista] [data-part=item][data-state=checked] svg'); return s ? getComputedStyle(s.parentElement).color : null }`)
    comprobar(`SelectOption elegida y deshabilitada [${tema || 'claro'}]: check.icon-disabled`, !!ck && igualColor(ck, token('select-option.check.icon-disabled', tema)), ck)
  }
  cubre('select',
    'config.size', 'config.required',
    'state.invalid', 'state.readOnly', 'state.disabled',
    'bindings.value', 'bindings.open',
    'events.onValueChange', 'events.onOpenChange',
  )
  cubre('select-option',
    'config.size',
    'state.selected', 'state.disabled',
  )
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3)
}
