// Las vistas de los bloques ```tokens de la fuente (vista: paleta, muestras, escala, radio, sombra, tipografia, rejilla, exportar,
// tabla). PORTADAS de `vista()` y sus ayudantes en apps-script/Nucleo.gs: misma selección de tokens (clavesDe), mismos valores y
// mismas columnas, para que el site y Storybook enseñen lo mismo. Si cambia allí, cambia aquí (plan, F2: un pintor por vista).
// Diferencias a propósito: el título del bloque es un h3 (en el site, h4 bajo un h2: salto de nivel para el lector de pantalla) y
// cada muestra de color lleva su hex en texto.
import React, { useState } from 'react'
import modelo from '../../generado/modelo.json'

const PESOS = { thin: 100, hairline: 100, 'extra-light': 200, 'ultra-light': 200, light: 300, normal: 400, regular: 400, book: 400, medium: 500, 'semi-bold': 600, 'demi-bold': 600, bold: 700, 'extra-bold': 800, 'ultra-bold': 800, black: 900, heavy: 900, 'extra-black': 950, 'ultra-black': 950 }
const esObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0)
export const pxDe = (d) => (esObjeto(d) ? num(d.value) * (d.unit === 'rem' ? 16 : 1) : 0)
const pesoDe = (w) => (typeof w === 'number' ? num(w) : PESOS[w] || 400)
const hexDe = (c) => (esObjeto(c) && /^#[0-9a-fA-F]{6}$/.test(c.hex || '') ? c.hex : null)
function rgbaDe(c) {
  const hx = hexDe(c); if (!hx) return 'transparent'
  const a = typeof c.alpha === 'number' && c.alpha >= 0 && c.alpha < 1 ? c.alpha : null
  if (a === null) return hx
  return 'rgba(' + [1, 3, 5].map((i) => parseInt(hx.substr(i, 2), 16)).join(', ') + ', ' + a + ')'
}
const familiaCss = (f) => (Array.isArray(f) ? f : [f]).map((x) => { const n = String(x).replace(/[^A-Za-z0-9 .\-_]/g, '').trim(); return /^(serif|sans-serif|monospace|system-ui)$/.test(n) ? n : "'" + n + "'" }).join(', ')
const sombraCss = (v) => (Array.isArray(v) ? v : [v]).filter(esObjeto).map((c) => (c.inset === true ? 'inset ' : '') + [c.offsetX, c.offsetY, c.blur, c.spread].map((d) => pxDe(d) + 'px').join(' ') + ' ' + rgbaDe(c.color)).join(', ')
function valorCss(t) {
  const v = t.final
  if (t.tipo === 'color') return rgbaDe(v)
  if (t.tipo === 'dimension') return num(v.value) + (v.unit === 'rem' ? 'rem' : 'px')
  if (t.tipo === 'number') return String(num(v))
  if (t.tipo === 'fontWeight') return String(pesoDe(v))
  if (t.tipo === 'fontFamily') return familiaCss(v)
  if (t.tipo === 'shadow') return sombraCss(v)
  if (t.tipo === 'duration') return num(v.value) + (v.unit === 's' ? 's' : 'ms')
  if (t.tipo === 'cubicBezier') return 'cubic-bezier(' + v.map(num).join(', ') + ')'
  return null
}
const alfa = (c) => (c && typeof c.alpha === 'number' && c.alpha < 1 ? ' · ' + c.alpha : '')
const ultimo = (k) => k.split('.').pop()
const cadena = (t) => (t.cadena && t.cadena.length ? t.cadena : null)

// ---- el bloque: «vista: tabla\nprefijo: [a., b.]\ntitulo: X»
export function leerBloque(texto) {
  const b = {}
  for (const l of texto.split('\n')) {
    const m = /^\s*([\w-]+)\s*:\s*(.*)$/.exec(l); if (!m) continue
    const v = m[2].trim()
    b[m[1]] = /^\[.*\]$/.test(v) ? v.slice(1, -1).split(',').map((x) => x.trim()).filter(Boolean) : v
  }
  return b
}
const prefijos = (b) => (Array.isArray(b.prefijo) ? b.prefijo : [b.prefijo]).filter((x) => typeof x === 'string' && x)
// Igual que clavesDe de Nucleo.gs: «color.» (acaba en . o -) es prefijo; otro nombre, un token o su grupo exacto. Sin ordenar.
export function clavesDe(b, tokens = modelo.tokens) {
  const ps = prefijos(b)
  return Object.keys(tokens).filter((k) => ps.some((p) => (/[.-]$/.test(p) ? k.indexOf(p) === 0 : k === p || k.indexOf(p + '.') === 0)))
}

function Valor({ t }) {
  if (t.error) return <span className="dsdd-malo">{t.error === 'rota' ? 'referencia rota' : 'sin resolver'}</span>
  const v = t.final
  if (t.tipo === 'color') return <span className="dsdd-valor-color"><span className="dsdd-pm dsdd-pm-chica" style={{ background: rgbaDe(v) }} aria-hidden="true" /><code>{(v.hex || '') + alfa(v)}</code></span>
  if (t.tipo === 'dimension') return <code>{v.value + ' ' + v.unit}</code>
  if (t.tipo === 'fontFamily') return <code>{Array.isArray(v) ? v.join(', ') : v}</code>
  if (t.tipo === 'duration' || t.tipo === 'cubicBezier') return <code>{valorCss(t)}</code>
  if (t.tipo === 'shadow') return <code>{sombraCss(v)}</code>
  if (t.tipo === 'typography' && esObjeto(v)) return <code>{pxDe(v.fontSize) + ' px · ' + pesoDe(v.fontWeight) + ' · ' + v.lineHeight}</code>
  return <code>{typeof v === 'object' ? JSON.stringify(v) : String(v)}</code>
}

// Los primitivos no cambian con el tema: una tabla solo de primitivos no lleva columna de tema.
const temasDe = (claves) => (claves.some((k) => modelo.tokens[k] && modelo.tokens[k].nivel !== 'primitivo') ? Object.keys(modelo.temas).sort().map((id) => modelo.temas[id]) : [])

export function TablaTokens({ claves, titulo }) {
  const temas = temasDe(claves)
  return (
    <div className="dsdd-tabla-scroll" tabIndex={0} role="region" aria-label="Tabla de tokens (se desplaza en horizontal)">
      <table className="dsdd-tabla">
        {titulo ? <caption>{titulo}</caption> : null}
        <thead><tr><th scope="col">Token</th><th scope="col">Valor</th>{temas.map((t) => <th scope="col" key={t.nombre}>{t.nombre}</th>)}<th scope="col">Referencia</th><th scope="col">Descripción</th></tr></thead>
        <tbody>{claves.map((k) => { const t = modelo.tokens[k]; return (
          <tr key={k}><th scope="row"><code>{k}</code></th><td><Valor t={t} /></td>{temas.map((tm) => <td key={tm.nombre}>{tm.tokens[k] ? <Valor t={tm.tokens[k]} /> : '—'}</td>)}
            <td>{cadena(t) ? cadena(t).map((c, i) => <React.Fragment key={i}>{i ? ' → ' : ''}<code>{c}</code></React.Fragment>) : '—'}</td><td>{t.descripcion}</td></tr>) })}</tbody>
      </table>
    </div>
  )
}

function Exportar({ claves, titulo }) {
  const [copiado, setCopiado] = useState(false)
  const css = ':root {\n' + claves.map((k) => { const t = modelo.tokens[k], v = valorCss(t); return v === null ? null : '  --' + k.replace(/\./g, '-') + ': ' + v + ';' + (cadena(t) ? ' /* ' + t.cadena.join(' → ') + ' */' : '') }).filter(Boolean).join('\n') + '\n}'
  return (
    <div className="dsdd-exportar">
      <div className="dsdd-exp-cab"><h3>{titulo || 'Exportar como CSS'}</h3>
        <button type="button" onClick={() => navigator.clipboard.writeText(css).then(() => { setCopiado(true); setTimeout(() => setCopiado(false), 2000) })}>{copiado ? 'Copiado' : 'Copiar'}</button>
        <span role="status" className="dsdd-oculto">{copiado ? 'CSS copiado al portapapeles' : ''}</span></div>
      <pre tabIndex={0}><code>{css}</code></pre>
    </div>
  )
}

export function BloqueTokens({ texto }) {
  const b = leerBloque(texto)
  const claves = clavesDe(b).filter((k) => !modelo.tokens[k].error)
  const T = (k) => modelo.tokens[k]
  const h = b.titulo ? <h3>{b.titulo}</h3> : null
  const vista = b.vista
  let cuerpo
  if (!claves.length) cuerpo = <p className="dsdd-vacio">Sin tokens para {prefijos(b).join(', ')}.</p>
  else if (vista === 'paleta') {
    const fams = new Map()
    claves.forEach((k) => { const f = k.split('.').slice(0, -1).join('.'); if (!fams.has(f)) fams.set(f, []); fams.get(f).push(k) })
    cuerpo = [...fams].map(([f, ks]) => (
      <div className="dsdd-paleta" key={f}><h3>{ultimo(f)}</h3>
        <ul className="dsdd-pasos">{ks.map((k) => { const c = T(k).final; return (
          <li key={k}><span className="dsdd-pm" style={{ background: rgbaDe(c) }} aria-hidden="true" /><code>{ultimo(k)}</code><small>{(hexDe(c) || 'transparent') + alfa(c)}</small></li>) })}</ul></div>))
  } else if (vista === 'muestras') {
    cuerpo = <ul className="dsdd-muestras">{claves.map((k) => { const t = T(k); return (
      <li key={k}><span className="dsdd-pm" style={{ background: rgbaDe(t.final) }} aria-hidden="true" /><span><code>{k}</code>
        <small>{(hexDe(t.final) || '') + alfa(t.final)}{cadena(t) ? ' · → ' + t.cadena.join(' → ') : ''}</small>{t.descripcion ? <small>{t.descripcion}</small> : null}</span></li>) })}</ul>
  } else if (vista === 'escala') {
    cuerpo = <div className="dsdd-escala">{claves.map((k) => { const t = T(k), px = pxDe(t.final); return (
      <div className="dsdd-fila-escala" key={k}><code>{k}</code><span className="dsdd-ev">{px} px</span><span className="dsdd-barra-fondo" aria-hidden="true"><span className="dsdd-barra" style={{ width: Math.min(px, 400) }} /></span><span className="dsdd-cad">{cadena(t) ? '→ ' + t.cadena.join(' → ') : ''}</span></div>) })}</div>
  } else if (vista === 'radio' || vista === 'sombra') {
    cuerpo = <ul className="dsdd-cajas">{claves.map((k) => { const t = T(k), px = pxDe(t.final); return (
      <li className="dsdd-caja" key={k}><span className="dsdd-caja-forma" aria-hidden="true" style={vista === 'radio' ? { borderRadius: Math.min(px, 9999) } : { boxShadow: sombraCss(t.final), border: 'none' }} /><code>{k}</code>
        <small>{vista === 'radio' ? px + ' px' + (cadena(t) ? ' · → ' + t.cadena.join(' → ') : '') : cadena(t) ? '→ ' + t.cadena.join(' → ') : sombraCss(t.final)}</small></li>) })}</ul>
  } else if (vista === 'tipografia') {
    cuerpo = claves.filter((k) => T(k).tipo === 'typography').map((k) => {
      const t = T(k), v = t.final, movil = b.tamano === 'movil' && esObjeto(t.mobileFontSize)
      const fs = movil ? pxDe(t.mobileFontSize) : pxDe(v.fontSize)
      const estilo = { fontFamily: familiaCss(v.fontFamily), fontSize: fs, fontWeight: pesoDe(v.fontWeight), lineHeight: num(v.lineHeight), letterSpacing: pxDe(v.letterSpacing), margin: 0 }
      return (
        <div className="dsdd-especimen sb-unstyled" key={k}><p style={estilo}>{k.replace(/^typography\./, '')}</p>
          <p className="dsdd-esp-meta"><code>{k}</code> · {fs} px{movil ? ` en móvil (escritorio ${pxDe(v.fontSize)} px)` : esObjeto(t.mobileFontSize) ? ` (móvil ${pxDe(t.mobileFontSize)} px)` : ''} · peso {pesoDe(v.fontWeight)} · interlineado {num(v.lineHeight)} · {Array.isArray(v.fontFamily) ? v.fontFamily[0] : v.fontFamily}</p></div>)
    })
  } else if (vista === 'rejilla') {
    const bps = new Map()
    claves.forEach((k) => { const p = k.split('.'); if (p.length < 3) return; const bp = p[p.length - 2]; if (!bps.has(bp)) bps.set(bp, {}); bps.get(bp)[ultimo(k)] = T(k) })
    const orden = Object.keys(modelo.tokens).filter((k) => /^breakpoint\.[^.]+$/.test(k) && !modelo.tokens[k].error).map((k) => [ultimo(k), pxDe(modelo.tokens[k].final)]).sort((a, b2) => a[1] - b2[1])
    const rango = (bp) => { const i = orden.map((x) => x[0]).indexOf(bp); if (i < 0) return orden.length ? '0 – ' + (orden[0][1] - 1) + ' px' : '—'; return i === orden.length - 1 ? orden[i][1] + ' px o más' : orden[i][1] + ' – ' + (orden[i + 1][1] - 1) + ' px' }
    const dd = (x, n) => (x[n] ? (x[n].tipo === 'dimension' ? pxDe(x[n].final) + ' px' : num(x[n].final)) : '—')
    cuerpo = (
      <div className="dsdd-tabla-scroll" tabIndex={0} role="region" aria-label="Tabla de tokens (se desplaza en horizontal)"><table className="dsdd-tabla">
        <thead><tr>{['Breakpoint', 'Rango de pantalla', 'Contenedor', 'Columnas', 'Margen', 'Separación'].map((c) => <th scope="col" key={c}>{c}</th>)}</tr></thead>
        <tbody>{[...bps].map(([bp, x]) => <tr key={bp}><th scope="row"><code>{bp}</code></th><td>{rango(bp)}</td><td>{dd(x, 'container')}</td><td>{dd(x, 'columns')}</td><td>{dd(x, 'margin')}</td><td>{dd(x, 'gutter')}</td></tr>)}</tbody>
      </table></div>)
  } else if (vista === 'exportar') {
    return <Exportar claves={claves} titulo={b.titulo} />
  } else {
    cuerpo = <TablaTokens claves={claves} /> // tabla, y cualquier vista desconocida (la validación del site ya la acusa)
  }
  return <div className="dsdd-bloque-tokens" data-vista={vista} data-claves={claves.length}>{h}{cuerpo}</div>
}
