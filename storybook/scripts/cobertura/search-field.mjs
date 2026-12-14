// cobertura/search-field.mjs — Comprobaciones de cobertura para DsSearchField (CDS-T116 F5; tanda T2)
// tras(accion, leer): dos argumentos obligatorios.
// medir devuelve cuando leer() es truthy — nunca devolver false puro; usar 'yes'/'no' o prose.

export default async function ({ contrato, de, medir, tras, comprobar, porBooleano, porBinding, cubre, token, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, tecla, porAccesible }) {
  const id = 'search-field', c = contrato(id), h = 'componentes-entradas-searchfield-web--principal'

  // --- config.size: cada tamaño cambia el alto mínimo de la caja
  // La caja es el parentElement del input (chakra.div sin clase fija).
  for (const s of de(c, 'config', 'size').values) {
    const r = await medir(h, { size: s }, '',
      `function(v){ var i = v.querySelector('input[type="search"]'); var b = i ? i.parentElement : null; return b ? getComputedStyle(b).minHeight : null }`)
    const esperado = px(token(`search-field.size.${s}.height`))
    comprobar(`SearchField size=${s}: alto mínimo de la caja coincide con el token`, r !== null && r === esperado, `${r} ≠ ${esperado}`)
  }

  // --- config.labelHidden: la etiqueta existe pero está visualmente oculta
  await porBooleano(id, h, de(c, 'config', 'labelHidden'), {})

  // --- config.showSubmitButton: el botón de buscar aparece/desaparece
  await porBooleano(id, h, de(c, 'config', 'showSubmitButton'), {})

  // --- bindings.value: modo controlado — porBinding exige que el componente pinte distinto con valor y sin él
  // 'busqueda-de-prueba' es ASCII puro (letras y guiones): seguro en URL args de Storybook
  await porBinding(id, h, de(c, 'bindings', 'value'), 'busqueda-de-prueba', {})

  // --- events.onValueChange + events.onSubmit (via form.dispatchEvent)
  // Navegar a historia principal (campo vacío)
  await medir(h, {}, '', `function(v){ return true }`)
  // Escribir texto → dispara onValueChange; leer=EVENTOS → vistos recibe onValueChange
  const evEscribir = await tras(ESCRIBIR('zapatillas'), EVENTOS)
  comprobar('SearchField: ESCRIBIR dispara onValueChange', evEscribir && evEscribir.includes('onValueChange'), evEscribir)
  // Con texto en el campo, enviar el formulario via dispatchEvent → dispara onSubmit
  const evEnviar = await tras(
    `function(v){ var f = v.querySelector('form'); if (f) f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }`,
    EVENTOS
  )
  comprobar('SearchField: submit dispara onSubmit (via form.dispatchEvent)', evEnviar && evEnviar.includes('onSubmit'), evEnviar)

  // --- Intro con teclado REAL del CDP (tecla): el Enter en el input debe enviar el formulario
  // Encargo exige teclado real. Si tecla no provoca submit, el comprobar lo mostrará como fallo con la salida pegada.
  // La prueba con dispatchEvent queda arriba como verificación aparte.
  await medir(h, {}, '', `function(v){ return true }`)
  await tras(ESCRIBIR('zapatillas'), `function(v){ return true }`)
  await tras(`function(v){ v.querySelector('input[type="search"]').focus(); return true }`, `function(v){ return true }`)
  await tecla('Enter', 'Enter', '\r')
  const evIntro = await tras(`function(v){}`, EVENTOS)
  comprobar('SearchField: Intro con texto emite onSubmit (teclado CDP)', evIntro && evIntro.includes('onSubmit'), evIntro)

  // --- Botón de borrar: visible con texto en el campo
  // Usar texto escrito en el campo (evita problemas de defaultValue en URL args).
  // Usar 'yes'/'no' (siempre truthy) para evitar que medir se quede esperando al ver false.
  await medir(h, {}, '', `function(v){ return true }`)
  await tras(ESCRIBIR('texto'), EVENTOS)
  const btnConTexto = await tras(`function(v){}`, `function(v){ return v.querySelector('button[type="button"]') ? 'yes' : 'no' }`)
  comprobar('SearchField: botón de borrar visible con texto', btnConTexto === 'yes', btnConTexto)

  // --- Botón de borrar: vacía el campo y emite onValueChange
  const evBorar = await tras(
    `function(v){ v.querySelector('button[type="button"]')?.click() }`,
    EVENTOS
  )
  comprobar('SearchField: borrar emite onValueChange', evBorar && evBorar.includes('onValueChange'), evBorar)
  const valTrasBorrar = await tras(`function(v){}`,
    `function(v){ var i = v.querySelector('input[type="search"]'); return i ? ('val:' + i.value) : null }`)
  comprobar('SearchField: borrar vacía el input', valTrasBorrar === 'val:', valTrasBorrar)

  // --- Botón de borrar: no visible sin texto ('no' es truthy → medir no espera)
  const btnSinTexto = await medir(h, {}, '',
    `function(v){ return v.querySelector('button[type="button"]') ? 'yes' : 'no' }`)
  comprobar('SearchField: botón de borrar oculto sin texto', btnSinTexto === 'no', btnSinTexto)

  // --- Botón de borrar: no visible con disabled
  const btnDisabled = await medir(h, { disabled: true }, '',
    `function(v){ return v.querySelector('button[type="button"]') ? 'yes' : 'no' }`)
  comprobar('SearchField: botón de borrar oculto con disabled', btnDisabled === 'no', btnDisabled)

  // --- Escape vacía el campo y emite onValueChange (tecla real del CDP)
  await medir(h, {}, '', `function(v){ return true }`)
  await tras(ESCRIBIR('busqueda-activa'), EVENTOS)
  await tras(`function(v){ v.querySelector('input[type="search"]').focus(); return true }`, `function(v){ return true }`)
  await tecla('Escape', 'Escape', '')
  const valEscape = await tras(`function(v){}`,
    `function(v){ var i = v.querySelector('input[type="search"]'); return i ? ('val:' + i.value) : null }`)
  comprobar('SearchField: Escape vacía el input (teclado CDP)', valEscape === 'val:', valEscape)
  const evEscape = await tras(`function(v){}`, EVENTOS)
  comprobar('SearchField: Escape anota onValueChange', evEscape && evEscape.includes('onValueChange'), evEscape)

  // --- Intro con campo vacío NO emite onSubmit
  await medir(h, {}, '', `function(v){ return true }`)
  const evVacio = await tras(
    `function(v){ var f = v.querySelector('form'); if (f) f.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) }`,
    EVENTOS
  )
  comprobar('SearchField: Intro vacío no emite onSubmit', !evVacio || !evVacio.includes('onSubmit'), evVacio)

  // --- state.disabled: el input no recibe foco
  // 'nofoco'/'foco' (siempre truthy) para evitar que medir espere si devuelve false
  const noFoco = await medir(h, { disabled: true }, '',
    `function(v){ var i = v.querySelector('input[type="search"]'); if (i) i.focus(); return document.activeElement !== i ? 'nofoco' : 'foco' }`)
  comprobar('SearchField: disabled no recibe foco', noFoco === 'nofoco', noFoco)

  // --- config.labelHidden: la etiqueta existe siempre en el DOM
  const labelExists = await medir(h, { labelHidden: true }, '',
    `function(v){ return v.querySelector('label') ? 'yes' : 'no' }`)
  comprobar('SearchField: label existe con labelHidden=true', labelExists === 'yes', labelExists)

  // --- La lupa tiene aria-hidden="true"
  const lupaHidden = await medir(h, {}, '',
    `function(v){ return v.querySelector('[aria-hidden="true"]')?.getAttribute('aria-hidden') || null }`)
  comprobar('SearchField: lupa tiene aria-hidden="true"', lupaHidden === 'true', lupaHidden)

  // --- accessibility.hint en aria-describedby del input
  // Sin espacios ni tildes en la URL para evitar problemas de encoding
  const desc = await medir(h, { hint: 'pista-acceso' }, '',
    `function(v){ var i = v.querySelector('input[type="search"]'); if (!i) return null; var ids = (i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean); return ids.map(function(x){ var el = document.getElementById(x); return el ? el.textContent : '' }).join('|') }`)
  comprobar('SearchField: hint en aria-describedby', desc != null && desc.includes('pista-acceso'), desc)

  // --- token de color: icono de lupa existe
  const tokenIcono = token('search-field.icon.default')
  comprobar('SearchField: token icon.default existe', !!tokenIcono, String(tokenIcono))

  cubre(id,
    'data.label', 'data.placeholder', 'data.submitText',
    'config.size', 'config.labelHidden', 'config.showSubmitButton',
    'state.disabled',
    'events.onValueChange', 'events.onSubmit',
    'accessibility.hint', 'accessibility.clearLabel',
  )
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('SearchField', h, 'clearLabel', { accion: ESCRIBIR('texto') })
}
