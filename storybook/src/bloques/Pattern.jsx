// La página de un pattern, como la del site (Nucleo.gs, fichaPattern): tipo, estado en cada plataforma, composición y reglas.
// No lleva dibujo: el site tampoco lo tiene.
import React from 'react'
import { Markdown } from '@storybook/addon-docs/blocks'
import { patterns, componentes, NOMBRE_ESTADO } from './Pieza.jsx'
import { enlaceStorybook } from './rutas.js'
import modelo from '../../generado/modelo.json'

const NOMBRE_TIPO = { composition: 'Composición', template: 'Plantilla', guideline: 'Guía' }
const PLATS = [['web', 'Web'], ['android', 'Android'], ['ios', 'iOS']]
const ir = (ruta) => enlaceStorybook('#' + ruta, modelo.paginas, modelo.otras)
const nombreComp = (id) => (componentes[id] && componentes[id].nombre) || (modelo.otras['/componentes/' + id] || '').split('/')[1] || id

function Pieza({ x }) {
  if (x.pattern) { const p = patterns[x.pattern]; const h = ir('/patterns/' + x.pattern); return h ? <a href={h} target="_top">{p ? p.nombre : x.pattern}</a> : <code>{x.pattern}</code> }
  if (!x.component) return <span>{x.asset || ''} <small>(recurso)</small></span>
  const h = ir('/componentes/' + x.component)
  return h ? <a href={h} target="_top">{nombreComp(x.component)}</a> : <code>{x.component}</code>
}
const cfg = (c) => (c && typeof c === 'object' ? Object.keys(c).map((k) => <code key={k}>{k}: {String(c[k])} </code>) : null)

export function CabeceraPattern({ id }) {
  const m = patterns[id].meta
  return (
    <div className="dsdd-cabecera-comp">
      <p className="dsdd-intro">{m.description}</p>
      <p className="dsdd-meta">Tipo: {NOMBRE_TIPO[m.kind || 'composition']} · v{m.version}</p>
      <ul className="dsdd-plats" aria-label="Estado en cada plataforma">
        {PLATS.map(([p, n]) => (
          <li key={p}><strong>{n}</strong> <span className={'dsdd-estado e-' + (m.platforms || {})[p]}>{NOMBRE_ESTADO[(m.platforms || {})[p]] || (m.platforms || {})[p] || '—'}</span>
            {(m.platforms || {})[p] === 'not-applicable' && m.notApplicable && m.notApplicable[p] ? <small> · {m.notApplicable[p]}</small> : null}</li>
        ))}
      </ul>
    </div>
  )
}

export function ComposicionPattern({ id }) {
  const t = patterns[id], m = t.meta
  const partes = (Array.isArray(m.parts) ? m.parts.slice() : []).sort((a, b) => Number(a.order) - Number(b.order))
  return (
    <>
      {m.kind === 'guideline' ? (
        <>
          <h2>Qué usa</h2>
          <table><thead><tr><th scope="col">Pieza</th><th scope="col">Para qué</th></tr></thead>
            <tbody>{(m.uses || []).map((u, i) => <tr key={i}><td><Pieza x={u} /></td><td><Markdown>{u.description || ''}</Markdown></td></tr>)}</tbody></table>
        </>
      ) : (
        <>
          <h2>Composición</h2>
          <p>Sale de <code>{t.json}</code>. Cada pieza se pinta con los tokens de su componente.</p>
          <table><thead><tr><th scope="col">#</th><th scope="col">Parte</th><th scope="col">Pieza</th><th scope="col">Configuración</th><th scope="col">Dentro de</th></tr></thead>
            <tbody>{partes.map((x) => <tr key={x.name}><td>{x.order}</td><td><code>{x.name}</code></td><td><Pieza x={x} /></td><td>{cfg(x.config)}</td><td>{x.in ? <code>{x.in}</code> : null}</td></tr>)}</tbody></table>
        </>
      )}
      {m.rules && typeof m.rules === 'object' ? (
        <>
          <h2>Siempre y nunca</h2>
          <h3>Siempre</h3><ul>{(m.rules.always || []).map((s, i) => <li key={i}><Markdown>{s}</Markdown></li>)}</ul>
          <h3>Nunca</h3><ul>{(m.rules.never || []).map((s, i) => <li key={i}><Markdown>{s}</Markdown></li>)}</ul>
        </>
      ) : null}
    </>
  )
}
