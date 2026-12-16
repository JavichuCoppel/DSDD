// Lo común de las historias de los componentes VIVOS (CDS-T116 F5): los que ya existen en React en @coppel/dsdd/componentes y que el
// Storybook importa del paquete compilado, como lo importaría un producto. El resto se dibuja con el motor del site (bloques/Pieza.jsx).
import React from 'react'
import { chakra } from '@chakra-ui/react'
import { DsProvider } from '@coppel/dsdd/componentes'
import { useTema, TEMA_CLARO, fondo, token } from '../referencia/tokens.js'
import iconos from '../generado/iconos.json'
// El marco del lienzo (.dsdd-vp .vp): todas sus reglas van con clases del site (.vp-boton, .vp-campo…), así que no tocan a Chakra
import '../generado/vista-previa.css'

// El tema de la barra de arriba pasa a Chakra como la clase `dark` (Coppel Dark): sus tokens semánticos llevan `_dark`.
// El lienzo es el mismo que el de los componentes que aún dibuja el motor del site (.vp > .vp-lienzo, con el fondo del tema),
// para que los 53 se vean igual en el Storybook y la sonda los mida con la misma vara. El texto que pone la historia (el contenido de
// una pestaña, los rótulos de cada variante) toma también el color del tema: sin él, en Coppel Dark salía azul marino sobre gris oscuro.
export function ConSistema({ children }) {
  const tema = useTema()
  return (
    <DsProvider>
      <div className="dsdd-vp sb-unstyled" style={{ '--dsdd-fondo': fondo(tema) }}>
        <div className="vp vp-juego"><div className="vp-lienzo">
          <div className={tema === TEMA_CLARO ? 'light' : 'dark'} data-dsdd-vivo=""
            style={{ display: 'contents', color: token('text.body.default', tema), '--dsdd-rotulo': token('text.body.secondary', tema) }}>{children}</div>
        </div></div>
      </div>
    </DsProvider>
  )
}
export const decoradores = [(Historia) => <ConSistema><Historia /></ConSistema>]

// Un icono de la biblioteca del DSDD para los ejemplos (los mismos trazados que el site; la biblioteca en código es CDS-T16)
export function Icono({ nombre }) {
  const t = iconos[nombre]
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={t.d} fillRule="evenodd" transform={t.desplazamiento ? `translate(${t.desplazamiento[0]} ${t.desplazamiento[1]})` : undefined} />
    </svg>
  )
}

// Cada evento del contrato que dispara la historia queda anotado en su lienzo (data-eventos): así la cobertura comprueba en Chrome
// que el componente los emite (storybook/scripts/cobertura-vivos.mjs). Además llega al panel de acciones, como cualquier arg.
export function anotar(nombre, valor) {
  const v = document.querySelector('#storybook-root [data-dsdd-vivo]')
  if (v) v.dataset.eventos = (v.dataset.eventos ? v.dataset.eventos + ',' : '') + nombre + (valor === undefined ? '' : ':' + valor)
}

// Los controles salen del contrato: un select por enum y una casilla por booleano, con su valor por defecto
export function control(campo, etiqueta) {
  if (campo.type === 'enum') return { name: etiqueta, description: '`' + campo.name + '` · ' + campo.description, control: 'select', options: campo.values,
    table: { type: { summary: campo.values.join(' · ') }, defaultValue: { summary: campo.default } } }
  if (campo.type === 'boolean') return { name: etiqueta, description: '`' + campo.name + '` · ' + campo.description, control: 'boolean',
    table: { type: { summary: 'sí / no' }, defaultValue: { summary: campo.default ? 'sí' : 'no' } } }
  return { name: etiqueta, description: '`' + campo.name + '` · ' + (campo.description || ''), control: campo.type === 'number' ? 'number' : 'text' }
}
// Las props de accesibilidad y de tests que la historia recibe por la URL (la cobertura las pinta con un centinela): las que declara
// generar.mjs en «Accesibilidad y tests». Una historia que elige sus props una a una las pasa con `{...accesibles(a)}`
const ACCESIBLES = /^(data-testid|aria-label|hint|accessibilityLabel|decorative|[a-z]+Label)$/
export const accesibles = (a) => Object.fromEntries(Object.entries(a || {}).filter(([k, v]) => ACCESIBLES.test(k) && k !== 'label' && v !== undefined && v !== ''))
export const de = (contrato, seccion, nombre) => contrato[seccion].find((x) => x.name === nombre)

// El punto de partida del teclado: la cobertura enfoca este botón y pulsa Tab para llegar al componente con foco de teclado
// (:focus-visible), que un focus() por script no da. Uno solo y discreto, con un texto que se entiende en la documentación.
export function Antes() {
  return (
    <button type="button" data-dsdd-antes="" className="dsdd-antes"
      style={{ font: 'inherit', fontSize: '0.75rem', color: 'inherit', opacity: 0.7, background: 'none', border: '1px dashed currentColor', borderRadius: 4, padding: '2px 8px', cursor: 'default' }}>
      Empieza aquí con Tab
    </button>
  )
}

// Una variante `*-inverse` solo se ve sobre la superficie invertida: la historia se la pone debajo, como la pondría el Toast (CDS-T76)
export const sobreInvertida = (variante, el) => /-inverse$/.test(variante || '')
  ? <chakra.div css={{ display: 'inline-flex', padding: '16px', borderRadius: '8px', background: '{colors.surface.inverse.default}' }}>{el}</chakra.div> : el

// Una rejilla con un ejemplar por valor, con el valor debajo
export function Rejilla({ items }) {
  return (
    <div className="dsdd-rejilla-vp">
      {items.map(([clave, el]) => <figure key={clave}><div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 64 }}>{el}</div><figcaption><code>{clave}</code></figcaption></figure>)}
    </div>
  )
}
