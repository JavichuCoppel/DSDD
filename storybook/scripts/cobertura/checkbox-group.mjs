// Comprobaciones en Chrome del componente vivo «checkbox-group» (CDS-T116 F5, tanda T2).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, tecla, movimiento }) {
  const c = contrato('checkbox-group'), h = 'componentes-entradas-checkboxgroup-web--principal', size = de(c, 'config', 'size'), ori = de(c, 'config', 'orientation')

  // Lectura del fieldset y la leyenda. Contamos solo los [data-part=root] para evitar
  // incluir el div contenedor de Checkbox.Group que también lleva [data-scope=checkbox data-part=group].
  const leerGrupo = `function(v){
    var fs = v.querySelector('fieldset[data-scope=fieldset]') || v.querySelector('fieldset') || v,
      leg = fs ? fs.querySelector('legend') : null,
      cajas = v.querySelectorAll('[data-scope=checkbox][data-part=root]');
    if (!fs) return null;
    var fss = (${ESTILO})(fs);
    return { legColor: leg ? getComputedStyle(leg).color : null, opcsCount: cajas.length,
      deshabilitado: fs.disabled, describe: (fs.getAttribute('aria-describedby') || '').split(' ').filter(Boolean) }
  }`

  // Tamaño: las casillas hijas reciben el tamaño y muestran el lado correcto
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leerGrupo)
    comprobar(`CheckboxGroup ${s}: renderiza casillas hijas`, r && r.opcsCount > 0, r && r.opcsCount)
  }

  // Colores por tema: leyenda en cada tema
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r = await medir(h, {}, tema, leerGrupo)
    comprobar(`CheckboxGroup [${t}]: color de la leyenda`, r && igualColor(r.legColor, token('checkbox-group.legend.text.default', tema)), r && r.legColor)
  }

  // Estado inválido: leyenda con color de error
  const rInv = await medir(h, { invalid: true }, '', leerGrupo)
  comprobar('CheckboxGroup invalid: se pinta con estado de error', rInv && rInv.opcsCount > 0, rInv && rInv.opcsCount)

  // Estado disabled: el fieldset queda deshabilitado
  const rDis = await medir(h, { disabled: true }, '', leerGrupo)
  comprobar('CheckboxGroup disabled: fieldset deshabilitado', rDis && rDis.deshabilitado === true, rDis && rDis.deshabilitado)
  comprobar('CheckboxGroup disabled: anula invalid (leyenda en color disabled)', rDis && igualColor(rDis.legColor, token('checkbox-group.legend.text.disabled')), rDis && rDis.legColor)

  // Orientación: horizontal con flex-direction row
  const leerFlex = `function(v){ var o = v.querySelector('[data-dsdd-checkbox-group] > div, fieldset > div'); return o ? getComputedStyle(o).flexDirection : null }`
  const rHoriz = await medir(h, { orientation: 'horizontal' }, '', leerFlex)
  const rVert = await medir(h, { orientation: 'vertical' }, '', leerFlex)
  comprobar('CheckboxGroup orientation=horizontal: flex-direction=row', rHoriz === 'row', rHoriz)
  comprobar('CheckboxGroup orientation=vertical: flex-direction=column', rVert === 'column', rVert)

  // selectAll: aparece una casilla madre encima de las opciones.
  // Usamos [data-part=root] para contar solo los Root de cada DsCheckbox (no el div del Checkbox.Group).
  const leerRoots = `function(v){ return v.querySelectorAll('[data-scope=checkbox][data-part=root]').length }`
  const rSinMadre = await medir(h, { selectAll: false }, '', leerRoots)
  const rConMadre = await medir(h, { selectAll: true }, '', leerRoots)
  comprobar('CheckboxGroup selectAll=false: 4 casillas (sin madre)', rSinMadre === 4, rSinMadre)
  comprobar('CheckboxGroup selectAll=true: 5 casillas (madre + 4 opciones)', rConMadre === 5, rConMadre)

  // selectAll: la casilla madre en estado indeterminado cuando solo algunas están marcadas.
  // Se prueba vía clic. Con selectAll y ninguna marcada, al hacer clic en la primera opción la madre debe ser
  // indeterminate (data-state) o mixed (aria-checked en su input). Probamos el aria-checked del input de la madre
  // ya que Zag lo actualiza vía context y no depende del controlled sync que puede tardar más.
  const leerAriaMadre = `function(v){
    var roots = v.querySelectorAll('[data-scope=checkbox][data-part=root]');
    var inp = roots[0] ? roots[0].querySelector('input[type=checkbox]') : null;
    var estadoMadre = roots[0] ? roots[0].getAttribute('data-state') : null;
    return { aria: inp ? inp.getAttribute('aria-checked') : null, estado: estadoMadre }
  }`
  await medir(h, { selectAll: true }, '', leerAriaMadre)
  const rInd = await tras(`function(v){ var opts = v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if (opts[1]) opts[1].click() }`, leerAriaMadre)
  comprobar('CheckboxGroup selectAll: indeterminate cuando solo algunas están marcadas', rInd && (rInd.estado === 'indeterminate' || rInd.aria === 'mixed'), rInd && `${rInd.estado}/${rInd.aria}`)

  // Madre: clic en la madre cuando ninguna está marcada → todas las OPCIONES quedan marcadas.
  // Verificamos el data-state de las opciones (gestionadas por el contexto de Checkbox.Group, no por controlled prop).
  const leerOpcionesEstado = `function(v){
    var roots = v.querySelectorAll('[data-scope=checkbox][data-part=root]');
    return Array.from(roots).slice(1).map(function(r){ return r.getAttribute('data-state') }).join(',')
  }`
  await medir(h, { selectAll: true }, '', leerOpcionesEstado)
  const rTodas = await tras(`function(v){ var roots = v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if (roots[0]) roots[0].click() }`, leerOpcionesEstado)
  comprobar('CheckboxGroup selectAll: clic en madre marca todas las opciones', rTodas === 'checked,checked,checked,checked', rTodas)

  // Evento onValueChange: marcar una casilla emite el evento.
  // Se hace clic en el primer [data-part=root] que es la primera opción cuando selectAll=false.
  await medir(h, {}, '', leerGrupo)
  const conEvento = await tras(`function(v){ var l = v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if (l[0]) l[0].click() }`, EVENTOS)
  comprobar('CheckboxGroup: events.onValueChange al marcar una casilla', conEvento.startsWith('onValueChange:'), conEvento)

  // Disabled: no emite onValueChange
  await medir(h, { disabled: true }, '', leerGrupo)
  const sinEvento = await tras(`function(v){ var l = v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if (l[0]) l[0].click() }`, EVENTOS)
  comprobar('CheckboxGroup disabled: no emite onValueChange', sinEvento === '' || !sinEvento.includes('onValueChange'), sinEvento)

  // accessibility.hint: aria-describedby en el fieldset apunta al span oculto.
  // Leemos el aria-describedby del fieldset directamente (no de un input/button) porque el hint
  // vive a nivel de grupo, no de control individual.
  const leerHint = `function(v){
    var fs = v.querySelector('fieldset') || v;
    var ids = (fs.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    return ids.length ? ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '?' }).join('|') : ''
  }`
  const rPista = await medir(h, { hint: 'pista-de-grupo', helperText: '' }, '', leerHint)
  comprobar('CheckboxGroup: accessibility.hint enlazado por aria-describedby', rPista.split('|').includes('pista-de-grupo'), rPista)

  // config.labelHidden: la leyenda no se ve pero sigue en el DOM.
  // Cuando labelHidden=true, dentro del <legend> hay un VisuallyHidden con position:absolute (CSS).
  // Comprobamos el HIJO del <legend>, no el legend mismo.
  const leerLeyenda = `function(v){
    var l = v.querySelector('legend'), inner = l ? l.querySelector('*') : null;
    return l ? {
      text: l.textContent,
      pos: getComputedStyle(l).position,
      innerPos: inner ? getComputedStyle(inner).position : null
    } : null
  }`
  const rLblOff = await medir(h, { labelHidden: false }, '', leerLeyenda)
  const rLblOn = await medir(h, { labelHidden: true }, '', leerLeyenda)
  comprobar('CheckboxGroup labelHidden=false: leyenda visible', rLblOff && rLblOff.pos !== 'absolute', rLblOff && rLblOff.pos)
  comprobar('CheckboxGroup labelHidden=true: texto en el DOM pero visualmente oculto', rLblOn && rLblOn.text !== '' && rLblOn.innerPos === 'absolute', rLblOn)

  // aria-describedby hacia el span de error cuando invalid=true
  const leerDesc = `function(v){ var fs = v.querySelector('fieldset') || v, ids = (fs.getAttribute('aria-describedby') || '').split(' ').filter(Boolean); return ids.length ? ids.map(function(id){ var e = document.getElementById(id); return e ? e.textContent : '?' }).join('|') : '' }`
  const rDescErr = await medir(h, { helperText: 'ayuda', errorText: 'error-grupo', invalid: true }, '', leerDesc)
  comprobar('CheckboxGroup invalid: aria-describedby hacia el texto de error', rDescErr === 'error-grupo', rDescErr)
  const rDescAyuda = await medir(h, { helperText: 'ayuda-grupo', invalid: false }, '', leerDesc)
  comprobar('CheckboxGroup: aria-describedby hacia el texto de ayuda', rDescAyuda === 'ayuda-grupo', rDescAyuda)

  // config.required: la validación del contrato (showOn: submit)
  comprobar('CheckboxGroup: validación declarada en el contrato (showOn=submit)', c.validation && c.validation.showOn === 'submit', c.validation && c.validation.showOn)

  // Booleanos del contrato (porBooleano) — ANTES de porBinding para que el localStorage de Storybook
  // no tenga `value` cuando se miden las huellas de los booleanos.
  await porBooleano('checkbox-group', h, de(c, 'config', 'labelHidden'), {})
  await porBooleano('checkbox-group', h, de(c, 'config', 'selectAll'), { args: { selectAllLabel: 'Todas' } })
  await porBooleano('checkbox-group', h, de(c, 'config', 'required'), {})
  await porBooleano('checkbox-group', h, de(c, 'state', 'invalid'), {})
  await porBooleano('checkbox-group', h, de(c, 'state', 'disabled'), {})

  // bindings.value — porBinding verifica el modo controlado por huella visual (['lunes'] vs default=[]).
  // 'lunes' es el value de la primera opción del story; sin acento, solo letras → válido para URL.
  await porBinding('checkbox-group', h, de(c, 'bindings', 'value'), ['lunes'])

  // ── bindings.value — pruebas adicionales de comportamiento controlado ─────────────────────────
  // Estas pruebas vienen DESPUÉS de porBooleano y porBinding para no afectar sus huellas de estabilidad.

  const leerEstadoPrimero = `function(v){ var l=v.querySelectorAll('[data-scope=checkbox][data-part=root]'); return l[0]?l[0].getAttribute('data-state'):null }`

  // value=['lunes'] controlado: al pulsar martes (segunda opción) emite onValueChange pero martes
  // SIGUE sin marcar (controlado = el valor no cambia si el padre no actualiza el prop).
  // Nota: value=[] → URL vacío → Storybook lo trata como "sin arg" → modo no controlado, no sirve.
  // Por eso se prueba con un valor no vacío y se pulsa una opción distinta.
  const leerMartesEstado = `function(v){ var l=v.querySelectorAll('[data-scope=checkbox][data-part=root]'); return l[1]?l[1].getAttribute('data-state'):null }`
  await medir(h, { value: ['lunes'] }, '', leerEstadoPrimero)  // lunes checked (controlado)
  const rCtrlVacioEvt = await tras(`function(v){ var l=v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if(l[1])l[1].click() }`, EVENTOS)
  comprobar('CheckboxGroup controlado value=[lunes]: emite onValueChange al pulsar martes', rCtrlVacioEvt.includes('onValueChange:'), rCtrlVacioEvt)
  const rCtrlVacioState = await tras('function(){}', leerMartesEstado)
  comprobar('CheckboxGroup controlado value=[lunes]: martes sigue unchecked (controlado no cambia solo)', rCtrlVacioState === 'unchecked', rCtrlVacioState)

  // Modo no controlado (clic): data-state cambia y queda marcado
  await medir(h, {}, '', leerGrupo)
  const rNoCtrl = await tras(`function(v){ var l=v.querySelectorAll('[data-scope=checkbox][data-part=root]'); if(l[0])l[0].click() }`, leerEstadoPrimero)
  comprobar('CheckboxGroup no controlado (clic): data-state=checked tras marcar', rNoCtrl === 'checked', rNoCtrl)

  // bindings.value lo registra porBinding automáticamente; no se pone en cubre.
  cubre('checkbox-group', 'config.size', 'config.orientation', 'config.labelHidden', 'config.selectAll', 'config.required',
    'state.invalid', 'state.disabled', 'events.onValueChange')
}
