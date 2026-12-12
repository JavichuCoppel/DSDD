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
// Los estilos de texto del paquete (JSON resuelto, con su tamaño en móvil): el tamaño que pinta cada componente se compara con ellos
const PLANO = JSON.parse(fs.readFileSync(path.join(RAIZ, 'generado', 'tokens', 'json', 'coppel-light.json'), 'utf8'))
const letra = (id) => {
  const t = PLANO[id]
  if (!t || t.tipo !== 'typography' || t.valor.fontSize.unit !== 'px') throw new Error(`letra(${id}): no es un estilo de texto en px`)
  return { escritorio: t.valor.fontSize.value + 'px', movil: (t.movil || t.valor.fontSize).value + 'px' }
}
const contrato = (id) => JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`), 'utf8'))
const de = (c, s, n) => c[s].find((x) => x.name === n)
const { CONMUTABLES } = await import(path.join(RAIZ, 'generado', 'componentes', 'recetas.mjs'))
// La población: los componentes vivos, que son los que tienen historias en src/vivos/ (como VIVOS en generar.mjs). Cada uno trae sus
// comprobaciones en scripts/cobertura/<id>.mjs; uno sin ellas hace fallar la cobertura (tanda T0: antes la lista iba escrita aquí)
const VIVOS = fs.readdirSync(path.join(AQUI, '..', 'src', 'vivos')).filter((f) => f.endsWith('.jsx') && f !== 'comun.jsx').map((f) => f.slice(0, -4)).sort()

// Un color de token (#RRGGBB o rgba(…)) y uno computado (rgb/rgba) son el mismo si coinciden canal a canal
const canales = (s) => { if (typeof s !== 'string') return [NaN, NaN, NaN, NaN]; if (s === 'transparent') return [0, 0, 0, 0]; if (/^#/.test(s)) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1); const m = (s.match(/[\d.]+/g) || []).map(Number); return m.length === 3 ? m.concat(1) : m }
const igualColor = (a, b) => { const x = canales(a), y = canales(b); return (x[3] === 0 && y[3] === 0) || x.every((v, i) => Math.abs(v - y[i]) <= (i === 3 ? 0.01 : 1)) }
const px = (v) => `${v}px`

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) })
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok))
const base = 'http://127.0.0.1:' + srv.address().port
const cdp = await lanzarChrome(), pg = await abrirPagina(cdp, base + '/iframe.html', 900, 700) // 900 = ANCHO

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
// Una comprobación compara: su resultado es true o false. Un valor que solo es «verdadero» (un color, un texto) es una lectura que
// existe, no una comparación, y aprobaría cualquier valor: se cuenta como fallo (12/12/2026, el color del enlace del Text)
const comprobar = (que, ok, detalle = '') => {
  cuenta.total++
  if (ok === true) cuenta.ok++
  else fallos.push(`${que}${ok && typeof ok !== 'boolean' ? ' · NO COMPARA: devuelve ' + JSON.stringify(ok).slice(0, 60) + ' en vez de true o false' : detalle ? ' · ' + detalle : ''}`)
}
// Lo genérico (tanda T1): por cada valor de un enum, en cada tema, pinta la historia con ese valor, lee y compara con lo que dicen los
// tokens. `esperado(valor, tema)` devuelve { clave: valor }; un color (#…, rgb…, transparent) se compara canal a canal, lo demás tal cual
const esColor = (x) => typeof x === 'string' && /^(#|rgb|transparent)/.test(x)
async function porValor(nombre, historia, campo, { temas = [''], args = {}, leer, esperado }) {
  for (const tema of temas) for (const v of campo.values) {
    const r = await medir(historia, { ...args, [campo.name]: v }, tema, leer), e = esperado(v, tema)
    for (const [k, x] of Object.entries(e)) {
      const ok = !!r && (esColor(x) ? igualColor(r[k], x) : String(r[k]) === String(x))
      comprobar(`${nombre} ${campo.name}=${v}${tema ? ' [' + tema + ']' : ''}: ${k}`, ok, r ? `${r[k]} ≠ ${x}` : 'no se pintó')
    }
  }
}
// Lo que la parte 2 pinta y comprueba, campo a campo. Al final, cada config, estado y evento del contrato tiene que estar aquí: un campo
// nuevo en el contrato sin su comprobación en Chrome hace fallar la cobertura (el plan pide «config, valores, estados y eventos»)
const enChrome = new Set(), cubre = (id, ...campos) => campos.forEach((x) => enChrome.add(id + ':' + x))

// --- 1. Informe estático: contrato ↔ props de los tipos
const SECCIONES = ['config', 'data', 'state', 'events', 'bindings']
const dts = fs.readFileSync(path.join(RAIZ, 'generado', 'componentes', 'index.d.ts'), 'utf8')
const informe = []
for (const id of VIVOS) {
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

// --- 2. En Chrome: las comprobaciones de cada componente vivo, de su fichero
// Ancho de la ventana: la cobertura corre a 900 px (escritorio); para medir el móvil, `ventana(MOVIL)` y después `ventana()`
const ANCHO = 900, MOVIL = 390
const ventana = (w = ANCHO) => pg.cambiarAncho(w)
// «Reducir movimiento»: `movimiento('reduce')` y después `movimiento()`; el tema del sistema se queda en claro
const movimiento = (valor = 'no-preference') => pg.esquema('light', valor)
const utiles = { contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES, porValor, letra, ventana, MOVIL, movimiento }
for (const id of VIVOS) {
  const f = path.join(AQUI, 'cobertura', `${id}.mjs`)
  if (!fs.existsSync(f)) { comprobar(`${id}: tiene sus comprobaciones en Chrome (scripts/cobertura/${id}.mjs)`, false); continue }
  await (await import(f)).default(utiles)
}

// Completitud: cada config, estado y evento del contrato se pinta y se comprueba arriba
for (const id of VIVOS) {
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
