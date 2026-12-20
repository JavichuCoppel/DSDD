// ============================================================
// compilar.mjs — Los componentes React del DSDD, de web/ a generado/componentes/ (CDS-T116 F5, 09/12/2026)
//
//   node herramientas/componentes/compilar.mjs              → escribe generado/componentes/ (npm run componentes)
//   node herramientas/componentes/compilar.mjs --comprobar  → lo compila aparte y sale con 1 si lo comiteado no es eso
//
// Escribe cuatro ficheros, todos comiteados (el paquete se instala desde git, sin paso de compilación):
//   recetas.mjs  · las recetas de Chakra, del contrato y los tokens (recetas.mjs de esta carpeta)
//   iconos.mjs   · los trazados de los iconos internos, leídos del site (iconos-site.mjs) para que no se separen
//   index.mjs    · web/ compilado con esbuild; React, Chakra, Emotion y los tokens del propio paquete quedan fuera (los pone el producto)
//   index.d.ts   · los tipos, con los valores de cada enum sacados del contrato
// ============================================================

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'
import { referencias } from './recetas.mjs'
import { iconosDelSite } from './iconos-site.mjs'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DESTINO = path.join(RAIZ, 'generado', 'componentes')
const comprobar = process.argv.includes('--comprobar')
const CABECERA = '// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».'
const EXTERNOS = ['react', 'react-dom', 'react/jsx-runtime', '@chakra-ui/react', '@emotion/react', '@coppel/dsdd', '@coppel/dsdd/*']

const leerContrato = (id) => JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`), 'utf8'))

// --- las piezas: una por componente vivo, descubiertas por el directorio (tanda T0). Cada una exporta `tema`, `receta` y `tipos`.
const PIEZAS = path.join(RAIZ, 'herramientas', 'componentes', 'piezas')
const piezas = await Promise.all(fs.readdirSync(PIEZAS).filter((f) => f.endsWith('.mjs')).sort()
  .map(async (f) => ({ id: f.slice(0, -4), ...(await import(pathToFileURL(path.join(PIEZAS, f)).href)) })))
// El nombre del componente: «Ds» + el `name` del contrato (DsButton, DsIconButton…), igual que en generar.mjs del Storybook
const dsNombre = (id) => 'Ds' + leerContrato(id).name.replace(/[^A-Za-z]/g, '')

// Cada pieza tiene que estar entera: su componente en web/ y exportado en web/index.js, sus historias en el Storybook y sus
// comprobaciones en Chrome. Y al revés: unas historias vivas sin pieza tampoco valen. Si falta algo, no se compila.
function completas() {
  const indice = fs.readFileSync(path.join(RAIZ, 'web', 'index.js'), 'utf8'), faltas = []
  const vivos = fs.readdirSync(path.join(RAIZ, 'storybook', 'src', 'vivos')).filter((f) => f.endsWith('.jsx') && f !== 'comun.jsx').map((f) => f.slice(0, -4))
  for (const { id, tema, receta, tipos } of piezas) {
    const n = dsNombre(id)
    if (!tema || typeof receta !== 'function' || typeof tipos !== 'function') faltas.push(`piezas/${id}.mjs no exporta tema, receta y tipos`)
    if (!fs.existsSync(path.join(RAIZ, 'web', `${n}.jsx`))) faltas.push(`falta web/${n}.jsx`)
    if (!new RegExp(`export \\{ ${n} \\} from './${n}\\.jsx'`).test(indice)) faltas.push(`web/index.js no exporta ${n}`)
    if (!vivos.includes(id)) faltas.push(`faltan sus historias: storybook/src/vivos/${id}.jsx`)
    if (!fs.existsSync(path.join(RAIZ, 'storybook', 'scripts', 'cobertura', `${id}.mjs`))) faltas.push(`faltan sus comprobaciones: storybook/scripts/cobertura/${id}.mjs`)
  }
  for (const id of vivos) if (!piezas.some((p) => p.id === id)) faltas.push(`storybook/src/vivos/${id}.jsx no tiene pieza (herramientas/componentes/piezas/${id}.mjs)`)
  // Lo que exporta un web/Ds*.jsx (DsToastRegion, además de DsToast) tiene que salir en web/index.js: si no, no llega al paquete
  for (const f of fs.readdirSync(path.join(RAIZ, 'web')).filter((x) => /^Ds\w+\.jsx$/.test(x))) {
    const nombres = [...fs.readFileSync(path.join(RAIZ, 'web', f), 'utf8').matchAll(/^export (?:const|function) (Ds\w+)/gm)].map((m) => m[1])
    for (const n of nombres) if (!new RegExp(`export \\{ ${n} \\} from './${f.replace('.', '\\.')}'`).test(indice)) faltas.push(`web/index.js no exporta ${n} (de web/${f})`)
  }
  faltas.push(...guiasWeb())
  if (faltas.length) { console.error('✗ piezas incompletas:\n  ' + faltas.join('\n  ')); process.exit(1) }
}
// La guía web de un componente vivo, y la de cada hijo suyo (`partOf`), describe el componente del paquete: sus ejemplos importan de
// `@coppel/dsdd/componentes`, nunca de la raíz del paquete, y ya no dice que son de referencia «sin compilar» (T3: dos guías vivas se
// quedaron con Chakra a pelo y solo se vio a mano, antes de la tag).
function guiasWeb() {
  const COMP = path.join(RAIZ, 'fuente', 'componentes'), faltas = []
  const ids = fs.readdirSync(COMP).filter((d) => fs.existsSync(path.join(COMP, d, `${d}.contrato.json`)))
  const vivos = new Set(piezas.map((p) => p.id))
  for (const id of ids) {
    const padre = leerContrato(id).partOf
    if (!vivos.has(id) && !vivos.has(padre)) continue
    const ruta = path.join(COMP, id, `${id}.web.md`)
    if (!fs.existsSync(ruta)) continue
    const t = fs.readFileSync(ruta, 'utf8'), r = `fuente/componentes/${id}/${id}.web.md`
    if (!t.includes('@coppel/dsdd/componentes')) faltas.push(`${r}: componente vivo y su guía web no importa de @coppel/dsdd/componentes`)
    if (/sin compilar/i.test(t)) faltas.push(`${r}: componente vivo y su guía web dice «sin compilar»`)
    if (/from ['"]@coppel\/dsdd['"]/.test(t)) faltas.push(`${r}: componente vivo y su guía web importa de la raíz de @coppel/dsdd`)
  }
  return faltas
}
completas()

// --- recetas
async function recetas() {
  const { dsddConfig } = await import(pathToFileURL(path.join(RAIZ, 'generado', 'tokens', 'chakra', 'dsdd-chakra.mjs')).href)
  const { ref } = referencias(dsddConfig)
  const r = {}
  const tema = { recipes: {}, slotRecipes: {} }
  for (const p of piezas) { r[p.id] = p.receta(leerContrato(p.id), ref); tema[p.tema.tipo][p.tema.clave] = p.id }
  return [CABECERA, `export const recetas = ${JSON.stringify(r, null, 2)}`, '',
    ...piezas.flatMap((p) => (p.exportar ? p.exportar() : [])), '',
    '// Cómo se registra cada receta en el sistema de Chakra (web/sistema.jsx): clave del tema → id de la receta',
    `export const TEMA = ${JSON.stringify(tema, null, 2)}`, ''].join('\n')
}

// --- iconos internos (cargando, borrar, contraseña y error): los del site, que los copió de la biblioteca de Figma
const ICONOS = { cargando: 'loader', borrar: 'close', contrasena: 'visibility', error: 'alert-info', checkmark: 'check-mark', userProfile: 'user-profile',
  lupa: 'loupe-search', // search-field (T2)
  menos: 'remove', mas: 'add', subirFlecha: 'chevron-up', bajarFlecha: 'chevron-abajo', eliminar: 'delete', aviso: 'alert-warning', // number-field (T2)
  desplegar: 'chevron-down', anterior: 'chevron-left', siguiente: 'chevron-right', calendario: 'calendar', marca: 'check', // select, date-picker y opciones (T3)
  info: 'info', // el tono informativo de alert y toast (T4); los demás tonos ya están: checkmark, error y aviso
  imagen: 'image' } // el respaldo de image cuando la foto no llega (T5)
function iconos() {
  const site = iconosDelSite(RAIZ), trazos = {}
  for (const [nombre, clave] of Object.entries(ICONOS)) {
    if (!site[clave]) throw new Error(`el site no tiene el icono ${clave}`)
    trazos[nombre] = site[clave]
  }
  return [CABECERA, '// Trazados de [DSDD] Icons, Spots & Assets, los mismos que pinta el site.',
    `export const TRAZOS = ${JSON.stringify(trazos, null, 2)}`, ''].join('\n')
}

// --- tipos: los valores de cada enum salen del contrato
function tipos() {
  const valores = (id) => (nombre) => leerContrato(id).config.find((x) => x.name === nombre).values.map((v) => JSON.stringify(v)).join(' | ')
  const dts = `${CABECERA}
import type { ReactNode, ReactElement, ChangeEvent, FocusEvent, MouseEventHandler, ButtonHTMLAttributes, HTMLAttributes, ForwardRefExoticComponent, RefAttributes, ElementType } from 'react'
import type { SystemContext } from '@chakra-ui/react'

export declare const dsddSystem: SystemContext
/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase \`dark\` en un antepasado. */
export declare function DsProvider(props: { children?: ReactNode }): ReactElement

type Nativos = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'disabled'>

${piezas.map((p) => p.tipos(valores(p.id))).join('\n')}`
  // Cada export de web/index.js tiene su declaración: las piezas de DsAvatar, DsCountdown, DsCounterBadge y DsPrice daban la interfaz
  // y no el componente, y un producto en TypeScript no podía importarlos (lo encontró escanear-uso.mjs, F5 bis, 19/12/2026)
  const exportados = [...fs.readFileSync(path.join(RAIZ, 'web', 'index.js'), 'utf8').matchAll(/^export \{([^}]+)\}/gm)].flatMap((m) => m[1].split(',').map((x) => x.trim()))
  const sinTipo = exportados.filter((n) => !new RegExp(`^export declare (const|function) ${n}\\b`, 'm').test(dts))
  if (sinTipo.length) throw new Error(`index.d.ts no declara ${sinTipo.join(', ')}: falta su «export declare» en la pieza`)
  return dts
}

// --- todo junto: en `carpeta`
async function escribir(carpeta) {
  fs.mkdirSync(carpeta, { recursive: true })
  fs.writeFileSync(path.join(carpeta, 'recetas.mjs'), await recetas())
  fs.writeFileSync(path.join(carpeta, 'iconos.mjs'), iconos())
  fs.writeFileSync(path.join(carpeta, 'index.d.ts'), tipos())
  // web/ importa ../generado/componentes/: al compilar aparte se lee de la carpeta de esta pasada, pero con la ruta de siempre, porque
  // esbuild la escribe en un comentario y una ruta temporal haría distinto el fichero
  const redirigir = { name: 'generado', setup(b) {
    b.onResolve({ filter: /generado\/componentes\/(recetas|iconos)\.mjs$/ }, (a) => ({ path: path.join(DESTINO, path.basename(a.path)) }))
    b.onLoad({ filter: /generado[\\/]componentes[\\/](recetas|iconos)\.mjs$/ }, (a) => ({ contents: fs.readFileSync(path.join(carpeta, path.basename(a.path)), 'utf8'), loader: 'js' }))
  } }
  await build({
    entryPoints: [path.join(RAIZ, 'web', 'index.js')], outfile: path.join(carpeta, 'index.mjs'), bundle: true, format: 'esm',
    platform: 'neutral', target: 'es2020', jsx: 'automatic', external: EXTERNOS, plugins: [redirigir],
    sourcemap: false, legalComments: 'none', charset: 'utf8', logLevel: 'error', banner: { js: CABECERA },
    // Las rutas de los comentarios de esbuild son relativas a esta carpeta: fija, para que el resultado no dependa de dónde se lance
    absWorkingDir: RAIZ,
  })
  const salida = fs.readFileSync(path.join(carpeta, 'index.mjs'), 'utf8')
  // Una ruta de la máquina dentro de lo publicado es una fuga: la auditoría de nombres no la caza
  if (/\/Users\/|\/home\/|[A-Z]:\\\\/.test(salida)) throw new Error('index.mjs lleva una ruta de la máquina')
  return ['recetas.mjs', 'iconos.mjs', 'index.mjs', 'index.d.ts']
}

if (comprobar) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dsdd-componentes-'))
  const ficheros = await escribir(tmp)
  const distintos = ficheros.filter((f) => !fs.existsSync(path.join(DESTINO, f)) || fs.readFileSync(path.join(DESTINO, f), 'utf8') !== fs.readFileSync(path.join(tmp, f), 'utf8'))
  fs.rmSync(tmp, { recursive: true, force: true })
  if (distintos.length) { console.error(`✗ generado/componentes no está al día: ${distintos.join(', ')} (npm run componentes)`); process.exit(1) }
  console.log(`✓ generado/componentes al día: ${ficheros.length} de ${ficheros.length}`)
} else {
  const ficheros = await escribir(DESTINO)
  console.log(`✓ generado/componentes: ${ficheros.join(', ')}`)
}
