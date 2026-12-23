// Sonda del Storybook (CDS-T115): abre cada historia y cada página de docs y comprueba que carga sin errores, que los
// componentes se pintan con el CSS del site, que cambian con el tema oscuro, que los enlaces internos llevan a una página
// que existe, que cada página traída del site tiene contenido y ningún enlace del site sin traducir y, con axe, la accesibilidad de
// todas las páginas de docs.
// Uso: node scripts/sonda.mjs [<carpeta del build> | <URL publicada>] [filtro de id]
//   sin argumentos, storybook-static/; con una URL (https://…/DSDD/), el Storybook en línea (regla 34 de /dsdd, paso 5).
//   SIN_AXE=1 la salta; DETALLE=1 lista cada página con avisos. Sale con 1 si algo falla.
//
// Excepciones de axe, aprobadas por el responsable del DSDD el 09/12/2026 (las demás reglas siguen activas):
//   - landmark-unique y landmark-no-duplicate-banner, desactivadas: una página de docs enseña el mismo componente varias
//     veces (cabecera, ejemplos, anatomía) y en una pantalla real solo hay uno. Inventarle etiquetas únicas lo falsearía.
//   - label-content-name-mismatch en ListItem, aceptada: su contrato dice que el nombre de la fila es data.label, y axe
//     cuenta también la sobrelínea y la descripción. WCAG 2.5.3 se cumple (la etiqueta visible está en el nombre).
// El addon de accesibilidad de Storybook solo analiza historias, no páginas de docs: estas excepciones viven aquí.
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { lanzarChrome, abrirPagina } from '../../herramientas/cdp.mjs'
const AQUI = path.dirname(fileURLToPath(import.meta.url))
const [origen = path.join(AQUI, '..', 'storybook-static'), filtro = ''] = process.argv.slice(2)
const AXE = process.env.SIN_AXE ? '' : createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const ACEPTADAS = { 'label-content-name-mismatch': /^componentes-contenedores-listitem-documentaci[oó]n--docs$/ }
const remoto = /^https?:\/\//.test(origen)
const dir = remoto ? '' : path.resolve(origen)
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png' }
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) })
if (!remoto) await new Promise((ok) => srv.listen(0, '127.0.0.1', ok))
const base = remoto ? origen.replace(/\/$/, '') : 'http://127.0.0.1:' + srv.address().port
const idx = remoto ? (await (await fetch(base + '/index.json')).json()).entries : JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8')).entries
if (!idx || !Object.keys(idx).length) { console.error('✗ sin índice de historias en ' + base); process.exit(1) }
const casos = []
for (const e of Object.values(idx)) {
  if (filtro && !e.id.includes(filtro)) continue
  const comp = /^(componentes|patterns)-/.test(e.id)
  casos.push({ e, tema: '' })
  if (comp && e.type === 'story') casos.push({ e, tema: 'coppel-dark' })
}
const cdp = await lanzarChrome()
const res = []
async function trabajador(cola) {
  const pg = await abrirPagina(cdp, base + '/iframe.html', 1200, 900)
  for (const c of cola) {
    const n0 = pg.avisos.length
    const url = base + '/iframe.html?id=' + c.e.id + '&viewMode=' + (c.e.type === 'docs' ? 'docs' : 'story') + (c.tema ? '&globals=tema:' + c.tema : '')
    await pg.ev('location.href = ' + JSON.stringify(url) + '; true').catch(() => {})
    let r = null
    for (let i = 0; i < 60; i++) {
      await new Promise((ok) => setTimeout(ok, 150))
      r = await pg.ev(`(function(){ var raiz = document.querySelector('#storybook-docs .sbdocs-content') || document.querySelector('#storybook-root'); if (!raiz || !raiz.children.length || decodeURIComponent(location.href).indexOf(${JSON.stringify(c.e.id)}) < 0) return null;
        var pint = [].slice.call(raiz.querySelectorAll('.vp-lienzo > *, .vp-fijo > *')).map(function(x){ while (x && getComputedStyle(x).display === 'contents') x = x.firstElementChild; return x; }).filter(function(x){ if (!x) return false; var b = x.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).length;
        var vacios = [].slice.call(raiz.querySelectorAll('.vp-fijo, .vp-lienzo')).filter(function(x){ return !x.children.length; }).length;
        var caja = raiz.querySelector('.vp, .vp-fijo'), cs = caja && getComputedStyle(caja), pieza = raiz.querySelector('.vp-lienzo > *, .vp-fijo > *');
        var colores = pieza ? [pieza].concat([].slice.call(pieza.querySelectorAll('*'))).slice(0, 40).map(function(x){ var s = getComputedStyle(x); return s.backgroundColor + '/' + s.color + '/' + s.borderTopColor; }).join(',') : '';
        // El teléfono de ejemplo de las historias de app: su fondo es el del lienzo; sus textos y la nota se leen (4,5:1) y su borde se ve (3:1), CDS-T133
        var tel = raiz.querySelector('.movil'), telMal = null;
        if (tel && tel.querySelector('.vp-lienzo')) { telMal = [];
          var rgb = function(c){ return c.match(/[\\d.]+/g).map(Number).slice(0, 3); }, lum = function(c){ var v = rgb(c).map(function(x){ x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
          var con = function(a, b){ a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); };
          var ft = getComputedStyle(tel).backgroundColor, fl = getComputedStyle(tel.querySelector('.vp-lienzo')).backgroundColor;
          if (ft !== fl) telMal.push('fondo ' + ft + ' y lienzo ' + fl);
          if (con(getComputedStyle(tel).borderTopColor, fl) < 3) telMal.push('borde');
          ['.movil-barra', '.movil-titulo', '.movil-nav', '.nota'].forEach(function(q){ var x = raiz.querySelector('.vp ' + q); if (!x) telMal.push('falta ' + q); else if (con(getComputedStyle(x).color, fl) < 4.5) telMal.push(q); }); }
        var sitio = document.querySelector('#storybook-docs .dsdd-sitio'); var sit = sitio ? { hijos: sitio.children.length, sinTraducir: sitio.querySelectorAll('a[href^="#/"]').length } : null;
        var enl = [].map.call(document.querySelectorAll('#storybook-docs a[href*="path=/"]'), function(x){ return decodeURIComponent(x.getAttribute('href')); });
        return { telMal: telMal, sit: sit, enl: enl, css: cs ? cs.borderRadius === '14px' : null, fondo: cs ? cs.backgroundColor : null, colores: colores, pint: pint, vacios: vacios, listados: raiz.querySelectorAll('.dsdd-ejemplo').length, err: !!document.querySelector('.sb-errordisplay:not([hidden]), #error-message:not(:empty)') && document.body.classList.contains('sb-show-errordisplay') }; })()`).catch(() => null)
      if (r && (r.pint > 0 || i > 20)) break
    }
    // Una página que no carga en 9 s deja r a null: se cuenta como fallo con su nombre, no revienta axe (13/12/2026, v10.9.0)
    if (r && AXE && c.e.type === 'docs' && !c.tema) {
      await pg.ev(fs.readFileSync(AXE, 'utf8') + '; true')
      r.axe = await pg.ev(`axe.run(document.querySelector('#storybook-docs'), { resultTypes: ['violations'], rules: { 'landmark-unique': { enabled: false }, 'landmark-no-duplicate-banner': { enabled: false } } }).then(function(x){ return x.violations.map(function(v){ return v.impact + ' ' + v.id + ' ×' + v.nodes.length; }); })`).catch((er) => ['axe falló: ' + er.message])
    }
    res.push({ ...c, r, avisos: pg.avisos.slice(n0).filter((a) => !/Download the React DevTools|\[HMR\]/.test(a)) })
  }
}
const N = 4, colas = Array.from({ length: N }, () => [])
casos.forEach((c, i) => colas[i % N].push(c))
await Promise.all(colas.map(trabajador))
cdp.cerrar(); if (!remoto) srv.close()
const grupo = (f) => res.filter(f)
const informe = (nombre, l, ok) => { const b = l.filter(ok); console.log(`${nombre}: ${b.length} de ${l.length}`); return l.filter((x) => !ok(x)) }
const sinErr = (x) => x.r && !x.r.err && !x.avisos.some((a) => /EXCEPCIÓN|Error/.test(a))
const fallos = [
  ...informe('sin errores (todas)', res, sinErr),
  ...informe('historias de componente que pintan algo', grupo((x) => /^componentes-/.test(x.e.id) && x.e.type === 'story'), (x) => x.r && x.r.pint > 0 && x.r.vacios === 0),
  ...informe('páginas del site con contenido y sin enlaces del site sin traducir', grupo((x) => /\/generado\/sitio\//.test(x.e.importPath || '')), (x) => x.r && x.r.sit && x.r.sit.hijos > 0 && x.r.sit.sinTraducir === 0),
  ...informe('Documentación de componente que pinta algo', grupo((x) => /^componentes-.*-documentaci[oó]n--docs$/.test(x.e.id)), (x) => x.r && x.r.pint > 0 && x.r.vacios === 0),
]
const cssMal = informe('lienzos con el CSS del site (borde 14px)', grupo((x) => /^componentes-/.test(x.e.id) && x.e.type === 'story'), (x) => x.r && x.r.css === true)
cssMal.slice(0, 3).forEach((x) => console.log('  css ✗ ' + x.e.id + (x.tema ? ' [' + x.tema + ']' : '')))
// Las historias de app se cuentan por su id, no por si traen teléfono: si dejara de pintarse, telMal es null y fallan
const telefonos = informe('teléfono de ejemplo con los colores de su tema', grupo((x) => /^componentes-.*-(android|ios)--(?!variantes$)/.test(x.e.id) && x.e.type === 'story'), (x) => x.r && x.r.telMal && !x.r.telMal.length)
telefonos.slice(0, 5).forEach((x) => console.log('  teléfono ✗ ' + x.e.id + (x.tema ? ' [' + x.tema + ']' : '') + ' ' + JSON.stringify(x.r && x.r.telMal)))
const porId = {}; for (const x of res) if (x.e.type === 'story' && /^componentes-/.test(x.e.id) && x.r) (porId[x.e.id] = porId[x.e.id] || {})[x.tema || 'claro'] = x.r
const pares = Object.entries(porId).filter(([, v]) => v.claro && v['coppel-dark'])
const cambia = pares.filter(([, v]) => v.claro.fondo !== v['coppel-dark'].fondo && v.claro.colores !== v['coppel-dark'].colores)
console.log('historias que cambian de fondo y de colores con el tema oscuro: ' + cambia.length + ' de ' + pares.length)
pares.filter((p) => !cambia.includes(p)).slice(0, 8).forEach(([id, v]) => console.log('  tema ✗ ' + id + ' fondo ' + v.claro.fondo + ' → ' + v['coppel-dark'].fondo + (v.claro.colores === v['coppel-dark'].colores ? ' (colores iguales)' : '')))
let axeMal = 0
if (AXE) { const ax = res.filter((x) => x.r && x.r.axe); const cuenta = {}
  const aceptada = (id, v) => { const re = ACEPTADAS[v.split(' ')[1]]; return !!(re && re.test(id)) }
  ax.forEach((x) => { x.r.axeAcept = x.r.axe.filter((v) => aceptada(x.e.id, v)); x.r.axe = x.r.axe.filter((v) => !aceptada(x.e.id, v)) })
  ax.forEach((x) => x.r.axe.forEach((v) => { const k = v.replace(/ ×\d+$/, ''); cuenta[k] = (cuenta[k] || 0) + 1 }))
  if (process.env.DETALLE) ax.filter((x) => x.r.axe.length).forEach((x) => console.log('  axe ' + x.e.id + ': ' + x.r.axe.join('; ')))
  axeMal = ax.filter((x) => x.r.axe.length).length
  console.log('axe en ' + ax.length + ' páginas de docs; páginas sin violaciones: ' + (ax.length - axeMal) + ' (excepciones aceptadas: ' + ax.filter((x) => x.r.axeAcept.length).length + ')'); Object.entries(cuenta).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log('  ' + k + ': ' + n + ' página(s)')) }
const todosEnl = []; res.forEach((x) => (x.r && x.r.enl || []).forEach((h) => todosEnl.push([x.e.id, h])))
const rotos = todosEnl.filter(([, h]) => { const m = h.match(/path=\/(?:docs|story)\/([^&#]+)/); return !m || !idx[m[1]] })
console.log('enlaces internos que llevan a una página que existe: ' + (todosEnl.length - rotos.length) + ' de ' + todosEnl.length)
rotos.slice(0, 8).forEach(([d, h]) => console.log('  roto ' + d + ' → ' + h))
const listados = res.filter((x) => x.r && x.r.listados).map((x) => x.e.id + ' (' + x.r.listados + ')')
console.log('ejemplos sin pintar (listados): ' + listados.length + (listados.length ? '\n  ' + listados.slice(0, 30).join('\n  ') : ''))
const vistos = new Set()
for (const f of fallos) { const k = f.e.id + f.tema; if (vistos.has(k)) continue; vistos.add(k); console.log('✗ ' + f.e.id + (f.tema ? ' [' + f.tema + ']' : '') + ' ' + JSON.stringify(f.r) + ' ' + f.avisos.slice(0, 2).join(' | ').slice(0, 300)) }
const temaMal = pares.length - cambia.length
const mal = vistos.size + cssMal.length + telefonos.length + rotos.length + listados.length + axeMal + temaMal
console.log(mal ? '✗ ' + mal + ' fallos' : '✓ todo en verde')
process.exit(mal ? 1 : 0)
