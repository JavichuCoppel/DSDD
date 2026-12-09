// Genera lo que Storybook lee de la fuente, con el MISMO núcleo que el site (Nucleo.gs vía entorno.mjs), para que los dos enseñen
// lo mismo. Corre solo antes de `storybook` y de `build-storybook` (package.json). Nada de lo generado se edita ni se versiona.
//   generado/tokens.json       tokens resueltos (valor plano) y temas: los usa el Button de referencia
//   generado/modelo.json       tokens con tipo, nivel, cadena y descripción, temas, páginas de Fundamentos y nomenclatura
//   src/generado/fundamentos/  una página MDX por cada página de Fundamentos del site
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { crearEntorno, carpetaDesdeDisco, FUENTE } from '../../herramientas/entorno.mjs'
import { tituloStorybook } from '../src/bloques/rutas.js'

const aqui = path.dirname(fileURLToPath(import.meta.url))
const GENERADO = path.resolve(aqui, '../generado')
const MDX = path.resolve(aqui, '../src/generado/fundamentos')
const fallar = (m) => { console.error('generar: ' + m + '; no se escribe nada'); process.exit(1) }

const e = crearEntorno({ carpetas: { FUENTE: carpetaDesdeDisco(FUENTE) } })
e.ejecutar("CARPETA_ID = 'FUENTE'")

// 1. Tokens planos (Button de referencia), del bloque de datos del site
const html = e.ejecutar("Nucleo.pagina(leerFuente_(), HtmlService.createHtmlOutputFromFile('Pagina').getContent())")
const m = html.match(/<script type="application\/json" id="datos">([\s\S]*?)<\/script>/)
if (!m) fallar('el núcleo no devolvió el bloque de datos')
const d = JSON.parse(m[1])
const planos = d.tokens || {}
// Guarda: sin tokens, Storybook pintaría componentes sin color y parecería que funciona.
if (Object.keys(planos).length < 100 || typeof planos['button.primary.bg.default'] !== 'string') fallar('faltan tokens o button.primary.bg.default')
// La ilustración del banner de la portada de Fundamentos: la dibuja el núcleo del site (GLIFOS, ilustracion()); se toma de su HTML
// para no tener dos dibujos. Es SVG generado por el propio núcleo, sin texto de la fuente.
const mi = html.match(/<header class="banner banner-fundamentos"[\s\S]*?(<svg class="banner-ilus"[\s\S]*?<\/svg>)/)
if (!mi) fallar('falta la ilustración del banner de Fundamentos')
const ilustracion = mi[1]
const temasPlanos = Object.fromEntries(Object.entries(d.temas || {}).map(([id, t]) => [id, { nombre: t.nombre, tokens: t.tokens || {} }]))

// 2. Modelo completo (Fundamentos): Nucleo.cargar, lo mismo que pinta las vistas ```tokens del site
const modelo = JSON.parse(e.ejecutar('JSON.stringify(Nucleo.cargar(leerFuente_().ficheros))'))
const ligero = (t) => {
  const x = { tipo: t.tipo, nivel: t.nivel, final: t.final, cadena: t.cadena || [], descripcion: t.descripcion || '' }
  if (t.error) x.error = t.error
  const ext = t.extensiones && t.extensiones['mx.coppel.dsdd']
  if (ext && ext.mobileFontSize) x.mobileFontSize = ext.mobileFontSize
  return x
}
const tokens = Object.fromEntries(Object.entries(modelo.tokens).map(([k, t]) => [k, ligero(t)]))
const temas = Object.fromEntries(Object.entries(modelo.temas || {}).map(([id, t]) => [id, {
  nombre: t.nombre, tokens: Object.fromEntries(Object.entries(t.tokens || {}).map(([k, v]) => [k, { tipo: v.tipo, final: v.final, error: v.error }])),
}]))

// Las páginas de Fundamentos: las de la fuente (paginas/fundamentos*) y las dos que el site genera por código, en el mismo
// grupo y orden que su menú (Nucleo.gs, PROPIAS: «Todos los tokens» y «Nomenclatura de tokens», al final de Tokens).
const paginas = Object.entries(modelo.paginas)
  .filter(([r, p]) => r.startsWith('/fundamentos') && p.doc && p.doc.meta)
  .map(([ruta, p]) => ({ ruta, titulo: p.doc.meta.title, grupo: p.doc.meta.portada ? '' : (p.doc.meta.grupo || ''), orden: Number(p.doc.meta.order) || 0,
    descripcion: p.doc.meta.description || '', portada: !!p.doc.meta.portada, cuerpo: p.doc.cuerpo || '', archivo: p.archivo }))
const maxOrden = Math.max(...paginas.map((p) => p.orden))
paginas.push({ ruta: '/fundamentos/tokens/todos', titulo: 'Todos los tokens', grupo: 'Tokens', orden: maxOrden + 1, descripcion: 'Primitivos, semánticos y de componente, con su valor en cada tema.', especial: 'todos' })
paginas.push({ ruta: '/fundamentos/tokens/nomenclatura', titulo: 'Nomenclatura de tokens', grupo: 'Tokens', orden: maxOrden + 2, descripcion: 'Cómo se nombra un token en cada nivel.', especial: 'nomenclatura', cuerpo: modelo.nomenclatura || '', archivo: 'tokens/_nomenclatura.md' })
paginas.sort((a, b) => a.orden - b.orden)
// Guarda: el site tiene una página por cada una de estas rutas; si la fuente cambia de forma, se ve aquí y no en una página vacía.
for (const r of ['/fundamentos', '/fundamentos/color', '/fundamentos/tipografia', '/fundamentos/tokens/que-son']) if (!paginas.some((p) => p.ruta === r)) fallar('falta la página ' + r)
if (!modelo.nomenclatura) fallar('falta tokens/_nomenclatura.md')
for (const p of paginas) p.titulo_sb = tituloStorybook(p)

fs.mkdirSync(GENERADO, { recursive: true })
fs.writeFileSync(path.join(GENERADO, 'tokens.json'), JSON.stringify({ tokens: planos, temas: temasPlanos }) + '\n')
fs.writeFileSync(path.join(GENERADO, 'modelo.json'), JSON.stringify({ tokens, temas, paginas, ilustracion }) + '\n')

// 3. Una página MDX por página de Fundamentos. La carpeta es solo del generador: se vacía y se escribe entera.
fs.rmSync(MDX, { recursive: true, force: true })
fs.mkdirSync(MDX, { recursive: true })
for (const p of paginas) {
  const fichero = p.ruta.replace(/^\/fundamentos\/?/, '').replace(/\//g, '-') || 'vision-general'
  fs.writeFileSync(path.join(MDX, fichero + '.mdx'),
    "{/* Generado por scripts/generar.mjs desde la fuente. No editar: se sobrescribe en cada arranque. */}\n" +
    "import { Meta } from '@storybook/addon-docs/blocks'\n" +
    "import { PaginaFundamento } from '../../bloques/Fundamentos.jsx'\n\n" +
    `<Meta title=${JSON.stringify(p.titulo_sb)} />\n\n` +
    `<PaginaFundamento ruta=${JSON.stringify(p.ruta)} />\n`)
}
const errores = Object.values(tokens).filter((t) => t.error).length
console.log(`generar: ${Object.keys(planos).length} tokens planos, ${Object.keys(tokens).length} en el modelo (${errores} con error), ` +
  `${Object.keys(temas).length} tema(s), ${paginas.length} páginas de Fundamentos`)
