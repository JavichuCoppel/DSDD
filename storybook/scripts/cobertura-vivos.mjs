// Cobertura de los componentes VIVOS (CDS-T116 F5): ¿el componente React hace lo que dicen su contrato y sus tokens? Dos partes:
//   1. Informe estático, en los dos sentidos: cada config, dato, estado, evento, binding y propiedad de accesibilidad del contrato tiene
//      su prop en los tipos del paquete (generado/componentes/index.d.ts, cada prop dice de qué campo sale), y cada prop sale de un
//      campo que existe o dice «Solo en web». Los valores de cada enum, iguales a los del contrato.
//   2. En Chrome: abre cada historia con cada valor del contrato y lee el estilo computado y los atributos.
//   - cada variante y cada tamaño del contrato, en Coppel Light y Coppel Dark: fondo, texto o icono, borde y medidas = sus tokens;
//   - cada estado: el atributo (disabled, aria-busy, aria-pressed, aria-invalid, required, readonly) y su efecto en los colores;
//   - el nombre accesible y las relaciones (label for, aria-describedby hacia un elemento que existe), y accessibility.hint;
//   - cada evento del contrato, pulsando o escribiendo de verdad (las historias los anotan en data-eventos), y la validación del
//     TextField al salir del campo (required, minLength y pattern);
//   - cada config que no es variante ni tamaño: los tipos del TextField (nativo, teclado, moneda y contraseña), clearable,
//     showCounter con maxLength, autocomplete y toggleable;
//   - y al final, que cada config, estado y evento del contrato tiene su comprobación aquí: un campo nuevo sin ella hace fallar.
//   Lo que NO mira en Chrome: los datos (iconos, prefijo, sufijo, placeholder, loadingText); solo que tengan su prop (parte 1).
// Uso: node scripts/cobertura-vivos.mjs [<carpeta del build>]   (sin argumento, storybook-static/). Sale con 1 si algo no cuadra.
import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { fileURLToPath } from 'node:url'
import { lanzarChrome, abrirPagina } from '../../herramientas/cdp.mjs'
import { leerApi } from '../../herramientas/componentes/api-tipos.mjs'

const AQUI = path.dirname(fileURLToPath(import.meta.url)), RAIZ = path.join(AQUI, '..', '..')
// `--solo=a,b` limita la pasada a esos vivos (y sus hijos), para iterar rápido en un componente; la puerta y la publicación la pasan entera
const SOLO = ((process.argv.find((a) => a.startsWith('--solo=')) || '').slice(7)).split(',').filter(Boolean)
const dir = path.resolve(process.argv.slice(2).find((a) => !a.startsWith('--')) || path.join(AQUI, '..', 'storybook-static'))
const datos = JSON.parse(fs.readFileSync(path.join(AQUI, '..', 'generado', 'tokens.json'), 'utf8'))
const token = (n, tema) => { const t = tema && datos.temas[tema] ? datos.temas[tema].tokens[n] : undefined; return t !== undefined ? t : datos.tokens[n] }
// Los estilos de texto del paquete (JSON resuelto, con su tamaño en móvil): el tamaño que pinta cada componente se compara con ellos
const PLANO = JSON.parse(fs.readFileSync(path.join(RAIZ, 'generado', 'tokens', 'json', 'coppel-light.json'), 'utf8'))
const letra = (id) => {
  const t = PLANO[id]
  if (!t || t.tipo !== 'typography' || t.valor.fontSize.unit !== 'px') throw new Error(`letra(${id}): no es un estilo de texto en px`)
  return { escritorio: t.valor.fontSize.value + 'px', movil: (t.movil || t.valor.fontSize).value + 'px' }
}
const contrato = (id) => JSON.parse(fs.readFileSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`), 'utf8'))
const de = (c, s, n) => c[s].find((x) => x.name === n)
const { CONMUTABLES, recetas: RECETAS } = await import(path.join(RAIZ, 'generado', 'componentes', 'recetas.mjs'))
// La población: los componentes vivos, que son los que tienen historias en src/vivos/ (como VIVOS en generar.mjs). Cada uno trae sus
// comprobaciones en scripts/cobertura/<id>.mjs; uno sin ellas hace fallar la cobertura (tanda T0: antes la lista iba escrita aquí)
const VIVOS = fs.readdirSync(path.join(AQUI, '..', 'src', 'vivos')).filter((f) => f.endsWith('.jsx') && f !== 'comun.jsx').map((f) => f.slice(0, -4)).filter((id) => !SOLO.length || SOLO.includes(id)).sort()
// Y sus hijos: los contratos con `partOf` de un vivo (stepper-step, radio…) no tienen historia propia; los pinta y los comprueba el padre,
// y la guarda de completitud los exige igual (tanda T2: antes, el `cubre` de un hijo no lo pedía nadie)
const HIJOS = fs.readdirSync(path.join(RAIZ, 'fuente', 'componentes')).filter((id) => fs.existsSync(path.join(RAIZ, 'fuente', 'componentes', id, `${id}.contrato.json`)))
  .map((id) => [id, contrato(id).partOf]).filter(([, padre]) => VIVOS.includes(padre)).sort()

// Un color de token (#RRGGBB o rgba(…)) y uno computado (rgb/rgba) son el mismo si coinciden canal a canal
const canales = (s) => { if (typeof s !== 'string') return [NaN, NaN, NaN, NaN]; if (s === 'transparent') return [0, 0, 0, 0]; if (/^#/.test(s)) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1); const m = (s.match(/[\d.]+/g) || []).map(Number); return m.length === 3 ? m.concat(1) : m }
const igualColor = (a, b) => { const x = canales(a), y = canales(b); return (x[3] === 0 && y[3] === 0) || x.every((v, i) => Math.abs(v - y[i]) <= (i === 3 ? 0.01 : 1)) }
const px = (v) => `${v}px`

const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r) })
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok))
const base = 'http://127.0.0.1:' + srv.address().port
const cdp = await lanzarChrome(), pg = await abrirPagina(cdp, base + '/iframe.html', 900, 700) // 900 = ANCHO

// Los eventos que se VEN disparar: cada lectura de medir() y tras() trae también el data-eventos del lienzo, y se apuntan al componente
// cuyas comprobaciones corren. La guarda final exige que cada evento del contrato se haya visto, no que el fichero diga cubrirlo
let actual = null
const vistos = {}
const CONEVENTOS = `var __e = v ? (v.dataset.eventos || '') : ''; return { __r: `
const apuntar = (x) => {
  if (!x || typeof x !== 'object' || !('__r' in x)) return x
  if (actual && x.__e) x.__e.split(',').forEach((s) => (vistos[actual] = vistos[actual] || new Set()).add(s.split(':')[0]))
  return x.__r
}
// Abre la historia Principal con esos args y ese tema, y devuelve lo que `leer` saque del primer control vivo
// Storybook lee los args de la URL: un `#` la parte (lo que sigue es el fragmento y se pierde sin aviso) y un `&` o un `;` empiezan otro
// parámetro u otro arg. Mejor parar que medir una historia con args de menos (tanda T5: `seeAllHref: '#todos'` borraba `autoplay`)
const arg = (v) => {
  if (typeof v === 'string' && /[#&;]/.test(v)) throw new Error(`medir: el arg «${v}» lleva # & o ; y la URL de Storybook lo corta; usa otro valor`)
  return v === true ? '!true' : v === false ? '!false' : String(v)
}
// Cada navegación lleva una marca propia en la URL (`n=…`, que Storybook ignora): leer con la misma historia y otros args podía coger
// el lienzo de la navegación ANTERIOR, que aún seguía en pantalla. Si en 7 s no pinta, se reintenta una vez (una carga lenta daba null)
let navegaciones = 0
async function medir(historia, args, tema, leer) {
  const url0 = `${base}/iframe.html?id=${historia}&viewMode=story&args=${Object.entries(args).flatMap(([k, v]) => (Array.isArray(v) ? v.map((x, i) => `${k}[${i}]:${arg(x)}`) : [`${k}:${arg(v)}`])).join(';')}${tema ? '&globals=tema:' + tema : ''}`
  for (let intento = 0; intento < 2; intento++) {
    const marca = `n=${++navegaciones}z`, url = url0 + '&' + marca
    await pg.ev('location.href = ' + JSON.stringify(url) + '; true').catch(() => {})
    for (let i = 0; i < 60; i++) {
      await new Promise((ok) => setTimeout(ok, 120))
      const r = await pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); if (!v || location.href.indexOf(${JSON.stringify(marca)}) < 0) return null; ${CONEVENTOS}(${leer})(v), __e: __e } })()`).then(apuntar).catch(() => null)
      // Un valor falso (null, false, 0, '') es «aún no ha pintado» y se vuelve a leer: hay lecturas que lo usan así (los eventos del
      // NumberField devuelven '' hasta que llegan). Una lectura cuyo resultado legítimo puede ser 0 o '' lo envuelve: { n: 0 }
      if (r) return r
    }
  }
  return null
}
// Hace algo en la historia ya abierta (pulsar, escribir) y lee el resultado cuando React ha vuelto a pintar
async function tras(accion, leer) {
  await pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); (${accion})(v); return true })()`)
  await new Promise((ok) => setTimeout(ok, 300))
  return pg.ev(`(function(){ var v = document.querySelector('#storybook-root [data-dsdd-vivo]'); ${CONEVENTOS}(${leer})(v), __e: __e } })()`).then(apuntar)
}
const EVENTOS = `function(v){ return v.dataset.eventos || '' }`
const PISTA = `function(v){ var b = v.querySelector('button, input'), d = (b.getAttribute('aria-describedby') || '').split(' ').map(function(x){ return document.getElementById(x) }).filter(Boolean); return d.map(function(x){ return x.textContent }).join('|') }`
const ESCRIBIR = (texto) => `function(v){ var i = v.querySelector('input'); i.focus(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, ${JSON.stringify(texto)}); i.dispatchEvent(new Event('input', { bubbles: true })) }`
const ESTILO = `function(el){ var s = getComputedStyle(el); return { bg: s.backgroundColor, color: s.color, borde: s.borderTopColor, alto: s.height, minAlto: s.minHeight, ancho: s.width, relleno: s.paddingLeft, letra: s.fontSize } }`

const fallos = [], cuenta = { ok: 0, total: 0 }
// Una comprobación compara: su resultado es true o false. Un valor que solo es «verdadero» (un color, un texto) es una lectura que
// existe, no una comparación, y aprobaría cualquier valor: se cuenta como fallo (12/12/2026, el color del enlace del Text)
const comprobar = (que, ok, detalle = '') => {
  cuenta.total++
  if (ok === true) cuenta.ok++
  else fallos.push(`${que}${ok && typeof ok !== 'boolean' ? ' · NO COMPARA: devuelve ' + JSON.stringify(ok).slice(0, 60) + ' en vez de true o false' : detalle ? ' · ' + detalle : ''}`)
}
// Lo genérico (tanda T1): por cada valor de un enum, en cada tema, pinta la historia con ese valor, lee y compara con lo que dicen los
// tokens. `esperado(valor, tema)` devuelve { clave: valor }; un color (#…, rgb…, transparent) se compara canal a canal, lo demás tal cual
const esColor = (x) => typeof x === 'string' && /^(#|rgb|transparent)/.test(x)
const enumsVistos = new Set()
async function porValor(nombre, historia, campo, { temas = [''], args = {}, leer, esperado }) {
  for (const tema of temas) for (const v of campo.values) {
    if (actual) enumsVistos.add(`${actual}:${campo.name}=${v}`)
    const r = await medir(historia, { ...args, [campo.name]: v }, tema, leer), e = esperado(v, tema)
    for (const [k, x] of Object.entries(e)) {
      const ok = !!r && (esColor(x) ? igualColor(r[k], x) : String(r[k]) === String(x))
      comprobar(`${nombre} ${campo.name}=${v}${tema ? ' [' + tema + ']' : ''}: ${k}`, ok, r ? `${r[k]} ≠ ${x}` : 'no se pintó')
    }
  }
}
// Lo genérico de los booleanos (tanda T2): pinta la historia con el booleano en true y en false y exige que se vea distinto. La huella
// es cada elemento del lienzo con sus atributos (sin data-* ni ids, que no se ven) y lo que pinta: display, tamaño, colores, opacidad,
// recorte; y de un control de formulario, su valor y su marca (propiedades del DOM, que React no refleja en atributos: sin ellas
// la huella no veía el texto de un campo). Así cae la prop que se acepta y se ignora. Las animaciones se congelan antes (las infinitas en su inicio, las demás en su
// final): un Spinner que gira daba otra huella en cada lectura, y el booleano «cambiaba» aunque el componente lo ignorase. Y control:
// pintar dos veces lo mismo tiene que dar la misma huella, o la comparación no prueba nada. `args` monta lo que el booleano necesita para notarse, y `accion` lo que hay que
// hacer en la historia antes de tomar la huella (p. ej. escribir: el botón de borrar solo aparece con texto)
const HUELLA = `function(v){ document.getAnimations().forEach(function(a){ var it = a.effect && a.effect.getTiming ? a.effect.getTiming().iterations : 1; if (it === Infinity) { a.pause(); a.currentTime = 0 } else { try { a.finish() } catch (e) {} } }); return [v].concat([].slice.call(v.querySelectorAll('*'))).map(function(e){ var s = getComputedStyle(e); return e.tagName + ('value' in e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) ? '|valor=' + e.value + '|marcado=' + e.checked + '|mixto=' + e.indeterminate : '') + '|' + [].slice.call(e.attributes).filter(function(a){ return !/^data-/.test(a.name) && !/^(id|for|aria-labelledby|aria-describedby|aria-controls)$/.test(a.name) }).map(function(a){ return a.name + '=' + a.value }).join(' ') + '|' + (e.children.length ? '' : e.textContent) + '|' + [s.display, s.visibility, s.opacity, s.width, s.height, s.color, s.backgroundColor, s.borderTopColor, s.position, s.clip, s.clipPath, s.transform].join(',') }).join('\\n') }`
// La huella se toma cuando el lienzo está QUIETO: dos lecturas seguidas iguales (hasta 10, cada 150 ms). Sin esto, una lectura
// justo tras pintar cogía un efecto de React a medio aplicar y el control de estabilidad fallaba a ratos (lo vio un agente de la T2)
async function quieta() {
  let antes = await tras('function(){}', HUELLA)
  for (let i = 0; i < 10; i++) {
    await new Promise((ok) => setTimeout(ok, 150))
    const ahora = await tras('function(){}', HUELLA)
    if (ahora === antes) return ahora
    antes = ahora
  }
  return antes
}
const booleanos = new Set()
// `arg`: el control de la historia que lleva el campo, si no se llama como él. Un hijo con partOf suele ir en un control propio
// (`itemDisabled`): moviendo el del nombre del campo se medía otro, el del padre (SegmentedButton, CDS-T134, 19/12/2026)
async function porBooleano(nombre, historia, campo, { args = {}, tema = '', accion = null, arg = null } = {}) {
  if (!campo || campo.type !== 'boolean') throw new Error(`porBooleano(${nombre}): ${campo && campo.name} no es un booleano del contrato`)
  const clave = arg || campo.name
  if (clave in args) throw new Error(`porBooleano(${nombre}): args fija ${clave}, el control que tiene que moverse`)
  const huella = async (v) => {
    if (!(await medir(historia, { ...args, [clave]: v }, tema, `function(){ return true }`))) return null
    if (accion) await tras(accion, 'function(){ return true }')
    return quieta()
  }
  const si = await huella(true), no = await huella(false), otra = await huella(true)
  comprobar(`${nombre} ${campo.name}: la huella es estable (dos veces true, la misma)`, !!si && si === otra, !si ? 'no se pintó' : 'cambia sola')
  comprobar(`${nombre} ${campo.name}: con true y con false se pinta distinto`, !!si && !!no && si !== no, !si || !no ? 'no se pintó' : 'misma huella')
  booleanos.add(actual + ':' + campo.name)
  // Un booleano puede ser del config o del state (indeterminate, invalid…): se cubre en su sección, no siempre en config
  const propio = contrato(actual), seccion = ['config', 'state'].find((s) => (propio[s] || []).some((x) => x.name === campo.name && x.type === 'boolean'))
  if (seccion) cubre(actual, `${seccion}.${campo.name}`)
}
// Lo genérico de los bindings (tanda T2): el modo CONTROLADO. Pinta la historia con el binding en `valor` y con su `default` del contrato
// y exige huellas distintas (y estables). Un componente que ignora `checked` o `value` y solo cambia al pulsar pasaba todas las pruebas
// hechas con clic: el Checkbox de la T2 se entregó así. Dos condiciones para que el valor llegue: la historia DECLARA el binding en
// argTypes (Storybook descarta el arg de la URL que no declara) y el valor es seguro en la URL (letras sin tilde, números, espacio, - y _)
const bindingsVistos = new Set()
async function porBinding(nombre, historia, campo, valor, { args = {}, tema = '' } = {}) {
  if (!campo || !campo.changeEvent && !('default' in campo)) throw new Error(`porBinding(${nombre}): ${campo && campo.name} no es un binding del contrato`)
  // Sin `default` en el contrato (radio-group: «sin valor, empieza sin ninguna marcada»), se compara con la historia sin el binding
  const sinValor = !('default' in campo) || campo.default === null
  const pinta = async (v, quitar) => { const a = { ...args, [campo.name]: v }; if (quitar) delete a[campo.name]; return (await medir(historia, a, tema, `function(){ return true }`)) ? quieta() : null }
  const con = await pinta(valor), sin = await pinta(campo.default, sinValor), otra = await pinta(valor)
  comprobar(`${nombre} ${campo.name} controlado: la huella es estable`, !!con && con === otra, !con ? 'no se pintó' : 'cambia sola')
  comprobar(`${nombre} ${campo.name} controlado: con ${JSON.stringify(valor)} se pinta distinto que con ${sinValor ? 'ninguno' : JSON.stringify(campo.default)}`, !!con && !!sin && con !== sin, !con || !sin ? 'no se pintó' : 'misma huella: el componente no respeta el valor que recibe')
  bindingsVistos.add(actual + ':' + campo.name)
  cubre(actual, 'bindings.' + campo.name)
}
// Lo genérico de la accesibilidad y los tests (tanda T3): la T2 cerró con el hint del Radio en los tipos y no en el componente, y nada
// lo miraba en Chrome. Pinta la historia con un CENTINELA en la prop y lo busca donde tiene que llegar: el componentId, en un único
// data-testid; una propiedad de texto (label, hint, clearLabel…), en el nombre o la descripción accesibles de algún nodo, según el
// árbol de accesibilidad que calcula Chrome (lo que oye un lector de pantalla); un booleano (decorative), ocultando más a la
// tecnología de apoyo con true que con false (aria-hidden, role presentation). La prop sale de MAPA; para un HIJO, el centinela lo coloca
// quien llama, en los `args` que monten la opción (`hijo: '<id>'`). `accion` enciende la parte que solo existe en un estado (escribir
// para que salga el botón de borrar). Tras las comprobaciones de cada vivo, lo que su fichero no probó se prueba con los args por defecto
const CENTINELA = 'centinela-dsdd'
const LEER_ACCESIBLE = `function(v){ var c = ${JSON.stringify(CENTINELA)}, todos = [v].concat([].slice.call(v.querySelectorAll('*')));
  return { ids: todos.filter(function(e){ return e.getAttribute('data-testid') === c }).length,
    ocultos: todos.filter(function(e){ return e.getAttribute('aria-hidden') === 'true' || /^(presentation|none)$/.test(e.getAttribute('role') || '') }).length } }`
const accesiblesVistos = new Set()
async function porAccesible(nombre, historia, campo, { args = {}, accion = null, hijo = null, prop = undefined, valores = null, rol = null, texto = null } = {}) {
  const id = hijo || actual, clave = campo === 'componentId' ? 'componentId' : 'accessibility.' + campo
  const def = campo === 'componentId' ? null : (contrato(id).accessibility.properties || []).find((x) => x.name === campo)
  if (campo !== 'componentId' && !def) throw new Error(`porAccesible(${nombre}): ${id} no tiene accessibility.${campo}`)
  const p = prop !== undefined ? prop : hijo ? null : (MAPA[actual] || {})[clave]
  const lee = async (valor) => {
    const a = { ...args }; if (p) a[p] = valor
    if (!(await medir(historia, a, '', 'function(){ return true }'))) return null
    if (accion) await tras(accion, 'function(){ return true }')
    await quieta()
    return tras('function(){}', LEER_ACCESIBLE)
  }
  if (campo === 'componentId') {
    const r = await lee(CENTINELA)
    comprobar(`${nombre} componentId: llega a un único data-testid`, !!r && r.ids === 1, r ? `${r.ids} elementos con él` : 'no se pintó')
  } else if (def.type === 'boolean' && rol) {
    // Un booleano que cambia el ROL y no oculta nada (urgent del Modal, tanda T5): con true, el árbol de Chrome tiene un nodo de ese
    // rol; con false, ninguno
    const si = await lee(true), conSi = si ? (await pg.accesibilidad()).filter((n) => n.rol === rol).length : -1
    const no = await lee(false), conNo = no ? (await pg.accesibilidad()).filter((n) => n.rol === rol).length : -1
    comprobar(`${nombre} accessibility.${campo}: con true el árbol de Chrome tiene el rol ${rol}, y con false no`, conSi > 0 && conNo === 0, si && no ? `${conSi} y ${conNo} nodos ${rol}` : 'no se pintó')
  } else if (def.type === 'boolean') {
    const si = await lee(true), no = await lee(false)
    comprobar(`${nombre} accessibility.${campo}: con true se oculta más a la tecnología de apoyo que con false`, !!si && !!no && si.ocultos > no.ocultos, si && no ? `${si.ocultos} y ${no.ocultos}` : 'no se pintó')
  } else if (def.type === 'number') {
    // Un número (headingLevel, tanda T4): un centinela de texto no vale. Se pinta con cada valor de `valores` (sin ellos, el default) y
    // el árbol de Chrome tiene que tener un nodo con ese nivel (`level`), del rol `rol` y con `texto` en su nombre, si se dan
    for (const valor of valores || [def.default]) {
      const r = await lee(valor), arbol = r ? await pg.accesibilidad() : []
      const nodos = arbol.filter((n) => (!rol || n.rol === rol) && (!texto || n.nombre.includes(texto)))
      comprobar(`${nombre} accessibility.${campo}=${valor}: llega al árbol de Chrome como su nivel`, !!r && nodos.some((n) => n.nivel === Number(valor)),
        r ? `niveles en el árbol: ${nodos.map((n) => n.rol + ' ' + n.nivel).join(', ') || 'ningún nodo'}` : 'no se pintó')
    }
  } else {
    const r = await lee(CENTINELA), arbol = r ? await pg.accesibilidad() : []
    const donde = arbol.filter((n) => n.nombre.includes(CENTINELA) || n.descripcion.includes(CENTINELA)).map((n) => n.rol)
    comprobar(`${nombre} accessibility.${campo}: llega al nombre o la descripción accesibles (árbol de Chrome)`, !!r && donde.length > 0, r ? 'ningún nodo del árbol de accesibilidad lo lleva' : 'no se pintó')
  }
  accesiblesVistos.add(id + ':' + clave)
  cubre(id, clave)
}
// La historia Principal de un vivo, por el título que le da generar.mjs (Componentes/<Grupo>/<Nombre>/Web)
const historiaDe = (id) => {
  const f = path.join(AQUI, '..', 'src', 'generado', 'componentes', id, 'Web.stories.jsx')
  const m = fs.existsSync(f) && fs.readFileSync(f, 'utf8').match(/title: "([^"]+)"/)
  return m ? m[1].toLowerCase().replace(/\//g, '-').replace(/\s+/g, '-') + '--principal' : null
}
// Lo que la parte 2 pinta y comprueba, campo a campo. Al final, cada config, estado y evento del contrato tiene que estar aquí: un campo
// nuevo en el contrato sin su comprobación en Chrome hace fallar la cobertura (el plan pide «config, valores, estados y eventos»)
const enChrome = new Set(), cubre = (id, ...campos) => campos.forEach((x) => enChrome.add(id + ':' + x))

// --- 1. Informe estático: contrato ↔ props de los tipos
const SECCIONES = ['config', 'data', 'state', 'events', 'bindings']
// Las props de los tipos, con el mismo lector que escanear-uso.mjs (G1 del plan de cierre, 19/12/2026): antes era una copia aquí
const { interfaces } = leerApi(RAIZ)
const informe = []
// Qué prop del componente lleva su componentId y cada propiedad de accesibilidad del contrato (de los comentarios de los tipos):
// porAccesible las pinta con un centinela en Chrome (tanda T3)
const MAPA = {}, ENUMS = {} // ENUMS[id] = [{ campo, prop }]: cada config enum de un vivo con la prop que lo lleva
for (const id of VIVOS) {
  const c = contrato(id), nombre = 'Ds' + id.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('') + 'Props'
  const tipos = interfaces.get(nombre)
  if (!tipos) { comprobar(`${id}: tipos ${nombre} en index.d.ts`, false); continue }
  // Una línea rara (sin la forma «/** … */ prop: tipo») entra como prop sin comentario: su comprobación la acusa
  const props = [...[...tipos.props].map(([prop, d]) => ({ comentario: d.comentario, prop, tipo: d.tipo })), ...tipos.raras.map((l) => ({ comentario: '', prop: l, tipo: '' }))]
  const existe = (s, n) => (s === 'accessibility' ? (c.accessibility.properties || []) : (c[s] || [])).some((x) => x.name === n)
  const citados = new Set()
  for (const p of props) {
    const refs = [...p.comentario.matchAll(/\b(config|data|state|events|bindings|accessibility)\.([A-Za-z]+)/g)].map((m) => [m[1], m[2]])
    refs.forEach(([s, n]) => citados.add(s + '.' + n))
    const propia = /^(Solo en web|componentId)\b/.test(p.comentario)
    if (/^componentId\b/.test(p.comentario)) { citados.add('componentId'); (MAPA[id] = MAPA[id] || {}).componentId = p.prop }
    for (const [s, n] of refs) if (s === 'accessibility') (MAPA[id] = MAPA[id] || {})['accessibility.' + n] = p.prop
    comprobar(`${id}: la prop ${p.prop} dice de qué campo del contrato sale (o «Solo en web»)`, refs.length > 0 || propia, p.comentario || 'sin comentario')
    for (const [s, n] of refs) comprobar(`${id}: la prop ${p.prop} cita ${s}.${n}, y el contrato lo tiene`, existe(s, n))
    // Un enum: la unión del tipo, igual a los valores del contrato
    const en = refs.find(([s]) => s === 'config')
    const campo = en && c.config.find((x) => x.name === en[1])
    if (campo && campo.type === 'enum') {
      const union = [...p.tipo.matchAll(/"([^"]+)"/g)].map((m) => m[1])
      comprobar(`${id}: los valores de ${p.prop} son los de config.${campo.name}`, union.join('|') === campo.values.join('|'), union.join(' · '))
      ;(ENUMS[id] = ENUMS[id] || []).push({ campo, prop: p.prop })
    }
  }
  const pedidos = ['componentId', ...SECCIONES.flatMap((s) => (c[s] || []).map((x) => s + '.' + x.name)), ...(c.accessibility.properties || []).map((x) => 'accessibility.' + x.name)]
  const faltan = pedidos.filter((x) => !citados.has(x))
  faltan.forEach((x) => comprobar(`${id}: el contrato pide ${x} y el componente no tiene prop para él`, false))
  informe.push(`${id}: ${pedidos.length - faltan.length} de ${pedidos.length} campos del contrato con prop · ${props.filter((p) => /^Solo en web/.test(p.comentario)).length} props solo de web`)
}

// --- 2. En Chrome: las comprobaciones de cada componente vivo, de su fichero
// Ancho de la ventana: la cobertura corre a 900 px (escritorio); para medir el móvil, `ventana(MOVIL)` y después `ventana()`
const ANCHO = 900, MOVIL = 390
const ventana = (w = ANCHO) => pg.cambiarAncho(w)
// «Reducir movimiento»: `movimiento('reduce')` y después `movimiento()`; el tema del sistema se queda en claro
const movimiento = (valor = 'no-preference') => pg.esquema('light', valor)
// avisos: lo que la página escribe en la consola como warning o error (y las excepciones), en orden; un vivo puede comprobar que avisa
const utiles = { avisos: pg.avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES, porValor, porBooleano, porBinding, porAccesible, CENTINELA, tecla: pg.tecla, letra, ventana, MOVIL, movimiento }
for (const id of VIVOS) {
  const f = path.join(AQUI, 'cobertura', `${id}.mjs`)
  if (!fs.existsSync(f)) { comprobar(`${id}: tiene sus comprobaciones en Chrome (scripts/cobertura/${id}.mjs)`, false); continue }
  actual = id
  await (await import(f)).default(utiles)
  // Lo que su fichero no probó de accesibilidad y componentId, con los args por defecto de su historia
  for (const clave of Object.keys(MAPA[id] || {})) if (!accesiblesVistos.has(id + ':' + clave)) {
    const h = historiaDe(id)
    if (!h) { comprobar(`${id}: encuentro su historia Principal para probar ${clave}`, false); continue }
    await porAccesible(`${id} (genérico)`, h, clave === 'componentId' ? 'componentId' : clave.slice('accessibility.'.length))
  }
  // Cada valor de cada enum de config se PINTA sin error en su historia Principal (los que porValor ya pintó, no se repiten). Observa el
  // componente, no lo que declara su fichero con `cubre`: así cayó el SegmentedButton con type=icon, que se rompía al pintarse (T3)
  for (const { campo, prop } of ENUMS[id] || []) for (const v of campo.values) if (!enumsVistos.has(`${id}:${campo.name}=${v}`)) {
    const h = historiaDe(id), r = h && await medir(h, { [prop]: v }, '', `function(){ return true }`)
    comprobar(`${id}: config.${campo.name}=${v} se pinta sin error`, r === true, h ? 'no se pintó (¿error al pintar?)' : 'sin historia Principal')
  }
  actual = null
}

// Completitud: cada config, estado y evento del contrato se pinta y se comprueba arriba, de los vivos y de sus hijos. Además, por
// observación y no por declaración: cada booleano, con porBooleano; cada evento, visto disparar en data-eventos (el de un hijo, mientras
// corrían las comprobaciones de su padre)
for (const [id, padre] of [...VIVOS.map((v) => [v, v]), ...HIJOS]) {
  const c = contrato(id)
  for (const s of ['config', 'state', 'events']) for (const x of c[s] || []) {
    comprobar(`${id}: ${s}.${x.name} se comprueba en Chrome`, enChrome.has(`${id}:${s}.${x.name}`))
  }
  for (const x of (c.config || []).filter((x) => x.type === 'boolean')) {
    comprobar(`${id}: config.${x.name} se prueba con porBooleano (true y false se ven distintos)`, booleanos.has(`${padre}:${x.name}`))
  }
  for (const clave of ['componentId', ...(c.accessibility.properties || []).map((x) => 'accessibility.' + x.name)]) {
    comprobar(`${id}: ${clave} se prueba en Chrome con porAccesible`, accesiblesVistos.has(`${id}:${clave}`))
  }
  for (const x of c.bindings || []) {
    comprobar(`${id}: bindings.${x.name} se prueba controlado con porBinding`, bindingsVistos.has(`${padre}:${x.name}`))
  }
  for (const x of c.events || []) {
    comprobar(`${id}: events.${x.name} se vio disparar en Chrome`, !!vistos[padre] && vistos[padre].has(x.name), vistos[padre] ? [...vistos[padre]].join(' ') : 'ninguno')
  }
}
// Y sin pintar: el valor por defecto que pone el componente es el `default` del contrato. Lo pone uno de tres sitios: el destructuring de
// web/Ds<X>.jsx (`size = 'md'`), un `?? 'x'` sobre la prop, o los defaultVariants de su receta (generado/componentes/recetas.mjs). Si
// alguno lo dice, tiene que coincidir; si ninguno lo dice, solo vale un default false o 0 (undefined se lee igual)
for (const id of VIVOS) {
  const c = contrato(id), jsx = fs.readFileSync(path.join(RAIZ, 'web', 'Ds' + id.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('') + '.jsx'), 'utf8')
  const variantes = (RECETAS[id] && (RECETAS[id].defaultVariants || (RECETAS[id].receta || {}).defaultVariants)) || {}
  for (const x of (c.config || []).filter((x) => x.default !== undefined && ['boolean', 'enum', 'number'].includes(x.type))) {
    // Comilla simple: en web/ los defaults van así, y los atributos JSX de un hijo (variant="tertiary-neutral"), con dobles
    const literal = `(true|false|-?[\\d.]+|'[^']*')`
    const dichos = [...jsx.matchAll(new RegExp(`[{,\\s]${x.name}\\s*(?:=|\\?\\?)\\s*${literal}`, 'g'))].map((m) => m[1].replace(/^["']|["']$/g, ''))
    if (x.name in variantes) dichos.push(String(variantes[x.name]))
    const vale = dichos.length ? dichos.every((d) => d === String(x.default)) : x.default === false || x.default === 0
    comprobar(`${id}: config.${x.name} vale por defecto ${JSON.stringify(x.default)}, como el contrato`, vale, dichos.length ? 'dice ' + dichos.join(' y ') : 'sin valor por defecto en el componente ni en su receta')
  }
}

cdp.cerrar(); srv.close()
informe.forEach((l) => console.log('  ' + l))
if (SOLO.length) console.log(`  (solo ${VIVOS.join(', ')}: la puerta pasa la cobertura entera)`)
console.log(`cobertura de los componentes vivos (contrato ↔ props, y contrato y tokens contra el componente pintado): ${cuenta.ok} de ${cuenta.total}`)
fallos.forEach((f) => console.log('  ✗ ' + f))
process.exit(fallos.length ? 1 : 0)
