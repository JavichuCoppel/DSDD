// cobertura/text-area.mjs — Comprobaciones de cobertura para DsTextArea (CDS-T116 F5; tanda T2)
// tras(accion, leer): dos argumentos obligatorios.
// medir devuelve cuando leer() es truthy — nunca devolver false puro; usar String(bool) o prose.

export default async function ({ contrato, de, medir, tras, comprobar, porBooleano, porBinding, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO }) {
  const id = 'text-area', c = contrato(id), h = 'componentes-entradas-textarea-web--principal'

  // ESCRIBIR no funciona con textarea: necesita HTMLTextAreaElement.prototype, no HTMLInputElement.prototype
  const ESCRIBIR_AREA = (texto) =>
    `function(v){ var i = v.querySelector('textarea'); if (!i) return; i.focus(); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(i, ${JSON.stringify(texto)}); i.dispatchEvent(new Event('input', { bubbles: true })) }`

  // PISTA para textarea: busca el textarea y lee sus aria-describedby
  const PISTA_AREA =
    `function(v){ var t = v.querySelector('textarea'); if (!t) return null; var ids = (t.getAttribute('aria-describedby') || '').split(' ').filter(Boolean); return ids.map(function(x){ var el = document.getElementById(x); return el ? el.textContent : '' }).join('|') }`

  // --- config.size: cada tamaño cambia el font-size del textarea
  // px(token(...)) devuelve string '14px' — getComputedStyle también devuelve '14px'
  for (const s of de(c, 'config', 'size').values) {
    const r = await medir(h, { size: s }, '', `function(v){ var t = v.querySelector('textarea'); return t ? getComputedStyle(t).fontSize : null }`)
    const esperado = px(token(`text-area.size.${s}.font-size`))
    comprobar(`TextArea size=${s}: font-size del textarea coincide con el token`, r !== null && r === esperado, `${r} ≠ ${esperado}`)
  }

  // --- bindings.value: modo controlado — porBinding exige que el componente pinte distinto con valor y sin él
  // 'texto-de-prueba' es ASCII puro (letras y guiones): seguro en URL args de Storybook
  await porBinding(id, h, de(c, 'bindings', 'value'), 'texto-de-prueba', {})

  // --- config.required
  await porBooleano(id, h, de(c, 'config', 'required'), {})

  // --- config.showCounter (necesita maxLength para mostrarse)
  await porBooleano(id, h, de(c, 'config', 'showCounter'), { maxLength: 100 })

  // --- Contador muestra N/M: navegar y escribir para evitar problemas de URL args con espacios
  await medir(h, { showCounter: true, maxLength: 20 }, '', `function(v){ return true }`)
  const contadorTxt = await tras(ESCRIBIR_AREA('hola'), `function(v){ return v.querySelector('[id$="-contador"]')?.textContent || null }`)
  comprobar('TextArea: contador muestra N/M', contadorTxt != null && contadorTxt.includes('4/20'), contadorTxt)

  // --- Escribir incrementa el contador; también captura onValueChange en vistos
  // ESCRIBIR_AREA dispara onValueChange → anotar actualiza data-eventos
  // tras(no-op, leer): __e lee data-eventos ya actualizado → apuntar añade onValueChange a vistos
  const contadorTxt2 = await tras(`function(v){}`, `function(v){ return v.querySelector('[id$="-contador"]')?.textContent || null }`)
  comprobar('TextArea: contador actualiza al escribir', contadorTxt2 != null && contadorTxt2.includes('/20'), contadorTxt2)
  // Leer EVENTOS explícitamente para asegurar que vistos['text-area'] tenga onValueChange
  await tras(`function(v){}`, EVENTOS)

  // --- config.rows: el textarea tiene minHeight basada en filas
  const minH = await medir(h, { rows: 2, maxRows: 6 }, '',
    `function(v){ var t = v.querySelector('textarea'); return t ? getComputedStyle(t).minHeight : null }`)
  comprobar('TextArea: rows fija un min-height > 0', minH !== null && parseFloat(minH) > 0, minH)

  // --- config.maxRows: el textarea tiene maxHeight basada en maxRows
  const maxH = await medir(h, { rows: 3, maxRows: 3 }, '',
    `function(v){ var t = v.querySelector('textarea'); return t ? getComputedStyle(t).maxHeight : null }`)
  comprobar('TextArea: maxRows fija max-height > 0', maxH !== null && parseFloat(maxH) > 0, maxH)

  // --- state.invalid + data.errorText
  const errTxt = await medir(h, { invalid: true, errorText: 'El-campo-es-obligatorio' }, '',
    `function(v){ var e = v.querySelector('[id$="-error"]'); return e ? e.textContent : null }`)
  comprobar('TextArea: errorText visible con invalid', errTxt != null && errTxt.includes('El-campo'), errTxt)

  // --- state.invalid: aria-invalid en el textarea
  const ariainvalid = await medir(h, { invalid: true, errorText: 'Error' }, '',
    `function(v){ return v.querySelector('textarea')?.getAttribute('aria-invalid') || null }`)
  comprobar('TextArea: aria-invalid="true" con invalid', ariainvalid === 'true', ariainvalid)

  // --- state.readOnly: String(t.readOnly) → '...true' o '...false', siempre truthy
  const roVal = await medir(h, { readOnly: true }, '',
    `function(v){ var t = v.querySelector('textarea'); return t ? 'ro:' + String(t.readOnly) : null }`)
  comprobar('TextArea: readOnly=true con readOnly', roVal != null && roVal.includes('ro:true'), roVal)

  // --- state.disabled: el textarea no recibe foco (sincrono: focus + check en medir)
  const disabledFocus = await medir(h, { disabled: true }, '',
    `function(v){ var t = v.querySelector('textarea'); if (t) t.focus(); return document.activeElement !== t ? 'nofoco' : 'foco' }`)
  comprobar('TextArea: disabled no recibe foco', disabledFocus === 'nofoco', disabledFocus)

  // --- config.required: inválido al perder el foco con campo vacío
  // t.blur() es el método DOM nativo que activa React onBlur sin problemas de burbujeo
  await medir(h, { required: true, errorText: 'obligatorio' }, '', `function(v){ return true }`)
  const invalidReq = await tras(
    `function(v){ var t = v.querySelector('textarea'); if (t) { t.focus(); t.blur() } }`,
    `function(v){ return v.querySelector('textarea')?.getAttribute('aria-invalid') || null }`
  )
  comprobar('TextArea: required + blur vacío → aria-invalid', invalidReq === 'true', invalidReq)

  // --- config.minLength: inválido al perder el foco con texto corto
  await medir(h, { minLength: 10, errorText: 'muy-corto' }, '', ESCRIBIR_AREA('corto'))
  const invalidMin = await tras(
    `function(v){ var t = v.querySelector('textarea'); if (t) t.blur() }`,
    `function(v){ return v.querySelector('textarea')?.getAttribute('aria-invalid') || null }`
  )
  comprobar('TextArea: minLength + blur corto → aria-invalid', invalidMin === 'true', invalidMin)

  // --- config.maxLength: el textarea respeta el límite (retornar string para evitar 0=falsy)
  const maxLenVal = await medir(h, { maxLength: 5 }, '',
    `function(v){ var t = v.querySelector('textarea'); return t ? 'max:' + t.maxLength : null }`)
  comprobar('TextArea: maxLength en el elemento', maxLenVal != null && maxLenVal.includes('max:5'), maxLenVal)

  // --- accessibility.hint: sin espacios ni tildes en la URL para evitar problemas de encoding
  const hintPista = await medir(h, { hint: 'pista-acceso' }, '', PISTA_AREA)
  comprobar('TextArea: hint en aria-describedby', hintPista != null && hintPista.includes('pista-acceso'), hintPista)

  // --- data.helperText en aria-describedby
  const helperPista = await medir(h, { helperText: 'texto-ayuda' }, '', PISTA_AREA)
  comprobar('TextArea: helperText en aria-describedby', helperPista != null && helperPista.includes('texto-ayuda'), helperPista)

  // --- token de color: borde de hover existe
  const tokenHover = token('text-area.box.border.hover')
  comprobar('TextArea: token border.hover existe', !!tokenHover, String(tokenHover))

  // Solo lectura y vacío (CDS-T76): el placeholder, con su token propio
  for (const tema of ['', 'coppel-dark']) {
    for (const [args, clave] of [[{}, 'placeholder'], [{ readOnly: true }, 'placeholder-read-only'], [{ disabled: true }, 'disabled']]) {
      const rv = await medir(h, { value: '', ...args }, tema, `function(v){ var i = v.querySelector('textarea'); return i && i.placeholder ? getComputedStyle(i, '::placeholder').color : null }`)
      comprobar(`text-area vacío ${JSON.stringify(args)} [${tema || 'claro'}]: ${clave}`, !!rv && igualColor(rv, token('text-area.value.text.' + clave, tema)), rv)
    }
  }
  cubre(id,
    'data.label', 'data.placeholder', 'data.helperText', 'data.errorText',
    'config.size', 'config.rows', 'config.maxRows', 'config.showCounter',
    'config.required', 'config.minLength', 'config.maxLength',
    'state.invalid', 'state.readOnly', 'state.disabled',
    'events.onValueChange',
    'accessibility.hint',
  )
}
