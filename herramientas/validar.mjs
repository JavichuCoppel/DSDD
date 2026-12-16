// ============================================================
// validar.mjs — ¿encaja todo? Valida la carpeta fuente/ con el MISMO código que usa el site (03/11/2026)
//
//   node validar.mjs              → errores y avisos de fuente/; sale con 1 si hay algún error
//   node validar.mjs --estricto   → además sale con 1 si hay algún aviso: es como lo llama la puerta `npm run verify`
//                                   (CDS-T116 F4, 09/12/2026: «0 errores y 0 avisos» se pedía y no mandaba)
//   node validar.mjs --control    → control positivo: rompe a propósito cada regla, una por una, sobre
//                                   copias en memoria, y exige que cada rotura se acuse con su código
//
// Lee los ficheros con el lector de Código.gs (sobre una imitación de Drive) y los juzga con Nucleo.gs:
// lo que dice este comando es lo que dirá la página «Validación» del site.
// ============================================================

import fs from 'node:fs'
import path from 'node:path'
import { leerFuenteLocal, RAIZ } from './entorno.mjs'

const { ctx, lectura } = leerFuenteLocal()
if (lectura.estado !== 'ok') { console.error('✗ No se pudo leer fuente/: ' + (lectura.mensaje || lectura.estado)); process.exit(1) }
const cargar = (ficheros) => ctx.Nucleo.cargar(ficheros)

function resumen(m) {
  const porCodigo = {}
  for (const a of m.avisos) porCodigo[a.codigo] = (porCodigo[a.codigo] || 0) + 1
  return porCodigo
}

// --------------------------------------------------------------- el nombre del sistema anterior (CDS-T83, 16/12/2026)
// No sale en nada de lo que se publica. Se busca también pegado a otra palabra (el nombre de una clase): la comprobación de antes,
// `grep -w`, no lo veía, y cuatro ficheros lo llevaron desde el 13/11/2026. Partido en dos para que este fichero no lo contenga.
const ANTERIOR = new RegExp('colt' + 'rane|bubb' + 'le(?!s)', 'i')
function nombrarAnterior(textos) {
  const fallos = []
  for (const [ruta, texto] of textos) texto.split('\n').forEach((l, i) => { if (ANTERIOR.test(l)) fallos.push(`${ruta}:${i + 1}`) })
  return fallos
}
function textosPublicados() {
  const salida = []
  const andar = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name)
    if (e.isDirectory()) andar(p); else if (/\.(md|json|gs|html|css|js|mjs|ts|kt|xml|swift|txt)$/.test(e.name)) salida.push([path.relative(RAIZ, p), fs.readFileSync(p, 'utf8')]) } }
  for (const d of ['fuente', 'generado', 'apps-script']) if (fs.existsSync(path.join(RAIZ, d))) andar(path.join(RAIZ, d))
  return salida
}

// --------------------------------------------------------------- contraste de los componentes (WCAG 2.2 AA)
// Para cada grupo de componente con <grupo>.text.<estado> y <grupo>.bg.<estado>: texto ≥ 4,5:1 sobre su fondo en
// default, hover y active (el deshabilitado está exento, 1.4.3). Un fondo transparente se mide sobre los dos fondos
// donde puede estar el componente: blanco (surface.raised), el fondo de página (surface.background.default) y el relleno gris
// sutil (surface.background.subtle), que era el valor de la página hasta el 09/12/2026, cuando la página pasó a blanco.
// El anillo <grupo>.focus-ring, ≥ 3:1 sobre esos dos fondos y sobre el fondo primario (surface.background.primary), donde también
// puede estar (1.4.11 y 2.4.13); y los tres focus.color.*, sobre las tres. Hasta la v6.18.0 el anillo no se medía sobre el primario y
// en Coppel Light daba 2,91:1 sin que nada lo acusara (CDS-T69, 22/11/2026).
// Los grupos que van sobre la superficie invertida (las variantes `*-inverse` y el título del Toast) se miden solo sobre ella
// (surface.inverse.default), texto, icono y anillo: nunca se pintan sobre las claras (CDS-T76, 15/12/2026).
const SOBRE_INVERTIDA = /^(?:[a-z-]+\.[a-z-]+-inverse|toast\.title)$/
function luminancia(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
export function contraste(a, b) { const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
function revisarContraste(m) {
  const fallos = [], col = (k) => m.tokens[k] && m.tokens[k].final
  const fondos = ['surface.raised', 'surface.background.default', 'surface.background.subtle'].map((k) => [k, col(k) && col(k).hex]).filter((x) => x[1])
  if (fondos.length !== 3) return { fallos: ['no encuentro surface.raised, surface.background.default y surface.background.subtle'], medidas: 0 }
  const primario = col('surface.background.primary')
  if (!primario) return { fallos: ['no encuentro surface.background.primary'], medidas: 0 }
  const fondosAnillo = [...fondos, ['surface.background.primary', primario.hex]]
  const invertida = col('surface.inverse.default')
  if (!invertida) return { fallos: ['no encuentro surface.inverse.default'], medidas: 0 }
  const INV = [['surface.inverse.default', invertida.hex]]
  const bajo = (g) => (SOBRE_INVERTIDA.test(g) ? INV : fondos), bajoAnillo = (g) => (SOBRE_INVERTIDA.test(g) ? INV : fondosAnillo)
  let medidas = 0
  for (const k of ['focus.color.default', 'focus.color.danger', 'focus.color.neutral']) {
    const a = col(k)
    if (!a) { fallos.push(`${k} no existe`); continue }
    for (const [n, h] of fondosAnillo) { medidas++; const r = contraste(a.hex, h); if (r < 3) fallos.push(`${k} sobre ${n}: ${r.toFixed(2)}:1 (mín. 3)`) }
  }
  // Lo elegido sin relleno (la etiqueta de una pestaña), sobre las superficies y los dos sombreados, donde el azul de acción no llega; y lo
  // que va sobre la superficie invertida (CDS-T76). Aquí y no en los roles, que en Coppel Light solo informan
  const pareja = (a, b, min) => { if (!col(a) || !col(b)) { fallos.push(`${a} o ${b} no existe`); return } medidas++; const r = contraste(col(a).hex, col(b).hex); if (r < min) fallos.push(`${a} sobre ${b}: ${r.toFixed(2)}:1 (mín. ${min})`) }
  for (const s of [...fondosAnillo.map((x) => x[0]), 'surface.states.hover-subtle', 'surface.states.active-subtle']) pareja('text.selected', s, 4.5)
  for (const k of ['focus.color.inverse', ...['success', 'error', 'warning', 'information'].map((e) => `icon.states.${e}.inverse`)]) pareja(k, 'surface.inverse.default', 3)
  const grupos = new Set(Object.keys(m.tokens).filter((k) => m.tokens[k].nivel === 'componente' && /\.text\.default$/.test(k)).map((k) => k.replace(/\.text\.default$/, '')))
  for (const g of grupos) {
    // Un grupo sin hover, como las variantes del Alert, no es interactivo: solo se mide su reposo
    const interactivo = ['bg', 'text', 'border'].some((p) => m.tokens[`${g}.${p}.hover`])
    for (const e of interactivo ? ['default', 'hover', 'active'] : ['default']) {
      const tx = col(`${g}.text.${e}`), bg = col(`${g}.bg.${e}`)
      if (!tx) { fallos.push(`${g}.text.${e} no existe`); continue }
      const sobre = bg && !(bg.alpha < 1) ? [[`${g}.bg.${e}`, bg.hex]] : bajo(g)
      for (const [n, h] of sobre) { medidas++; const r = contraste(tx.hex, h); if (r < 4.5) fallos.push(`${g}.text.${e} sobre ${n}: ${r.toFixed(2)}:1 (mín. 4,5)`) }
    }
    const anillo = col(`${g}.focus-ring`)
    if (anillo) for (const [n, h] of bajoAnillo(g)) { medidas++; const r = contraste(anillo.hex, h); if (r < 3) fallos.push(`${g}.focus-ring sobre ${n}: ${r.toFixed(2)}:1 (mín. 3)`) }
  }
  // Un icono con sombreado propio pide 3:1 sobre él en cada estado
  for (const k of Object.keys(m.tokens).filter((x) => m.tokens[x].nivel === 'componente' && /\.bg\.(hover|active)$/.test(x))) {
    const g = k.replace(/\.bg\.(hover|active)$/, ''), ic = col(`${g}.icon.default`), bg = col(k)
    if (!ic || !bg || bg.alpha < 1) continue
    medidas++; const r = contraste(ic.hex, bg.hex); if (r < 3) fallos.push(`${g}.icon.default sobre ${k}: ${r.toFixed(2)}:1 (mín. 3)`)
  }
  // Un icono que informa pide 3:1 sobre su fondo. Un grupo sin texto, como cerrar, mide además su anillo
  for (const k of Object.keys(m.tokens).filter((x) => m.tokens[x].nivel === 'componente' && /\.icon\.default$/.test(x))) {
    const g = k.replace(/\.icon\.default$/, ''), ic = col(k), bg = col(`${g}.bg.default`), anillo = !grupos.has(g) && col(`${g}.focus-ring`)
    const sobre = bg && !(bg.alpha < 1) ? [[`${g}.bg.default`, bg.hex]] : bajo(g)
    for (const [n, h] of sobre) { medidas++; const r = contraste(ic.hex, h); if (r < 3) fallos.push(`${k} sobre ${n}: ${r.toFixed(2)}:1 (mín. 3)`) }
    if (anillo) for (const [n, h] of bajoAnillo(g)) { medidas++; const r = contraste(anillo.hex, h); if (r < 3) fallos.push(`${g}.focus-ring sobre ${n}: ${r.toFixed(2)}:1 (mín. 3)`) }
  }
  return { fallos, medidas }
}

// --------------------------------------------------------------- el pulsado no se ve como el cursor (CDS-T76, 16/12/2026)
// Al subir el gris del cursor en un semántico, el Checkbox, el Radio, el Switch y el Tag se quedaron con el mismo contorno en los dos
// estados y nada lo acusó: cada color, por separado, cumplía su contraste. En cada grupo con los dos estados, alguna parte cambia.
// Los que no cambian a propósito, con su motivo; si uno empieza a cambiar, sobra de la lista y también falla
const MISMO_PULSADO = {
  'bottom-nav-item.unselected.label': 'cambia el fondo de la píldora',
  'checkbox.unchecked-invalid': 'cambia el halo', 'checkbox.checked-invalid': 'cambia el halo',
  'radio.unchecked-invalid': 'cambia el halo', 'radio.checked-invalid': 'cambia el halo',
  'segmented-button-item.selected': 'el elegido ya lo está: pulsarlo no hace nada',
  'table-row.default': 'la fila no se pulsa',
}
function revisarPulsado(m) {
  const grupos = {}, fallos = []
  for (const k of Object.keys(m.tokens)) {
    const x = m.tokens[k].nivel === 'componente' && k.match(/^(.+)\.([^.]+)\.hover$/), h = x && m.tokens[k].final, a = x && m.tokens[`${x[1]}.${x[2]}.active`]
    if (!h || !h.hex || !a || !a.final) continue
    const g = (grupos[x[1]] = grupos[x[1]] || { distinta: false })
    if (h.hex !== a.final.hex || (h.alpha ?? 1) !== (a.final.alpha ?? 1)) g.distinta = true
  }
  for (const [g, { distinta }] of Object.entries(grupos)) {
    if (!distinta && !MISMO_PULSADO[g]) fallos.push(`${g}: el pulsado es igual que el cursor en todas sus partes`)
    if (distinta && MISMO_PULSADO[g]) fallos.push(`${g}: está en MISMO_PULSADO y su pulsado ya cambia`)
  }
  for (const g of Object.keys(MISMO_PULSADO)) if (!grupos[g]) fallos.push(`${g}: está en MISMO_PULSADO y no existe`)
  return { fallos, medidas: Object.keys(grupos).length }
}

// Roles que ningún componente tiene por qué usar: texto e iconos sobre las superficies del tema
const TEXTOS_ROL = ['text.heading.default', 'text.body.default', 'text.body.secondary', 'text.link.default', 'text.link.hover', 'text.placeholder',
  ...['success', 'error', 'warning', 'information'].flatMap((t) => [`text.states.${t}.default`, `text.states.${t}.deep`])]
const GRAFICOS_ROL = ['icon.default', 'border.default', ...['success', 'error', 'warning', 'information'].map((t) => `icon.states.${t}.strong`)]
function revisarRoles(m) {
  const fallos = [], col = (k) => m.tokens[k] && m.tokens[k].final
  const superficies = ['surface.background.default', 'surface.background.subtle', 'surface.background.primary', 'surface.raised']
  let medidas = 0
  const medir = (a, b, min) => { if (!col(a) || !col(b)) { fallos.push(`${a} o ${b} no existe`); return } medidas++; const r = contraste(col(a).hex, col(b).hex); if (r < min) fallos.push(`${a} sobre ${b}: ${r.toFixed(2)}:1 (mín. ${min})`) }
  for (const s of superficies) { for (const t of TEXTOS_ROL) medir(t, s, 4.5); for (const g of GRAFICOS_ROL) medir(g, s, 3) }
  medir('text.body.inverse', 'surface.inverse.default', 4.5); medir('text.heading.inverse', 'surface.inverse.default', 4.5); medir('icon.inverse', 'surface.inverse.default', 3) // surface.background.secondary, obsoleto desde la v3.2.0 (CDS-T15)
  return { fallos, medidas }
}

if (!process.argv.includes('--control')) {
  const m = cargar(lectura.ficheros)
  console.log(`${Object.keys(lectura.ficheros).length} ficheros · ${Object.keys(m.tokens).length} tokens · ${Object.keys(m.componentes).length} componente(s)`)
  for (const a of m.avisos.filter((a) => a.gravedad === 'error')) console.log(`  ✗ ${a.codigo}  ${a.archivo}  ${a.donde}  — ${a.mensaje}`)
  const avisos = m.avisos.filter((a) => a.gravedad === 'aviso')
  const porCodigo = resumen({ avisos })
  for (const [k, n] of Object.entries(porCodigo)) console.log(`  ⚠ ${k} × ${n}`)
  if (process.argv.includes('--detalle')) for (const a of avisos) console.log(`     ${a.codigo}  ${a.archivo}  ${a.donde}  — ${a.mensaje}`)
  console.log(`${m.errores} errores · ${m.advertencias} avisos`)
  const c = revisarContraste(m)
  for (const f of c.fallos) console.log(`  ✗ CONTRASTE  ${f}`)
  console.log(`contraste: ${c.medidas - c.fallos.length} de ${c.medidas} parejas cumplen WCAG 2.2 AA`)
  let temasMal = 0
  for (const t of Object.values(m.temas)) {
    const ct = revisarContraste(t), rt = revisarRoles(t), rl = revisarRoles(m)
    for (const f of [...ct.fallos, ...rt.fallos]) console.log(`  ✗ CONTRASTE ${t.nombre}  ${f}`)
    temasMal += ct.fallos.length + rt.fallos.length + (ct.medidas && rt.medidas && t.aplicados === t.esperados ? 0 : 1)
    console.log(`${t.nombre}: ${t.aplicados} de ${t.esperados} semánticos · contraste ${ct.medidas - ct.fallos.length} de ${ct.medidas} · roles ${rt.medidas - rt.fallos.length} de ${rt.medidas}`)
    console.log(`Coppel Light, los mismos roles: ${rl.medidas - rl.fallos.length} de ${rl.medidas} (informativo)`)
  }
  let pulsadoMal = 0
  for (const [n, t] of [['Coppel Light', m], ...Object.values(m.temas).map((x) => [x.nombre, x])]) {
    const p = revisarPulsado(t)
    for (const f of p.fallos) console.log(`  ✗ PULSADO ${n}  ${f}`)
    pulsadoMal += p.fallos.length + (p.medidas ? 0 : 1)
    console.log(`${n}: pulsado distinto del cursor en ${p.medidas - Object.keys(MISMO_PULSADO).length - p.fallos.length} grupos de ${p.medidas}, y ${Object.keys(MISMO_PULSADO).length} iguales a propósito`)
  }
  const textos = textosPublicados(), anterior = nombrarAnterior(textos)
  for (const f of anterior) console.log(`  ✗ NOMBRE-ANTERIOR  ${f}`)
  console.log(`nombre del sistema anterior: ${anterior.length} en ${textos.length} ficheros`)
  const avisosMandan = process.argv.includes('--estricto') && m.advertencias > 0
  if (avisosMandan) console.log(`✗ --estricto: ${m.advertencias} aviso(s); la puerta exige cero`)
  process.exit(m.errores || avisosMandan || anterior.length || !textos.length || pulsadoMal || c.fallos.length || !c.medidas || temasMal || !Object.keys(m.temas).length ? 1 : 0)
}

// --------------------------------------------------------------- control positivo
const base = lectura.ficheros
const json = (r) => JSON.parse(base[r].texto)
function con(ruta, texto) { return { ...base, [ruta]: { ...base[ruta], texto } } }
function conJson(ruta, cambiar) { const d = json(ruta); cambiar(d); return con(ruta, JSON.stringify(d, null, 2)) }
function conTexto(ruta, de, a) { const t = base[ruta].texto; if (!t.includes(de)) throw new Error(`control muerto: «${de}» no está en ${ruta}`); return con(ruta, t.replace(de, a)) }
const RD = 'componentes/radio/radio.contrato.json', RDG = 'componentes/radio/radio.guia.md', RGC = 'componentes/radio-group/radio-group.contrato.json'
// El motivo de systemRendered en los mutantes de C-SISTEMA: un texto que la regla acepta, para que solo falle la rama que se rompe
const SISTEMA_BIEN = 'Prueba: el control nativo del sistema, con su aspecto.'
// Lo pinta un proveedor (norma 1.6.0, CDS-T118): Stories, el widget de Storyly, en sus tres plataformas
const SC = 'componentes/stories/stories.contrato.json', SA = 'componentes/stories/stories.android.md'
const sinSeccionProveedor = () => { const t = base[SA].texto, s = t.replace(/\n## Configuración del proveedor\n[\s\S]*?(?=\n## )/, ''); if (s === t) throw new Error('control muerto: stories.android.md ya no tiene «Configuración del proveedor»'); return con(SA, s) }
const P = 'tokens/primitivos.tokens.json', S = 'tokens/semanticos.tokens.json', B = 'tokens/componentes/button.tokens.json', C = 'componentes/button/button.contrato.json', G = 'componentes/button/button.guia.md', A = 'paginas/accesibilidad/pautas.md', AL = 'componentes/alert/alert.contrato.json'

const TE = 'tokens/temas/coppel-dark.tokens.json', R = 'tokens/dsdd.resolver.json'
// Norma 1.3.0 (CDS-T33, 17/11/2026): el BottomNav llevado a la 1.3.0, con la sección de convenciones dada en sus dos documentos o sin ella
const BN = 'componentes/bottom-nav/bottom-nav.contrato.json', BNA = 'componentes/bottom-nav/bottom-nav.android.md', BNI = 'componentes/bottom-nav/bottom-nav.ios.md'
// Desde la v6.1.0 el BottomNav está en la 1.3.0 con su sección: los mutantes se la quitan, o le quitan una línea, en los dos documentos
function sinNavegacion(cambia) {
  const f = conJson(BN, (d) => { if (d.schemaVersion !== '1.3.0') throw new Error('control muerto: el BottomNav no está en la norma 1.3.0') })
  for (const r of [BNA, BNI]) { const t = f[r].texto, n = cambia(t); if (n === t) throw new Error(`control muerto: ${r} no cambia`); f[r] = { ...f[r], texto: n } }
  return f
}
const prop = (d, parte, nombre) => { const x = d[parte].find((p) => p.name === nombre); if (!x) throw new Error(`control muerto: no hay ${parte}.${nombre}`); return x }
// Patterns (CDS-T29): la ProductCard y el Header, rotos de uno en uno
const PC = 'patterns/product-card/product-card.pattern.json', PCG = 'patterns/product-card/product-card.guia.md', HD = 'patterns/header/header.pattern.json'
const pieza = (d, n) => { const x = d.parts.find((p) => p.name === n); if (!x) throw new Error(`control muerto: no hay pieza ${n}`); return x }
const OT = 'patterns/otp/otp.pattern.json', OTG = 'patterns/otp/otp.guia.md'
// Norma de patterns 1.2.0 (CDS-T99, 06/12/2026): el OTP convertido en una guía bien formada (no es pieza de ningún pattern: una guía no puede serlo), sin piezas, con lo que usa y su
// guía con «Cómo se resuelve». Es el control positivo de los mutantes de P-TIPO: no hay ninguna guía real todavía (la primera, CDS-T62)
function comoGuia(cambiaJson = () => {}, cambiaGuia = (g) => g.replace('## Anatomía', '## Cómo se resuelve')) {
  const f = conJson(OT, (d) => { if (d.kind !== 'composition') throw new Error('control muerto: el OTP no es una composición'); d.kind = 'guideline'; delete d.parts; d.uses = [{ component: 'button', description: 'Prueba: la acción.' }]; cambiaJson(d) })
  const g = base[OTG].texto; if (!g.includes('## Anatomía')) throw new Error('control muerto: la guía del OTP no tiene Anatomía')
  return { ...f, [OTG]: { ...f[OTG], texto: cambiaGuia(g) } }
}
const otroPattern = (id) => ({ name: 'nested', pattern: id, required: false, order: 99, description: 'Mutante: otro pattern como pieza.' })
const roturas = [
  ['pattern con una pieza que no es un componente', 'P-PIEZA', () => conJson(PC, (d) => { pieza(d, 'price').component = 'precio' })],
  ['pattern con un valor de config que su componente no admite', 'P-CONFIG', () => conJson(PC, (d) => { pieza(d, 'action').config.variant = 'brand' })],
  ['pattern con una pieza en un slot que no existe', 'P-SLOT', () => conJson(PC, (d) => { pieza(d, 'image').in = 'container.footer' })],
  ['pattern en una plataforma donde una pieza obligatoria no aplica', 'P-PLATAFORMA', () => conJson(HD, (d) => { d.platforms.android = 'beta'; delete d.notApplicable.android; pieza(d, 'search').component = 'bottom-nav' })],
  ['pattern que no aplica sin su motivo', 'P-PLATAFORMA', () => conJson(HD, (d) => { delete d.notApplicable.ios })],
  ['pattern sin owner', 'P-CAMPO', () => conJson(PC, (d) => { delete d.owner })],
  ['guía de pattern sin Accesibilidad', 'P-SECCION', () => conTexto(PCG, '## Accesibilidad', '## Accesible')],
  ['pattern con un valor de config de otro tipo', 'P-CONFIG', () => conJson(PC, (d) => { pieza(d, 'container').config.pressable = 'false' })],
  ['pattern con una pieza dentro de una pieza que no existe', 'P-SLOT', () => conJson(PC, (d) => { pieza(d, 'image').in = 'caja.body' })],
  ['pattern con una pieza dentro de un recurso, que no tiene slots', 'P-SLOT', () => conJson(HD, (d) => { pieza(d, 'search').in = 'logo.body' })],
  ['pattern cuyo id no es el de su carpeta', 'P-CAMPO', () => conJson(PC, (d) => { d.id = 'productcard' })],
  ['guía de pattern con secciones fuera de orden', 'P-SECCION', () => { const t = base[PCG].texto, a = t.indexOf('## Cuándo usarlo'), b = t.indexOf('## Cuándo no usarlo'), c = t.indexOf('## Anatomía'); if (a < 0 || b < 0 || c < 0) throw new Error('control muerto: la guía de la ProductCard no tiene sus secciones'); return con(PCG, t.slice(0, a) + t.slice(b, c) + t.slice(a, b) + t.slice(c)) }],
  // Norma de patterns 1.1.0 (CDS-T67, 29/11/2026): una pieza que es otro pattern. Cada mutante parte de una pieza bien formada (la
  // LoginCard u la OTP, opcionales, con la norma 1.1.0) y rompe una sola cosa
  ['pattern con una pieza que es un pattern que no existe', 'P-PIEZA', () => conJson(PC, (d) => { d.parts.push(otroPattern('no-existe')) })],
  ['pattern que se contiene a sí mismo', 'P-PIEZA', () => conJson(PC, (d) => { d.parts.push(otroPattern('product-card')) })],
  ['pieza pattern con la norma 1.0.0', 'P-PIEZA', () => conJson(PC, (d) => { d.schemaVersion = '1.0.0'; delete d.kind; d.parts.push(otroPattern('otp')) })],
  ['pieza pattern con config', 'P-CONFIG', () => conJson(PC, (d) => { d.parts.push({ ...otroPattern('otp'), config: { variant: 'primary' } }) })],
  ['pieza dentro de una pieza que es un pattern', 'P-SLOT', () => conJson(PC, (d) => { d.parts.push(otroPattern('otp')); pieza(d, 'badge').in = 'nested.body' })],
  ['pieza pattern obligatoria que no aplica donde está el pattern', 'P-PLATAFORMA', () => conJson(PC, (d) => { d.parts.push({ ...otroPattern('login-card'), required: true }) })],
  ['dos patterns que se contienen el uno al otro', 'P-PIEZA', () => { const f = conJson(PC, (d) => { d.parts.push(otroPattern('otp')) }); const o = json(OT); o.parts.push(otroPattern('product-card')); return { ...f, [OT]: { ...f[OT], texto: JSON.stringify(o, null, 2) } } }],
  ['pieza que nombra un componente y un pattern a la vez', 'P-PIEZA', () => conJson(PC, (d) => { d.parts.push({ ...otroPattern('otp'), component: 'button' }) })],
  // Norma de patterns 1.2.0 (CDS-T99): el tipo
  ['pattern de la norma 1.2.0 sin tipo', 'P-TIPO', () => conJson(PC, (d) => { delete d.kind })],
  ['pattern con tipo y la norma 1.1.0', 'P-TIPO', () => conJson(PC, (d) => { d.schemaVersion = '1.1.0' })],
  ['pattern con un tipo que no existe', 'P-TIPO', () => conJson(PC, (d) => { d.kind = 'organism' })],
  ['guía con piezas', 'P-TIPO', () => comoGuia((d) => { d.parts = json(OT).parts })],
  ['guía sin lo que usa', 'P-TIPO', () => comoGuia((d) => { delete d.uses })],
  ['composición con lo que usa una guía', 'P-TIPO', () => conJson(PC, (d) => { d.uses = [{ component: 'button', description: 'Prueba.' }] })],
  ['pieza que es una plantilla', 'P-TIPO', () => conJson(OT, (d) => { d.parts.push(otroPattern('empty-page')) })],
  ['guía que usa un componente que no existe', 'P-PIEZA', () => comoGuia((d) => { d.uses[0].component = 'no-existe' })],
  ['guía sin «Cómo se resuelve»', 'P-SECCION', () => comoGuia(undefined, (g) => g)],
  ['descripción de token con comillas de código', 'E-DESC-FIGMA', () => conJson('tokens/componentes/carousel.tokens.json', (d) => { d.carousel.peek.$description += ' (`spacing.32`)' })],
  ['referencia rota', 'E-REF-ROTA', () => conJson(B, (d) => { d.button.primary.bg.default.$value = '{color.blue.999}' })],
  ['referencia a un grupo', 'E-REF-GRUPO', () => conJson(B, (d) => { d.button.primary.bg.default.$value = '{color.blue}' })],
  ['hex que no coincide', 'E-VALOR', () => conJson(P, (d) => { d.color.blue['500'].$value.hex = '#FF0000' })],
  ['hex de 3 dígitos', 'E-VALOR', () => conJson(P, (d) => { d.color.blue['500'].$value.hex = '#F00' })],
  ['color como texto', 'E-VALOR', () => conJson(P, (d) => { d.color.blue['500'].$value = '#1C42E8' })],
  ['dimensión en em', 'E-VALOR', () => conJson(P, (d) => { d.space['16'].$value.unit = 'em' })],
  ['sin $value', 'E-GRUPO-VACIO', () => conJson(B, (d) => { delete d.button.primary.bg.default.$value })],
  ['fecha en la descripción de un semántico', 'E-HISTORIA', () => conJson(S, (d) => { if (typeof d.surface.raised.$description !== 'string') throw new Error('control muerto: surface.raised sin descripción'); d.surface.raised.$description += ' (17/11/2026)' })],
  ['fecha en el $deprecated de un semántico', 'E-HISTORIA', () => conJson(S, (d) => { if (!d.surface.raised) throw new Error('control muerto: no hay surface.raised'); d.surface.raised.$deprecated = 'Usar otro desde el 01/12/2026.' })],
  ['nombre con punto', 'E-NOMBRE', () => conJson(P, (d) => { d.color['blue.x'] = { $value: d.color.blue['500'].$value } })],
  ['tipo desconocido', 'E-TIPO', () => conJson(P, (d) => { d.color.$type = 'colour' })],
  ['ciclo', 'E-CICLO', () => conJson(B, (d) => { d.button.primary.bg.default.$value = '{button.primary.text.default}'; d.button.primary.text.default.$value = '{button.primary.bg.default}' })],
  ['tipo distinto del referenciado', 'E-REF-TIPO', () => conJson(B, (d) => { d.button.radius.$value = '{color.blue.500}' })],
  ['token duplicado entre ficheros', 'E-DUPLICADO', () => conJson(S, (d) => { d.button = { extra: { $type: 'color', $value: '{color.blue.500}' } }; d.button.primary = { bg: { default: { $type: 'color', $value: '{color.blue.500}' } } } })],
  ['semántico que apunta a componente', 'E-NIVEL', () => conJson(S, (d) => { d.border.disabled.$value = '{button.primary.bg.default}' })],
  ['JSON roto', 'E-JSON', () => con(B, base[B].texto.replace(/}\s*$/, ''))],
  ['evento dentro de config', 'C-EVENTO', () => conJson(C, (d) => { d.config.push({ name: 'onHover', type: 'event', description: 'Prueba' }) })],
  ['value repetido en state', 'C-VALUE', () => conJson(C, (d) => { d.state.push({ name: 'value', type: 'string', description: 'Prueba' }) })],
  ['patrón de token que no existe', 'C-TOKEN', () => conJson(C, (d) => { prop(d, 'config', 'size').tokens = ['button.talla.*'] })],
  ['default fuera de values', 'C-PROP', () => conJson(C, (d) => { prop(d, 'config', 'variant').default = 'principal' })],
  ['tokenGroups con un grupo que no existe', 'C-TOKEN', () => conJson(C, (d) => { prop(d, 'config', 'variant').tokenGroups['secondary-neutral'] = 'button.neutro' })],
  ['tokenGroups sin una variante', 'C-PROP', () => conJson(C, (d) => { delete prop(d, 'config', 'variant').tokenGroups.danger })],
  ['estado de plataforma inválido', 'C-ESTADO', () => conJson(C, (d) => { d.platforms.web = 'lista' })],
  // Una plataforma que no aplica (norma 1.1.0, 15/11/2026)
  ['no aplica sin motivo', 'C-NOAPLICA', () => conJson(C, (d) => { d.platforms.ios = 'not-applicable' })],
  ['motivo sin no aplica', 'C-NOAPLICA', () => conJson(C, (d) => { d.notApplicable = { ios: 'Prueba.' } })],
  ['no aplica con la norma 1.0.0', 'C-NOAPLICA', () => conJson(C, (d) => { d.platforms.ios = 'not-applicable'; d.notApplicable = { ios: 'Prueba.' } })],
  ['no aplica y su documento sigue', 'C-PLATAFORMA', () => conJson(C, (d) => { d.platforms.ios = 'not-applicable'; d.notApplicable = { ios: 'Prueba.' } })],
  ['no aplica en una tecnología', 'C-ESTADO', () => conTexto('componentes/button/button.web.md', 'status: beta', 'status: not-applicable')],
  ['contrato JSON roto', 'C-JSON', () => con(C, base[C].texto.replace(/}\s*$/, ''))],
  ['campo del contrato que la norma no prevé', 'C-CAMPO', () => conJson(C, (d) => { d.theme = 'dark' })],
  ['contrato sin rules', 'C-CAMPO', () => conJson(C, (d) => { delete d.rules })],
  ['contrato sin owner', 'C-CAMPO', () => conJson(C, (d) => { delete d.owner })],
  ['contrato sin interactions', 'C-CAMPO', () => conJson(C, (d) => { delete d.interactions })],
  ['category desconocida', 'C-CAMPO', () => conJson(C, (d) => { d.category = 'botones' })],
  ['nombre repetido dentro de una parte', 'C-PROP', () => conJson(C, (d) => { d.data.push({ ...prop(d, 'data', 'label') }) })],
  ['values en algo que no es enum', 'C-PROP', () => conJson(C, (d) => { prop(d, 'state', 'disabled').values = ['si'] })],
  ['evento sin la forma onAlgo', 'C-EVENTO', () => conJson(C, (d) => { d.events.push({ name: 'pressed', type: 'event', description: 'Prueba' }) })],
  // La API por quién controla cada valor (12/11/2026): una rotura por cada regla
  ['contrato con otra versión de la norma', 'C-CAMPO', () => conJson(C, (d) => { d.schemaVersion = '0.9.0' })],
  ['contrato sin anatomy', 'C-CAMPO', () => conJson(C, (d) => { delete d.anatomy })],
  ['parte de anatomy repetida', 'C-PARTE', () => conJson(C, (d) => { d.anatomy.push({ ...d.anatomy[0] }) })],
  ['parte de anatomy con una clase que no existe', 'C-PARTE', () => conJson(C, (d) => { d.anatomy[1].kind = 'boton' })],
  ['presentWhen hacia una propiedad que no existe', 'C-REF', () => conJson(C, (d) => { d.anatomy.find((a) => a.name === 'leading-icon').presentWhen = 'data.leftIcon' })],
  ['part que no está en anatomy', 'C-REF', () => conJson(C, (d) => { prop(d, 'data', 'label').part = 'texto' })],
  ['interacción en una parte que no existe', 'C-INTERACCION', () => conJson(C, (d) => { d.interactions.boton = ['hover'] })],
  ['interacción en una parte que no es interactive', 'C-INTERACCION', () => conJson(C, (d) => { d.interactions.etiqueta = ['hover'] })],
  ['interacción fuera del vocabulario', 'C-CAMPO', () => conJson(C, (d) => { d.interactions.contenedor = ['active'] })],
  ['overrides hacia un evento que no existe', 'C-REF', () => conJson(C, (d) => { prop(d, 'state', 'disabled').overrides = ['events.onClick'] })],
  ['overrides fuera de state', 'C-PROP', () => conJson(C, (d) => { prop(d, 'config', 'variant').overrides = ['interactions'] })],
  ['evento sin payload', 'C-EVENTO', () => conJson(C, (d) => { delete prop(d, 'events', 'onPress').payload })],
  ['maxWords en algo que no es texto', 'C-PROP', () => conJson(C, (d) => { prop(d, 'config', 'size').maxWords = 3 })],
  ['accessibility en el formato anterior', 'C-CAMPO', () => conJson(C, (d) => { d.accessibility = d.accessibility.properties })],
  ['constraint hacia una propiedad que no existe', 'C-REF', () => conJson(C, (d) => { d.constraints.push({ when: { 'state.loading': true }, require: { anyOf: ['data.startIcon', 'data.endIcon'] }, severity: 'error', message: 'Restricción de prueba.' }); d.constraints[0].require.anyOf = ['data.startIcon', 'data.icono'] })],
  ['constraint con un valor que su propiedad no admite', 'C-VALOR', () => conJson('componentes/segmented-button/segmented-button.contrato.json', (d) => { d.constraints[0].when['config.type'] = 'imagen' })],
  ['constraint que compara un boolean con un texto', 'C-VALOR', () => conJson('componentes/segmented-button/segmented-button.contrato.json', (d) => { d.constraints[0].when = { 'config.fullWidth': 'true' } })],
  ['constraint sin severity', 'C-RESTRICCION', () => conJson(C, (d) => { d.constraints.push({ when: { 'state.loading': true }, require: { anyOf: ['data.startIcon', 'data.endIcon'] }, severity: 'error', message: 'Restricción de prueba.' }); delete d.constraints[0].severity })],
  ['validation en algo que no es un campo', 'C-CAMPO', () => conJson(C, (d) => { d.validation = { checks: ['required'], showOn: 'blur', sets: 'state.disabled', message: 'data.label' } })],
  ['parte de anatomy que no está en la guía', 'C-ANATOMIA', () => conJson(C, (d) => { d.anatomy.push({ name: 'sombra', kind: 'container', description: 'Prueba' }) })],
  ['parte de la guía que no está en anatomy', 'C-ANATOMIA', () => conJson(C, (d) => { d.anatomy = d.anatomy.filter((a) => a.name !== 'loading-indicator') })],
  ['binding con un evento de cambio que no existe', 'C-BINDING', () => conJson(AL, (d) => { d.bindings[0].changeEvent = 'onCerrar' })],
  ['un valor en bindings y en state', 'C-PROP', () => conJson(AL, (d) => { d.state.push({ name: 'open', type: 'boolean', description: 'Prueba' }) })],
  // Norma 1.2.0 (15/11/2026), al principio de su parte para que no salte C-ORDEN: una list solo en config, con items de texto, default lista y la norma 1.2.0; un tipo inventado, en ningún sitio
  ['tipo de propiedad inventado', 'C-PROP', () => conJson(C, (d) => { d.config.push({ name: 'fecha', type: 'date', description: 'Prueba' }) })],
  ['list en state', 'C-PROP', () => conJson(C, (d) => { d.schemaVersion = '1.2.0'; d.state.unshift({ name: 'fechas', type: 'list', items: 'string', description: 'Prueba' }) })],
  ['list en data', 'C-PROP', () => conJson(C, (d) => { d.schemaVersion = '1.2.0'; d.data.unshift({ name: 'fechas', type: 'list', items: 'string', description: 'Prueba' }) })],
  ['list de config sin items', 'C-PROP', () => conJson(C, (d) => { d.schemaVersion = '1.2.0'; d.config.push({ name: 'fechas', type: 'list', description: 'Prueba' }) })],
  ['list de config con un default que no es lista', 'C-PROP', () => conJson(C, (d) => { d.schemaVersion = '1.2.0'; d.config.push({ name: 'fechas', type: 'list', items: 'string', default: '2026-08-16', description: 'Prueba' }) })],
  ['items en algo que no es list', 'C-PROP', () => conJson(C, (d) => { prop(d, 'config', 'size').items = 'string' })],
  ['list en config con la norma 1.1.0', 'C-CAMPO', () => conJson(C, (d) => { d.config.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba' }) })],
  // Un hijo que no se usa suelto (partOf, 13/11/2026)
  ['partOf mal escrito', 'C-CAMPO', () => conJson(RD, (d) => { d.partOf = 'Radio Group' })],
  ['hijo de un padre que no existe', 'C-PADRE', () => conJson(RD, (d) => { d.partOf = 'grupo-radio' })],
  ['hijo de un hijo', 'C-PADRE', () => conJson(RGC, (d) => { d.partOf = 'radio' })],
  // Un componente tipográfico (13/11/2026): sin tokens de componente; cualquier otro, con ellos
  ['componente tipográfico con tokens de componente', 'C-TIPOGRAFIA', () => conJson(C, (d) => { d.category = 'typography' })],
  ['componente que no es tipográfico sin tokens de componente', 'C-TIPOGRAFIA', () => { const f = { ...base }; delete f[B]; return f }],
  ['hijo con una sección de Uso', 'C-SECCION', () => conTexto(RDG, '## Variantes y jerarquías\n', '## Cuándo usarlo\n\n- Prueba.\n\n## Variantes y jerarquías\n')],
  ['falta la guía', 'C-SECCION', () => { const f = { ...base }; delete f[G]; return f }],
  ['falta una sección de la guía', 'C-SECCION', () => conTexto(G, '## Decisiones\n', '## Historial\n')],
  ['sección de la guía fuera de orden', 'W-SECCION', () => conTexto(G, '## Casos de uso\n', '## Otra cosa\n\n## Casos de uso\n'), 'aviso'],
  ['reglas del contrato distintas de la guía', 'W-REGLAS', () => conJson(C, (d) => { d.rules.never.pop() }), 'aviso'],
  ['contrato en el formato anterior junto al JSON', 'W-DUPLICADO', () => ({ ...base, 'componentes/button/button.contrato.md': { ...base[G], texto: '---\nid: button\n---\n' } }), 'aviso'],
  ['falta una implementación de plataforma', 'C-PLATAFORMA', () => { const f = { ...base }; delete f['componentes/button/button.ios.md']; return f }],
  ['plataforma con otro componente', 'C-PLATAFORMA', () => conTexto('componentes/button/button.web.md', 'component: button', 'component: boton')],
  ['componente que se pulsa sin sección de área', 'C-AREA', () => conTexto('componentes/button/button.web.md', '## Área táctil y texto\n', '## Variantes\n')],
  ['barra de navegación de las apps sin sus convenciones', 'C-NAVEGACION', () => sinNavegacion((t) => t.replace(/\n## Convenciones de navegación\n[\s\S]*?(?=\n## )/, ''))],
  ['convenciones de navegación sin el título grande', 'C-NAVEGACION', () => sinNavegacion((t) => t.replace(/^- \*\*Título grande:\*\*.*\n/m, ''))],
  // Contenido (CDS-T45, 23/11/2026): cada regla, rota en un fichero real. La cita de «Solo puedes…» en las Decisiones del NumberField no salta: es registro
  // Listas de números en config (norma 1.5.0, CDS-T55, 23/11/2026), rompiendo el Slider, que la lleva en config.values
  ['list de números con la norma 1.4.0', 'C-CAMPO', () => conJson('componentes/slider/slider.contrato.json', (d) => { d.schemaVersion = '1.4.0' })],
  ['default con un texto en una list de números', 'C-PROP', () => conJson('componentes/slider/slider.contrato.json', (d) => { d.config.find((p) => p.name === 'values').default = ['6'] })],
  // Lo pinta el sistema (norma 1.4.0, CDS-T72, 23/11/2026). Desde el 29/11/2026 ningún componente lo lleva (el Tabs de iOS es de marca):
  // cada mutante se lo añade al Button en iOS, con todo lo demás bien escrito para que solo falle la rama que nombra
  ['lo pinta el sistema con la norma 1.3.0', 'C-SISTEMA', () => conJson(C, (d) => { d.schemaVersion = '1.3.0'; d.systemRendered = { ios: SISTEMA_BIEN } })],
  ['lo pinta el sistema sin motivo', 'C-SISTEMA', () => conJson(C, (d) => { d.schemaVersion = '1.4.0'; d.systemRendered = { ios: ' ' } })],
  ['lo pinta el sistema en una plataforma que no aplica', 'C-SISTEMA', () => conJson(C, (d) => { d.schemaVersion = '1.4.0'; d.systemRendered = { ios: SISTEMA_BIEN, web: 'Prueba.' }; d.platforms.web = 'not-applicable'; d.notApplicable = { web: 'Prueba.' } })],
  // Lo pinta un proveedor externo (norma 1.6.0, CDS-T118, 09/12/2026): cada mutante rompe una rama de C-PROVEEDOR en Stories, que lo
  // lleva bien escrito en las tres plataformas (el control positivo es la fuente limpia, más abajo)
  ['lo pinta un proveedor con la norma 1.5.0', 'C-PROVEEDOR', () => conJson(SC, (d) => { d.schemaVersion = '1.5.0' })],
  ['lo pinta un proveedor sin motivo', 'C-PROVEEDOR', () => conJson(SC, (d) => { d.vendorRendered.android = ' ' })],
  ['lo pinta un proveedor en una plataforma que no aplica', 'C-PROVEEDOR', () => conJson(SC, (d) => { d.platforms.web = 'not-applicable'; d.notApplicable = { web: 'Prueba.' } })],
  ['lo pintan a la vez el sistema y un proveedor', 'C-PROVEEDOR', () => conJson(SC, (d) => { d.systemRendered = { android: SISTEMA_BIEN } })],
  ['lo pinta un proveedor y falta su configuración', 'C-PROVEEDOR', sinSeccionProveedor],
  ['lo pinta un proveedor y lleva tokens de componente', 'C-PROVEEDOR', () => ({ ...base, 'tokens/componentes/stories.tokens.json': { ...base[B], texto: '{"stories":{"gap":{"$type":"dimension","$value":{"value":24,"unit":"px"}}}}' } })],
  ['configuración del proveedor sin vendorRendered', 'C-PROVEEDOR', () => conTexto('componentes/button/button.web.md', '\n## Reglas de la plataforma\n', '\n## Configuración del proveedor\n\n| Ajuste | Valor |\n|---|---|\n| Radius | 4 px |\n\n## Reglas de la plataforma\n')],
  ['medida a mano fuera de la configuración del proveedor', 'C-MEDIDA', () => conTexto(SA, '\n## Reglas de la plataforma\n', '\n## Reglas de la plataforma\n\n- Una medida suelta: 16 dp entre grupos.\n')],
  ['masculino genérico en la frase de borrador de una guía', 'C-CONTENIDO', () => conTexto('componentes/accordion/accordion.guia.md', 'el equipo de desarrollo', 'los desarrolladores')],
  ['trato de usted en una plantilla', 'C-CONTENIDO', () => conTexto('componentes/_plantilla-guia.md', 'Si no tiene variantes, se dice.', 'Si no tiene variantes, dígalo.')],
  ['límite en negativo en un ejemplo del contrato', 'C-CONTENIDO', () => conTexto('componentes/number-field/number-field.contrato.json', 'Puedes agregar hasta 50 piezas', 'Solo puedes agregar un máximo de 50 piezas')],
  ['confirmación en pasiva como ejemplo', 'C-CONTENIDO', () => conTexto('componentes/toast/toast.guia.md', '«Guardamos tu dirección»', '«Se guardó tu dirección»')],
  ['porcentaje con espacio en un anuncio', 'C-CONTENIDO', () => conTexto('componentes/stepper/stepper.guia.md', 'en curso, 50%»', 'en curso, 50 %»')],
  ['sección de área sin valor', 'C-AREA', () => conTexto('componentes/button/button.ios.md', '44 × 44 pt. `sm`', 'la mínima. `sm`')],
  ['área por debajo del mínimo', 'C-AREA', () => conTexto('componentes/alert/alert.android.md', 'su área táctil, 48 × 48 dp', 'su área táctil, 40 × 40 dp')],
  ['valor del área en la guía', 'C-AREA', () => conTexto('componentes/alert/alert.guia.md', 'Su valor está en cada implementación de plataforma.', 'Su área es de 48 dp en Android.')],
  ['medida escrita a mano', 'C-MEDIDA', () => conTexto('componentes/button/button.android.md', 'anillo con el token', 'anillo de 2 dp con el token')],
  ['medida escrita junto al área', 'C-MEDIDA', () => conTexto('componentes/alert/alert.ios.md', 'Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`)', 'Cerrar mide 16 pt')],
  ['falta una sección obligatoria de plataforma', 'C-SECCION', () => conTexto('componentes/button/button.web.md', '## Ciclo de vida\n', '## Historial\n')],
  ['sección de plataforma que la norma no prevé', 'W-SECCION', () => conTexto('componentes/button/button.web.md', '## Reglas de la plataforma\n', '## Otra cosa\n\n## Reglas de la plataforma\n'), 'aviso'],
  ['tipografía sin fontSize', 'E-VALOR', () => conJson(S, (d) => { delete d.typography.header['1'].$value.fontSize })],
  ['tipografía con subvalor desconocido', 'E-VALOR', () => conJson(S, (d) => { d.typography.header['1'].$value.fontStyle = 'italic' })],
  ['tipografía con interlineado en %', 'E-VALOR', () => conJson(P, (d) => { d.font['line-height']['130'].$value = '130%' })],
  ['subvalor que apunta a otro tipo', 'E-REF-TIPO', () => conJson(S, (d) => { d.typography.header['1'].$value.fontSize = '{color.blue.500}' })],
  ['subvalor con referencia rota', 'E-REF-ROTA', () => conJson(S, (d) => { d.typography.header['1'].$value.fontSize = '{font.size.h9}' })],
  ['sombra con desenfoque en em', 'E-VALOR', () => conJson(P, (d) => { d.shadow.md.$value.blur.unit = 'em' })],
  ['sombra sin color', 'E-VALOR', () => conJson(P, (d) => { delete d.shadow.md.$value.color })],
  ['sombra como texto CSS', 'E-VALOR', () => conJson(P, (d) => { d.shadow.md.$value = '0 2px 4px rgba(0,0,0,0.3)' })],
  ['elevación que apunta a una tipografía', 'E-REF-TIPO', () => conJson(S, (d) => { d.elevation.mid.$value = '{typography.body.md}' })],
  ['semántico compuesto que apunta a componente', 'E-NIVEL', () => conJson(S, (d) => { d.typography.header['1'].$value.fontSize = '{button.size.md.font-size}' })],
  ['bloque de página con prefijo sin tokens', 'P-TOKENS', () => con(A, base[A].texto + '\n```tokens\nvista: escala\nprefijo: [espacio.]\n```\n')],
  ['bloque de página con vista desconocida', 'P-BLOQUE', () => con(A, base[A].texto + '\n```tokens\nvista: pastel\nprefijo: [space.]\n```\n')],
  ['bloque de página sin cerrar', 'P-BLOQUE', () => con(A, base[A].texto + '\n```tokens\nvista: tabla\nprefijo: [space.]\n')],
  ['bloque de página sin prefijo', 'P-BLOQUE', () => con(A, base[A].texto + '\n```tokens\nvista: tabla\n```\n')],
  ['esquema de página desconocido', 'P-BLOQUE', () => con(A, base[A].texto + '\n```esquema\ntipo: mapa\n```\n')],
  ['esquema de página sin cerrar', 'P-BLOQUE', () => con(A, base[A].texto + '\n```esquema\ntipo: spec\n')],
  ['página sin título', 'P-CAMPO', () => conTexto(A, 'title: Pautas WCAG 2.2 AA\n', '')],
  ['portada sin frase para su banner', 'P-CAMPO', () => conTexto('paginas/accesibilidad.md', 'description: ', 'nota: ')],
  ['página con cabecera rota', 'P-YAML', () => conTexto(A, 'title: Pautas WCAG 2.2 AA', 'title Accesibilidad')],
  ['página que pisa una ruta del site', 'P-RUTA', () => ({ ...base, 'paginas/fuente-de-verdad/validacion.md': { ...base[A], texto: base[A].texto } })],
  // F3 (15/11/2026): una dirección de antes lleva a la nueva por alias; una página nueva con esa ruta quedaría inalcanzable
  ['página con una ruta de antes de la F3', 'P-RUTA', () => ({ ...base, 'paginas/get-started/introduction.md': { ...base[A], texto: base[A].texto } })],
  ['falta el fichero de primitivos', 'E-FALTA', () => { const f = { ...base }; delete f[P]; return f }],
  ['ejemplo con una variante que no existe', 'C-EJEMPLO', () => conTexto(G, 'secondary: Cancelar', 'secundario: Cancelar')],
  ['ejemplo con una opción desconocida', 'C-EJEMPLO', () => conTexto(G, 'primary sm: Pequeño', 'primary xs: Pequeño')],
  ['data fuera del orden de la anatomía', 'C-ORDEN', () => conJson(C, (d) => { d.data.push(d.data.shift()) })],
  ['config fuera de sus grupos (el tamaño antes que la variante)', 'C-ORDEN', () => conJson(C, (d) => { const i = d.config.findIndex((p) => p.name === 'size'); d.config.unshift(d.config.splice(i, 1)[0]) })],
  ['state fuera de sus grupos (disabled antes que loading)', 'C-ORDEN', () => conJson(C, (d) => { d.state.reverse() })],
  ['state con el aviso detrás de readOnly', 'C-ORDEN', () => conJson('componentes/number-field/number-field.contrato.json', (d) => { d.state.push(d.state.shift()); d.state.push(d.state.splice(d.state.findIndex((p) => p.name === 'disabled'), 1)[0]) })],
  ['intención de teclado desconocida', 'C-CAMPO', () => conJson('componentes/number-field/number-field.contrato.json', (d) => { d.accessibility.keyboard = ['ajustar'] })],
  ['tabla de plataforma fuera del orden del contrato', 'C-ORDEN-TABLA', () => conTexto('componentes/button/button.web.md', "| `data.label` | `children` (en Chakra v3 los iconos también van como hijos) |\n| `data.loadingText` | `loadingText` |", "| `data.loadingText` | `loadingText` |\n| `data.label` | `children` (en Chakra v3 los iconos también van como hijos) |")],
  ['ejemplo con más palabras que el maxWords de la etiqueta', 'C-EJEMPLO', () => conTexto('componentes/select/select.guia.md', 'filled helper: Motivo de devolución', 'filled helper: Motivo de la devolución')],
  ['anatomía con una parte que la vista previa no señala', 'C-ANATOMIA', () => conTexto(G, '(`leading-icon`)', '(`icono-inicial`)')],
  // Los temas: cobertura, alcance y forma del valor
  ['contrato con propiedad de tema', 'C-TEMA', () => conJson(C, (d) => { d.config.push({ name: 'theme', type: 'string', description: 'Prueba' }) })],
  ['tema sin un semántico', 'E-TEMA-FALTA', () => conJson(TE, (d) => { delete d.text.body.default })],
  ['tema con un semántico que no existe', 'E-TEMA-SOBRA', () => conJson(TE, (d) => { d.text.body.otro = { $type: 'color', $value: '{color.grey.100}' } })],
  ['tema que toca un token de componente', 'E-TEMA-SOBRA', () => conJson(TE, (d) => { d.button = { primary: { bg: { default: { $type: 'color', $value: '{color.grey.100}' } } } } })],
  ['tema que cambia un espaciado', 'E-TEMA-TIPO', () => conJson(TE, (d) => { d.spacing = { 16: { $type: 'dimension', $value: '{space.20}' } } })],
  ['tema con un valor suelto', 'E-TEMA-VALOR', () => conJson(TE, (d) => { d.text.body.default.$value = { colorSpace: 'srgb', components: [1, 1, 1], hex: '#FFFFFF' } })],
  ['tema que apunta a un componente', 'E-TEMA-VALOR', () => conJson(TE, (d) => { d.text.body.default.$value = '{button.primary.bg.default}' })],
  ['tema con referencia rota', 'E-REF-ROTA', () => conJson(TE, (d) => { d.text.body.default.$value = '{color.grey.999}' })],
  ['tema con un ciclo', 'E-TEMA-REF', () => conJson(TE, (d) => { d.surface.raised.$value = '{field.bg.default}' })],
  // La curva: solo las x están acotadas (DTCG 8.6). Que una y fuera de 0 a 1 NO se acuse se comprueba después del bucle
  ['cubicBezier con la primera x fuera de rango', 'E-VALOR', () => conJson(P, (d) => { d.easing.ease.$value = [1.5, 0.1, 0.25, 1] })],
  ['cubicBezier con la segunda x fuera de rango', 'E-VALOR', () => conJson(P, (d) => { d.easing.ease.$value = [0.25, 0.1, -0.1, 1] })],
  // El resolver: se escribe a mano, así que caduca
  ['resolver que falta', 'E-FALTA', () => { const f = { ...base }; delete f[R]; return f }],
  ['resolver con JSON roto', 'E-JSON', () => con(R, base[R].texto.replace(/}\s*$/, ''))],
  ['resolver con otra versión', 'E-RESOLVER', () => conJson(R, (d) => { d.version = '2026.01' })],
  ['resolver que apunta a un fichero que no existe', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens.sources.push({ $ref: 'componentes/x-control-inexistente.tokens.json' }) })],
  ['fichero de tokens que no está en el resolver', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens.sources = d.sets.tokens.sources.filter((x) => x.$ref !== 'componentes/alert.tokens.json') })],
  ['componente nuevo sin dar de alta en el resolver', 'E-RESOLVER', () => ({ ...base, 'tokens/componentes/x-control-inexistente.tokens.json': { ...base[B], texto: '{"x-control-inexistente":{"radius":{"$type":"dimension","$value":"{radius.component.md}"}}}' } })],
  ['tema sin su contexto', 'E-RESOLVER', () => conJson(R, (d) => { delete d.modifiers.tema.contexts['coppel-dark']; d.modifiers.tema.contexts.otro = [] })],
  ['tema nuevo sin dar de alta en el resolver', 'E-RESOLVER', () => ({ ...base, 'tokens/temas/coppel-contraste.tokens.json': base[TE] })],
  ['modificador con un solo contexto', 'E-RESOLVER', () => conJson(R, (d) => { d.modifiers.tema.contexts = { 'coppel-dark': d.modifiers.tema.contexts['coppel-dark'] }; d.modifiers.tema.default = 'coppel-dark' })],
  ['default que no es ningún contexto', 'E-RESOLVER', () => conJson(R, (d) => { d.modifiers.tema.default = 'coppel-claro' })],
  ['contexto que apunta a un fichero que no es un tema', 'E-RESOLVER', () => conJson(R, (d) => { d.modifiers.tema.contexts['coppel-light'] = [{ $ref: 'semanticos.tokens.json' }] })],
  ['tema dentro de un set', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens.sources.push({ $ref: 'temas/coppel-dark.tokens.json' }) })],
  ['tema leído antes que los tokens', 'E-RESOLVER', () => conJson(R, (d) => { d.resolutionOrder.reverse() })],
  ['semánticos leídos antes que los primitivos', 'E-RESOLVER', () => conJson(R, (d) => { const s = d.sets.tokens.sources; [s[0], s[1]] = [s[1], s[0]] })],
  ['componentes leídos antes que los semánticos', 'E-RESOLVER', () => conJson(R, (d) => { const s = d.sets.tokens.sources; s.push(s.splice(1, 1)[0]) })],
  ['resolver con las fuentes mal escritas', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens.sources = 'primitivos.tokens.json' })],
  ['resolver con tokens escritos a mano', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens.sources.push({ color: {} }) })],
  // Un fichero que llega de Drive no debe tumbar el site: si cargar() lanza, la rotura sale como fallo
  ['modificador nulo', 'E-RESOLVER', () => conJson(R, (d) => { d.modifiers.tema = null })],
  ['set nulo', 'E-RESOLVER', () => conJson(R, (d) => { d.sets.tokens = null })],
  ['contextos nulos', 'E-RESOLVER', () => conJson(R, (d) => { d.modifiers.tema.contexts = null })],
  ['orden de lectura con un nulo', 'E-RESOLVER', () => conJson(R, (d) => { d.resolutionOrder.push(null) })],
  ['resolver que es una lista', 'E-JSON', () => con(R, '[]')],
  // Los avisos de la regla de tres niveles: con la fuente a 0 avisos, una regla muerta se vería igual que unos datos limpios
  ['componente que apunta a un primitivo', 'W-COMP-PRIM', () => conJson(B, (d) => { d.button.primary.bg.default.$value = '{color.blue.500}' }), 'aviso'],
  ['componente con valor suelto', 'W-COMP-VALOR', () => conJson(B, (d) => { d.button.size.sm.gap.$value = { value: 6, unit: 'px' } }), 'aviso'],
  ['semántico con valor suelto', 'W-SEM-VALOR', () => conJson(S, (d) => { d.text.disabled.$value = { colorSpace: 'srgb', components: [1, 1, 1], hex: '#FFFFFF' } }), 'aviso'],
  ['tipografía con subvalor escrito a mano', 'W-SEM-PARCIAL', () => conJson(S, (d) => { d.typography.header['1'].$value.letterSpacing = { value: 0, unit: 'px' } }), 'aviso'],
]

let fallos = 0
const limpio = cargar(base)
console.log(`Línea base: ${limpio.errores} errores, ${limpio.advertencias} avisos`)
if (limpio.errores) { console.log('  ✗ la fuente ya tiene errores: el control no es concluyente'); fallos++ }
const cuantos = (m, codigo, gravedad) => m.avisos.filter((a) => a.codigo === codigo && a.gravedad === gravedad).length
for (const [nombre, codigo, romper, gravedad = 'error'] of roturas) {
  let m
  try { m = cargar(romper()) } catch (e) { console.log(`  ✗ «${nombre}»: ${e.message}`); fallos++; continue }
  const acusado = cuantos(m, codigo, gravedad) > cuantos(limpio, codigo, gravedad)
  console.log(`  ${acusado ? '✓' : '✗'} «${nombre}» → ${acusado ? 'acusado' : 'NO acusado'} (${codigo})`)
  if (!acusado) fallos++
}
// Lo pinta el sistema, bien escrito, no se acusa: el control positivo de los tres mutantes de C-SISTEMA. Hasta el 29/11/2026 lo hacía la
// fuente limpia, porque el Tabs lo llevaba en iOS; sin ningún componente que lo use, nada ejercitaba el camino que lo acepta
const sistemaBien = cargar(conJson(C, (d) => { d.schemaVersion = '1.4.0'; d.systemRendered = { ios: SISTEMA_BIEN } }))
const sistemaAcusado = cuantos(sistemaBien, 'C-SISTEMA', 'error') > cuantos(limpio, 'C-SISTEMA', 'error')
console.log(`  ${sistemaAcusado ? '✗' : '✓'} «lo pinta el sistema, bien escrito» → ${sistemaAcusado ? 'acusado sin motivo' : 'aceptado'} (C-SISTEMA)`)
if (sistemaAcusado) fallos++
// Lo pinta un proveedor, bien escrito, no se acusa: Stories en la fuente limpia, sin tokens y con medidas en su configuración, no da
// C-PROVEEDOR, C-MEDIDA ni C-TIPOGRAFIA. Es el control positivo de los ocho mutantes de arriba (CDS-T118)
const proveedorAcusado = limpio.avisos.filter((a) => ['C-PROVEEDOR', 'C-MEDIDA', 'C-TIPOGRAFIA'].includes(a.codigo) && /stor(ies|y-item)/.test(a.archivo))
const conProveedor = Object.entries(limpio.componentes).filter(([, c]) => c.contrato && c.contrato.meta && c.contrato.meta.vendorRendered).length
console.log(`  ${proveedorAcusado.length || !conProveedor ? '✗' : '✓'} «lo pinta un proveedor, bien escrito» → ${proveedorAcusado.length ? 'acusado sin motivo: ' + proveedorAcusado.map((a) => a.codigo + ' ' + a.archivo).join(', ') : !conProveedor ? 'ningún componente lo lleva: control muerto' : 'aceptado en ' + conProveedor + ' componentes'} (C-PROVEEDOR)`)
if (proveedorAcusado.length || !conProveedor) fallos++
// Una guía bien formada no se acusa: el control positivo de los mutantes de P-TIPO (norma de patterns 1.2.0, CDS-T99)
const guiaBien = cargar(comoGuia())
const guiaAcusada = ['P-TIPO', 'P-CAMPO', 'P-PIEZA', 'P-SECCION'].filter((c) => cuantos(guiaBien, c, 'error') > cuantos(limpio, c, 'error'))
console.log(`  ${guiaAcusada.length ? '✗' : '✓'} «una guía bien formada» → ${guiaAcusada.length ? 'acusada sin motivo (' + guiaAcusada.join(', ') + ')' : 'aceptada'} (P-TIPO)`)
if (guiaAcusada.length) fallos++
// La regla de la curva no debe pasarse: una y fuera de 0 a 1 es válida
const yLibre = cargar(conJson(P, (d) => { d.easing.ease.$value = [0.3, 1.6, 0.7, -0.4] }))
const yAcusada = cuantos(yLibre, 'E-VALOR', 'error') > cuantos(limpio, 'E-VALOR', 'error')
console.log(`  ${yAcusada ? '✗' : '✓'} «cubicBezier con las y fuera de 0 a 1» → ${yAcusada ? 'acusado sin motivo' : 'aceptado'} (E-VALOR)`)
if (yAcusada) fallos++
// Sin ningún componente, el orden sigue siendo correcto: la regla no debe acusar lo que no está
const sinComp = Object.fromEntries(Object.entries(conJson(R, (d) => { d.sets.tokens.sources = d.sets.tokens.sources.filter((x) => !x.$ref.startsWith('componentes/')) })).filter(([k]) => !k.startsWith('tokens/componentes/')))
const ordenMal = cargar(sinComp).avisos.some((a) => a.codigo === 'E-RESOLVER')
console.log(`  ${ordenMal ? '✗' : '✓'} «resolver sin componentes» → ${ordenMal ? 'acusado sin motivo' : 'aceptado'} (E-RESOLVER)`)
if (ordenMal) fallos++
// El contraste: con la fuente limpia no hay fallos; con el texto de danger como antes (#E3E3E3 sobre #FF594D), sí
const cLimpio = revisarContraste(limpio)
if (cLimpio.fallos.length || !cLimpio.medidas) { console.log(`  ✗ contraste de partida: ${cLimpio.fallos.length} fallos en ${cLimpio.medidas}`); fallos++ }
const cRoto = revisarContraste(cargar(conJson(P, (d) => { d.color.red['600'].$value = { colorSpace: 'srgb', components: [1, 0.349, 0.302], hex: '#FF594D' } })))
const acusaC = cRoto.fallos.some((f) => f.startsWith('button.danger.text.default'))
console.log(`  ${acusaC ? '✓' : '✗'} «texto de danger sin contraste» → ${acusaC ? 'acusado' : 'NO acusado'} (CONTRASTE, ${cRoto.fallos.length} fallos)`)
if (!acusaC) fallos++
// El anillo de foco sobre el fondo primario (CDS-T69): con el azul de antes (blue.400, 2,91:1 en Coppel Light) tiene que saltar
const cAnillo = revisarContraste(cargar(conJson(S, (d) => { if (d.focus.color.default.$value !== '{color.blue.500}') throw new Error('control muerto: focus.color.default ya no es blue.500'); d.focus.color.default.$value = '{color.blue.400}' })))
const acusaAnillo = cAnillo.fallos.some((f) => f.startsWith('focus.color.default sobre surface.background.primary')) && cAnillo.fallos.some((f) => /\.focus-ring sobre surface\.background\.primary/.test(f))
console.log(`  ${acusaAnillo ? '✓' : '✗'} «anillo de foco sin contraste sobre el fondo primario» → ${acusaAnillo ? 'acusado' : 'NO acusado'} (CONTRASTE, ${cAnillo.fallos.length} fallos)`)
if (!acusaAnillo) fallos++
// Lo elegido y lo invertido (CDS-T76): con el azul de acción (4,24:1 sobre el fondo primario) y con el anillo de las superficies claras (2,37:1)
const cElegido = revisarContraste(cargar(conJson(S, (d) => { d.text.selected.$value = '{color.blue.500}'; d.focus.color.inverse.$value = '{color.blue.500}' }))).fallos
const acusaElegido = cElegido.some((f) => f.startsWith('text.selected sobre surface.background.primary')) && cElegido.some((f) => f.startsWith('button.secondary-inverse.focus-ring sobre surface.inverse.default')) && cElegido.some((f) => f.startsWith('icon-button.tertiary-inverse.focus-ring sobre surface.inverse.default'))
console.log(`  ${acusaElegido ? '✓' : '✗'} «texto elegido y anillo invertido sin contraste» → ${acusaElegido ? 'acusado' : 'NO acusado'} (CONTRASTE, ${cElegido.length} fallos)`)
if (!acusaElegido) fallos++
// El contraste de un tema: con el texto y el fondo casi iguales tienen que saltar las dos comprobaciones
const temaRoto = cargar(conJson(TE, (d) => { d.text.body.default.$value = '{color.grey.700}' })).temas['coppel-dark']
const tLimpio = limpio.temas['coppel-dark'], cT = revisarContraste(tLimpio), rT = revisarRoles(tLimpio)
if (cT.fallos.length || rT.fallos.length || !cT.medidas || !rT.medidas) { console.log(`  ✗ tema de partida: ${cT.fallos.length + rT.fallos.length} fallos`); fallos++ }
const acusaTC = revisarContraste(temaRoto).fallos.length > 0, acusaTR = revisarRoles(temaRoto).fallos.some((f) => f.startsWith('text.body.default'))
console.log(`  ${acusaTC ? '✓' : '✗'} «tema sin contraste en un componente» → ${acusaTC ? 'acusado' : 'NO acusado'} (CONTRASTE)`)
console.log(`  ${acusaTR ? '✓' : '✗'} «tema sin contraste en un rol» → ${acusaTR ? 'acusado' : 'NO acusado'} (CONTRASTE)`)
if (!acusaTC) fallos++
if (!acusaTR) fallos++
// Y una barra de navegación con sus cuatro convenciones declaradas no da nada: ni C-NAVEGACION ni avisos de sección
// El caso bien escrito es ya la fuente: el BottomNav en la 1.3.0 con sus cuatro convenciones no da C-NAVEGACION ni W-SECCION
const navBien = limpio, navAcusada = limpio.avisos.some((a) => (a.codigo === 'C-NAVEGACION' || a.codigo === 'W-SECCION') && /bottom-nav/.test(a.archivo))
console.log(`  ${navAcusada ? '✗' : '✓'} «barra de navegación con sus convenciones» → ${navAcusada ? 'acusado sin motivo: ' + navBien.avisos.filter((a) => a.codigo === 'C-NAVEGACION' || a.codigo === 'W-SECCION').map((a) => a.codigo + ' ' + a.archivo).join(', ') : 'aceptado'} (C-NAVEGACION)`)
if (navAcusada) fallos++
// El nombre del sistema anterior, suelto y pegado a otra palabra; «bubbles», la opción de un evento del navegador, no se acusa
const nAnterior = nombrarAnterior([['a', 'Colt' + 'raneText(text = 1)'], ['b', 'el de Bubb' + 'le'], ['c', '{ bubbles: true }']])
const acusaNombre = nAnterior.join() === 'a:1,b:1'
console.log(`  ${acusaNombre ? '✓' : '✗'} «nombre del sistema anterior pegado a otra palabra» → ${acusaNombre ? 'acusado' : 'NO acusado'} (NOMBRE-ANTERIOR)`)
if (!acusaNombre) fallos++
// El pulsado igual que el cursor: el Switch, con el gris que tenía hasta la v11.5.0, en los dos temas; y limpio sin la rotura
const mutPulsado = cargar(conJson('tokens/componentes/switch.tokens.json', (d) => { for (const p of ['border', 'thumb']) { if (d.switch.unchecked[p].active.$value !== '{border.selected}') throw new Error('control muerto: switch.unchecked ya no usa border.selected'); d.switch.unchecked[p].active.$value = '{border.contrast}' } }))
const soloSwitch = (x) => { const f = revisarPulsado(x).fallos; return f.length === 1 && f[0].startsWith('switch.unchecked:') }
const acusaPulsado = !revisarPulsado(limpio).fallos.length && soloSwitch(mutPulsado) && soloSwitch(mutPulsado.temas['coppel-dark'])
console.log(`  ${acusaPulsado ? '✓' : '✗'} «pulsado igual que el cursor» → ${acusaPulsado ? 'acusado' : 'NO acusado'} (PULSADO)`)
if (!acusaPulsado) fallos++
const total = roturas.length + 11
console.log(`\n${total - fallos}/${total} roturas acusadas`)
process.exit(fallos ? 1 : 0)
