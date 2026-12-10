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
import { PILOTO, recetaTooltip, recetaIconButton, referencias } from './recetas.mjs'
import { iconosDelSite } from './iconos-site.mjs'

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const DESTINO = path.join(RAIZ, 'generado', 'componentes')
const comprobar = process.argv.includes('--comprobar')
const CABECERA = '// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».'
const EXTERNOS = ['react', 'react-dom', 'react/jsx-runtime', '@chakra-ui/react', '@emotion/react', '@coppel/dsdd', '@coppel/dsdd/*']

const leerContrato = (id) => JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`), 'utf8'))

// --- recetas
async function recetas() {
  const { dsddConfig } = await import(pathToFileURL(path.join(RAIZ, 'generado', 'tokens', 'chakra', 'dsdd-chakra.mjs')).href)
  const { ref } = referencias(dsddConfig)
  const r = {}
  for (const [id, f] of Object.entries(PILOTO)) r[id] = f(leerContrato(id), ref)
  r.tooltip = recetaTooltip(ref)
  return [CABECERA, `export const recetas = ${JSON.stringify(r, null, 2)}`, '',
    '// Las variantes del IconButton que se pueden activar (config.toggleable): las que tienen tokens `selected`',
    `export const CONMUTABLES = ${JSON.stringify(recetaIconButton.conmutables)}`, ''].join('\n')
}

// --- iconos internos (cargando, borrar, contraseña y error): los del site, que los copió de la biblioteca de Figma
const ICONOS = { cargando: 'loader', borrar: 'close', contrasena: 'visibility', error: 'alert-info' }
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
  const c = Object.fromEntries(Object.keys(PILOTO).map((id) => [id, leerContrato(id)]))
  const valores = (id, nombre) => c[id].config.find((x) => x.name === nombre).values.map((v) => JSON.stringify(v)).join(' | ')
  return `${CABECERA}
import type { ReactNode, ChangeEvent, FocusEvent, MouseEventHandler, ButtonHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from 'react'
import type { SystemContext } from '@chakra-ui/react'

export declare const dsddSystem: SystemContext
/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase \`dark\` en un antepasado. */
export declare function DsProvider(props: { children?: ReactNode }): JSX.Element

type Nativos = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'disabled'>

export interface DsButtonProps extends Nativos {
  /** config.variant */ variant?: ${valores('button', 'variant')}
  /** config.size */ size?: ${valores('button', 'size')}
  /** data.label y, antes y después, data.startIcon y data.endIcon */ children?: ReactNode
  /** state.loading */ loading?: boolean
  /** data.loadingText */ loadingText?: ReactNode
  /** state.disabled */ disabled?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** accessibility.label: el nombre accesible cuando tiene que ser distinto de data.label */ 'aria-label'?: string
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** Solo en web: lado del indicador de carga */ spinnerPlacement?: 'start' | 'end'
  /** Solo en web: aplica el estilo a un hijo (un enlace) */ asChild?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsButton: ForwardRefExoticComponent<DsButtonProps & RefAttributes<HTMLButtonElement>>

export interface DsIconButtonProps extends Omit<Nativos, 'aria-label'> {
  /** data.label: el nombre accesible y el texto del Tooltip. Obligatorio. */ 'aria-label': string
  /** data.icon */ children: ReactNode
  /** data.selectedIcon: el icono mientras está activado */ selectedIcon?: ReactNode
  /** config.variant */ variant?: ${valores('icon-button', 'variant')}
  /** config.size */ size?: ${valores('icon-button', 'size')}
  /** config.toggleable: solo en ${recetaIconButton.conmutables.join(' y ')} */ toggleable?: boolean
  /** bindings.selected */ selected?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** events.onSelectedChange */ onSelectedChange?: (seleccionado: boolean) => void
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** state.loading */ loading?: boolean
  /** state.disabled */ disabled?: boolean
  /** Solo en web: el Tooltip con data.label al pasar el cursor y con el teclado */ tooltip?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsIconButton: ForwardRefExoticComponent<DsIconButtonProps & RefAttributes<HTMLButtonElement>>

export interface DsTextFieldProps {
  /** data.label */ label: string
  /** config.type */ type?: ${valores('text-field', 'type')}
  /** config.size */ size?: ${valores('text-field', 'size')}
  /** bindings.value (con currency, el importe sin formato) */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** data.leadingIcon */ leadingIcon?: ReactNode
  /** data.trailingIcon */ trailingIcon?: ReactNode
  /** data.prefix */ prefix?: string
  /** data.suffix */ suffix?: string
  /** config.clearable */ clearable?: boolean
  /** config.showCounter (con maxLength) */ showCounter?: boolean
  /** config.required */ required?: boolean
  /** config.minLength */ minLength?: number
  /** config.maxLength */ maxLength?: number
  /** config.pattern */ pattern?: string
  /** config.autocomplete */ autoComplete?: string
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.clearLabel */ clearLabel?: string
  /** accessibility.showPasswordLabel */ showPasswordLabel?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsTextField: ForwardRefExoticComponent<DsTextFieldProps & RefAttributes<HTMLInputElement>>
`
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
