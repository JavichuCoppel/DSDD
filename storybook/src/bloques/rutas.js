// Rutas del site (#/fundamentos/color) ↔ páginas de Storybook. Lo usan el generador (títulos) y las páginas (enlaces), para que
// un enlace de la fuente lleve a la página de Storybook y no a una ruta del site que aquí no existe.

// Título en la barra lateral: Fundamentos/<grupo>/<título>; la portada, Fundamentos/Visión general.
export function tituloStorybook(p) {
  return ['Fundamentos', p.grupo, p.titulo].filter(Boolean).join('/')
}

// El id que Storybook da a una página de docs: el mismo saneado que usa Storybook (storybook/internal/csf, sanitize).
export function idStorybook(titulo, nombre = 'docs') {
  const s = (x) => x.toLowerCase().replace(/[ ’–—―′¿'`~!@#$%^&*()_|+\-=?;:'",.<>{}[\]\\/]/gi, '-').replace(/-+/g, '-').replace(/^-+/, '').replace(/-+$/, '')
  return s(titulo) + '--' + s(nombre)
}

// Páginas que existen en Storybook fuera de Fundamentos (crece con cada componente que se añade).
const OTRAS = { '/componentes/button': 'Componentes/Button/Documentación' }

// '#/fundamentos/color' → '?path=/docs/fundamentos-estilos-color--docs', o null si esa página aún no está en Storybook.
export function enlaceStorybook(href, paginas) {
  const m = /^#?(\/[^#?]*)/.exec(href || '')
  if (!m || !(href.startsWith('#/') || href.startsWith('/'))) return undefined // externo o ancla: se deja tal cual
  const ruta = m[1].replace(/\/$/, '') || '/'
  const p = paginas.find((x) => x.ruta === ruta)
  const titulo = p ? p.titulo_sb : OTRAS[ruta]
  return titulo ? './?path=/docs/' + idStorybook(titulo) : null
}
