// Una página del site (Inicio, Empezar, Contenido, Accesibilidad, Fuente de verdad, Todos los componentes, Todos los patterns) con
// el HTML que pinta su núcleo (scripts/generar-sitio.mjs, que lo deja junto a su .mdx) y las reglas de su CSS (src/generado/sitio.css). Aquí solo se hace lo que
// en el site hace su JavaScript:
//   - los enlaces #/ruta llevan a la página de Storybook (rutas.js); uno sin página aquí queda como texto, no como un 404;
//   - «En esta página» lleva a su título;
//   - el filtro de Todos los componentes, por plataforma y estado, con su cuenta (filtrarComp de Pagina.html).
// El HTML es del propio núcleo, que escapa el texto de la fuente (esc); no entra nada de fuera del repositorio.
import React, { useEffect, useRef } from 'react'
import modelo from '../../generado/modelo.json'
import { enlaceStorybook } from './rutas.js'
import '../generado/sitio.css'

function filtrarComp(raiz) {
  const f = raiz.querySelector('[data-filtro-comp]')
  if (!f) return
  const plat = f.plat.value, est = f.estado.value
  let vistos = 0, total = 0
  raiz.querySelectorAll('.tarjeta[data-comp], tr[data-comp]').forEach((el) => {
    const plats = el.getAttribute('data-plats').split(' '), estados = {}
    el.getAttribute('data-estados').split(' ').forEach((x) => { const kv = x.split(':'); estados[kv[0]] = kv[1] })
    const si = plat ? (est ? estados[plat] === est : plats.includes(plat)) : (!est || Object.values(estados).includes(est))
    el.hidden = !si
    if (el.tagName === 'A') { total++; if (si) vistos++ }
  })
  raiz.querySelectorAll('h2.grupo-comp').forEach((h) => {
    const t = h.nextElementSibling
    if (t && t.classList.contains('tarjetas')) { const hay = !!t.querySelector('.tarjeta:not([hidden])'); h.hidden = !hay; t.hidden = !hay }
  })
  raiz.querySelector('[data-filtro-cuenta]').textContent = (plat || est ? vistos + ' de ' + total : total) + ' componentes'
}

export function PaginaSitio({ ruta, html }) {
  const ref = useRef(null)
  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    raiz.querySelectorAll('a[href^="#/"]').forEach((a) => {
      const destino = enlaceStorybook(a.getAttribute('href'), modelo.paginas, modelo.otras)
      if (destino) { a.setAttribute('href', destino); a.setAttribute('target', '_top'); return }
      const s = document.createElement('span')
      s.className = a.className + ' dsdd-sin-enlace'
      s.title = 'Esta página aún no está en Storybook'
      while (a.firstChild) s.appendChild(a.firstChild)
      a.replaceWith(s)
    })
    const ir = (ev) => {
      const b = ev.target.closest('[data-ir]')
      if (!b) return
      const h = raiz.querySelector('#' + CSS.escape(b.getAttribute('data-ir')))
      if (h) { h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) }
    }
    const cambio = (ev) => { if (ev.target.closest('[data-filtro-comp]')) filtrarComp(raiz) }
    raiz.addEventListener('click', ir)
    raiz.addEventListener('change', cambio)
    return () => { raiz.removeEventListener('click', ir); raiz.removeEventListener('change', cambio) }
  }, [ruta])
  if (!html) return <p className="dsdd-malo">No existe la página {ruta} en el site.</p>
  return <div ref={ref} className="dsdd-sitio" data-ruta={ruta} dangerouslySetInnerHTML={{ __html: html }} />
}
