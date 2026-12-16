// Comprobaciones en Chrome del componente vivo «text-field» (CDS-T116 F5; fichero propio desde la tanda T0). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES, porBooleano, porBinding, porAccesible }) {
  const c = contrato('text-field'), h = 'componentes-entradas-textfield-web--principal', size = de(c, 'config', 'size')
  const leer = `function(v){ var i = v.querySelector('input'), caja = i.parentElement, l = v.querySelector('label'), d = (i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    return { caja: (${ESTILO})(caja), letra: getComputedStyle(i).fontSize, para: l && l.getAttribute('for') === i.id, invalido: i.getAttribute('aria-invalid'), requerido: i.required,
      lectura: i.readOnly, apagado: i.disabled, describe: d.length && d.every(function(x){ return !!document.getElementById(x) }), describeError: d.some(function(x){ var e = document.getElementById(x); return e && e.getAttribute('data-part') === 'error-text' }) } }`
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `text-field.size.${s}`
    comprobar(`TextField ${s} alto mínimo de la caja`, r && r.caja.minAlto === px(token(`${p}.height`)), r && r.caja.minAlto)
    comprobar(`TextField ${s} letra`, r && r.letra === px(token(`${p}.font-size`)), r && r.letra)
  }
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, {}, tema, leer), t = tema || 'claro'
    comprobar(`TextField [${t}] caja: fondo y borde`, r && igualColor(r.caja.bg, token('text-field.box.bg.default', tema)) && igualColor(r.caja.borde, token('text-field.box.border.default', tema)), r && `${r.caja.bg} ${r.caja.borde}`)
  }
  const r = await medir(h, {}, '', leer)
  comprobar('TextField: label for = id del input, required y aria-describedby a elementos que existen', r && r.para && r.requerido && r.describe)
  const mal = await medir(h, { invalid: true }, '', leer)
  comprobar('TextField invalid: aria-invalid, borde de error y el error descrito', mal && mal.invalido === 'true' && igualColor(mal.caja.borde, token('text-field.box.border.invalid')) && mal.describeError, mal && `${mal.invalido} ${mal.caja.borde}`)
  const lee = await medir(h, { readOnly: true, invalid: true }, '', leer)
  comprobar('TextField readOnly: readonly, sus colores y anula invalid', lee && lee.lectura && igualColor(lee.caja.bg, token('text-field.box.bg.read-only')) && lee.invalido === null, lee && `${lee.caja.bg} ${lee.invalido}`)
  const off = await medir(h, { disabled: true, invalid: true }, '', leer)
  comprobar('TextField disabled: deshabilitado, sus colores y anula invalid', off && off.apagado && igualColor(off.caja.bg, token('text-field.box.bg.disabled')) && off.invalido === null, off && `${off.caja.bg} ${off.invalido}`)
  await medir(h, {}, '', leer)
  const escrito = await tras(ESCRIBIR('ana@correo.com'), EVENTOS)
  comprobar('TextField: events.onValueChange con el valor al escribir', escrito === 'onValueChange:ana@correo.com', escrito)
  // validation: required, al salir del campo vacío → state.invalid y data.errorText anunciado
  const v = c.validation || {}
  await medir(h, { required: true }, '', leer)
  const vacio = await tras(`function(v){ var i = v.querySelector('input'); ${ESCRIBIR('').slice('function(v){ '.length, -1)}; i.blur() }`,
    `function(v){ var i = v.querySelector('input'); return i.getAttribute('aria-invalid') + ' ' + (i.getAttribute('aria-describedby') || '').split(' ').some(function(x){ var e = document.getElementById(x); return e && e.getAttribute('data-part') === 'error-text' }) }`)
  comprobar(`TextField validation: ${(v.checks || []).includes('required') ? 'required' : '?'} al salir (${v.showOn}) pone state.invalid y anuncia data.errorText`, v.showOn === 'blur' && vacio === 'true true', vacio)
  await medir(h, { hint: 'pista-de-prueba', helperText: '' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('TextField: accessibility.hint por aria-describedby', pista.split('|').includes('pista-de-prueba'), pista)

  // config.type: cada valor del contrato, con su tipo nativo y su teclado (text-field.web.md)
  const NATIVO = { text: ['text', ''], email: ['email', 'email'], tel: ['tel', 'tel'], url: ['url', 'url'], password: ['password', ''], currency: ['text', 'decimal'] }
  const leerTipo = `function(v){ var i = v.querySelector('input'); return { tipo: i.type, teclado: i.inputMode, caja: i.parentElement.textContent } }`
  for (const tv of de(c, 'config', 'type').values) {
    const x = await medir(h, { type: tv }, '', leerTipo), e = NATIVO[tv]
    comprobar(`TextField type=${tv}: input type y teclado`, e && x && x.tipo === e[0] && x.teclado === e[1], x && `${x.tipo} ${x.teclado}`)
  }
  // currency: «$» delante, y el importe se pinta con formato al salir; onValueChange recibe el importe sin formato
  await medir(h, { type: 'currency', leadingIcon: false }, '', leerTipo)
  const importe = await tras(`function(v){ ${ESCRIBIR('1234.5').slice('function(v){ '.length, -1)}; v.querySelector('input').blur() }`,
    `function(v){ var i = v.querySelector('input'); return i.value + ' ' + (v.dataset.eventos || '') + ' ' + (i.parentElement.textContent.indexOf('$') >= 0) }`)
  comprobar('TextField type=currency: «$», formato al salir y onValueChange sin formato', importe === '1,234.50 onValueChange:1234.5 true', importe)
  // password: el botón de mostrar, con accessibility.showPasswordLabel y aria-pressed
  const ojoDe = `function(v){ var i = v.querySelector('input'), b = v.querySelector('button[aria-pressed]'); return b ? i.type + ' ' + b.getAttribute('aria-pressed') + ' ' + b.getAttribute('aria-label') : 'sin botón' }`
  const ojo = await medir(h, { type: 'password', clearable: false }, '', ojoDe)
  const visto = await tras(`function(v){ var b = v.querySelector('button[aria-pressed]'); if (b) b.click() }`, ojoDe)
  comprobar('TextField type=password: accessibility.showPasswordLabel y mostrar con aria-pressed', ojo === `password false ${de(c.accessibility, 'properties', 'showPasswordLabel').default}` && visto === 'text true Ocultar contraseña', `${ojo} → ${visto}`)
  // config.clearable y accessibility.clearLabel: con texto aparece el botón, que vacía el campo y avisa con onValueChange('')
  const borrarDe = `function(v){ var b = v.querySelector('button[aria-label="${de(c.accessibility, 'properties', 'clearLabel').default}"]'); return b ? 'con botón' : 'sin botón' }`
  await medir(h, { clearable: true }, '', borrarDe)
  const conBoton = await tras(ESCRIBIR('abc'), borrarDe)
  const vaciado = await tras(`function(v){ var b = v.querySelector('button[aria-label="${de(c.accessibility, 'properties', 'clearLabel').default}"]'); if (b) b.click() }`,
    `function(v){ return v.querySelector('input').value + '|' + (v.dataset.eventos || '').split(',').pop() }`)
  await medir(h, { clearable: false }, '', borrarDe)
  const sinBoton = await tras(ESCRIBIR('abc'), borrarDe)
  comprobar('TextField config.clearable: botón con clearLabel que vacía y emite onValueChange(\'\'); sin clearable, no hay botón', conBoton === 'con botón' && vaciado === '|onValueChange:' && sinBoton === 'sin botón', `${conBoton} ${vaciado} ${sinBoton}`)
  // config.showCounter y config.maxLength: «n/máximo» bajo la caja, descrito, y el input no deja pasar del máximo
  await medir(h, { showCounter: true, maxLength: 10 }, '', leerTipo)
  const contador = await tras(ESCRIBIR('abcd'), `function(v){ var i = v.querySelector('input'), d = (i.getAttribute('aria-describedby') || '').split(' ').map(function(x){ return document.getElementById(x) }).filter(Boolean); return i.maxLength + ' ' + d.map(function(e){ return e.textContent }).filter(function(x){ return x.indexOf('/') > 0 }).join('') }`)
  comprobar('TextField config.showCounter y config.maxLength: contador descrito y maxlength', contador === '10 4/10', contador)
  // config.minLength y config.pattern (validation): al salir con un valor que no cumple, state.invalid; con uno que cumple, no
  const invalidoTras = (texto) => `function(v){ ${ESCRIBIR(texto).slice('function(v){ '.length, -1)}; v.querySelector('input').blur() }`
  const leerInvalido = `function(v){ return v.querySelector('input').getAttribute('aria-invalid') }`
  await medir(h, { minLength: 5, required: false }, '', leerInvalido)
  const corto = await tras(invalidoTras('abc'), leerInvalido)
  await medir(h, { minLength: 5, required: false }, '', leerInvalido)
  const largo = await tras(invalidoTras('abcdef'), leerInvalido)
  comprobar('TextField config.minLength: más corto pone state.invalid al salir; suficiente, no', corto === 'true' && largo !== 'true', `${corto} ${largo}`)
  await medir(h, { pattern: 'abc', required: false }, '', leerInvalido)
  const noCasa = await tras(invalidoTras('xyz'), leerInvalido)
  await medir(h, { pattern: 'abc', required: false }, '', leerInvalido)
  const casa = await tras(invalidoTras('abc'), leerInvalido)
  comprobar('TextField config.pattern: lo que no casa pone state.invalid al salir; lo que casa, no', noCasa === 'true' && casa !== 'true', `${noCasa} ${casa}`)
  // config.autocomplete: el atributo del input
  const auto = await medir(h, { autoComplete: 'email' }, '', `function(v){ return v.querySelector('input').getAttribute('autocomplete') || 'ninguno' }`)
  comprobar('TextField config.autocomplete: atributo autocomplete del input', auto === 'email', auto)
  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('text-field', h, de(c, 'config', 'clearable'), { accion: ESCRIBIR('ana@correo.com') })
  await porBooleano('text-field', h, de(c, 'config', 'showCounter'), {})
  await porBooleano('text-field', h, de(c, 'config', 'required'), {})
  // Genérico (tanda T2): el binding en modo controlado
  await porBinding('text-field', h, de(c, 'bindings', 'value'), 'ana correo')
  // Solo lectura y vacío (CDS-T76): el placeholder, con su token propio
  for (const tema of ['', 'coppel-dark']) {
    for (const [args, clave] of [[{}, 'placeholder'], [{ readOnly: true }, 'placeholder-read-only'], [{ disabled: true }, 'disabled']]) {
      const rv = await medir(h, { value: '', ...args }, tema, `function(v){ var i = v.querySelector('input'); return i && i.placeholder ? getComputedStyle(i, '::placeholder').color : null }`)
      comprobar(`text-field vacío ${JSON.stringify(args)} [${tema || 'claro'}]: ${clave}`, !!rv && igualColor(rv, token('text-field.value.text.' + clave, tema)), rv)
    }
  }
  cubre('text-field', 'config.type', 'config.size', 'config.clearable', 'config.showCounter', 'config.required', 'config.minLength', 'config.maxLength',
    'config.pattern', 'config.autocomplete', 'state.invalid', 'state.readOnly', 'state.disabled', 'events.onValueChange')
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('TextField', h, 'clearLabel', { args: { clearable: true }, accion: ESCRIBIR('texto') })
  await porAccesible('TextField', h, 'showPasswordLabel', { args: { type: 'password', clearable: false } })
}
