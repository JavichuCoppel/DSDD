// ============================================================
// api-tipos.mjs — la API de React del paquete, leída de generado/componentes/index.d.ts (CDS-T116 F5 bis, 19/12/2026).
//
// En los tipos, cada prop lleva un comentario que dice de qué campo del contrato sale («/** data.label: … */ 'aria-label'») o
// «Solo en web». Es la única tabla que traduce un campo del contrato a la prop que se escribe en JSX: data.label del IconButton es
// 'aria-label' y data.icon es children. La usa herramientas/escanear-uso.mjs. (La misma lectura vive, en línea, en
// storybook/scripts/cobertura-vivos.mjs, que no se puede importar sin lanzar Chrome.)
//
//   leerApi(raiz) → { entradas: Map<'DsButton' | 'DsCard.Header', Entrada>, hijos: { resueltos, esperados, sinResolver } }
//   Entrada: { contrato: id | null, padre: id | null, nativos: bool, props: Map<prop, { refs: [[seccion, campo]], soloWeb, comentario, tipo }> }
//   interfaces: Map<'DsButtonProps', { props, raras, nativos }> (raras: las líneas sin la forma «/** … */ prop: tipo»)
// ============================================================
import fs from 'node:fs'
import path from 'node:path'

const pascal = (id) => id.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('')
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

export function leerApi(raiz) {
  const dts = fs.readFileSync(path.join(raiz, 'generado', 'componentes', 'index.d.ts'), 'utf8')
  const contratos = new Map()
  const dir = path.join(raiz, 'fuente', 'componentes')
  for (const id of fs.readdirSync(dir)) {
    const f = path.join(dir, id, `${id}.contrato.json`)
    if (fs.existsSync(f)) contratos.set(id, JSON.parse(fs.readFileSync(f, 'utf8')))
  }

  // Interfaces: cada línea es «/** comentario */ prop?: tipo». Una línea que no tiene esa forma va a `raras`: cobertura-vivos la acusa
  const interfaces = new Map()
  for (const m of dts.matchAll(/export interface (\w+)(?: extends ([^{]+))? \{\n([\s\S]*?)\n\}/g)) {
    const props = new Map(), raras = []
    for (const l of m[3].split('\n').map((x) => x.trim()).filter(Boolean)) {
      const p = l.match(/^(?:\/\*\*(.*?)\*\/)?\s*('?[\w-]+'?)\??:\s*(.*)$/)
      if (!p) { raras.push(l); continue }
      const comentario = (p[1] || '').trim()
      // Solo los campos del principio, antes de «:», «(», «—» o «;»: «data.alt: …; obligatorio salvo con config.decorative» lleva
      // data.alt, no config.decorative. «data.label y, antes, data.icon» lleva los dos.
      const cabeza = comentario.split(/[:(—;]/)[0]
      const refs = [...cabeza.matchAll(/\b(config|data|state|events|bindings|accessibility)\.([A-Za-z]+)/g)].map((r) => [r[1], r[2]])
      props.set(p[2].replace(/'/g, ''), { refs, soloWeb: /^Solo en web\b/.test(comentario), comentario, tipo: p[3] })
    }
    interfaces.set(m[1], { props, raras, nativos: /HTMLAttributes|Nativos/.test(m[2] || '') })
  }

  const porExport = new Map([...contratos].filter(([, c]) => !c.partOf).map(([id]) => ['Ds' + pascal(id), id]))
  const entradas = new Map()
  const entrada = (iface, contrato, padre, extra = '') => {
    const i = interfaces.get(iface) || { props: new Map(), nativos: false }
    return { contrato, padre, nativos: i.nativos || /Nativos/.test(extra), props: i.props }
  }
  // Componentes: «export declare const DsX: ForwardRefExoticComponent<DsXProps & …> & { Miembro: ForwardRefExoticComponent<…> }»
  const hijos = { resueltos: [], sinResolver: [] }
  for (const m of dts.matchAll(/^export declare const (Ds\w+): ForwardRefExoticComponent<(\w+)([^\n]*?)(?: & \{\n([\s\S]*?)\n\})?$/gm)) {
    const id = porExport.get(m[1]) || null
    entradas.set(m[1], entrada(m[2], id, null, m[3]))
    for (const mm of (m[4] || '').matchAll(/^ {2}(\w+): ForwardRefExoticComponent<(\w+)/gm)) {
      // El miembro es un hijo con contrato propio (partOf) si su nombre, solo o detrás del padre, es el id de ese contrato
      const candidatos = [kebab(mm[1]), `${id}-${kebab(mm[1])}`]
      const hijo = candidatos.find((c) => contratos.get(c)?.partOf === id) || null
      if (hijo) hijos.resueltos.push(hijo)
      entradas.set(`${m[1]}.${mm[1]}`, entrada(mm[2], hijo, id))
    }
  }
  for (const m of dts.matchAll(/^export declare function (Ds\w+)\(props: (\w+)?/gm)) entradas.set(m[1], entrada(m[2], porExport.get(m[1]) || null, null))

  // Los hijos con partOf que tienen web y cuyo padre tiene componente React: todos tienen que haberse resuelto a un miembro. Los que
  // no tienen padre en React (story-item: Stories lo pinta Storyly) van aparte, con su motivo
  const conWeb = (c) => c.platforms?.web !== 'not-applicable' && contratos.get(c.partOf)?.platforms?.web !== 'not-applicable'
  const conPadre = new Set([...entradas.values()].map((e) => e.contrato).filter(Boolean))
  const todos = [...contratos].filter(([, c]) => c.partOf && conWeb(c))
  const esperados = todos.filter(([, c]) => conPadre.has(c.partOf)).map(([id]) => id)
  hijos.esperados = esperados
  hijos.sinPadreEnReact = todos.filter(([, c]) => !conPadre.has(c.partOf)).map(([id, c]) => `${id} (${c.partOf} no tiene componente React)`)
  hijos.sinResolver = esperados.filter((id) => !hijos.resueltos.includes(id))
  return { entradas, contratos, hijos, interfaces }
}

// Los campos de un contrato, por «seccion.nombre» → su definición
export function camposDe(c) {
  const campos = new Map()
  for (const s of ['config', 'data', 'state', 'events', 'bindings']) for (const x of c[s] || []) campos.set(`${s}.${x.name}`, x)
  for (const x of c.accessibility?.properties || []) campos.set(`accessibility.${x.name}`, x)
  return campos
}

// El campo del contrato → la prop de JSX que lo lleva (la primera que lo cita)
export function propPorCampo(entrada) {
  const m = new Map()
  for (const [prop, { refs }] of entrada.props) for (const [s, n] of refs) if (!m.has(`${s}.${n}`)) m.set(`${s}.${n}`, prop)
  return m
}
