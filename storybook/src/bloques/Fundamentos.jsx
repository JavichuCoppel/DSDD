// Una página de Fundamentos, por su ruta del site. Lee generado/modelo.json (scripts/generar.mjs), que sale del mismo núcleo que el
// site: lo que cambie en fuente/paginas/fundamentos o en los tokens cambia aquí en el siguiente arranque.
import React, { useMemo, useState } from 'react'
import modelo from '../../generado/modelo.json'
import { Documento } from './Documento.jsx'
import { BloqueTokens, TablaTokens } from './Tokens.jsx'
import { enlaceStorybook } from './rutas.js'

const BLOQUES = { tokens: (c) => <BloqueTokens texto={c} /> }

// La portada, como la del site: banner de sección con su ilustración y, debajo, las páginas en tarjetas.
function Portada({ pagina }) {
  const hijas = modelo.paginas.filter((p) => !p.portada)
  return (
    <>
      <header className="dsdd-banner">
        <div>
          <p className="dsdd-banner-ceja">Sección</p>
          <h1>Fundamentos</h1>
          {pagina.descripcion ? <p className="dsdd-banner-frase">{pagina.descripcion}</p> : null}
        </div>
        {/* SVG del núcleo del site (generar.mjs): decorativo, aria-hidden en el propio SVG */}
        <div className="dsdd-banner-ilus" dangerouslySetInnerHTML={{ __html: modelo.ilustracion }} />
      </header>
      {pagina.cuerpo.trim() ? <Documento texto={pagina.cuerpo} bloques={BLOQUES} /> : null}
      <h2 className="dsdd-sec-tarjetas">En esta sección</h2>
      <ul className="dsdd-tarjetas">
        {hijas.map((p) => (
          <li key={p.ruta}><a className="dsdd-tarjeta" href={enlaceStorybook('#' + p.ruta, modelo.paginas)} target="_top"><span className="dsdd-tarjeta-titulo">{p.titulo}</span><span>{p.descripcion}</span></a></li>
        ))}
      </ul>
    </>
  )
}

const NIVELES = [['', 'Todos'], ['primitivo', 'Primitivos'], ['semantico', 'Semánticos'], ['componente', 'De componente']]
function TodosLosTokens() {
  const [texto, setTexto] = useState('')
  const [nivel, setNivel] = useState('')
  const todas = useMemo(() => Object.keys(modelo.tokens).filter((k) => !modelo.tokens[k].error), [])
  const claves = todas.filter((k) => (!nivel || modelo.tokens[k].nivel === nivel) && (!texto || k.includes(texto.trim().toLowerCase())))
  return (
    <>
      <p>{todas.length} tokens, con su valor en cada tema. Los de un componente están también en su página.</p>
      <div className="dsdd-filtros" role="search">
        <label>Buscar <input type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="p. ej. button.primary" /></label>
        <label>Nivel <select value={nivel} onChange={(e) => setNivel(e.target.value)}>{NIVELES.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
        <span role="status">{claves.length} de {todas.length}</span>
      </div>
      <TablaTokens claves={claves} />
    </>
  )
}

export function PaginaFundamento({ ruta }) {
  const pagina = modelo.paginas.find((p) => p.ruta === ruta)
  if (!pagina) return <p className="dsdd-malo">No existe la página {ruta} en la fuente.</p>
  return (
    <div className="dsdd-fundamento">
      {pagina.portada ? null : <>
        <p className="dsdd-ceja">Fundamentos{pagina.grupo ? ' · ' + pagina.grupo : ''}</p>
        <h1>{pagina.titulo}</h1>
        {pagina.descripcion ? <p className="dsdd-intro">{pagina.descripcion}</p> : null}
      </>}
      {pagina.portada ? <Portada pagina={pagina} />
        : pagina.especial === 'todos' ? <TodosLosTokens />
        : <Documento texto={pagina.cuerpo} bloques={BLOQUES} sinTitulo />}
      {pagina.archivo ? <p className="dsdd-meta">Fuente: <code>{pagina.archivo}</code></p> : null}
    </div>
  )
}
