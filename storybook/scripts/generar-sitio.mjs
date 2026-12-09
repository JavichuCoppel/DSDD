// Las páginas del site que no son Fundamentos ni una ficha (CDS-T115, F2, paridad): Inicio, Empezar, Contenido, Accesibilidad,
// Fuente de verdad y los índices de Componentes y Patterns. Se toman del HTML que pinta el núcleo del site (Nucleo.pagina), no se
// reescriben: es la regla 34 de /dsdd (un solo origen; el Storybook lo hereda), como los dibujos de los componentes.
// Lo usa scripts/generar.mjs. Escribe:
//   generado/sitio.json            el orden de cada sección en la barra lateral y el título de cada ruta
//   src/generado/sitio/*.mdx       una página por ruta, con su HTML al lado (*.html): cada página carga solo el suyo
//   src/generado/sitio.css         las reglas del <style> del site que usan esas páginas, dentro de .dsdd-sitio
// Lo que solo tiene sentido en el site se quita aquí, con una guarda que para si el site cambia de forma:
//   - las migas (aquí está la barra lateral);
//   - la fecha de «Última actualización» y la columna «Modificado» de Ficheros: en el site es la fecha del fichero en Drive; aquí
//     sería la de la copia que construye el Storybook, que no dice nada.
import fs from 'node:fs'
import path from 'node:path'
import postcss from 'postcss'
import { APPS } from '../../herramientas/entorno.mjs'

const SECCION = { empezar: 'Empezar', contenido: 'Contenido', accesibilidad: 'Accesibilidad', 'fuente-de-verdad': 'Fuente de verdad' }
const INTRO_FICHEROS = 'Lo que el site leyó de la carpeta de Drive en esta carga.'

export function generarSitio(html, modelo, fallar, { GENERADO, SRC }) {
  const secciones = {}
  for (const m of html.matchAll(/<section class="ruta([^"]*)" data-ruta="([^"]+)" data-titulo="([^"]*)"[^>]*>([\s\S]*?)<\/section>/g)) {
    const [, , ruta, titulo, cuerpo] = m
    if (/^\/(componentes|patterns)\/|^\/fundamentos(\/|$)|^\/404$/.test(ruta)) continue
    secciones[ruta] = { titulo: desescapar(titulo), html: limpiar(ruta, cuerpo, fallar) }
  }
  for (const r of ['/', '/componentes', '/patterns', '/empezar', '/contenido', '/accesibilidad', '/fuente-de-verdad', '/fuente-de-verdad/ficheros']) {
    if (!secciones[r]) fallar('el site no pinta la ruta ' + r)
  }
  // Título en la barra lateral y orden: el de su menú (order del frontmatter; las páginas propias del site, después, en su orden)
  const orden = {}
  const propias = modelo.PROPIAS || []
  for (const [ruta, s] of Object.entries(secciones)) {
    if (ruta === '/') { s.titulo_sb = 'Inicio'; continue }
    if (ruta === '/componentes') { s.titulo_sb = 'Componentes/Todos los componentes'; continue }
    if (ruta === '/patterns') { s.titulo_sb = 'Patterns/Todos los patterns'; continue }
    const raiz = ruta.split('/')[1], sec = SECCION[raiz]
    if (!sec) fallar('ruta del site sin sección conocida: ' + ruta)
    const md = modelo.paginas[ruta] && modelo.paginas[ruta].doc && modelo.paginas[ruta].doc.meta
    const nombre = ruta === '/' + raiz ? 'Visión general' : (md && md.title) || s.titulo
    const i = propias.findIndex((p) => p.ruta === ruta)
    s.titulo_sb = sec + '/' + nombre
    s.orden = ruta === '/' + raiz ? -1 : md ? Number(md.order) || 0 : 1000 + (i < 0 ? 99 : i)
    ;(orden[sec] = orden[sec] || []).push(s)
  }
  const ordenSitio = Object.fromEntries(Object.entries(orden).map(([sec, l]) => [sec, l.sort((a, b) => a.orden - b.orden).map((s) => s.titulo_sb.split('/')[1])]))
  // Guarda: dos páginas con el mismo título en una sección se pisarían en Storybook
  for (const [sec, l] of Object.entries(ordenSitio)) if (new Set(l).size !== l.length) fallar('títulos repetidos en ' + sec)

  fs.writeFileSync(path.join(GENERADO, 'sitio.json'), JSON.stringify({ titulos: Object.fromEntries(Object.entries(secciones).map(([r, s]) => [r, s.titulo_sb])), orden: ordenSitio }) + '\n')
  const DIR = path.join(SRC, 'generado', 'sitio')
  fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true })
  for (const [ruta, s] of Object.entries(secciones)) {
    const fichero = ruta === '/' ? 'inicio' : ruta.slice(1).replace(/\//g, '-')
    fs.writeFileSync(path.join(DIR, fichero + '.html'), s.html)
    fs.writeFileSync(path.join(DIR, fichero + '.mdx'),
      "{/* Generado por scripts/generar.mjs desde el HTML del site. No editar: se sobrescribe en cada arranque. */}\n" +
      "import { Meta } from '@storybook/addon-docs/blocks'\n" +
      "import { PaginaSitio } from '../../bloques/Sitio.jsx'\n" +
      `import html from './${fichero}.html?raw'\n\n` +
      `<Meta title=${JSON.stringify(s.titulo_sb)} />\n\n` +
      `<PaginaSitio ruta=${JSON.stringify(ruta)} html={html} />\n`)
  }
  fs.writeFileSync(path.join(SRC, 'generado', 'sitio.css'), cssDeLasPaginas(Object.values(secciones).map((s) => s.html).join(''), fallar))
  return { secciones, ordenSitio }
}

function desescapar(t) { return t.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') }

function limpiar(ruta, h, fallar) {
  h = h.replace(/^<nav class="migas">[\s\S]*?<\/nav>/, '')
  h = h.replace(/(<p class="nota fuente-pag">)Última actualización: [^<·]*· /, '$1')
  if (ruta === '/fuente-de-verdad/ficheros') {
    if (!h.includes(INTRO_FICHEROS) || !h.includes('<th>Modificado</th>')) fallar('Ficheros del site cambió de forma: revisa limpiar() en generar-sitio.mjs')
    h = h.replace(INTRO_FICHEROS, 'Los ficheros de la fuente de esta versión.').replace('<th>Modificado</th>', '')
      .replace(/(<tr><td>[\s\S]*?<\/td>)<td>[^<]*<\/td>/g, '$1')
  }
  if (/Última actualización|<nav class="migas">/.test(h)) fallar(ruta + ': quedan migas o la fecha de actualización')
  return h
}

// Las reglas del <style> del site cuyos selectores usan alguna clase de estas páginas, dentro de .dsdd-sitio, con las variables
// del :root que usan (en la caja, no en :root: no se toca el chasis de Storybook). Las del tema de la página ([data-tema]), no.
// Las de la vista previa (.vp, .movil) ya las trae vista-previa.css.
function cssDeLasPaginas(html, fallar) {
  const clases = new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)))
  const p = fs.readFileSync(path.join(APPS, 'Pagina.html'), 'utf8')
  const m = p.match(/<style>([\s\S]*?)<\/style>/)
  if (!m) fallar('Pagina.html sin <style>')
  const raiz = postcss.parse(m[1])
  const usa = (s) => !/data-tema|\.(vp|movil)(\b|-)|^(html|body|:root)\b/.test(s) && [...s.matchAll(/\.([\w-]+)/g)].some((x) => clases.has(x[1]))
  const dentro = (sels) => sels.filter(usa).map((s) => '.dsdd-sitio ' + s)
  const salida = postcss.root(), variables = new Set()
  raiz.each((n) => {
    if (n.type === 'rule' && n.selectors.some(usa)) salida.append(n.clone({ selectors: dentro(n.selectors) }))
    else if (n.type === 'atrule' && n.name === 'media') {
      const copia = n.clone(); copia.removeAll()
      n.each((h) => { if (h.type === 'rule' && h.selectors.some(usa)) copia.append(h.clone({ selectors: dentro(h.selectors) })) })
      if (copia.nodes.length) salida.append(copia)
    }
  })
  salida.walkDecls((d) => { for (const v of d.value.matchAll(/var\((--[\w-]+)/g)) variables.add(v[1]) })
  const vars = []
  raiz.walkRules(':root', (r) => r.walkDecls((d) => { if (variables.has(d.prop)) vars.push(d.prop + ':' + d.value) }))
  if (salida.nodes.length < 20) fallar('el CSS del site no trae las reglas de sus páginas')
  return '/* Generado por scripts/generar-sitio.mjs desde apps-script/Pagina.html. No editar. */\n' +
    (vars.length ? '.dsdd-sitio{' + vars.join(';') + '}\n' : '') + salida.toString() + '\n'
}
