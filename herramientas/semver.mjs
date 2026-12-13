// ============================================================
// semver.mjs — qué versión exige un cambio de la fuente, y CHANGELOG.md (CDS-T116 F4, 09/12/2026)
//
//   node herramientas/semver.mjs                         → de la última tag a HEAD: nivel exigido y la lista
//   node herramientas/semver.mjs --desde v9.4.0 --hasta v10.0.0
//   node herramientas/semver.mjs --escribir v10.4.0      → antes de etiquetar: comprueba que v10.4.0 basta y añade su
//                                                          entrada a CHANGELOG.md (de la última tag a HEAD, commiteado)
//   node herramientas/semver.mjs --comprobar v10.4.0     → al publicar: de la tag anterior a v10.4.0, la subida basta y la
//                                                          primera entrada de CHANGELOG.md en esa tag es v10.4.0
//   node herramientas/semver.mjs --comprobar v10.5.0 --en HEAD → lo mismo ANTES de etiquetar: HEAD será v10.5.0 (la tag aún no
//                                                          existe). Lo usa la puerta de dsdd-publicar.py (F6), que la pasa una
//                                                          vez antes de la tag para no dejar una tag local que no publica
//   node herramientas/semver.mjs --control               → control positivo: casos sintéticos y la historia real
//
// Lo que miran: la API del sistema para quien lo instala (los tokens, los contratos de componente y las subrutas del paquete).
//   MAYOR  un token, un componente o una subruta del paquete que desaparece; una opción de config, un dato o un evento del
//          contrato que se quita o se renombra (renombrar es quitar uno y añadir otro); un valor de un enum de config que se
//          quita; una opción que cambia de tipo; un dato obligatorio nuevo.
//          Quitar un token es MAYOR por decisión del responsable del DSDD (09/12/2026): el plan decía «token → PATCH o MINOR», pero borrarlo
//          rompe a quien lo usa, y la v10.0.0, que quitó 48, ya se publicó como MAYOR.
//   MINOR  lo mismo, añadido (un dato nuevo, si es opcional); o el valor por defecto de una opción que cambia.
//   PATCH  el valor de un token que cambia (también solo en un tema) y cualquier otro cambio en lo que se publica
//          (fuente/, generado/, package.json, AGENTS.md).
// ============================================================
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const NIVELES = ['ninguno', 'PATCH', 'MINOR', 'MAYOR']
const PUBLICADO = ['fuente', 'generado', 'package.json', 'AGENTS.md']

function git(args, { permitirFallo = false } = {}) {
  const r = spawnSync('git', args, { cwd: RAIZ, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  if (r.status !== 0 && !permitirFallo) { console.error('✗ git ' + args.join(' ') + ': ' + (r.stderr || r.error)); process.exit(1) }
  return r.status === 0 ? r.stdout : null
}
const PREF = git(['rev-parse', '--show-prefix']).trim()   // «04 Herramientas/Fuente de verdad DSDD/» en el repo del proyecto; «» en el público

// ---------------------------------------------------------------- lectura de una foto (una ref de git)
function foto(ref) {
  // --full-tree: sin él, git lee las rutas desde esta subcarpeta y no encuentra nada (el diff y el status, en cambio, van
  // con rutas relativas a RAIZ, que es el cwd)
  const lista = git(['ls-tree', '--full-tree', '-r', '--name-only', ref, '--', PREF + 'fuente', PREF + 'package.json']).split('\n').filter(Boolean)
  const leer = (f) => JSON.parse(git(['show', `${ref}:${f}`]))
  const tokens = {}, valores = {}, contratos = {}
  for (const f of lista) {
    if (f.endsWith('.tokens.json')) {
      const tema = f.includes('/temas/') ? path.basename(f, '.tokens.json') : 'base'
      const andar = (n, p) => {
        if (!n || typeof n !== 'object') return
        if ('$value' in n) { if (tema === 'base') tokens[p] = true; valores[tema + ':' + p] = JSON.stringify(n.$value); return }
        for (const [k, v] of Object.entries(n)) if (!k.startsWith('$')) andar(v, p ? p + '.' + k : k)
      }
      andar(leer(f), '')
    } else if (f.endsWith('.contrato.json')) {
      const d = leer(f)
      contratos[d.id || path.basename(f, '.contrato.json')] = d
    }
  }
  const pj = lista.find((f) => f === PREF + 'package.json')
  const exports = pj ? Object.keys(leer(pj).exports || {}) : []
  return { tokens, valores, contratos, exports }
}

// ---------------------------------------------------------------- clasificación (pura: la prueba el control)
export function clasificar(a, b, otrosCambios = 0) {
  const c = []   // { nivel, que }
  const add = (nivel, que) => c.push({ nivel, que })
  const quitado = (x, y) => Object.keys(x).filter((k) => !(k in y)), puesto = (x, y) => quitado(y, x)
  if (!Object.keys(a.tokens).length || !Object.keys(b.tokens).length) throw new Error('una de las dos fotos no tiene tokens: sin insumo no hay clasificación')
  for (const k of quitado(a.tokens, b.tokens)) add('MAYOR', `token quitado: \`${k}\``)
  for (const k of puesto(a.tokens, b.tokens)) add('MINOR', `token nuevo: \`${k}\``)
  const cambiados = Object.keys(b.valores).filter((k) => k in a.valores && a.valores[k] !== b.valores[k])
  const temas = Object.keys(b.valores).filter((k) => !(k in a.valores) && !k.startsWith('base:')).concat(Object.keys(a.valores).filter((k) => !(k in b.valores) && !k.startsWith('base:')))
  for (const k of [...cambiados, ...temas]) add('PATCH', `valor cambiado: \`${k.replace(/^base:/, '')}\``)
  for (const id of quitado(a.contratos, b.contratos)) add('MAYOR', `componente quitado: \`${id}\``)
  for (const id of puesto(a.contratos, b.contratos)) add('MINOR', `componente nuevo: \`${id}\``)
  const porNombre = (l) => Object.fromEntries((l || []).map((x) => [x.name, x]))
  for (const id of Object.keys(b.contratos).filter((id) => id in a.contratos)) {
    const A = a.contratos[id], B = b.contratos[id]
    for (const campo of ['config', 'data', 'events']) {
      const x = porNombre(A[campo]), y = porNombre(B[campo])
      for (const n of quitado(x, y)) add('MAYOR', `${id}: ${campo} \`${n}\` quitado`)
      for (const n of puesto(x, y)) add(campo === 'data' && y[n].required ? 'MAYOR' : 'MINOR', `${id}: ${campo} \`${n}\` nuevo${campo === 'data' && y[n].required ? ' y obligatorio' : ''}`)
      for (const n of Object.keys(y).filter((n) => n in x)) {
        if (x[n].type !== y[n].type) add('MAYOR', `${id}: ${campo} \`${n}\` cambia de tipo (${x[n].type} → ${y[n].type})`)
        if (campo !== 'config') continue
        const vx = x[n].values || [], vy = y[n].values || []
        for (const v of vx.filter((v) => !vy.includes(v))) add('MAYOR', `${id}: \`${n}\` pierde el valor \`${v}\``)
        for (const v of vy.filter((v) => !vx.includes(v))) add('MINOR', `${id}: \`${n}\` gana el valor \`${v}\``)
        if (JSON.stringify(x[n].default) !== JSON.stringify(y[n].default)) add('MINOR', `${id}: \`${n}\` cambia su valor por defecto (${JSON.stringify(x[n].default)} → ${JSON.stringify(y[n].default)})`)
      }
    }
  }
  for (const e of a.exports.filter((e) => !b.exports.includes(e))) add('MAYOR', `subruta del paquete quitada: \`${e}\``)
  for (const e of b.exports.filter((e) => !a.exports.includes(e))) add('MINOR', `subruta del paquete nueva: \`${e}\``)
  if (!c.length && otrosCambios) add('PATCH', `${otrosCambios} fichero(s) publicados cambiados, sin cambios de API`)
  const nivel = c.reduce((m, x) => Math.max(m, NIVELES.indexOf(x.nivel)), 0)
  return { nivel: NIVELES[nivel], cambios: c.sort((p, q) => NIVELES.indexOf(q.nivel) - NIVELES.indexOf(p.nivel)) }
}

function comparar(desde, hasta) {
  const otros = git(['diff', '--name-only', desde, hasta, '--', ...PUBLICADO]).split('\n').filter(Boolean).length
  return clasificar(foto(desde), foto(hasta), otros)
}

// ---------------------------------------------------------------- versiones
const num = (v) => { const m = /^v(\d+)\.(\d+)\.(\d+)$/.exec(v); if (!m) throw new Error('versión no válida: ' + v); return m.slice(1).map(Number) }
function subida(de, a) {
  const [x, y] = [num(de), num(a)]
  if (y[0] !== x[0]) return y[0] > x[0] ? 'MAYOR' : null
  if (y[1] !== x[1]) return y[1] > x[1] ? 'MINOR' : null
  if (y[2] !== x[2]) return y[2] > x[2] ? 'PATCH' : null
  return null
}
const tags = () => git(['tag', '--sort=-v:refname']).split('\n').filter((t) => /^v\d+\.\d+\.\d+$/.test(t))
const basta = (hecha, exigida) => hecha !== null && NIVELES.indexOf(hecha) >= NIVELES.indexOf(exigida)
function imprimir(r, desde, hasta) {
  console.log(`${desde} → ${hasta}: exige ${r.nivel}`)
  for (const x of r.cambios.slice(0, 60)) console.log(`  ${x.nivel.padEnd(5)} ${x.que}`)
  if (r.cambios.length > 60) console.log(`  … y ${r.cambios.length - 60} más`)
}

// ---------------------------------------------------------------- CHANGELOG.md
const CABECERA = `# Changelog — @coppel/dsdd

Lo escribe \`npm run semver -- --escribir vX.Y.Z\` antes de cada tag: qué cambió en la API del sistema (tokens, contratos de
componente y subrutas del paquete) y qué versión exigía. La historia contada de cada versión está en Novedades
(\`fuente/paginas/empezar/novedades.md\`).
`
function entrada(version, r, desde) {
  const hoy = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/Monterrey' })
  const lineas = r.cambios.length ? r.cambios.map((x) => `- ${x.nivel} · ${x.que}`) : ['- Sin cambios en lo que se publica.']
  return `## ${version} (${hoy})\n\nDesde ${desde}; exigía ${r.nivel}.\n\n${lineas.join('\n')}\n`
}

// ---------------------------------------------------------------- control positivo
function control() {
  let fallos = 0
  const ok = (cond, que) => { console.log(`  ${cond ? '✓' : '✗'} ${que}`); if (!cond) fallos++ }
  const base = foto('HEAD')
  const copia = () => JSON.parse(JSON.stringify(base))
  const tk = Object.keys(base.tokens)[0], id = Object.keys(base.contratos).find((i) => (base.contratos[i].config || []).some((c) => (c.values || []).length > 1) && (base.contratos[i].events || []).length)
  const conf = () => (x) => x.contratos[id].config.find((c) => (c.values || []).length > 1)
  ok(clasificar(base, copia()).nivel === 'ninguno', 'sin cambios → ninguno')
  ok(clasificar(base, copia(), 3).nivel === 'PATCH', 'solo otros ficheros → PATCH')
  let m = copia(); delete m.tokens[tk]; ok(clasificar(base, m).nivel === 'MAYOR', `token quitado (${tk}) → MAYOR`)
  m = copia(); m.tokens['zz.nuevo'] = true; ok(clasificar(base, m).nivel === 'MINOR', 'token nuevo → MINOR')
  m = copia(); const kv = Object.keys(m.valores)[0]; m.valores[kv] = '"otro"'; ok(clasificar(base, m).nivel === 'PATCH', 'valor de token cambiado → PATCH')
  m = copia(); conf()(m).values.pop(); ok(clasificar(base, m).nivel === 'MAYOR', `${id}: valor de enum quitado → MAYOR`)
  m = copia(); conf()(m).values.push('zz'); ok(clasificar(base, m).nivel === 'MINOR', `${id}: valor de enum nuevo → MINOR`)
  m = copia(); conf()(m).default = 'zz'; ok(clasificar(base, m).nivel === 'MINOR', `${id}: default cambiado → MINOR`)
  m = copia(); m.contratos[id].config.push({ name: 'zz', type: 'boolean' }); ok(clasificar(base, m).nivel === 'MINOR', `${id}: config nueva → MINOR`)
  m = copia(); m.contratos[id].config.shift(); ok(clasificar(base, m).nivel === 'MAYOR', `${id}: config quitada → MAYOR`)
  m = copia(); m.contratos[id].data = [...(m.contratos[id].data || []), { name: 'zz', type: 'string', required: true }]; ok(clasificar(base, m).nivel === 'MAYOR', `${id}: dato obligatorio nuevo → MAYOR`)
  m = copia(); m.contratos[id].events.shift(); ok(clasificar(base, m).nivel === 'MAYOR', `${id}: evento quitado → MAYOR`)
  m = copia(); delete m.contratos[id]; ok(clasificar(base, m).nivel === 'MAYOR', `${id}: componente quitado → MAYOR`)
  m = copia(); m.exports = m.exports.slice(1); ok(!base.exports.length || clasificar(base, m).nivel === 'MAYOR', 'subruta quitada → MAYOR')
  m = copia(); m.tokens = {}; let lanza = false; try { clasificar(base, m) } catch { lanza = true } ok(lanza, 'foto sin tokens → error, nunca «ninguno»')
  // La historia real: cada nivel con un ejemplar conocido (medidos el 09/12/2026). v9.2.1 añadió un token como PATCH: la
  // regla le exige MINOR, y --comprobar lo habría parado.
  const hist = [['v8.14.0', 'v9.0.0', 'MAYOR'], ['v9.4.0', 'v10.0.0', 'MAYOR'], ['v9.3.2', 'v9.4.0', 'MINOR'], ['v9.2.0', 'v9.2.1', 'MINOR'], ['v8.10.0', 'v8.10.1', 'PATCH']]
  for (const [d, h, n] of hist) {
    if (git(['rev-parse', '-q', '--verify', 'refs/tags/' + h], { permitirFallo: true }) === null) { console.log(`  · ${d} → ${h}: la tag no está en este repo (repo público); se salta`); continue }
    const r = comparar(d, h); ok(r.nivel === n, `historia ${d} → ${h}: exige ${r.nivel} (esperado ${n})`)
  }
  ok(!basta(subida('v9.2.0', 'v9.2.1'), 'MINOR'), 'v9.2.1 (PATCH) no basta para un MINOR')
  ok(basta(subida('v10.3.0', 'v11.0.0'), 'MINOR') && !basta(subida('v10.3.0', 'v10.3.0'), 'PATCH'), 'una subida mayor basta; la misma versión, no')
  console.log(fallos ? `✗ control: ${fallos} fallo(s)` : '✓ control')
  process.exit(fallos ? 1 : 0)
}

// ---------------------------------------------------------------- CLI
const args = process.argv.slice(2), arg = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null }
if (args.includes('--control')) control()
else if (arg('--comprobar')) {
  const t = arg('--comprobar'), todas = tags(), en = arg('--en')
  if (en) { if (todas.includes(t)) { console.log(`✗ ${t} ya es una tag: sin --en`); process.exit(1) } }
  else if (!todas.includes(t)) { console.log(`✗ ${t} no es una tag de este repo`); process.exit(1) }
  const ref = en || t
  const prev = todas.find((x) => subida(x, t) !== null)
  if (!prev) { console.log(`✗ no hay tag anterior a ${t}`); process.exit(1) }
  const r = comparar(prev, ref); imprimir(r, prev, ref)
  const hecha = subida(prev, t)
  const log = git(['show', `${ref}:${PREF}CHANGELOG.md`], { permitirFallo: true })
  const primera = log && (/^## (v\d+\.\d+\.\d+)/m.exec(log) || [])[1]
  let mal = 0
  if (!basta(hecha, r.nivel)) { console.log(`✗ ${t} es una subida ${hecha} y el cambio exige ${r.nivel}`); mal++ }
  if (primera !== t) { console.log(`✗ la primera entrada de CHANGELOG.md en ${ref} es ${primera || '(ninguna)'}, no ${t}: falta \`npm run semver -- --escribir ${t}\` antes de etiquetar`); mal++ }
  if (!mal) console.log(`✓ ${t}: subida ${hecha}, exigía ${r.nivel}; CHANGELOG.md la recoge`)
  process.exit(mal ? 1 : 0)
} else if (arg('--escribir')) {
  const v = arg('--escribir'), prev = tags()[0]
  const sucio = git(['status', '--porcelain', '--', ...PUBLICADO]).trim()
  if (sucio) { console.log('✗ hay cambios sin commitear en lo que se publica; commitéalos antes (el CHANGELOG describe HEAD):\n' + sucio); process.exit(1) }
  const r = comparar(prev, 'HEAD'); imprimir(r, prev, 'HEAD')
  if (!basta(subida(prev, v), r.nivel)) { console.log(`✗ ${v} es una subida ${subida(prev, v) || 'no válida'} desde ${prev} y el cambio exige ${r.nivel}`); process.exit(1) }
  const f = path.join(RAIZ, 'CHANGELOG.md')
  let actual = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : CABECERA
  // Una entrada de esta versión SIN su tag es de un intento que la puerta paró (12/12/2026, v10.7.0): se rehace con lo de ahora.
  // Con la tag puesta, la versión ya salió y su entrada no se toca
  const suya = new RegExp('^## ' + v.replace(/\./g, '\\.') + '\\b[\\s\\S]*?(?=^## |(?![\\s\\S]))', 'm')
  if (suya.test(actual)) {
    if (tags().includes(v)) { console.log(`✗ CHANGELOG.md ya tiene ${v}, y ${v} ya está etiquetada`); process.exit(1) }
    actual = actual.replace(suya, ''); console.log(`⚠ CHANGELOG.md tenía ${v} de un intento sin tag: se rehace`)
  }
  const i = actual.search(/^## /m)
  const nuevo = i < 0 ? actual.trimEnd() + '\n\n' + entrada(v, r, prev) : actual.slice(0, i) + entrada(v, r, prev) + '\n' + actual.slice(i)
  fs.writeFileSync(f, nuevo)
  console.log(`✓ CHANGELOG.md: entrada ${v} (exigía ${r.nivel}). Commitéala y etiqueta ${v}.`)
} else {
  const desde = arg('--desde') || tags()[0], hasta = arg('--hasta') || 'HEAD'
  imprimir(comparar(desde, hasta), desde, hasta)
}
