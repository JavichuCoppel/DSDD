// Cobertura de los componentes VIVOS (CDS-T116 F5): ¿el componente React hace lo que dicen su contrato y sus tokens? Dos partes:
//   1. Informe estático, en los dos sentidos: cada config, dato, estado, evento, binding y propiedad de accesibilidad del contrato tiene
//      su prop en los tipos del paquete (generado/componentes/index.d.ts, cada prop dice de qué campo sale), y cada prop sale de un
//      campo que existe o dice «Solo en web». Los valores de cada enum, iguales a los del contrato.
//   2. En Chrome: abre cada historia con cada valor del contrato y lee el estilo computado y los atributos.
//   - cada variante y cada tamaño del contrato, en Coppel Light y Coppel Dark: fondo, texto o icono, borde y medidas = sus tokens;
//   - cada estado: el atributo (disabled, aria-busy, aria-pressed, aria-invalid, required, readonly) y su efecto en los colores;
//   - el nombre accesible y las relaciones (label for, aria-describedby hacia un elemento que existe), y accessibility.hint;
//   - cada evento del contrato, pulsando o escribiendo de verdad (las historias los anotan en data-eventos), y la validación del
//     TextField al salir del campo (required, minLength y pattern);
//   - cada config que no es variante ni tamaño: los tipos del TextField (nativo, teclado, moneda y contraseña), clearable,
//     showCounter con maxLength, autocomplete y toggleable;
//   - y al final, que cada config, estado y evento del contrato tiene su comprobación aquí: un campo nuevo sin ella hace fallar.
//   Lo que NO mira en Chrome: los datos (iconos, prefijo, sufijo, placeholder, loadingText); solo que tengan su prop (parte 1).
// Uso: node scripts/cobertura-vivos.mjs [<carpeta del build>]   (sin argumento, storybook-static/). Sale con 1 si algo no cuadra.
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { lanzarChrome, abrirPagina } from '../../herramientas/cdp.mjs'

const AQUI = path.dirname(fileURLToPath(import.meta.url)), RAIZ = path.join(AQUI, '..', '..')
const dir = path.resolve(process.argv[2] || path.join(AQUI, '..', 'storybook-static'))
const datos = JSON.parse(fs.readFileSync(path.join(AQUI, '..', 'generado', 'tokens.json'), 'utf8'))
const token = (n, tema) => { const t = tema && datos.temas[tema] ? datos.temas[tema].tokens[n] : undefined; return t !== undefined ? t : datos.tokens[n] }
const contrato = (id) => JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`), 'utf8'))
const de = (c, s, n) => c[s].find((x) => x.name === n)
const { CONMUTABLES } = await import(path.join(RAIZ, 'generado', 'componentes', 'recetas.mjs'))

// Un color de token (#RRGGBB o rgba(…)) y uno computado (rgb/rgba) son el mismo si coinciden canal a canal
const canales = (s) => { if (typeof s !== 'string') return [NaN, NaN, NaN, NaN]; if (s === 'transparent') return [0, 0, 0, 0]; if (/^#/.test(s)) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1); const m = (s.match(/[\d.]+/g) || []).map(Number); return m.length === 3 ? m.concat(1) : m }
const igualColor = (a, b) => { const x = canales(a), y = canales(b); return (x[3] === 0 && y[3] === 0) || x.every((v, i) => Math.abs(v - y[i]) <= (i === 3 ? 0.01 : 1)) }
const px = (v) => `${v}px`

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) })
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok))
const base = 'http://127.0.0.1:' + srv.address().port
const cdp = await lanzarChrome(), pg = await abrirPagina(cdp, base + '/iframe.html', 900, 700)

// Abre la historia Principal con esos args y ese tema, y devuelve lo que `leer` saque del primer control vivo
const arg = (v) => (v === true ? '!true' : v === false ? '!false' : String(v))
async function medir(historia, args, tema, leer) {
  const url = `${base}/iframe.html?id=${historia}&viewMode=story&args=${Object.entries(args).map(([k, v]) => `${k}:${arg(v)}`).join(';')}${tema ? '&globals=tema:' + tema : ''}`
  await pg.ev('location.href = ' + JSON.stringify(url) + '; true').catch(() => {})
  for (let i = 0; i < 60; i++) {
    await new Promise((ok) => setTimeout(ok, 120))
    const r = await pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); if (!v || decodeURIComponent(location.href).indexOf(${JSON.stringify(historia)}) < 0) return null; return (${leer})(v) })()`).catch(() => null)
    if (r) return r
  }
  return null
}
// Hace algo en la historia ya abierta (pulsar, escribir) y lee el resultado cuando React ha vuelto a pintar
async function tras(accion, leer) {
  await pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); (${accion})(v); return true })()`)
  await new Promise((ok) => setTimeout(ok, 300))
  return pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); return (${leer})(v) })()`)
}
const EVENTOS = `function(v){ return v.dataset.eventos || '' }`
const PISTA = `function(v){ var b = v.querySelector('button, input'), d = (b.getAttribute('aria-describedby') || '').split(' ').map(function(x){ return document.getElementById(x) }).filter(Boolean); return d.map(function(x){ return x.textContent }).join('|') }`
const ESCRIBIR = (texto) => `function(v){ var i = v.querySelector('input'); i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, ${JSON.stringify(texto)}); i.dispatchEvent(new Event('input', { bubbles: true })) }`
const ESTILO = `function(el){ var s = getComputedStyle(el); return { bg: s.backgroundColor, color: s.color, borde: s.borderTopColor, alto: s.height, minAlto: s.minHeight, ancho: s.width, relleno: s.paddingLeft, letra: s.fontSize } }`

const fallos = [], cuenta = { ok: 0, total: 0 }
const comprobar = (que, ok, detalle = '') => { cuenta.total++; if (ok) cuenta.ok++; else fallos.push(`${que}${detalle ? ' · ' + detalle : ''}`) }
// Lo que la parte 2 pinta y comprueba, campo a campo. Al final, cada config, estado y evento del contrato tiene que estar aquí: un campo
// nuevo en el contrato sin su comprobación en Chrome hace fallar la cobertura (el plan pide «config, valores, estados y eventos»)
const enChrome = new Set(), cubre = (id, ...campos) => campos.forEach((x) => enChrome.add(id + ':' + x))

// --- 1. Informe estático: contrato ↔ props de los tipos
const SECCIONES = ['config', 'data', 'state', 'events', 'bindings']
const dts = fs.readFileSync(path.join(RAIZ, 'generado', 'componentes', 'index.d.ts'), 'utf8')
const informe = []
for (const id of ['button', 'icon-button', 'text-field']) {
  const c = contrato(id), nombre = 'Ds' + id.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('') + 'Props'
  const bloque = (dts.match(new RegExp(`export interface ${nombre}[^{]*\\{([\\s\\S]*?)\\n\\}`)) || [])[1]
  if (!bloque) { comprobar(`${id}: tipos ${nombre} en index.d.ts`, false); continue }
  const props = bloque.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const m = l.match(/^(?:\/\*\*(.*?)\*\/)?\s*('?[\w-]+'?)\??:\s*(.*)$/)
    return m ? { comentario: (m[1] || '').trim(), prop: m[2].replace(/'/g, ''), tipo: m[3] } : { comentario: '', prop: l, tipo: '' }
  })
  const existe = (s, n) => (s === 'accessibility' ? (c.accessibility.properties || []) : (c[s] || [])).some((x) => x.name === n)
  const citados = new Set()
  for (const p of props) {
    const refs = [...p.comentario.matchAll(/\b(config|data|state|events|bindings|accessibility)\.([A-Za-z]+)/g)].map((m) => [m[1], m[2]])
    refs.forEach(([s, n]) => citados.add(s + '.' + n))
    const propia = /^(Solo en web|componentId)\b/.test(p.comentario)
    comprobar(`${id}: la prop ${p.prop} dice de qué campo del contrato sale (o «Solo en web»)`, refs.length > 0 || propia, p.comentario || 'sin comentario')
    for (const [s, n] of refs) comprobar(`${id}: la prop ${p.prop} cita ${s}.${n}, y el contrato lo tiene`, existe(s, n))
    // Un enum: la unión del tipo, igual a los valores del contrato
    const en = refs.find(([s]) => s === 'config')
    const campo = en && c.config.find((x) => x.name === en[1])
    if (campo && campo.type === 'enum') {
      const union = [...p.tipo.matchAll(/"([^"]+)"/g)].map((m) => m[1])
      comprobar(`${id}: los valores de ${p.prop} son los de config.${campo.name}`, union.join('|') === campo.values.join('|'), union.join(' · '))
    }
  }
  const pedidos = [...SECCIONES.flatMap((s) => (c[s] || []).map((x) => s + '.' + x.name)), ...(c.accessibility.properties || []).map((x) => 'accessibility.' + x.name)]
  const faltan = pedidos.filter((x) => !citados.has(x))
  faltan.forEach((x) => comprobar(`${id}: el contrato pide ${x} y el componente no tiene prop para él`, false))
  informe.push(`${id}: ${pedidos.length - faltan.length} de ${pedidos.length} campos del contrato con prop · ${props.filter((p) => /^Solo en web/.test(p.comentario)).length} props solo de web`)
}

// --- Button
{
  const c = contrato('button'), h = 'componentes-acciones-button-web--principal', variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const leer = `function(v){ var b = v.querySelector('button'); return Object.assign((${ESTILO})(b), { disabled: b.disabled, busy: b.getAttribute('aria-busy'), cargando: b.hasAttribute('data-loading') }) }`
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const g = variant.tokenGroups[v], r = await medir(h, { variant: v }, tema, leer), t = tema || 'claro'
    comprobar(`Button ${v} [${t}] fondo`, r && igualColor(r.bg, token(`${g}.bg.default`, tema)), r && `${r.bg} ≠ ${token(`${g}.bg.default`, tema)}`)
    comprobar(`Button ${v} [${t}] texto`, r && igualColor(r.color, token(`${g}.text.default`, tema)), r && `${r.color} ≠ ${token(`${g}.text.default`, tema)}`)
    comprobar(`Button ${v} [${t}] borde`, r && igualColor(r.borde, token(`${g}.border.default`, tema)), r && `${r.borde} ≠ ${token(`${g}.border.default`, tema)}`)
  }
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `button.size.${s}`
    comprobar(`Button ${s} alto mínimo`, r && r.minAlto === px(token(`${p}.height`)), r && `${r.minAlto} ≠ ${token(`${p}.height`)}`)
    comprobar(`Button ${s} relleno`, r && r.relleno === px(token(`${p}.padding-horizontal`)), r && r.relleno)
    comprobar(`Button ${s} letra`, r && r.letra === px(token(`${p}.font-size`)), r && r.letra)
  }
  const g = variant.tokenGroups[variant.default]
  const cargando = await medir(h, { loading: true }, '', leer)
  comprobar('Button loading: aria-busy, deshabilitado y data-loading', cargando && cargando.busy === 'true' && cargando.disabled && cargando.cargando)
  comprobar('Button loading: colores de reposo', cargando && igualColor(cargando.bg, token(`${g}.bg.default`)), cargando && cargando.bg)
  const apagado = await medir(h, { disabled: true }, '', leer)
  comprobar('Button disabled: deshabilitado y sus colores', apagado && apagado.disabled && igualColor(apagado.bg, token(`${g}.bg.disabled`)), apagado && apagado.bg)
  await medir(h, {}, '', leer)
  const pulsado = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  cubre('button', 'config.variant', 'config.size', 'state.loading', 'state.disabled', 'events.onPress')
  comprobar('Button: events.onPress al pulsar', pulsado === 'onPress', pulsado)
  await medir(h, { disabled: true }, '', leer)
  const sinEvento = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  comprobar('Button disabled: no emite onPress', sinEvento === '', sinEvento)
  await medir(h, { hint: 'pista-de-prueba' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('Button: accessibility.hint por aria-describedby', pista === 'pista-de-prueba', pista)
}

// --- IconButton
{
  const c = contrato('icon-button'), h = 'componentes-acciones-iconbutton-web--principal', variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const leer = `function(v){ var b = v.querySelector('button'); return Object.assign((${ESTILO})(b), { nombre: b.getAttribute('aria-label'), pulsado: b.getAttribute('aria-pressed'), disabled: b.disabled, busy: b.getAttribute('aria-busy') }) }`
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const g = variant.tokenGroups[v], r = await medir(h, { variant: v }, tema, leer), t = tema || 'claro'
    comprobar(`IconButton ${v} [${t}] fondo`, r && igualColor(r.bg, token(`${g}.bg.default`, tema)), r && `${r.bg} ≠ ${token(`${g}.bg.default`, tema)}`)
    comprobar(`IconButton ${v} [${t}] icono`, r && igualColor(r.color, token(`${g}.icon.default`, tema)), r && `${r.color} ≠ ${token(`${g}.icon.default`, tema)}`)
  }
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), lado = px(token(`icon-button.size.${s}.height`))
    comprobar(`IconButton ${s} círculo`, r && r.alto === lado && r.ancho === lado, r && `${r.ancho}×${r.alto} ≠ ${lado}`)
  }
  const r = await medir(h, {}, '', leer)
  comprobar('IconButton: aria-label = data.label', r && r.nombre === 'Cerrar', r && String(r.nombre))
  // toggleable: solo en las variantes que el contrato permite; en las demás no hay aria-pressed
  comprobar('IconButton conmutables = «Solo en …» del contrato', de(c, 'config', 'toggleable').description.includes(`Solo en ${CONMUTABLES.join(' y ')}`), CONMUTABLES.join(', '))
  for (const v of variant.values) {
    const x = await medir(h, { variant: v, toggleable: true, selected: true }, '', leer), g = variant.tokenGroups[v]
    if (CONMUTABLES.includes(v)) comprobar(`IconButton ${v} activado: aria-pressed y sus colores`, x && x.pulsado === 'true' && igualColor(x.bg, token(`${g}.selected.bg.default`)), x && `${x.pulsado} ${x.bg}`)
    else comprobar(`IconButton ${v}: toggleable no hace nada`, x && x.pulsado === null, x && String(x.pulsado))
  }
  const cargando = await medir(h, { loading: true }, '', leer)
  comprobar('IconButton loading: aria-busy y deshabilitado', cargando && cargando.busy === 'true' && cargando.disabled)
  const apagado = await medir(h, { disabled: true, variant: 'primary' }, '', leer)
  const gp = variant.tokenGroups.primary
  comprobar('IconButton disabled: deshabilitado y sus colores', apagado && apagado.disabled && igualColor(apagado.bg, token(`${gp}.bg.disabled`)), apagado && `${apagado.disabled} ${apagado.bg}`)
  const sinEvento = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  comprobar('IconButton disabled: no emite onPress', sinEvento === '', sinEvento)
  await medir(h, { variant: CONMUTABLES[0], toggleable: true }, '', leer)
  const conmuta = await tras(`function(v){ v.querySelector('button').click() }`, `function(v){ return v.dataset.eventos + ' ' + v.querySelector('button').getAttribute('aria-pressed') }`)
  comprobar('IconButton toggleable: events.onPress y events.onSelectedChange(true) al pulsar, y aria-pressed pasa a true', conmuta === 'onPress,onSelectedChange:true true', conmuta)
  await medir(h, { hint: 'pista-de-prueba' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('IconButton: accessibility.hint por aria-describedby', pista === 'pista-de-prueba', pista)
  cubre('icon-button', 'config.variant', 'config.size', 'config.toggleable', 'state.loading', 'state.disabled', 'events.onPress', 'events.onSelectedChange')
}

// --- TextField
{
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
  cubre('text-field', 'config.type', 'config.size', 'config.clearable', 'config.showCounter', 'config.required', 'config.minLength', 'config.maxLength',
    'config.pattern', 'config.autocomplete', 'state.invalid', 'state.readOnly', 'state.disabled', 'events.onValueChange')
}

// Completitud: cada config, estado y evento del contrato se pinta y se comprueba arriba
for (const id of ['button', 'icon-button', 'text-field']) {
  const c = contrato(id)
  for (const s of ['config', 'state', 'events']) for (const x of c[s] || []) {
    comprobar(`${id}: ${s}.${x.name} se comprueba en Chrome`, enChrome.has(`${id}:${s}.${x.name}`))
  }
}

cdp.cerrar(); srv.close()
informe.forEach((l) => console.log('  ' + l))
console.log(`cobertura de los componentes vivos (contrato ↔ props, y contrato y tokens contra el componente pintado): ${cuenta.ok} de ${cuenta.total}`)
fallos.forEach((f) => console.log('  ✗ ' + f))
process.exit(fallos.length ? 1 : 0)
