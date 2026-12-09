// Componentes y patterns para Storybook (CDS-T115, F2), con el MISMO motor de dibujo que el site:
//   - la ficha de cada componente (Nucleo.fichasPartes) da su formulario de controles, su cabecera de variantes y el código de su
//     pintor con sus dependencias (lo que el site evalúa al abrir la ficha);
//   - la vista previa de Pagina.html (de «vista previa» a la escucha de los formularios) es el motor que los pinta; se copia tal
//     cual, sin tocar apps-script/;
//   - los ejemplos de cada guía salen de lineaEjemplo del núcleo, el que valida y pinta el site;
//   - el CSS de la vista previa (.vp-*, .movil*) sale del <style> del site.
// Lo usa scripts/generar.mjs. Nada de lo generado se edita ni se versiona.
import fs from 'node:fs'
import path from 'node:path'
import * as acorn from 'acorn'
import postcss from 'postcss'
import { APPS } from '../../herramientas/entorno.mjs'

const PLATAFORMAS = ['web', 'android', 'ios']
const NOMBRE_PLAT = { web: 'Web', android: 'Android', ios: 'iOS' }
const des = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

// El núcleo del site, con sus ayudas de ejemplos a la vista (las tiene dentro y no las exporta). Se carga una COPIA como NucleoSB:
// el fichero del site no se toca.
function nucleoConAyudas(e, fallar) {
  let src = fs.readFileSync(path.join(APPS, 'Nucleo.gs'), 'utf8')
  const a = 'var Nucleo = (function () {', b = '  return { yaml: yaml,'
  if (src.split(a).length !== 2 || src.split(b).length !== 2) fallar('Nucleo.gs cambió de forma: no encuentro su cabecera o su return')
  src = src.replace(a, 'var NucleoSB = (function () {').replace(b, '  return { _sb: { lineaEjemplo: lineaEjemplo, ejemplosDe: ejemplosDe, secciones: secciones, claveSeccion: claveSeccion, partesAnatomia: partesAnatomia, PARTES_VISTA: PARTES_VISTA, porCategoria: porCategoria, TIPOS_PATTERN: TIPOS_PATTERN, PLURAL_TIPO_PATTERN: PLURAL_TIPO_PATTERN, tipoPattern: tipoPattern }, yaml: yaml,')
  e.ejecutar(src)
}

// Los ejemplos de un .md: { 'línea\nlínea': { items, marcas? } }. Anatomía: el primer item, con las marcas de sus partes (como el site).
const EJEMPLOS_JS = `function (m, id) {
  var S = NucleoSB._sb, c = m.componentes[id], meta = c.contrato.meta, out = {};
  ['contrato', 'web', 'android', 'ios'].forEach(function (k) {
    if (!c[k] || !c[k].cuerpo) return;
    S.secciones(c[k].cuerpo).lista.forEach(function (s) {
      var anat = S.claveSeccion(s.titulo) === 'anatomia', ej = S.ejemplosDe(s.cuerpo);
      var marcas = anat ? S.partesAnatomia(ej.texto).items.map(function (it) { return S.PARTES_VISTA.indexOf(it.clave) >= 0 ? it.clave : null; }) : null;
      ej.bloques.forEach(function (b) {
        var items = b.map(function (l) { return S.lineaEjemplo(l, meta); }).filter(function (x) { return !x.error; });
        if (anat) items = items.slice(0, 1);
        out[b.join('\\n')] = marcas ? { items: items, marcas: marcas } : { items: items };
      });
    });
  });
  return out;
}`

// El formulario de controles del site → controles de Storybook. Solo hay <select> y casillas (si aparece otra cosa, se para).
function controlesDe(id, cuerpo, fallar) {
  const m = cuerpo.match(/<form class="controles" data-controles="[^"]*">([\s\S]*?)<\/form>/)
  if (!m) fallar(id + ': la ficha no trae formulario de controles')
  const html = m[1], lista = [], vacios = []
  const re = /<label(?: class="interruptor")?>([\s\S]*?)<\/label>/g
  let x
  while ((x = re.exec(html))) {
    const t = x[1]
    const sel = t.match(/^([^<]*)<select name="([^"]+)">([\s\S]*)<\/select>$/)
    const chk = t.match(/^<input type="checkbox" name="([^"]+)"( checked)?><span><\/span>\s*(.*)$/)
    if (sel) {
      const opciones = [...sel[3].matchAll(/<option(?: value="([^"]*)")?( selected)?>([^<]*)<\/option>/g)].map((o) => ({ valor: des(o[1] !== undefined ? o[1] : o[3]), texto: des(o[3]), elegida: !!o[2] }))
      // Un desplegable vacío (el Tamaño de Display en el site) se queda en el formulario, que es lo que lee el pintor, pero no es un control
      if (!opciones.length) { vacios.push(sel[2]); continue }
      lista.push({ nombre: sel[2], etiqueta: des(sel[1].trim()), tipo: 'select', opciones: opciones.map((o) => o.valor), defecto: (opciones.find((o) => o.elegida) || opciones[0]).valor })
    } else if (chk) lista.push({ nombre: chk[1], etiqueta: des(chk[3].trim()), tipo: 'casilla', defecto: !!chk[2] })
    else fallar(id + ': control que no sé leer: ' + t.slice(0, 80))
  }
  const fuera = html.replace(re, '').trim()
  if (fuera) fallar(id + ': el formulario trae algo fuera de sus etiquetas: ' + fuera.slice(0, 80))
  return { lista, vacios, html: m[0] }
}

// El motor: la vista previa de Pagina.html, de su marcador a la escucha de los formularios.
export function motorDelSite(fallar) {
  const p = fs.readFileSync(path.join(APPS, 'Pagina.html'), 'utf8')
  const ini = '  // ---------------------------------------------------------- vista previa'
  const fin = "  [].forEach.call(document.querySelectorAll('[data-controles]')"
  if (p.split(ini).length !== 2 || p.split(fin).length !== 2) fallar('Pagina.html cambió de forma: no encuentro la vista previa')
  const i = p.indexOf(ini), j = p.indexOf(fin)
  if (j <= i) fallar('Pagina.html: la vista previa no acaba donde la busco')
  return p.slice(i, j)
}

// Lo que el motor y un pintor usan sin declararlo: tiene que ser del navegador. Si no, el site lo tiene fuera de la vista previa y
// aquí fallaría al pintar (un ReferenceError que solo sale en esa rama).
const DEL_NAVEGADOR = new Set(('document window Math JSON Object Array String Number Boolean isFinite isNaN parseInt parseFloat setTimeout clearTimeout ' +
  'setInterval clearInterval requestAnimationFrame cancelAnimationFrame getComputedStyle Date Error TypeError RegExp Infinity NaN undefined console navigator ' +
  'Intl Promise Symbol Map Set WeakMap encodeURIComponent decodeURIComponent location matchMedia ResizeObserver IntersectionObserver MutationObserver ' +
  'Node Element HTMLElement SVGElement Event CustomEvent arguments D').split(' '))
export function libres(codigo) {
  const ast = acorn.parse('(function (D) {' + codigo + '\n})', { ecmaVersion: 2022 })
  const declarados = new Set(), usados = new Set()
  const visita = (n, padre, clave) => {
    if (!n || typeof n.type !== 'string') return
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier') declarados.add(n.id.name)
    if ((n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression') && n.id) declarados.add(n.id.name)
    if (/Function/.test(n.type)) for (const q of n.params) if (q.type === 'Identifier') declarados.add(q.name)
    if (n.type === 'CatchClause' && n.param && n.param.type === 'Identifier') declarados.add(n.param.name)
    if (n.type === 'Identifier') {
      const propiedad = padre && ((padre.type === 'MemberExpression' && clave === 'property' && !padre.computed) || (padre.type === 'Property' && clave === 'key' && !padre.computed))
      if (!propiedad) usados.add(n.name)
    }
    for (const k of Object.keys(n)) {
      const v = n[k]
      if (Array.isArray(v)) v.forEach((h) => visita(h, n, k))
      else if (v && typeof v.type === 'string') visita(v, n, k)
    }
  }
  visita(ast)
  return [...usados].filter((u) => !declarados.has(u) && !DEL_NAVEGADOR.has(u)).sort()
}

// El CSS de la vista previa: las reglas del <style> del site cuyos selectores son de la vista previa (.vp, .vp-*, .movil*), sus
// @keyframes y las variables del :root que usan. Las del tema de la página del site ([data-tema]) no: aquí manda el toolbar.
function cssDelSite(fallar) {
  const p = fs.readFileSync(path.join(APPS, 'Pagina.html'), 'utf8')
  const m = p.match(/<style>([\s\S]*?)<\/style>/)
  if (!m) fallar('Pagina.html sin <style>')
  const raiz = postcss.parse(m[1])
  const DE_VISTA = /\.(vp|movil)(\b|-)/
  const salida = postcss.root(), animaciones = new Set(), variables = new Set()
  const quedarse = (r) => r.selectors.some((s) => DE_VISTA.test(s) && !/data-tema/.test(s))
  // Cada selector, dentro de .dsdd-vp: las docs de Storybook pintan los enlaces con «.css-xxx a» (0,1,1), que gana a una regla del
  // site como .vp-cintillo-cubre { color: inherit } (0,1,0); el AnnouncementBar quedaba azul sobre azul (1,03:1, axe, 09/12/2026).
  // El prefijo sube todas por igual, así que entre ellas siguen mandando como en el site.
  const dentro = (sels) => sels.filter((s) => DE_VISTA.test(s) && !/data-tema/.test(s)).map((s) => '.dsdd-vp ' + s)
  raiz.each((n) => {
    if (n.type === 'rule' && quedarse(n)) salida.append(n.clone({ selectors: dentro(n.selectors) }))
    else if (n.type === 'atrule' && n.name === 'media') {
      const copia = n.clone(); copia.removeAll()
      n.each((h) => { if (h.type === 'rule' && quedarse(h)) copia.append(h.clone({ selectors: dentro(h.selectors) })) })
      if (copia.nodes.length) salida.append(copia)
    }
  })
  salida.walkDecls((d) => {
    if (/animation/.test(d.prop)) for (const w of d.value.split(/[\s,]+/)) animaciones.add(w)
    for (const v of d.value.matchAll(/var\((--[\w-]+)/g)) variables.add(v[1])
  })
  raiz.each((n) => { if (n.type === 'atrule' && /keyframes$/.test(n.name) && animaciones.has(n.params)) salida.append(n.clone()) })
  const vars = []
  raiz.walkRules(':root', (r) => r.walkDecls((d) => { if (variables.has(d.prop)) vars.push(d.prop + ':' + d.value) }))
  if (!salida.nodes.length) fallar('el CSS del site no trae reglas de la vista previa')
  // Las variables, en la caja de la vista previa y no en :root, para no tocar el chasis de Storybook
  return '/* Generado por scripts/generar-componentes.mjs desde apps-script/Pagina.html. No editar. */\n' +
    (vars.length ? '.dsdd-vp{' + vars.join(';') + '}\n' : '') + salida.toString() + '\n'
}

export function generarComponentes(e, d, fallar, { GENERADO, SRC }) {
  nucleoConAyudas(e, fallar)
  const r = JSON.parse(e.ejecutar('JSON.stringify(NucleoSB.fichasPartes(leerFuente_()))'))
  const modeloSB = JSON.parse(e.ejecutar(`(function () { var m = NucleoSB.cargar(leerFuente_().ficheros), ej = ${EJEMPLOS_JS}, out = { componentes: {}, patterns: {} };
    Object.keys(m.componentes).forEach(function (id) { var c = m.componentes[id]; if (!c.contrato || !c.contrato.meta) return;
      out.componentes[id] = { meta: c.contrato.meta, archivo: c.contrato.archivo, archivoGuia: c.contrato.archivoGuia, plat: {}, ejemplos: ej(m, id) };
      ['web', 'android', 'ios'].forEach(function (p) { if (c[p] && c[p].cuerpo) out.componentes[id].plat[p] = true; }); });
    Object.keys(m.patterns || {}).forEach(function (id) { var t = m.patterns[id]; out.patterns[id] = { meta: t.meta, json: t.json, hayGuia: !!t.guia }; });
    out.grupos = NucleoSB._sb.porCategoria(m).map(function (g) { return { nombre: g.nombre, ids: g.ids }; });
    var S = NucleoSB._sb; out.gruposP = S.TIPOS_PATTERN.map(function (k) { return { nombre: S.PLURAL_TIPO_PATTERN[k], ids: Object.keys(m.patterns || {}).filter(function (id) { return S.tipoPattern(m.patterns[id].meta) === k; }) }; }).filter(function (g) { return g.ids.length; });
    return JSON.stringify(out); })()`))
  if (r.ids.length < 40) fallar('el núcleo solo da ' + r.ids.length + ' fichas de componente')

  const region = motorDelSite(fallar)
  const componentes = {}, faltan = []
  for (const id of r.ids) {
    const f = JSON.parse(r.fichas[id]), c = modeloSB.componentes[id]
    if (!c) fallar(id + ': tiene ficha y no contrato')
    const libresId = libres(region + '\n' + (f.pintor || ''))
    if (libresId.length) faltan.push(id + ': ' + libresId.join(', '))
    const hero = f.cuerpo.match(/class="vp-fijo vp-hero"[^>]*data-items="([^"]*)"/)
    if (!hero) fallar(id + ': la ficha no trae la cabecera de variantes')
    const meta = c.meta
    const plataformas = PLATAFORMAS.map((p) => {
      const st = meta.platforms && meta.platforms[p]
      const estado = st && typeof st === 'object' ? st.status : st
      return { id: p, nombre: NOMBRE_PLAT[p], estado: estado || 'sin estado', motivo: (st && typeof st === 'object' && (st.reason || st.notApplicableReason)) || (meta.notApplicable && meta.notApplicable[p]) || '',
        existe: estado && estado !== 'not-applicable', doc: !!c.plat[p] }
    })
    componentes[id] = {
      id, nombre: meta.name || id, descripcion: meta.description || '', version: meta.version || '', categoria: meta.category || '',
      contrato: c.archivo, guia: c.archivoGuia, plataformas, controles: controlesDe(id, f.cuerpo, fallar), hero: JSON.parse(des(hero[1])),
      ejemplos: c.ejemplos, pintor: f.pintor || '',
      partes: Object.keys(modeloSB.componentes).filter((k) => (modeloSB.componentes[k].meta || {}).partOf === id).map((k) => modeloSB.componentes[k].meta.name || k),
    }
  }
  if (faltan.length) fallar('el motor del site usa cosas que no viajan con la vista previa:\n  ' + faltan.join('\n  '))
  // Un hijo con partOf no tiene ficha: su página es la del padre (como en el site)
  const padreDe = Object.fromEntries(Object.entries(modeloSB.componentes).filter(([, c]) => c.meta.partOf && componentes[c.meta.partOf]).map(([k, c]) => [k, c.meta.partOf]))

  const patterns = Object.fromEntries(Object.entries(modeloSB.patterns).map(([id, t]) => [id, { id, nombre: t.meta.name || id, json: t.json, guia: t.hayGuia ? t.json.replace(/\.pattern\.json$/, '.guia.md') : '', meta: t.meta }]))

  fs.writeFileSync(path.join(GENERADO, 'componentes.json'), JSON.stringify({ componentes, padreDe, patterns }) + '\n')
  fs.writeFileSync(path.join(GENERADO, 'motor.json'), JSON.stringify({ region, D: { tokens: d.tokens || {}, temas: d.temas || {}, componentes: d.componentes || {} } }) + '\n')
  fs.mkdirSync(path.join(SRC, 'generado'), { recursive: true })
  fs.writeFileSync(path.join(SRC, 'generado', 'vista-previa.css'), cssDelSite(fallar))
  // Cada componente y cada pattern, en un grupo del menú del site: si uno se queda fuera, la barra lateral lo perdería
  const enGrupo = (gs) => new Set(gs.flatMap((g) => g.ids))
  const gC = enGrupo(modeloSB.grupos), gP = enGrupo(modeloSB.gruposP)
  const sueltos = [...Object.keys(componentes).filter((id) => !gC.has(id)), ...Object.keys(patterns).filter((id) => !gP.has(id))]
  if (sueltos.length) fallar('sin grupo en el menú del site: ' + sueltos.join(', '))
  return { componentes, patterns, padreDe, grupos: modeloSB.grupos.map((g) => ({ nombre: g.nombre, ids: g.ids.filter((id) => componentes[id]) })).filter((g) => g.ids.length), gruposP: modeloSB.gruposP }
}
