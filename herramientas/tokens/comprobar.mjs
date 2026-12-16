// La prueba de los tokens por plataforma (F3 del plan de CDS-T115 y CDS-T116).
//
//   npm run tokens:comprobar            compara lo generado con el núcleo del site, tema a tema
//   npm run tokens:comprobar -- --al-dia  además regenera y exige que git no vea cambios en generado/
//
// El valor de referencia de cada token sale del núcleo del site (`Nucleo.cargar`, el mismo que pinta el site y Storybook),
// no de `storybook/generado/modelo.json`, que es otro generado y puede ir atrasado.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { crearEntorno, carpetaDesdeDisco, FUENTE } from '../entorno.mjs'
import { nombreKotlin, nombreXml, nombreSwift, esTrazo, esLetra, BASE_REM, rem, rgba, rutaChakra } from './nombres.mjs'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, '..', '..')
const G = path.join(RAIZ, 'generado', 'tokens')
const leer = (r) => fs.readFileSync(path.join(G, r), 'utf8')
let fallos = 0
const informe = (titulo, ok, total, ejemplos = []) => {
  const bien = ok === total && total > 0
  if (!bien) fallos++
  console.log(`${bien ? '✓' : '✗'} ${titulo}: ${ok} de ${total}`)
  for (const e of ejemplos.slice(0, process.argv.includes('--todo') ? 1e9 : 8)) console.log('    ' + e)
}

// ------------------------------------------------------------------ 0. al día
if (process.argv.includes('--al-dia')) {
  const gen = spawnSync(process.execPath, [path.join(AQUI, 'generar.mjs')], { cwd: RAIZ, encoding: 'utf8' })
  if (gen.status !== 0) { console.log('✗ el generador falló:\n' + gen.stdout + gen.stderr); process.exit(1) }
  const st = spawnSync('git', ['status', '--porcelain', '--', 'generado/tokens', 'generado/catalog.json'], { cwd: RAIZ, encoding: 'utf8' })
  if (st.status !== 0) { console.log('✗ git status falló: ' + (st.stderr || st.error)); process.exit(1) }   // sin insumo no hay «al día»
  const cambios = st.stdout.split('\n').filter(Boolean)
  informe('generado/ al día (regenerado sin cambios en git)', cambios.length ? 0 : 1, 1, cambios)
}

// ------------------------------------------------------------------ referencia: el núcleo
const e = crearEntorno({ carpetas: { FUENTE: carpetaDesdeDisco(FUENTE) } })
e.ejecutar("CARPETA_ID = 'FUENTE'")
const m = JSON.parse(e.ejecutar('JSON.stringify(Nucleo.cargar(leerFuente_().ficheros))'))
const temaOscuro = m.temas['coppel-dark']
if (!temaOscuro) { console.log('✗ el núcleo no tiene el tema coppel-dark'); process.exit(1) }
const REF = { 'coppel-light': {}, 'coppel-dark': {} }
for (const [id, t] of Object.entries(m.tokens)) {
  REF['coppel-light'][id] = { tipo: t.tipo, final: t.final }
  REF['coppel-dark'][id] = { tipo: t.tipo, final: (temaOscuro.tokens[id] || t).final }
}
const IDS = Object.keys(REF['coppel-light']).sort()

const cerca = (a, b) => Math.abs(Number(a) - Number(b)) < 1e-6
const hexLargo = (h) => { h = h.toLowerCase(); return /^#[0-9a-f]{3,4}$/.test(h) ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h }
// ¿El color escrito como «#rrggbb[aa]» es el de la referencia?
function mismoColor(ref, hex) {
  const x = rgba(ref), h = hexLargo(hex)
  if (h.slice(0, 7) !== x.hex.toLowerCase()) return false
  return h.length === 7 ? x.a === 1 : Math.abs(parseInt(h.slice(7, 9), 16) / 255 - x.a) < 0.003
}
const px = (d) => (d && typeof d === 'object' ? d.value * (d.unit === 'rem' ? BASE_REM : 1) : NaN)
const ms = (d) => (d.unit === 's' ? d.value * 1000 : d.value)

// ------------------------------------------------------------------ 1. JSON resuelto (Terrazzo) — todos los tipos
for (const tema of ['coppel-light', 'coppel-dark']) {
  const j = JSON.parse(leer(`json/${tema}.json`)), mal = []
  let ok = 0
  for (const id of IDS) {
    const r = REF[tema][id], t = j[id]
    if (!t) { mal.push('falta ' + id); continue }
    const a = JSON.stringify(normal(r.tipo, r.final)), b = JSON.stringify(normal(t.tipo, t.valor))
    if (r.tipo === t.tipo && a === b) ok++; else mal.push(`${id}: núcleo ${a} · generado ${b}`)
  }
  if (Object.keys(j).length !== IDS.length) mal.push(`el JSON tiene ${Object.keys(j).length} tokens y el núcleo ${IDS.length}`)
  informe(`JSON ${tema} igual al núcleo`, Object.keys(j).length === IDS.length ? ok : 0, IDS.length, mal)
}
// Forma común para comparar: sin campos de presentación (hex) ni redondeos de coma flotante.
function normal(tipo, v) {
  const r4 = (x) => Math.round(x * 1e4) / 1e4
  if (tipo === 'color') { const x = rgba(v); return [x.hex, r4(x.a)] }
  if (tipo === 'dimension') return px(v)
  if (tipo === 'duration') return ms(v)
  if (tipo === 'number' || tipo === 'fontWeight') return Number(v)
  if (tipo === 'fontFamily') return [].concat(v)
  if (tipo === 'cubicBezier') return v.map(r4)
  if (tipo === 'shadow') return [].concat(v).map((s) => [normal('color', s.color), px(s.offsetX), px(s.offsetY), px(s.blur), px(s.spread), !!s.inset])
  if (tipo === 'typography') return [[].concat(v.fontFamily), px(v.fontSize), Number(v.fontWeight), px(v.letterSpacing), r4(v.lineHeight)]
  return v
}

// ------------------------------------------------------------------ 2. CSS: valores y unidad (rem; trazos en px)
{
  const css = leer('css/tokens.css')
  const bloque = (sel) => { const i = css.indexOf(sel), j = css.indexOf('\n}', i); return Object.fromEntries([...css.slice(i, j).matchAll(/^\s*(--[\w-]+):\s*(.+?);\s*$/gm)].map((x) => [x[1], x[2]])) }
  const claro = bloque(':root, [data-tema="coppel-light"]'), oscuro = { ...claro, ...bloque('[data-tema="coppel-dark"], .dark') }
  const resolver = (v, d, n = 0) => { const x = /^var\((--[\w-]+)\)$/.exec(v.trim()); return x && n < 30 ? resolver(d[x[1]], d, n + 1) : v.trim() }
  const dimCss = (s) => { const x = /^(-?[\d.]+)(px|rem)$/.exec(s); return x ? { px: Number(x[1]) * (x[2] === 'rem' ? BASE_REM : 1), unidad: x[2] } : null }
  for (const [tema, d] of [['coppel-light', claro], ['coppel-dark', oscuro]]) {
    let ok = 0; const mal = []
    for (const id of IDS) {
      const r = REF[tema][id], v = '--' + id.replace(/\./g, '-')
      if (!(v in d)) { mal.push('falta ' + v); continue }
      const lit = resolver(d[v], d), bien = (() => {
        switch (r.tipo) {
          case 'color': return mismoColor(r.final, lit)
          case 'dimension': { const x = dimCss(lit); return !!x && cerca(x.px, px(r.final)) && x.unidad === (esTrazo(id) ? 'px' : 'rem') }
          case 'number': case 'fontWeight': return cerca(lit, r.final)
          case 'duration': return lit === `${r.final.value}${r.final.unit}`
          case 'cubicBezier': return JSON.stringify(lit.match(/-?[\d.]+/g).map(Number)) === JSON.stringify(r.final.map(Number))
          case 'fontFamily': return JSON.stringify(lit.split(',').map((s) => s.trim().replace(/^["']|["']$/g, ''))) === JSON.stringify([].concat(r.final))
          case 'shadow': { // capas «x y blur spread color», con 0px de spread opcional
            const capas = lit.split(/,(?![^(]*\))/).map((s) => s.trim().split(/\s+/))
            return capas.length === [].concat(r.final).length && [].concat(r.final).every((s, i) => { const p = capas[i].filter((x) => x !== 'inset'); return cerca(parseFloat(p[0]), px(s.offsetX)) && cerca(parseFloat(p[1]), px(s.offsetY)) && cerca(parseFloat(p[2]), px(s.blur)) && mismoColor(s.color, p.at(-1)) })
          }
          case 'typography': {
            const f = r.final, sub = (k) => (v + '-' + k) in d ? resolver(d[v + '-' + k], d) : null, fs_ = dimCss(sub('font-size') || ''), ls = dimCss(sub('letter-spacing') || '')
            return !!fs_ && cerca(fs_.px, px(f.fontSize)) && cerca(sub('font-weight'), f.fontWeight) && cerca(sub('line-height'), f.lineHeight) && !!ls && cerca(ls.px, px(f.letterSpacing))
          }
        }
        return false
      })()
      if (bien) ok++; else mal.push(`${id}: núcleo ${JSON.stringify(r.final).slice(0, 90)} · CSS ${lit}`)
    }
    informe(`CSS ${tema} igual al núcleo, en rem salvo trazos`, ok, IDS.length, mal)
  }
  const trazos = IDS.filter((id) => REF['coppel-light'][id].tipo === 'dimension' && esTrazo(id)).length
  console.log(`    (en px se quedan ${trazos} medidas: grosores de borde y de foco, su separación y los puntos de corte)`)
}

// ------------------------------------------------------------------ 3. Android: Compose y XML
{
  const kt = leer('android/compose/DsTokens.kt'), val = {}
  for (const x of kt.matchAll(/^    val (\w+)(?:: [^=\n]+)?(?: = (.+))?\n(?:        @Composable @ReadOnlyComposable get\(\) = if \(isSystemInDarkTheme\(\)\) (.+) else (.+)\n)?/gm)) val[x[1]] = x[2] !== undefined ? { claro: x[2], oscuro: x[2] } : { claro: x[4], oscuro: x[3] }
  const colorKt = (s) => { const x = /^Color\(0x([0-9A-F]{2})([0-9A-F]{6})\)$/.exec(s || ''); return x ? '#' + x[2] + x[1] : null }
  for (const tema of ['coppel-light', 'coppel-dark']) {
    let ok = 0; const mal = []
    for (const id of IDS) {
      const r = REF[tema][id], n = nombreKotlin(id, r.tipo), v = val[n] && val[n][tema === 'coppel-dark' ? 'oscuro' : 'claro']
      if (v === undefined) { mal.push(`falta DsTokens.${n} (${id})`); continue }
      const bien = r.tipo === 'color' ? mismoColor(r.final, colorKt(v))
        : r.tipo === 'dimension' ? v === `${Number(px(r.final).toFixed(4))}.${esLetra(id) ? 'sp' : 'dp'}`
          : r.tipo === 'duration' ? Number(v) === ms(r.final)
            : r.tipo === 'number' ? cerca(v.replace(/f$/, ''), r.final)
              : r.tipo === 'fontWeight' ? v === `FontWeight(${r.final})` : true // composición: basta con que exista
      if (bien) ok++; else mal.push(`${id}: núcleo ${JSON.stringify(r.final).slice(0, 80)} · Kotlin ${v}`)
    }
    informe(`Compose ${tema}: cada token en DsTokens con su valor`, ok, IDS.length, mal)
  }
  const xml = (r) => Object.fromEntries([...leer(r).matchAll(/<(color|dimen) name="(\w+)">([^<]+)</g)].map((x) => [x[2], x[3]]))
  const cl = xml('android/res/values/colors.xml'), no = { ...cl, ...xml('android/res/values-night/colors.xml') }, di = xml('android/res/values/dimens.xml')
  for (const [tema, d] of [['coppel-light', cl], ['coppel-dark', no]]) {
    const col = IDS.filter((id) => REF[tema][id].tipo === 'color'), mal = []
    const ok = col.filter((id) => { const v = d[nombreXml(id)], x = v && /^#([0-9A-F]{2})([0-9A-F]{6})$/.exec(v), b = !!x && mismoColor(REF[tema][id].final, '#' + x[2] + x[1]); if (!b) mal.push(`${id}: ${v}`); return b }).length
    informe(`XML colors ${tema === 'coppel-dark' ? 'values-night' : 'values'}`, ok, col.length, mal)
  }
  const dims = IDS.filter((id) => REF['coppel-light'][id].tipo === 'dimension'), mal = []
  const ok = dims.filter((id) => { const v = di[nombreXml(id)], b = v === `${Number(px(REF['coppel-light'][id].final).toFixed(4))}${esLetra(id) ? 'sp' : 'dp'}`; if (!b) mal.push(`${id}: ${v}`); return b }).length
  informe('XML dimens (dp; letra en sp)', ok, dims.length, mal)
}

// ------------------------------------------------------------------ 4. iOS: Swift y catálogo de colores
{
  const sw = leer('ios/DsTokens.swift'), dec = {}
  for (const x of sw.matchAll(/^    public static (?:let|var) (\w+): [^={]+(?:= (.+)|\{ (.+) \})$/gm)) dec[x[1]] = x[2] ?? x[3]
  let ok = 0; const mal = []
  for (const id of IDS) {
    const r = REF['coppel-light'][id], v = dec[nombreSwift(id)]
    if (v === undefined) { mal.push(`falta DsTokens.${nombreSwift(id)} (${id})`); continue }
    const bien = r.tipo === 'color' ? v === `Color("${id}")`
      : r.tipo === 'dimension' ? cerca(v, px(r.final))
        : r.tipo === 'duration' ? cerca(v, ms(r.final) / 1000)
          : r.tipo === 'number' ? cerca(v, r.final) : true
    if (bien) ok++; else mal.push(`${id}: núcleo ${JSON.stringify(r.final).slice(0, 80)} · Swift ${v}`)
  }
  informe('Swift: cada token en DsTokens con su valor (colores, del catálogo)', ok, IDS.length, mal)
  for (const tema of ['coppel-light', 'coppel-dark']) {
    const col = IDS.filter((id) => REF[tema][id].tipo === 'color'), mal2 = []
    const ok2 = col.filter((id) => {
      const f = path.join(G, 'ios', 'DsTokens.xcassets', id + '.colorset', 'Contents.json')
      if (!fs.existsSync(f)) { mal2.push('falta ' + id); return false }
      const cs = JSON.parse(fs.readFileSync(f, 'utf8')).colors, c = cs.find((x) => !!x.appearances === (tema === 'coppel-dark')).color.components
      const hex = '#' + [c.red, c.green, c.blue].map((h) => h.slice(2)).join('') + Math.round(Number(c.alpha) * 255).toString(16).padStart(2, '0')
      const b = mismoColor(REF[tema][id].final, hex); if (!b) mal2.push(`${id}: ${hex}`); return b
    }).length
    informe(`Catálogo de colores iOS, apariencia ${tema === 'coppel-dark' ? 'oscura' : 'clara'}`, ok2, col.length, mal2)
  }
}

// ------------------------------------------------------------------ 5. Chakra UI v3
{
  const { dsddConfig: c } = await import(pathToFileURL(path.join(G, 'chakra', 'dsdd-chakra.mjs')).href + '?t=' + Date.now())
  const fuera = (leer('chakra/dsdd-chakra.mjs').match(/^\/\/ Sin categoría de Chakra[^:]*: (.*)\.$/m) || [, ''])[1].split(', ').filter((x) => x && x !== 'ninguno')
  const buscar = (raiz, ruta) => ruta.reduce((o, p) => (o ? o[p] : undefined), raiz)
  let ok = 0; const mal = []
  for (const id of IDS) {
    if (fuera.includes(id)) { ok++; continue }
    const ruta = rutaChakra(id.split('.')), r = REF['coppel-light'][id], ro = REF['coppel-dark'][id]
    if (r.tipo === 'typography') { if (buscar(c.theme.textStyles, ruta)) ok++; else mal.push('falta textStyle ' + id); continue }
    if (/^breakpoint\./.test(id)) { if (c.theme.breakpoints[ruta.slice(1).join('.')] === `${px(r.final)}px`) ok++; else mal.push('punto de corte ' + id); continue }
    const hoja = Object.values(c.theme.tokens).map((cat) => buscar(cat, ruta)).find(Boolean) || Object.values(c.theme.semanticTokens).map((cat) => buscar(cat, ruta)).find(Boolean)
    if (!hoja || !('value' in hoja)) { mal.push('falta ' + id); continue }
    const [vc, vo] = typeof hoja.value === 'object' && hoja.value && 'base' in hoja.value ? [hoja.value.base, hoja.value._dark] : [hoja.value, hoja.value]
    const colorCss = (s) => { const x = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/.exec(s); return x ? '#' + [x[1], x[2], x[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('') + Math.round(Number(x[4]) * 255).toString(16).padStart(2, '0') : s }
    const bien = r.tipo === 'color' ? mismoColor(r.final, colorCss(vc)) && mismoColor(ro.final, colorCss(vo))
      : r.tipo === 'dimension' ? vc === (esTrazo(id) ? `${Number(px(r.final).toFixed(4))}px` : rem(px(r.final))) : true
    if (bien) ok++; else mal.push(`${id}: ${JSON.stringify(hoja.value).slice(0, 80)}`)
  }
  informe('Chakra v3: cada token en tokens, semanticTokens, textStyles o breakpoints (o declarado fuera)', ok, IDS.length, mal)
  // Que esté en el objeto no prueba que Chakra lo lea: un grupo llamado `value` estaba en el objeto y dejaba 246 tokens sin resolver
  // (09/12/2026). Aquí lo dice el propio Chakra: cada token que no está fuera ni es textStyle o breakpoint, por su nombre.
  {
    const { createSystem, defaultBaseConfig } = await import('@chakra-ui/react')
    const sistema = createSystem(defaultBaseConfig, c)
    // Las dos ramas por separado: `colors` está en las dos, y juntarlas con `...` dejaría solo una
    const enRama = (ruta) => [c.theme.tokens, c.theme.semanticTokens].flatMap((rama) => Object.keys(rama).filter((k) => buscar(rama[k], ruta)))[0]
    let n = 0; const sin = []
    for (const id of IDS) {
      if (fuera.includes(id) || REF['coppel-light'][id].tipo === 'typography' || /^breakpoint\./.test(id)) continue
      const ruta = rutaChakra(id.split('.')), cat = enRama(ruta)
      n++
      if (!cat || !sistema.tokens.getByName(`${cat}.${ruta.join('.')}`)) sin.push(id)
    }
    informe('Chakra v3 los resuelve de verdad (createSystem y getByName)', n - sin.length, n, sin)
  }
  console.log(`    (fuera de Chakra, por no tener categoría: ${fuera.length}${fuera.length ? ' — ' + fuera.join(', ') : ''})`)
}

// ------------------------------------------------------------------ 6. Los nombres que prometen las guías existen
{
  const kotlin = new Set(IDS.map((id) => nombreKotlin(id, REF['coppel-light'][id].tipo))), swift = new Set(IDS.map(nombreSwift)), xmlN = new Set(IDS.map(nombreXml)), idSet = new Set(IDS)
  const guias = []
  for (const dir of ['componentes', 'patterns']) for (const id of fs.readdirSync(path.join(FUENTE, dir))) {
    const d = path.join(FUENTE, dir, id)
    if (fs.statSync(d).isDirectory()) for (const f of fs.readdirSync(d)) if (/\.(android|ios)\.md$/.test(f)) guias.push(path.join(d, f))
  }
  let total = 0, ok = 0, selectores = 0; const mal = []
  for (const f of guias) {
    const txt = fs.readFileSync(f, 'utf8'), ios = f.endsWith('.ios.md'), corto = path.relative(FUENTE, f)
    const pedir = (nombre, existe, clave = null) => {
      total++
      if (existe) return ok++
      // Un recurso XML sin estado (@color/button_primary_bg) es una lista de estados que la guía manda escribir a mano con
      // los tokens de cada estado; si además junta seleccionado y no seleccionado (@color/tab_text), le falta ese segmento.
      const casa = (n) => n.startsWith(clave + '_')
      if (clave && IDS.some((id) => { const p = nombreXml(id).split('_'); return casa(p.join('_')) || p.some((_, i) => casa(p.filter((__, j) => j !== i).join('_'))) })) { selectores++; return ok++ }
      mal.push(`${corto}: ${nombre}`)
    }
    // «DsTokens.ProgressBarSize<Tamaño>Height» es una plantilla: se salta. «DsTheme.…» no existe: lo genera todo DsTokens.
    for (const x of txt.matchAll(/DsTokens\.([A-Za-z0-9_.]+)(<)?/g)) { if (x[2]) continue; const n = x[1].replace(/\.$/, ''); pedir('DsTokens.' + n, !/\./.test(n) && (ios ? swift.has(n) : kotlin.has(n))) }
    for (const x of txt.matchAll(/DsTheme\.[A-Za-z0-9_.]+/g)) pedir(x[0], false)
    // El enum generado es DsTokens: con «DSTokens» el código no compila y sus nombres se quedaban sin mirar (16/12/2026, 14 guías de iOS)
    for (const x of txt.matchAll(/\bds_?tokens\.[A-Za-z0-9_.]+/gi)) if (!x[0].startsWith('DsTokens.')) pedir(x[0], false)
    // «@dimen/progress_bar_size_<tamaño>_height» es una plantilla, no un nombre: se salta. «@color/x</item>» sí es un nombre.
    for (const x of txt.matchAll(/(?:@color\/|@dimen\/|R\.color\.|R\.dimen\.)([a-z0-9_]+)(<)?/g)) if (!(x[2] && x[1].endsWith('_'))) pedir(x[0], xmlN.has(x[1]), x[1])
    for (const x of txt.matchAll(/Color\("([^"]+)"\)|UIColor\(named: *"([^"]+)"\)/g)) pedir(x[0], idSet.has(x[1] ?? x[2]))
  }
  informe(`Nombres de token que prometen las ${guias.length} guías de Android e iOS`, ok, total, mal)
  console.log(`    (${selectores} son listas de estados que la guía manda escribir con los tokens de cada estado)`)
}

// ------------------------------------------------------------------ 7. Contraste en los dos temas (lo mide validar.mjs sobre la fuente)
{
  const v = spawnSync(process.execPath, [path.join(RAIZ, 'herramientas', 'validar.mjs')], { cwd: RAIZ, encoding: 'utf8' })
  const lineas = v.stdout.split('\n').filter((l) => /^contraste: |^Coppel Dark: .* · contraste /.test(l))
  informe('validar.mjs en verde, con contraste del tema claro y del oscuro', v.status === 0 && lineas.length === 2 ? 1 : 0, 1, lineas)
}

// ------------------------------------------------------------------ 8. catalog.json
{
  const cat = JSON.parse(fs.readFileSync(path.join(RAIZ, 'generado', 'catalog.json'), 'utf8'))
  const nC = Object.keys(m.componentes || {}).length, nP = Object.keys(m.patterns || {}).length
  informe('catalog.json: componentes', cat.componentes.length === nC ? nC : 0, nC)
  informe('catalog.json: patterns', cat.patterns.length === nP ? nP : 0, nP)
}

// ------------------------------------------------------------------ 9. Tamaño de letra en móvil (CDS-T116 F5, 12/12/2026)
// La referencia son las extensiones del núcleo (mobileFontSize); Terrazzo no las lee, así que JSON, CSS y Chakra se comprueban aquí.
{
  const movil = Object.entries(m.tokens).filter(([, t]) => t.tipo === 'typography' && t.extensiones?.['mx.coppel.dsdd']?.mobileFontSize)
  const { dsddConfig: c } = await import(pathToFileURL(path.join(G, 'chakra', 'dsdd-chakra.mjs')).href + '?t=' + Date.now())
  const css = leer('css/tokens.css'), i = css.indexOf('@media (max-width: '), bloqueMovil = i < 0 ? '' : css.slice(i, css.indexOf('\n}', i))
  const md = REF['coppel-light']['breakpoint.md']
  for (const tema of ['coppel-light', 'coppel-dark']) {
    const j = JSON.parse(leer(`json/${tema}.json`)); let ok = 0; const mal = []
    for (const [id, t] of movil) { const v = px(t.extensiones['mx.coppel.dsdd'].mobileFontSize); if (cerca(px(j[id]?.movil), v)) ok++; else mal.push(`${id}: ${JSON.stringify(j[id]?.movil)} (núcleo ${v})`) }
    informe(`JSON ${tema}: tamaño en móvil de cada estilo de texto`, ok, movil.length, mal)
  }
  let ok = 0; const mal = []
  const cabecera = md && bloqueMovil.startsWith(`@media (max-width: ${px(md.final) - 0.02}px)`)
  for (const [id, t] of movil) {
    const v = px(t.extensiones['mx.coppel.dsdd'].mobileFontSize), esc = px(REF['coppel-light'][id].final.fontSize)
    const hoja = rutaChakra(id.split('.')).reduce((o, p) => (o ? o[p] : undefined), c.theme.textStyles)
    const fs_ = hoja?.value?.fontSize, enCss = new RegExp(`--${id.replace(/\./g, '-')}-font-size: ([\\d.]+)rem;`).exec(bloqueMovil)
    const bien = cabecera && fs_?.base === rem(v) && fs_?.md === rem(esc) && enCss && cerca(Number(enCss[1]) * BASE_REM, v)
    if (bien) ok++; else mal.push(`${id}: Chakra ${JSON.stringify(fs_)} · CSS ${enCss ? enCss[1] + 'rem' : 'sin @media'} (móvil ${v}, escritorio ${esc})`)
  }
  informe('Chakra (base, y md desde el punto de quiebre) y CSS (@media): tamaño en móvil de cada estilo de texto', ok, movil.length, mal)
}

process.exit(fallos ? 1 : 0)
