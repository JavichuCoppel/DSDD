// ============================================================
// cobertura-contrato.mjs — ¿cada propiedad del contrato tiene equivalencia en cada tecnología? (04/11/2026; API por quién controla cada valor, 12/11/2026)
//
//   node cobertura-contrato.mjs              → «N de M» por componente y tecnología; sale con 1 si falta alguna
//   node cobertura-contrato.mjs --detalle    → además, qué propiedades faltan
//
// Lee la tabla «## Cómo se llama cada parte del contrato» de <id>.web.md, <id>.android.md e <id>.ios.md. Una fila cubre las propiedades
// nombradas entre comillas invertidas en su primera columna; una tecnología la cumple si su celda no está vacía ni es «—».
// ============================================================

import { leerFuenteLocal } from './entorno.mjs'

const { ctx, lectura } = leerFuenteLocal()
if (lectura.estado !== 'ok') { console.error('✗ No se pudo leer fuente/'); process.exit(1) }
const m = ctx.Nucleo.cargar(lectura.ficheros)
// Las partes de la API con propiedades: accessibility las lleva en accessibility.properties
const PARTES = ['data', 'bindings', 'config', 'state', 'accessibility', 'events']
const listaDe = (meta, p) => { const v = meta[p]; const l = p === 'accessibility' && v && !Array.isArray(v) ? v.properties : v; return Array.isArray(l) ? l : [] }
const detalle = process.argv.includes('--detalle')
const celdas = (l) => l.replace(/\\\|/g, '¦').split('|').slice(1, -1).map((c) => c.trim())

function tabla(texto) {
  const i = texto.search(/^## Cómo se llama cada parte del contrato/m)
  if (i < 0) return null
  const resto = texto.slice(i).split('\n').slice(1)
  const fin = resto.findIndex((l) => /^## /.test(l))
  const filas = (fin < 0 ? resto : resto.slice(0, fin)).filter((l) => l.startsWith('|'))
  return { cabecera: celdas(filas[0] || ''), filas: filas.slice(2).map(celdas) }
}

let faltan = 0, medidas = 0
for (const [id, c] of Object.entries(m.componentes)) {
  if (!c.contrato || !c.contrato.meta) { console.log(`✗ ${id}: sin contrato legible (pase validar.mjs)`); faltan++; continue }
  const meta = c.contrato.meta
  const props = ['componentId', ...PARTES.flatMap((p) => listaDe(meta, p).map((x) => `${p}.${x.name}`))]
  if (props.length < 2) { console.log(`✗ ${id}: el contrato no declara propiedades`); faltan++; continue }
  for (const plat of ['web', 'android', 'ios']) {
    if (!meta.platforms || meta.platforms[plat] === 'planned' || meta.platforms[plat] === 'not-applicable') continue   // not-applicable: sin documento (norma 1.1.0)
    const f = lectura.ficheros[`componentes/${id}/${id}.${plat}.md`]
    const t = f && tabla(f.texto)
    if (!t || t.cabecera.length < 2) { console.log(`✗ ${id} · ${plat}: sin tabla de equivalencias`); faltan++; continue }
    t.cabecera.slice(1).forEach((tec, col) => {
      const hechas = new Set()
      for (const fila of t.filas) {
        const celda = fila[col + 1] || ''
        if (!celda || celda === '—') continue
        for (const x of fila[0].matchAll(/`([^`]+)`/g)) hechas.add(x[1])
      }
      const ausentes = props.filter((p) => !hechas.has(p))
      medidas++; faltan += ausentes.length
      console.log(`${ausentes.length ? '✗' : '✓'} ${id} · ${plat} · ${tec}: ${props.length - ausentes.length} de ${props.length}`)
      if (detalle && ausentes.length) console.log('    faltan: ' + ausentes.join(', '))
    })
  }
}
if (!medidas) { console.log('✗ no se midió ninguna tecnología'); process.exit(1) }
process.exit(faltan ? 1 : 0)
