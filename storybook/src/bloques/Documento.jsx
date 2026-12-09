// Pinta un .md de la fuente (guía, documento de plataforma o página de Fundamentos) tal cual está en ../fuente, sin copiarlo.
// - El frontmatter YAML se quita del cuerpo; `sinTitulo` quita el «# Título» del principio cuando la página ya lo pone.
// - `bloques`: { lenguaje: (contenido) => nodo } pinta los bloques propios de la fuente (```tokens…). `pintarBloque(contenido)`
//   pinta un ```ejemplo entero con el motor del site (Pieza.jsx); `pintarEjemplo(linea)`, línea a línea. Sin ellos, se lista.
// - Los enlaces a rutas del site (#/…) llevan a su página de Storybook; si aún no existe, quedan como texto (no un 404).
import React from 'react'
import { Markdown } from '@storybook/addon-docs/blocks'
import { useTema, fondo } from '../referencia/tokens.js'
import { enlaceStorybook } from './rutas.js'
import modelo from '../../generado/modelo.json'

export function separarFrontmatter(texto) {
  const m = texto.match(/^---\n([\s\S]*?)\n---\n?/)
  return m ? { frontmatter: m[1], cuerpo: texto.slice(m[0].length) } : { frontmatter: '', cuerpo: texto }
}

// sb-unstyled: sin él, los estilos de la página de docs pisan la letra y el tamaño del componente.
export function Lienzo({ children }) {
  const tema = useTema()
  return (
    <div className="dsdd-lienzo sb-unstyled" role="group" aria-label="Ejemplo" style={{ background: fondo(tema) }}>
      {children}
    </div>
  )
}

function hacerBloque(bloques, pintarEjemplo, pintarBloque) {
  return function Bloque({ children, ...resto }) {
    const hijo = React.Children.only(children)
    const clase = (hijo && hijo.props && hijo.props.className) || ''
    const lang = (/lang-([\w-]+)/.exec(clase) || [])[1]
    const contenido = String((hijo && hijo.props && hijo.props.children) || '')
    if (lang && bloques[lang]) return bloques[lang](contenido)
    if (lang === 'ejemplo') {
      const pintado = pintarBloque && pintarBloque(contenido)
      if (pintado) return pintado
      const lineas = contenido.trim().split('\n').filter(Boolean)
      if (pintarEjemplo) return <Lienzo>{lineas.map((l, i) => <React.Fragment key={i}>{pintarEjemplo(l)}</React.Fragment>)}</Lienzo>
      return <div className="dsdd-ejemplo" role="group" aria-label="Ejemplo"><ul>{lineas.map((l, i) => <li key={i}><code>{l}</code></li>)}</ul></div>
    }
    return <pre {...resto}>{children}</pre>
  }
}

function Enlace({ href, children, ...resto }) {
  const destino = enlaceStorybook(href, modelo.paginas, modelo.otras)
  if (destino === undefined) return <a href={href} {...resto}>{children}</a>
  if (destino === null) return <span className="dsdd-sin-enlace" title="Esta página aún no está en Storybook">{children}</span>
  return <a href={destino} target="_top" {...resto}>{children}</a>
}

// Una cabecera de tabla vacía (la esquina de una tabla con títulos de fila) no es una cabecera: como el núcleo del site, celda normal
// (axe empty-table-header, 09/12/2026).
function Cabecera({ children, ...p }) {
  const vacia = React.Children.toArray(children).every((c) => typeof c === 'string' && !c.trim())
  return vacia ? <td {...p} /> : <th {...p}>{children}</th>
}

export function Documento({ texto, bloques = {}, pintarEjemplo, pintarBloque, sinTitulo = false }) {
  let { cuerpo } = separarFrontmatter(texto || '')
  if (sinTitulo) cuerpo = cuerpo.replace(/^\s*# [^\n]*\n/, '')
  return <Markdown options={{ overrides: { pre: { component: hacerBloque(bloques, pintarEjemplo, pintarBloque) }, a: { component: Enlace }, th: { component: Cabecera } } }}>{cuerpo}</Markdown>
}
