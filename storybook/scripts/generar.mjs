// Genera lo que Storybook lee de la fuente, con el MISMO núcleo que el site (Nucleo.gs vía entorno.mjs), para que los dos enseñen
// lo mismo. Corre solo antes de `storybook` y de `build-storybook` (package.json). Nada de lo generado se edita ni se versiona.
//   generado/tokens.json       tokens resueltos (valor plano) y temas: los usa el Button de referencia
//   generado/modelo.json       tokens con tipo, nivel, cadena y descripción, temas, páginas de Fundamentos y nomenclatura
//   src/generado/fundamentos/  una página MDX por cada página de Fundamentos del site
//   src/generado/sitio/        el resto de páginas del site (Inicio, Empezar, Contenido…), con su HTML (generar-sitio.mjs)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { crearEntorno, carpetaDesdeDisco, FUENTE } from '../../herramientas/entorno.mjs'
import { tituloStorybook } from '../src/bloques/rutas.js'
import { generarComponentes } from './generar-componentes.mjs'
import { generarSitio } from './generar-sitio.mjs'
import { iconosDelSite } from '../../herramientas/componentes/iconos-site.mjs'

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
// 4. Componentes y patterns: datos y motor del site (generar-componentes.mjs) y una carpeta por componente con sus páginas. Las
// tecnologías salen del contrato: una carpeta por plataforma en la que el componente existe (status ≠ not-applicable).
const SRC = path.resolve(aqui, '../src')
const { componentes, patterns, padreDe, grupos, gruposP } = generarComponentes(e, d, fallar, { GENERADO, SRC })
const DIR_C = path.join(SRC, 'generado', 'componentes'), DIR_P = path.join(SRC, 'generado', 'patterns')
fs.rmSync(DIR_C, { recursive: true, force: true }); fs.rmSync(DIR_P, { recursive: true, force: true })
const CAB = "{/* Generado por scripts/generar.mjs desde la fuente. No editar: se sobrescribe en cada arranque. */}\n"
const CABJS = '// Generado por scripts/generar.mjs desde la fuente. No editar: se sobrescribe en cada arranque.\n'
const J = JSON.stringify
const FUENTE_DIR = path.resolve(aqui, '../../fuente')
const existe = (rel) => fs.existsSync(path.join(FUENTE_DIR, rel))
// Componentes VIVOS (CDS-T116 F5): los que ya tienen componente React en @coppel/dsdd/componentes. Su carpeta Web importa sus historias
// de src/vivos/<id>.jsx en vez de dibujarlas con el motor del site; Android e iOS siguen con la vista de referencia.
const dsNombre = (c) => 'Ds' + c.nombre.replace(/[^A-Za-z]/g, '')
// Las props de accesibilidad y el componentId de cada vivo, sacadas de sus tipos (generado/componentes/index.d.ts: cada prop dice de qué
// campo del contrato sale). Se declaran en argTypes de su historia para que lleguen por la URL: Storybook descarta el arg que no declara,
// y la cobertura las comprueba en Chrome con un centinela (porAccesible, tanda T3). Antes solo existían en los tipos: el hint del Radio
// faltó en el componente hasta la puerta de la T2
const DTS = fs.readFileSync(path.join(aqui, '..', '..', 'generado', 'componentes', 'index.d.ts'), 'utf8')
function accesibles(c) {
  const bloque = (DTS.match(new RegExp(`export interface ${dsNombre(c)}Props[^{]*\\{([\\s\\S]*?)\\n\\}`)) || [])[1] || ''
  const r = {}
  for (const l of bloque.split('\n')) {
    const m = l.trim().match(/^\/\*\*\s*((?:accessibility\.\w+)|componentId)\b(.*?)\*\/\s*('?[\w-]+'?)\??:\s*(.*)$/)
    if (!m) continue
    const prop = m[3].replace(/'/g, '')
    r[prop] = { name: prop, description: '`' + m[1] + '`' + m[2].replace(/^\s*[—:,]?\s*/, ' · '), control: /^boolean/.test(m[4]) ? 'boolean' : 'text', table: { category: 'Accesibilidad y tests' } }
  }
  return r
}
const VIVOS = new Set(fs.readdirSync(path.join(SRC, 'vivos')).filter((f) => f.endsWith('.jsx') && f !== 'comun.jsx').map((f) => f.slice(0, -4)))
// Los iconos de los ejemplos de los vivos: los del site, sin copiarlos a mano
fs.writeFileSync(path.join(SRC, 'generado', 'iconos.json'), JSON.stringify(iconosDelSite(path.resolve(aqui, '../..'))))
// Agrupados como el menú del site: por categoría del contrato, en su orden; dentro, por nombre
const grupoDe = {}; grupos.forEach((g) => g.ids.forEach((id) => { grupoDe[id] = g.nombre }))
const rutaC = (c) => 'Componentes/' + grupoDe[c.id] + '/' + c.nombre
const porGrupo = {}
for (const c of Object.values(componentes).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))) {
  const dir = path.join(DIR_C, c.id); fs.mkdirSync(dir, { recursive: true })
  const titulo = rutaC(c)
  if (!existe(c.contrato)) fallar(c.id + ': no encuentro ' + c.contrato)
  const plats = c.plataformas.filter((p) => p.existe)
  if (!plats.length) fallar(c.id + ': no existe en ninguna plataforma')
  const sub = [], historias = {}
  for (const p of plats) {
    const nombres = p.id === 'web' ? ['Principal'] : ['Vista de referencia']
    const exp = ['Principal']
    const sel = (n) => c.controles.lista.some((x) => x.nombre === n && x.tipo === 'select' && x.opciones.length > 1)
    if (c.hero.length > 1) { exp.push('Variantes'); nombres.push('Variantes') }
    if (sel('size')) { exp.push('Tamanos'); nombres.push('Tamaños') }
    if (sel('estado')) { exp.push('Estados'); nombres.push('Estados') }
    historias[p.id] = exp
    const app = p.id === 'web' ? '' : p.id
    const vivo = p.id === 'web' && VIVOS.has(c.id)
    fs.writeFileSync(path.join(dir, p.nombre + '.stories.jsx'), CABJS +
      (vivo ? `import { historias } from '../../../vivos/${c.id}.jsx'\n\nconst h = historias\n\n`
        : "import { historias } from '../../../bloques/Pieza.jsx'\n\n" + `const h = historias(${J(c.id)}, ${J(app)})\n\n`) +
      (vivo ? `export default { title: ${J(titulo + '/' + p.nombre)}, ...h.meta, argTypes: { ...${J(accesibles(c))}, ...(h.meta.argTypes || {}) } }\n\n`
        : `export default { title: ${J(titulo + '/' + p.nombre)}, ...h.meta }\n\n`) +
      exp.map((x, i) => `export const ${x} = { ...h.${x}, name: ${J(nombres[i])} }\n`).join(''))
    const doc = 'componentes/' + c.id + '/' + c.id + '.' + p.id + '.md'
    const guiaP = p.doc && existe(doc)
    if (guiaP) fs.writeFileSync(path.join(dir, 'Guia' + p.nombre + '.mdx'), CAB +
      "import { Meta } from '@storybook/addon-docs/blocks'\n" +
      `import * as Historias from './${p.nombre}.stories.jsx'\n` +
      "import { Documento } from '../../../bloques/Documento.jsx'\n" +
      "import { pintarBloqueDe } from '../../../bloques/Pieza.jsx'\n" +
      `import doc from '@fuente/${doc}?raw'\n\n` +
      `<Meta of={Historias} name=${J('Guía de ' + p.nombre)} />\n\n` +
      `<Documento texto={doc} pintarBloque={pintarBloqueDe(${J(c.id)})} />\n`)
    sub.push(p.nombre, [...(guiaP ? ['Guía de ' + p.nombre] : []), ...nombres])
  }
  const primera = plats[0]
  fs.writeFileSync(path.join(dir, 'Documentacion.mdx'), CAB +
    "import { Meta, Canvas, Controls } from '@storybook/addon-docs/blocks'\n" +
    `import * as Historias from './${primera.nombre}.stories.jsx'\n` +
    "import { Documento } from '../../../bloques/Documento.jsx'\n" +
    "import { Cabecera, pintarBloqueDe } from '../../../bloques/Pieza.jsx'\n" +
    (c.guia && existe(c.guia) ? `import guia from '@fuente/${c.guia}?raw'\n` : '') + '\n' +
    `<Meta title=${J(titulo + '/Documentación')} />\n\n# ${c.nombre}\n\n<Cabecera id=${J(c.id)}${VIVOS.has(c.id) ? ' vivo=' + J(dsNombre(c)) : ''} />\n\n` +
    // El ejemplo va bajo un h2 propio (tanda T5, 19/12/2026): un componente cuyo título es un h3 por defecto (Card, Accordion,
    // DescriptionList) quedaba justo detrás del h1 de la página, y axe daba heading-order. En una página real va bajo un h2, como aquí
    '## Ejemplo\n\n' +
    (primera.id === 'web' && VIVOS.has(c.id)
      ? '<Canvas of={Historias.Principal} sourceState="shown" />\n\n' +
        'Es el componente React del paquete (`import { ' + dsNombre(c) + " } from '@coppel/dsdd/componentes'`). Cambia sus props aquí: salen del contrato.\n\n<Controls of={Historias.Principal} />\n\n"
      : '<Canvas of={Historias.Principal} sourceState="none" />\n\n' +
        'Cambia sus propiedades aquí: son las del área interactiva del site, que salen del contrato.\n\n<Controls of={Historias.Principal} />\n\n') +
    (c.guia && existe(c.guia) ? `<Documento texto={guia} sinTitulo pintarBloque={pintarBloqueDe(${J(c.id)})} />\n` : ''))
  fs.writeFileSync(path.join(dir, 'Contrato.mdx'), CAB +
    "import { Meta } from '@storybook/addon-docs/blocks'\n" +
    "import { TablaContrato } from '../../../bloques/TablaContrato.jsx'\n" +
    `import contrato from '@fuente/${c.contrato}'\n\n` +
    `<Meta title=${J(titulo + '/Contrato')} />\n\n# ${c.nombre} · contrato\n\n<TablaContrato contrato={contrato} />\n`)
  ;(porGrupo[grupoDe[c.id]] = porGrupo[grupoDe[c.id]] || []).push(c.nombre, ['Documentación', 'Contrato', ...sub])
}
const orden = grupos.flatMap((g) => [g.nombre, porGrupo[g.nombre]])
// Patterns por tipo, como su índice en el site: composiciones, plantillas y guías
const tipoDe = {}; gruposP.forEach((g) => g.ids.forEach((id) => { tipoDe[id] = g.nombre }))
const rutaP = (t) => 'Patterns/' + tipoDe[t.id] + '/' + t.nombre
const porTipo = {}
for (const t of Object.values(patterns).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))) {
  const dir = path.join(DIR_P, t.id); fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'Documentacion.mdx'), CAB +
    "import { Meta } from '@storybook/addon-docs/blocks'\n" +
    "import { Documento } from '../../../bloques/Documento.jsx'\n" +
    "import { CabeceraPattern, ComposicionPattern } from '../../../bloques/Pattern.jsx'\n" +
    (t.guia && existe(t.guia) ? `import guia from '@fuente/${t.guia}?raw'\n` : '') + '\n' +
    `<Meta title=${J(rutaP(t))} />\n\n# ${t.nombre}\n\n<CabeceraPattern id=${J(t.id)} />\n\n` +
    (t.guia && existe(t.guia) ? '<Documento texto={guia} sinTitulo />\n\n' : '') + `<ComposicionPattern id=${J(t.id)} />\n`)
  ;(porTipo[tipoDe[t.id]] = porTipo[tipoDe[t.id]] || []).push(t.nombre)
}
const ordenP = gruposP.flatMap((g) => [g.nombre, porTipo[g.nombre]])
const modeloF = JSON.parse(fs.readFileSync(path.join(GENERADO, 'modelo.json'), 'utf8'))
// 5. El resto de páginas del site, con el HTML de su núcleo
const PROPIAS = JSON.parse(e.ejecutar('JSON.stringify(Nucleo.PROPIAS)'))
const { secciones, ordenSitio } = generarSitio(html, { paginas: modelo.paginas, PROPIAS }, fallar, { GENERADO, SRC })
modeloF.ordenComponentes = ['Todos los componentes', ...orden]
modeloF.ordenPatterns = ['Todos los patterns', ...ordenP]
modeloF.ordenSitio = ordenSitio
// Rutas del site con página aquí: la ficha de cada componente (un hijo con partOf, la de su padre) y cada pattern
modeloF.otras = Object.assign({},
  ...Object.values(componentes).map((c) => ({ ['/componentes/' + c.id]: rutaC(c) + '/Documentación' })),
  ...Object.entries(padreDe).map(([h, p]) => ({ ['/componentes/' + h]: rutaC(componentes[p]) + '/Documentación' })),
  ...Object.values(patterns).map((t) => ({ ['/patterns/' + t.id]: rutaP(t) })),
  ...Object.entries(secciones).map(([r, s]) => ({ [r]: s.titulo_sb })),
  { '/404': secciones['/'].titulo_sb })
fs.writeFileSync(path.join(GENERADO, 'modelo.json'), JSON.stringify(modeloF) + '\n')

const errores = Object.values(tokens).filter((t) => t.error).length
console.log(`generar: ${Object.keys(planos).length} tokens planos, ${Object.keys(tokens).length} en el modelo (${errores} con error), ` +
  `${Object.keys(temas).length} tema(s), ${paginas.length} páginas de Fundamentos, ${Object.keys(componentes).length} componentes, ${Object.keys(patterns).length} patterns, ${Object.keys(secciones).length} páginas más del site`)
