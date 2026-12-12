// Genera los tokens por plataforma y el catálogo de componentes desde la fuente (CDS-T115 y CDS-T116, F3).
//
//   npm run tokens          (desde «Fuente de verdad DSDD»)
//
// 1. Terrazzo lee `fuente/tokens/dsdd.resolver.json` y escribe `generado/tokens/css/tokens.css` y el JSON resuelto de cada
//    tema (`generado/tokens/json/<tema>.json`).
// 2. Style Dictionary 5 recibe ese JSON ya resuelto —no lee resolvers— y escribe Kotlin (Compose), recursos XML, Swift y el
//    catálogo de colores de iOS, y el tema de Chakra UI v3.
// 3. `generado/catalog.json`: los componentes y patterns, en qué plataformas existen y con qué estado.
//
// Todo lo que escribe es determinista: sin fechas ni rutas de la máquina. La prueba es `npm run tokens:comprobar`.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import StyleDictionary from 'style-dictionary'
import { nombreKotlin, nombreXml, nombreSwift, esLetra, esTrazo, rem, rgba, rutaChakra } from './nombres.mjs'

const AQUI = path.dirname(fileURLToPath(import.meta.url))
const RAIZ = path.resolve(AQUI, '..', '..')
const SALIDA = path.join(RAIZ, 'generado', 'tokens')
const CABECERA = 'Generado por herramientas/tokens/generar.mjs desde fuente/tokens. No editar: se regenera con «npm run tokens».'

function fallar(msg) { console.error('✗ ' + msg); process.exit(1) }

// ---------------------------------------------------------------- 1. Terrazzo
fs.rmSync(SALIDA, { recursive: true, force: true })
const tz = spawnSync(path.join(RAIZ, 'node_modules', '.bin', 'tz'), ['build', '--quiet', '-c', path.join(AQUI, 'terrazzo.config.mjs')], { cwd: RAIZ, encoding: 'utf8' })
if (tz.status !== 0) fallar('Terrazzo falló:\n' + tz.stdout + tz.stderr)
const claro = JSON.parse(fs.readFileSync(path.join(SALIDA, 'json', 'coppel-light.json'), 'utf8'))
const oscuro = JSON.parse(fs.readFileSync(path.join(SALIDA, 'json', 'coppel-dark.json'), 'utf8'))
const ids = Object.keys(claro)
if (ids.length === 0 || ids.join() !== Object.keys(oscuro).join()) fallar('Los dos temas no tienen los mismos tokens')

// El tamaño de letra en móvil: Terrazzo no lee las extensiones, así que el CSS lo recibe aquí, en un @media por debajo del
// punto de quiebre md. El resto de la variable (`--typography-*`) se recalcula sola, porque se arma con var() en el mismo :root.
const MOVIL = ids.filter((id) => claro[id].movil)
const MD = claro['breakpoint.md']?.valor
if (MOVIL.length && !(MD && MD.unit === 'px')) fallar('Hay tamaños de letra para móvil y no hay punto de quiebre breakpoint.md en px')
if (MOVIL.length) {
  fs.appendFileSync(path.join(SALIDA, 'css', 'tokens.css'), [
    '', `/* Tamaño de letra en móvil (mobileFontSize de las extensiones del DSDD), por debajo del punto de quiebre md (${MD.value}px) */`,
    `@media (max-width: ${MD.value - 0.02}px) {`, '  :root, [data-tema], .dark {',
    ...MOVIL.map((id) => `    --${id.replace(/\./g, '-')}-font-size: ${rem(claro[id].movil.value)};`), '  }', '}', ''].join('\n'))
}

// Ningún nombre de plataforma puede repetirse: dos ids distintos que acaban en el mismo identificador se pisarían.
for (const [plat, fn] of [['Kotlin', (i) => nombreKotlin(i, claro[i].tipo)], ['XML', nombreXml], ['Swift', nombreSwift]]) {
  const vistos = new Map()
  for (const id of ids) {
    const n = fn(id)
    if (/^[0-9]/.test(n)) fallar(`${plat}: «${n}» (${id}) empieza por un dígito`)
    if (vistos.has(n)) fallar(`${plat}: «${vistos.get(n)}» y «${id}» acaban los dos en «${n}»`)
    vistos.set(n, id)
  }
}

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const num = (x) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 10000) / 10000))
const comentario = (d, sangria, estilo = '///') => (d ? `${sangria}${estilo} ${d.replace(/\s+/g, ' ').replace(/\*\//g, '* /')}\n` : '')

// ---------------------------------------------------------------- 2. Formatos de Style Dictionary
// Cada formato recibe todos los tokens ya resueltos del tema claro (`token.$value`) y el mapa del oscuro en sus opciones.
const SD = new StyleDictionary({ log: { verbosity: 'silent', warnings: 'disabled' } })

// --- Kotlin / Compose
function kotlinColor(c) { const x = rgba(c); return `Color(0x${x.a255.toString(16).padStart(2, '0').toUpperCase()}${x.hex.slice(1)})` }
function kotlinValor(id, tipo, v) {
  switch (tipo) {
    case 'color': return kotlinColor(v)
    case 'dimension': return `${num(v.value)}.${esLetra(id) ? 'sp' : 'dp'}`
    case 'number': return `${num(v)}f`
    case 'fontWeight': return `FontWeight(${v})`
    case 'fontFamily': return `listOf(${[].concat(v).map((f) => JSON.stringify(f)).join(', ')})`
    case 'duration': return String(v.unit === 's' ? v.value * 1000 : v.value)
    case 'cubicBezier': return `CubicBezierEasing(${v.map((x) => num(x) + 'f').join(', ')})`
    case 'shadow': return `listOf(${[].concat(v).map((s) => `DsShadow(${num(s.offsetX.value)}.dp, ${num(s.offsetY.value)}.dp, ${num(s.blur.value)}.dp, ${num(s.spread.value)}.dp, ${kotlinColor(s.color)}, ${!!s.inset})`).join(', ')})`
    case 'typography': return `TextStyle(fontSize = ${num(v.fontSize.value)}.sp, fontWeight = FontWeight(${v.fontWeight}), lineHeight = ${num(v.fontSize.value * v.lineHeight)}.sp, letterSpacing = ${num(v.letterSpacing.value)}.sp)`
  }
  fallar(`Kotlin: tipo sin formato «${tipo}» (${id})`)
}
const kotlinTipo = { color: 'Color', dimension: null, number: 'Float', fontWeight: 'FontWeight', fontFamily: 'List<String>', duration: 'Int', cubicBezier: 'Easing', shadow: 'List<DsShadow>', typography: 'TextStyle' }
SD.registerFormat({
  name: 'dsdd/compose',
  format: ({ dictionary, options }) => {
    const L = [`// ${CABECERA}`, '// Colores: un getter que mira el tema del sistema (Coppel Light / Coppel Dark). Medidas: 1 px = 1 dp; letra, en sp.',
      '// La familia tipográfica va como lista de nombres: el FontFamily de Compose necesita los ficheros de fuente de la app.',
      'package com.coppel.dsdd.tokens', '',
      'import androidx.compose.animation.core.CubicBezierEasing', 'import androidx.compose.animation.core.Easing',
      'import androidx.compose.foundation.isSystemInDarkTheme', 'import androidx.compose.runtime.Composable',
      'import androidx.compose.runtime.ReadOnlyComposable', 'import androidx.compose.ui.graphics.Color',
      'import androidx.compose.ui.text.TextStyle', 'import androidx.compose.ui.text.font.FontWeight', 'import androidx.compose.ui.unit.Dp',
      'import androidx.compose.ui.unit.dp', 'import androidx.compose.ui.unit.sp', '',
      'data class DsShadow(val offsetX: Dp, val offsetY: Dp, val blur: Dp, val spread: Dp, val color: Color, val inset: Boolean)', '',
      'object DsTokens {']
    for (const t of dictionary.allTokens) {
      const id = t.path.join('.'), tipo = t.$type, n = nombreKotlin(id, tipo)
      const v = kotlinValor(id, tipo, t.$value), vo = kotlinValor(id, tipo, options.oscuro[id].valor)
      L.push(comentario(t.$description, '    ').replace(/\n$/, '') || null)
      const ty = kotlinTipo[tipo] ? `: ${kotlinTipo[tipo]}` : ''
      if (v === vo) L.push(`    val ${n}${ty} = ${v}`)
      else L.push(`    val ${n}${ty}`, `        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) ${vo} else ${v}`)
    }
    L.push('}', '')
    return L.filter((x) => x !== null).join('\n')
  },
})

// --- Recursos XML de Android
const xmlColor = (c) => { const x = rgba(c); return '#' + x.a255.toString(16).padStart(2, '0').toUpperCase() + x.hex.slice(1) }
const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/--/g, '- -')
SD.registerFormat({
  name: 'dsdd/android-colores',
  format: ({ dictionary, options }) => {
    const L = ['<?xml version="1.0" encoding="utf-8"?>', `<!-- ${CABECERA} -->`, `<!-- Tema ${options.tema}. -->`, '<resources>']
    for (const t of dictionary.allTokens.filter((t) => t.$type === 'color')) {
      const id = t.path.join('.'), v = options.tema === 'coppel-dark' ? options.oscuro[id].valor : t.$value
      if (options.tema === 'coppel-dark' && igual(v, t.$value)) continue // values-night solo lleva lo que cambia
      L.push(`    <color name="${nombreXml(id)}">${xmlColor(v)}</color>${t.$description ? ' <!-- ' + xmlEsc(t.$description) + ' -->' : ''}`)
    }
    L.push('</resources>', '')
    return L.join('\n')
  },
})
SD.registerFormat({
  name: 'dsdd/android-medidas',
  format: ({ dictionary }) => {
    const L = ['<?xml version="1.0" encoding="utf-8"?>', `<!-- ${CABECERA} -->`, '<!-- 1 px del token = 1 dp; tamaños de letra e interletrado, en sp. -->', '<resources>']
    for (const t of dictionary.allTokens.filter((t) => t.$type === 'dimension')) {
      const id = t.path.join('.')
      L.push(`    <dimen name="${nombreXml(id)}">${num(t.$value.value)}${esLetra(id) ? 'sp' : 'dp'}</dimen>`)
    }
    L.push('</resources>', '')
    return L.join('\n')
  },
})

// --- Swift
const PESO = { 100: 'ultraLight', 200: 'thin', 300: 'light', 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'heavy', 900: 'black' }
function swiftColor(cl, co) {
  const a = rgba(cl), b = rgba(co), hx = (x) => '0x' + x.hex.slice(1)
  return `Color(dsClaro: ${hx(a)}, alfa: ${num(a.a)}, oscuro: ${hx(b)}, alfaOscuro: ${num(b.a)})`
}
function swiftValor(id, tipo, v, vo) {
  switch (tipo) {
    case 'color': return [`Color`, `Color("${id}")`, true]
    case 'dimension': return ['CGFloat', num(v.value)]
    case 'number': return ['Double', num(v)]
    case 'fontWeight': return ['Font.Weight', '.' + (PESO[v] || fallar(`Swift: peso ${v} sin equivalente (${id})`))]
    case 'fontFamily': return ['[String]', `[${[].concat(v).map((f) => JSON.stringify(f)).join(', ')}]`]
    case 'duration': return ['TimeInterval', num(v.unit === 'ms' ? v.value / 1000 : v.value)]
    case 'cubicBezier': return ['DsEasing', `DsEasing(${v.map(num).join(', ')})`]
    case 'shadow': return ['[DsShadow]', `[${[].concat(v).map((s, i) => `DsShadow(color: ${swiftColor(s.color, [].concat(vo)[i].color)}, x: ${num(s.offsetX.value)}, y: ${num(s.offsetY.value)}, blur: ${num(s.blur.value)}, spread: ${num(s.spread.value)}, inset: ${!!s.inset})`).join(', ')}]`, true]
    case 'typography': return ['DsTextStyle', `DsTextStyle(size: ${num(v.fontSize.value)}, weight: .${PESO[v.fontWeight]}, lineHeight: ${num(v.fontSize.value * v.lineHeight)}, letterSpacing: ${num(v.letterSpacing.value)}, family: [${[].concat(v.fontFamily).map((f) => JSON.stringify(f)).join(', ')}])`]
  }
  fallar(`Swift: tipo sin formato «${tipo}» (${id})`)
}
SD.registerFormat({
  name: 'dsdd/swift',
  format: ({ dictionary, options }) => {
    const L = [`// ${CABECERA}`, '// Colores: los del catálogo DsTokens.xcassets, con su apariencia oscura (Color("<id del token>")).',
      '// Medidas: 1 px = 1 pt. Duraciones, en segundos.', 'import SwiftUI', '#if canImport(UIKit)', 'import UIKit', '#else', 'import AppKit', '#endif', '',
      'public struct DsShadow { public let color: Color; public let x: CGFloat; public let y: CGFloat; public let blur: CGFloat; public let spread: CGFloat; public let inset: Bool }',
      'public struct DsTextStyle { public let size: CGFloat; public let weight: Font.Weight; public let lineHeight: CGFloat; public let letterSpacing: CGFloat; public let family: [String] }',
      'public struct DsEasing { public let x1: Double; public let y1: Double; public let x2: Double; public let y2: Double',
      '    public init(_ x1: Double, _ y1: Double, _ x2: Double, _ y2: Double) { self.x1 = x1; self.y1 = y1; self.x2 = x2; self.y2 = y2 } }', '',
      'extension Color {', '    /// Color con apariencia clara y oscura, para lo que no vive en el catálogo (el color de las sombras).',
      '    init(dsClaro: UInt32, alfa: Double, oscuro: UInt32, alfaOscuro: Double) {',
      '        func c(_ h: UInt32) -> (CGFloat, CGFloat, CGFloat) { (CGFloat((h >> 16) & 0xFF) / 255, CGFloat((h >> 8) & 0xFF) / 255, CGFloat(h & 0xFF) / 255) }',
      '        let (r1, g1, b1) = c(dsClaro), (r2, g2, b2) = c(oscuro)',
      '        #if canImport(UIKit)',
      '        self.init(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: r2, green: g2, blue: b2, alpha: CGFloat(alfaOscuro)) : UIColor(red: r1, green: g1, blue: b1, alpha: CGFloat(alfa)) })',
      '        #else',
      '        self.init(NSColor(name: nil) { $0.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? NSColor(srgbRed: r2, green: g2, blue: b2, alpha: CGFloat(alfaOscuro)) : NSColor(srgbRed: r1, green: g1, blue: b1, alpha: CGFloat(alfa)) })',
      '        #endif', '    }', '}', '',
      'public enum DsTokens {']
    for (const t of dictionary.allTokens) {
      const id = t.path.join('.'), [ty, v, calculado] = swiftValor(id, t.$type, t.$value, options.oscuro[id].valor)
      const d = comentario(t.$description, '    ')
      if (d) L.push(d.replace(/\n$/, ''))
      L.push(calculado ? `    public static var ${nombreSwift(id)}: ${ty} { ${v} }` : `    public static let ${nombreSwift(id)}: ${ty} = ${v}`)
    }
    L.push('}', '')
    return L.join('\n')
  },
})

// Catálogo de colores de iOS: una carpeta .colorset por color, con su apariencia oscura. Los componentes en hexadecimal
// («0x48») para no redondear.
SD.registerAction({
  name: 'dsdd/xcassets',
  do: (dictionary, config) => {
    const base = path.join(config.buildPath, 'DsTokens.xcassets')
    fs.mkdirSync(base, { recursive: true })
    const info = { author: 'xcode', version: 1 }
    fs.writeFileSync(path.join(base, 'Contents.json'), JSON.stringify({ info }, null, 2) + '\n')
    const comp = (c) => { const x = rgba(c); const h = (n) => '0x' + n.toString(16).padStart(2, '0').toUpperCase(); return { alpha: num(x.a), blue: h(x.b), green: h(x.g), red: h(x.r) } }
    for (const t of dictionary.allTokens.filter((t) => t.$type === 'color')) {
      const id = t.path.join('.'), d = path.join(base, id + '.colorset')
      fs.mkdirSync(d, { recursive: true })
      const colors = [{ color: { 'color-space': 'srgb', components: comp(t.$value) }, idiom: 'universal' },
        { appearances: [{ appearance: 'luminosity', value: 'dark' }], color: { 'color-space': 'srgb', components: comp(config.options.oscuro[id].valor) }, idiom: 'universal' }]
      fs.writeFileSync(path.join(d, 'Contents.json'), JSON.stringify({ colors, info }, null, 2) + '\n')
    }
  },
  undo: () => {},
})

// --- Chakra UI v3: un objeto para `createSystem(defaultConfig, dsddConfig)`. Los colores y las sombras van como
// semanticTokens con su valor para `_dark`; lo demás, como tokens.
function categoriaChakra(id, tipo) {
  const ult = id.split('.').pop()
  if (tipo === 'color') return 'colors'
  if (tipo === 'shadow') return 'shadows'
  if (tipo === 'fontFamily') return 'fonts'
  if (tipo === 'fontWeight') return 'fontWeights'
  if (tipo === 'duration') return 'durations'
  if (tipo === 'cubicBezier') return 'easings'
  if (tipo === 'typography') return 'textStyles'
  if (tipo === 'number') return /line-height|^font\.1/.test(id) ? 'lineHeights' : /layer|^z-index\./.test(id) ? 'zIndex' : /opacity|^alpha\./.test(id) ? 'opacity' : null
  if (tipo === 'dimension') {
    if (/^breakpoint\./.test(id)) return 'breakpoints'
    if (/radius/.test(ult) || /^radius\./.test(id)) return 'radii'
    if (/font-size|font\.size/.test(id)) return 'fontSizes'
    if (/letter-spacing/.test(id)) return 'letterSpacings'
    if (/border-width|ring-width|line-width|halo-width|connector-width|^stroke\.|^border-width\.|^focus\.width/.test(id)) return 'borderWidths'
    return 'spacing'
  }
  return null
}
function chakraValor(id, tipo, v) {
  switch (tipo) {
    case 'color': { const x = rgba(v); return x.a === 1 ? x.hex : `rgba(${x.r}, ${x.g}, ${x.b}, ${num(x.a)})` }
    case 'dimension': return esTrazo(id) ? `${num(v.value)}px` : rem(v.value) // como el CSS: rem salvo los trazos
    case 'number': return v
    case 'fontWeight': return v
    case 'fontFamily': return [].concat(v).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ')
    case 'duration': return `${num(v.value)}${v.unit}`
    case 'cubicBezier': return `cubic-bezier(${v.map(num).join(', ')})`
    case 'shadow': return [].concat(v).map((s) => `${s.inset ? 'inset ' : ''}${num(s.offsetX.value)}px ${num(s.offsetY.value)}px ${num(s.blur.value)}px ${num(s.spread.value)}px ${chakraValor(id, 'color', s.color)}`).join(', ')
    case 'typography': return { fontFamily: chakraValor(id, 'fontFamily', v.fontFamily), fontSize: rem(v.fontSize.value), fontWeight: v.fontWeight, lineHeight: v.lineHeight, letterSpacing: rem(v.letterSpacing.value) }
  }
}
function poner(obj, ruta, hoja) { let o = obj; for (const p of ruta.slice(0, -1)) o = o[p] ??= {}; o[ruta.at(-1)] = hoja }
SD.registerFormat({
  name: 'dsdd/chakra',
  format: ({ dictionary, options }) => {
    const tokens = {}, semanticTokens = {}, textStyles = {}, breakpoints = {}, fuera = []
    for (const t of dictionary.allTokens) {
      const id = t.path.join('.'), tipo = t.$type, cat = categoriaChakra(id, tipo)
      const v = chakraValor(id, tipo, t.$value), vo = chakraValor(id, tipo, options.oscuro[id].valor)
      if (!cat) { fuera.push(id); continue }
      if (cat === 'breakpoints') { breakpoints[t.path.slice(1).join('.')] = v; continue }
      if (cat === 'textStyles') {
        // Con tamaño para móvil, el de base es ese y el de escritorio entra desde md (mobile-first, como los breakpoints de Chakra)
        if (claro[id].movil) v.fontSize = { base: rem(claro[id].movil.value), md: v.fontSize }
        poner(textStyles, rutaChakra(t.path), { value: v }); continue
      }
      const hoja = { value: igual(v, vo) ? v : { base: v, _dark: vo } }
      if (t.$description) hoja.description = t.$description
      poner(igual(v, vo) ? tokens : semanticTokens, [cat, ...rutaChakra(t.path)], hoja)
    }
    // Chakra suma los `spacing` también a `sizes`, así que las medidas sirven para width y height sin duplicarlas.
    return [`// ${CABECERA}`, '// Chakra UI v3: `createSystem(defaultConfig, dsddConfig)`. El nombre de cada token es su id: `bg="button.primary.bg.default"`.',
      '// Salvo el segmento `value`, que Chakra reserva: se escribe `value_` (`color="text-field.value_.text.default"`).',
      `// Sin categoría de Chakra (se quedan fuera, están en el CSS y en el JSON): ${fuera.length ? fuera.join(', ') : 'ninguno'}.`,
      `export const dsddConfig = ${JSON.stringify({ theme: { breakpoints, tokens, semanticTokens, textStyles } }, null, 2)}`, '', 'export default dsddConfig', ''].join('\n')
  },
})

// El árbol de tokens para Style Dictionary, desde el JSON plano del tema claro (ya resuelto: sin alias que seguir).
const arbol = {}
for (const id of ids) poner(arbol, id.split('.'), { $type: claro[id].tipo, $value: claro[id].valor, ...(claro[id].descripcion ? { $description: claro[id].descripcion } : {}) })
const opciones = { oscuro }
const sd = await SD.extend({
  tokens: arbol,
  usesDtcg: true,
  platforms: {
    android: { buildPath: path.join(SALIDA, 'android') + path.sep, transforms: [], files: [
      { destination: 'compose/DsTokens.kt', format: 'dsdd/compose', options: opciones },
      { destination: 'res/values/colors.xml', format: 'dsdd/android-colores', options: { ...opciones, tema: 'coppel-light' } },
      { destination: 'res/values-night/colors.xml', format: 'dsdd/android-colores', options: { ...opciones, tema: 'coppel-dark' } },
      { destination: 'res/values/dimens.xml', format: 'dsdd/android-medidas', options: opciones }] },
    ios: { buildPath: path.join(SALIDA, 'ios') + path.sep, transforms: [], options: opciones, actions: ['dsdd/xcassets'], files: [
      { destination: 'DsTokens.swift', format: 'dsdd/swift', options: opciones }] },
    chakra: { buildPath: path.join(SALIDA, 'chakra') + path.sep, transforms: [], files: [
      { destination: 'dsdd-chakra.mjs', format: 'dsdd/chakra', options: opciones }] },
  },
})
await sd.buildAllPlatforms()

// ---------------------------------------------------------------- 3. catalog.json
const FUENTE = path.join(RAIZ, 'fuente')
const catalogo = { $comentario: CABECERA.replace('fuente/tokens', 'los contratos de fuente/componentes y fuente/patterns'), componentes: [], patterns: [] }
for (const [clase, dir, ext] of [['componentes', 'componentes', 'contrato'], ['patterns', 'patterns', 'pattern']]) {
  for (const id of fs.readdirSync(path.join(FUENTE, dir)).sort()) {
    const f = path.join(FUENTE, dir, id, `${id}.${ext}.json`)
    if (!fs.existsSync(f)) continue
    const c = JSON.parse(fs.readFileSync(f, 'utf8'))
    const ficheros = fs.readdirSync(path.join(FUENTE, dir, id)).sort().map((x) => `fuente/${dir}/${id}/${x}`)
    const tokens = `fuente/tokens/componentes/${id}.tokens.json`
    catalogo[clase].push({ id: c.id, nombre: c.name, version: c.version, categoria: c.category ?? null, ...(c.kind ? { tipo: c.kind } : {}), ...(c.status ? { estado: c.status } : {}), descripcion: c.description ?? '',
      plataformas: c.platforms ?? {}, ...(c.partOf ? { parteDe: c.partOf } : {}), ficheros, tokens: fs.existsSync(path.join(RAIZ, tokens)) ? tokens : null })
  }
}
fs.writeFileSync(path.join(RAIZ, 'generado', 'catalog.json'), JSON.stringify(catalogo, null, 2) + '\n')

console.log(`✓ ${ids.length} tokens · CSS, JSON, Chakra, Android y iOS en generado/tokens · catálogo: ${catalogo.componentes.length} componentes y ${catalogo.patterns.length} patterns`)
