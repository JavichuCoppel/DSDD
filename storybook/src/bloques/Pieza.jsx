// Los componentes del DSDD dibujados con el MOTOR DEL SITE (la vista previa de Pagina.html y el pintor de cada ficha), no con una
// copia: si el site y Storybook pintaran por separado, acabarían con dos dibujos distintos del mismo componente (plan, F2).
//   - motor(id, tema): el código del site con el pintor de ese componente, en su propio ámbito (como cada ficha en el site).
//   - <Juego>: el área interactiva del site (formulario oculto + pintar), con los valores de los controles de Storybook.
//   - <Fijo>: un lienzo de ejemplos (pintarFijo), con las marcas de la anatomía si las hay.
//   - historias(id, app): las historias de una tecnología; los controles son los del formulario del site.
import React, { useLayoutEffect, useRef } from 'react'
import motorDatos from '../../generado/motor.json'
import datos from '../../generado/componentes.json'
import { useTema, TEMA_CLARO, fondo, token } from '../referencia/tokens.js'
import '../generado/vista-previa.css'

export const { componentes, patterns } = datos
export const NOMBRE_ESTADO = { planned: 'Planificado', beta: 'Beta', stable: 'Estable', deprecated: 'Obsoleto', 'not-applicable': 'No aplica' }
const UNIDAD = { android: 'dp', ios: 'pt' }

const compilados = {}, instancias = {}
function compilar(id) {
  if (!compilados[id]) {
    compilados[id] = new Function('D', motorDatos.region + '\n' + componentes[id].pintor +
      '\nreturn { PINTORES: PINTORES, pintarPieza: pintarPieza, interactuar: interactuar, pintar: pintar, pintarFijo: pintarFijo };')
  }
  return compilados[id]
}
// Un tema solo trae los tokens que cambia (como en el site): se mezclan con los del tema claro.
export function motor(id, tema = TEMA_CLARO) {
  const k = id + '|' + tema
  if (!instancias[k]) {
    const D = motorDatos.D, t = tema !== TEMA_CLARO && D.temas[tema]
    instancias[k] = compilar(id)(t ? { ...D, tokens: { ...D.tokens, ...t.tokens } } : D)
  }
  return instancias[k]
}

// El marco del móvil del site (Nucleo.gs, fichaHtml): el componente de app se enseña dentro de una pantalla
const marco = (app) => '<div class="movil"><div class="movil-barra"><span>9:41</span></div><div class="movil-titulo">Pantalla de ejemplo</div>' +
  '<div class="vp-lienzo"></div><div class="movil-nav"><span>Inicio</span><span>Buscar</span><span>Perfil</span></div></div>' +
  '<p class="nota">Representación en HTML de cómo se ve en la app; las medidas son las de sus tokens, en ' + UNIDAD[app] + '.</p>'

export function Juego({ id, args = {}, app = '' }) {
  const tema = useTema()
  const ref = useRef(null)
  useLayoutEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    const c = componentes[id]
    raiz.textContent = ''
    const vp = document.createElement('div')
    vp.className = 'vp vp-juego' + (app ? ' vp-app vp-' + app : '')
    vp.setAttribute('data-vp', id)
    vp.innerHTML = app ? marco(app) : '<div class="vp-lienzo"></div>'
    // El formulario del site, oculto: es lo que lee su pintor (form.variant.value, form.elements.title.checked…)
    const caja = document.createElement('div')
    caja.innerHTML = c.controles.html
    const form = caja.firstElementChild
    form.hidden = true
    for (const x of c.controles.lista) {
      const el = form.elements[x.nombre]
      if (!el || !(x.nombre in args)) continue
      if (x.tipo === 'casilla') el.checked = !!args[x.nombre]
      else el.value = String(args[x.nombre])
    }
    raiz.append(vp, form)
    motor(id, tema).pintar(vp)
  })
  return <div ref={ref} className="dsdd-vp sb-unstyled" style={{ '--dsdd-fondo': fondo(tema), '--dsdd-rotulo': token('text.body.secondary', tema) }} />
}

export function Fijo({ id, items, marcas, clase = '' }) {
  const tema = useTema()
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.setAttribute('data-vp-fijo', id)
    el.setAttribute('data-items', JSON.stringify(items || []))
    if (marcas) el.setAttribute('data-marcas', JSON.stringify(marcas)); else el.removeAttribute('data-marcas')
    motor(id, tema).pintarFijo(el)
  })
  return (
    <div className="dsdd-vp sb-unstyled" style={{ '--dsdd-fondo': fondo(tema) }}>
      <div ref={ref} className={('vp-fijo ' + clase).trim()} role="group" aria-label="Ejemplo" />
    </div>
  )
}

// Para <Documento pintarBloque>: un ```ejemplo de la guía con los items que el núcleo del site sacó de sus líneas.
export const clave = (contenido) => String(contenido).split('\n').map((l) => l.trim()).filter(Boolean).join('\n')
export function pintarBloqueDe(id) {
  return function (contenido) {
    const e = componentes[id].ejemplos[clave(contenido)]
    if (!e || !e.items.length) return null
    return <Fijo id={id} items={e.items} marcas={e.marcas} clase={e.marcas ? 'vp-anatomia' : ''} />
  }
}

export function Cabecera({ id, vivo }) {
  const c = componentes[id]
  return (
    <div className="dsdd-cabecera-comp">
      <p className="dsdd-intro">{c.descripcion}</p>
      <ul className="dsdd-plats" aria-label="Estado en cada plataforma">
        {c.plataformas.map((p) => (
          <li key={p.id}>
            <strong>{p.nombre}</strong> <span className={'dsdd-estado e-' + p.estado}>{NOMBRE_ESTADO[p.estado] || p.estado}</span>
            {!p.existe && p.motivo ? <small> · {p.motivo}</small> : null}
          </li>
        ))}
      </ul>
      <p className="dsdd-meta">Contrato v{c.version}{c.partes.length ? ' · Incluye: ' + c.partes.join(', ') : ''}</p>
      {vivo ? (
        <div className="dsdd-nota">
          En Web es el <strong>componente React</strong> del paquete (<code>{vivo}</code> de <code>@coppel/dsdd/componentes</code>), con
          sus props sacadas del contrato. En Android e iOS, la vista de referencia, que dibuja el mismo código que el site.
        </div>
      ) : (
        <div className="dsdd-nota">
          Es la vista de <strong>referencia</strong> del DSDD: la dibuja el mismo código que el site, con los tokens de la fuente. No es el
          componente de la librería de producción.
        </div>
      )}
    </div>
  )
}

export function historias(id, app) {
  const c = componentes[id]
  const argTypes = {}, args = {}
  for (const x of c.controles.lista) {
    if (x.nombre === 'tema') continue // el tema lo pone la barra de arriba
    argTypes[x.nombre] = x.tipo === 'casilla'
      ? { name: x.etiqueta, description: '`' + x.nombre + '`', control: 'boolean', table: { type: { summary: 'sí / no' }, defaultValue: { summary: x.defecto ? 'sí' : 'no' } } }
      : { name: x.etiqueta, description: '`' + x.nombre + '`', control: 'select', options: x.opciones, table: { type: { summary: x.opciones.join(' · ') }, defaultValue: { summary: x.defecto } } }
    args[x.nombre] = x.defecto
  }
  const opciones = (n) => (c.controles.lista.find((x) => x.nombre === n) || { opciones: [] }).opciones
  const varios = (campo) => ({
    render: (a) => (
      <div className="dsdd-rejilla-vp">
        {opciones(campo).map((v) => (
          <figure key={v}><Juego id={id} app={app} args={{ ...a, [campo]: v }} /><figcaption><code>{v}</code></figcaption></figure>
        ))}
      </div>
    ),
    parameters: { controls: { exclude: [campo] } },
  })
  return {
    meta: { argTypes, args, render: (a) => <Juego id={id} args={a} app={app} />, parameters: { docs: { description: { component: c.descripcion } } } },
    Principal: {},
    // La cabecera de la ficha del site: cada variante en su versión completa
    Variantes: { render: () => <Fijo id={id} items={c.hero} clase="vp-hero" />, parameters: { controls: { disable: true } } },
    Tamanos: varios('size'),
    Estados: varios('estado'),
  }
}
