// Pinta el contrato de un componente (<id>.contrato.json) en tablas de verdad: <caption> y <th scope="col">,
// para que un lector de pantalla las anuncie como tablas (requisito de accesibilidad del plan, F2).
import React from 'react'

const val = (v) => (v === undefined || v === null || v === '' ? '—' : v)
const lista = (vs) => (Array.isArray(vs) && vs.length ? vs.map((v, i) => <React.Fragment key={v}>{i ? ', ' : ''}<code>{v}</code></React.Fragment>) : '—')

function Tabla({ titulo, columnas, filas }) {
  if (!filas || !filas.length) return null
  return (
    <table className="dsdd-tabla">
      <caption>{titulo}</caption>
      <thead>
        <tr>{columnas.map(([etiqueta]) => <th key={etiqueta} scope="col">{etiqueta}</th>)}</tr>
      </thead>
      <tbody>
        {filas.map((f, i) => (
          <tr key={f.name || i}>
            {columnas.map(([etiqueta, pinta], j) => (j === 0 ? <th key={etiqueta} scope="row">{pinta(f)}</th> : <td key={etiqueta}>{pinta(f)}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function TablaContrato({ contrato: c }) {
  const plataformas = Object.entries(c.platforms || {}).map(([name, estado]) => ({ name, estado }))
  const a11y = c.accessibility || {}
  return (
    <>
      <p className="dsdd-meta">
        Contrato <code>{c.id}</code>, versión <code>{c.version}</code> · {c.description}
      </p>
      <Tabla titulo="Plataformas" columnas={[['Plataforma', (f) => f.name], ['Estado', (f) => (typeof f.estado === 'string' ? f.estado : JSON.stringify(f.estado))]]} filas={plataformas} />
      <Tabla
        titulo="Anatomía"
        columnas={[['Parte', (f) => <code>{f.name}</code>], ['Tipo', (f) => val(f.kind)], ['Obligatoria', (f) => (f.required ? 'Sí' : 'No')], ['Descripción', (f) => val(f.description)]]}
        filas={c.anatomy}
      />
      <Tabla
        titulo="Datos"
        columnas={[['Dato', (f) => <code>{f.name}</code>], ['Tipo', (f) => val(f.type)], ['Obligatorio', (f) => (f.required ? 'Sí' : 'No')], ['Descripción', (f) => val(f.description)]]}
        filas={c.data}
      />
      <Tabla
        titulo="Configuración"
        columnas={[['Config', (f) => <code>{f.name}</code>], ['Valores', (f) => lista(f.values)], ['Por defecto', (f) => <code>{String(val(f.default))}</code>], ['Descripción', (f) => val(f.description)]]}
        filas={c.config}
      />
      <Tabla
        titulo="Estados"
        columnas={[['Estado', (f) => <code>{f.name}</code>], ['Tipo', (f) => val(f.type)], ['Por defecto', (f) => <code>{String(val(f.default))}</code>], ['Descripción', (f) => val(f.description)]]}
        filas={c.state}
      />
      <Tabla titulo="Eventos" columnas={[['Evento', (f) => <code>{f.name}</code>], ['Descripción', (f) => val(f.description)]]} filas={c.events} />
      <Tabla
        titulo={`Accesibilidad · rol ${val(a11y.role)} · teclado: ${(a11y.keyboard || []).join(', ') || '—'}`}
        columnas={[['Propiedad', (f) => <code>{f.name}</code>], ['Tipo', (f) => val(f.type)], ['Descripción', (f) => val(f.description)]]}
        filas={a11y.properties}
      />
    </>
  )
}
