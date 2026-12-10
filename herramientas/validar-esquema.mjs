// ============================================================
// validar-esquema.mjs — los contratos contra su esquema, y el site contra el esquema (11/11/2026)
//
//   NODE_PATH=~/.cache/coppel-skills/node_modules node validar-esquema.mjs
//
// 1. Cada componentes/<id>/<id>.contrato.json cumple fuente/schemas/contrato.schema.json (JSON Schema 2020-12, con Ajv).
// 2. Paridad: el site (Nucleo.gs) no puede usar Ajv y aplica las mismas reglas a mano. Para cada caso roto, el esquema y el site
//    tienen que rechazarlo los dos. Las tres reglas que el esquema no sabe expresar las rechaza solo el site, y se dice.
// Sale con 1 si un contrato no cumple, si un caso pasa en alguno de los dos o si falta Ajv.
// Ajv: lo instala `npm ci` en esta carpeta (devDependencies); si no, ~/.cache/coppel-skills o NODE_PATH a un node_modules que lo tenga.
// ============================================================
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { leerFuenteLocal } from './entorno.mjs'

const { env } = process
let Ajv
// Primero el node_modules de este repo: `ajv` está en sus devDependencies desde F4 de CDS-T116 (09/12/2026), y así la
// puerta `npm run verify` funciona en una copia limpia (un worktree de la tag) sin depender de la caché de nadie.
const AQUI_REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'node_modules')   // la ruta lleva espacios y tildes: nunca .pathname
for (const base of [AQUI_REPO, env.NODE_PATH, path.join(os.homedir(), '.cache/coppel-skills/node_modules')].filter(Boolean)) {
  try { Ajv = createRequire(path.join(base, 'x'))('ajv/dist/2020'); break } catch {}
}
if (!Ajv) { console.error('✗ Falta Ajv: npm install ajv@8 en ~/.cache/coppel-skills, o NODE_PATH a la carpeta node_modules que lo tenga'); process.exit(1) }

const { ctx, lectura } = leerFuenteLocal()
if (lectura.estado !== 'ok') { console.error('✗ No se pudo leer fuente/'); process.exit(1) }
const base = lectura.ficheros
const esquema = JSON.parse(base['schemas/contrato.schema.json']?.texto || 'null')
if (!esquema) { console.error('✗ Falta fuente/schemas/contrato.schema.json'); process.exit(1) }
const ajv = new Ajv({ allErrors: true, strict: false, strictSchema: true })
const validar = ajv.compile(esquema)
// Los patterns (CDS-T29): cada composición cumple fuente/schemas/pattern.schema.json
{
  const ep = JSON.parse(base['schemas/pattern.schema.json']?.texto || 'null')
  if (!ep) { console.error('✗ Falta fuente/schemas/pattern.schema.json'); process.exit(1) }
  const vp = new Ajv({ allErrors: true, strict: false, strictSchema: true }).compile(ep)
  const rutasP = Object.keys(base).filter((r) => /^patterns\/[^/]+\/[^/]+\.pattern\.json$/.test(r))
  const malos = rutasP.filter((r) => !vp(JSON.parse(base[r].texto)))
  // Control positivo: una composición sin owner tiene que caer
  const roto = JSON.parse(base[rutasP[0]].texto); delete roto.owner
  console.log(`${malos.length ? '✗' : '✓'} patterns: ${rutasP.length - malos.length} de ${rutasP.length} cumplen pattern.schema.json${malos.length ? ' · ' + malos.join(', ') : ''}`)
  console.log(`${vp(roto) ? '✗' : '✓'} control: una composición sin owner ${vp(roto) ? 'pasa' : 'no pasa'}`)
  // Norma de patterns 1.2.0 (CDS-T99, 06/12/2026): el tipo. Una guía bien formada pasa (control positivo de los rechazos); sin tipo en la
  // 1.2.0, con tipo en la 1.1.0, una guía con piezas o sin lo que usa, y una composición con lo que usa una guía, no
  const otp = JSON.parse(base['patterns/otp/otp.pattern.json'].texto)
  const guia = { ...otp, kind: 'guideline', uses: [{ component: 'button', description: 'Prueba.' }] }; delete guia.parts
  const casosTipo = [
    ['una guía bien formada', guia, true],
    ['un pattern de la 1.2.0 sin tipo', (() => { const x = { ...otp }; delete x.kind; return x })(), false],
    ['un pattern con tipo y la norma 1.1.0', { ...otp, schemaVersion: '1.1.0' }, false],
    ['una guía con piezas', { ...guia, parts: otp.parts }, false],
    ['una guía sin lo que usa', (() => { const x = { ...guia }; delete x.uses; return x })(), false],
    ['una composición con lo que usa una guía', { ...otp, uses: guia.uses }, false]
  ]
  let malTipo = 0
  for (const [n, x, debe] of casosTipo) { const ok = vp(x) === debe; if (!ok) malTipo++; console.log(`${ok ? '✓' : '✗'} ${n}: ${debe ? 'la acepta' : 'la rechaza'}${ok ? '' : ' (NO)'}`) }
  if (malos.length || vp(roto) || !rutasP.length || malTipo) process.exit(1)
}
let fallos = 0

// 1 · Los contratos de la fuente
const contratos = Object.keys(base).filter((r) => /^componentes\/([a-z0-9-]+)\/\1\.contrato\.json$/.test(r)).sort()
if (!contratos.length) { console.log('✗ No hay ningún contrato JSON en componentes/'); fallos++ }
for (const r of contratos) {
  const ok = validar(JSON.parse(base[r].texto))
  console.log(`${ok ? '✓' : '✗'} ${r}${ok ? '' : ': ' + ajv.errorsText(validar.errors)}`)
  if (!ok) fallos++
}

// 2 · Paridad: cada caso, sobre el contrato del Button
const C = 'componentes/button/button.contrato.json'
// El Button no tiene restricciones desde la v5.0.0 (se fue la de config.iconOnly): los mutantes de constraints parten de una válida
const conRestriccion = (c) => { if (!c.constraints.length) c.constraints.push({ when: { 'state.loading': true }, require: { present: 'data.label' }, severity: 'error', message: 'Restricción de prueba.' }) }
if (!base[C]) { console.log(`✗ Falta ${C}: no hay sobre qué probar la paridad`); process.exit(1) }
const errsSite = (ficheros) => ctx.Nucleo.cargar(ficheros).avisos.filter((a) => a.gravedad === 'error' && a.archivo === C).length
const limpio = errsSite(base)
if (limpio) { console.log(`✗ El contrato del Button ya tiene ${limpio} errores en el site: la paridad no es concluyente`); fallos++ }
const prop = (o) => ({ name: 'x', type: 'string', description: 'Prueba.', ...o })
const casos = [
  ['Falta una parte de la API (interactions)', (c) => { delete c.interactions }],
  ['Falta anatomy', (c) => { delete c.anatomy }],
  ['Falta bindings', (c) => { delete c.bindings }],
  ['Falta constraints', (c) => { delete c.constraints }],
  ['Callback en config', (c) => { c.config.push(prop({ name: 'onChange', type: 'event' })) }],
  ['Propiedad de tema', (c) => { c.config.push(prop({ name: 'theme' })) }],
  ['Enum sin valores', (c) => { c.config.push(prop({ name: 'otra', type: 'enum' })) }],
  ['Valores en algo que no es enum', (c) => { c.config.push(prop({ name: 'otra', values: ['sm'] })) }],
  ['Estado de plataforma desconocido', (c) => { c.platforms.web = 'alpha' }],
  ['Plataforma que la norma no prevé', (c) => { c.platforms.desktop = 'planned' }],
  ['Evento que no es de tipo event', (c) => { c.events.push(prop({ name: 'onOtra' })) }],
  ['Evento sin la forma onAlgo', (c) => { c.events.push(prop({ name: 'pressed', type: 'event' })) }],
  ['Campo que la norma no prevé', (c) => { c.theme = 'dark' }],
  ['Campo de propiedad que la norma no prevé', (c) => { c.data.push(prop({ name: 'otra', color: 'azul' })) }],
  ['Versión que no es SemVer', (c) => { c.version = '1.0' }],
  ['schemaVersion que no es SemVer', (c) => { c.schemaVersion = 'uno' }],
  ['schemaVersion de otra versión de la norma', (c) => { c.schemaVersion = '0.9.0' }],
  ['componentId no obligatorio', (c) => { c.componentId.required = false }],
  ['Nombre que no es camelCase', (c) => { c.data.push(prop({ name: 'Label' })) }],
  ['name que no es PascalCase', (c) => { c.name = 'button' }],
  ['category desconocida', (c) => { c.category = 'botones' }],
  ['Falta rules', (c) => { delete c.rules }],
  ['rules sin never', (c) => { delete c.rules.never }],
  ['Falta owner', (c) => { delete c.owner }],
  ['openQuestions que no es una lista', (c) => { c.openQuestions = 'pregunta' }],
  ['content con maxWords, que va en cada texto', (c) => { c.content = { guideline: 'Botones', maxWords: 4 } }],
  ['interactions como lista, el formato anterior', (c) => { c.interactions = ['hover'] }],
  ['interacción fuera del vocabulario', (c) => { c.interactions = { contenedor: ['active'] } }],
  ['accessibility como lista, el formato anterior', (c) => { c.accessibility = c.accessibility.properties }],
  ['Intención de teclado desconocida', (c) => { c.accessibility.keyboard = ['pulsar'] }],
  ['Parte de anatomy con una clase desconocida', (c) => { c.anatomy[0].kind = 'boton' }],
  ['Evento sin payload', (c) => { delete c.events[0].payload }],
  ['payload fuera de events', (c) => { c.data[0].payload = 'none' }],
  ['Binding sin evento de cambio', (c) => { c.bindings.push({ name: 'value', type: 'string', description: 'Prueba.' }) }],
  ['Constraint sin severity', (c) => { conRestriccion(c); delete c.constraints[0].severity }],
  ['Constraint con un require desconocido', (c) => { conRestriccion(c); c.constraints[0].require = { exige: 'data.label' } }],
  ['overrides con un destino mal escrito', (c) => { c.state[0].overrides = ['eventos'] }],
  ['deprecated sin replacedBy', (c) => { c.data.push(prop({ name: 'otra', deprecated: { since: '1.0.0' } })) }],
  // Las listas de la norma (13/11/2026, CheckboxGroup): una list lleva items: string, y su default es una lista
  ['Binding list sin items', (c) => { c.bindings.push({ name: 'seleccion', type: 'list', changeEvent: 'onPress', description: 'Prueba.' }) }],
  ['Binding list con items que no son textos', (c) => { c.bindings.push({ name: 'seleccion', type: 'list', items: 'number', changeEvent: 'onPress', description: 'Prueba.' }) }],
  ['items en un binding que no es list', (c) => { c.bindings.push({ name: 'seleccion', type: 'string', items: 'string', changeEvent: 'onPress', description: 'Prueba.' }) }],
  ['default de una list que no es una lista', (c) => { c.bindings.push({ name: 'seleccion', type: 'list', items: 'string', default: 'a', changeEvent: 'onPress', description: 'Prueba.' }) }],
  ['Una lista por default en algo que no es list', (c) => { c.bindings.push({ name: 'seleccion', type: 'string', default: ['a'], changeEvent: 'onPress', description: 'Prueba.' }) }],
  // Norma 1.2.0 (15/11/2026), al principio de su parte para que no salte C-ORDEN: una list solo va en config (y en bindings), con items de texto y la norma 1.2.0; un tipo inventado, en ningún sitio
  ['Tipo de propiedad inventado', (c) => { c.config.push(prop({ name: 'fecha', type: 'date' })) }],
  ['list en state', (c) => { c.schemaVersion = '1.2.0'; c.state.unshift({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) }],
  ['list en data', (c) => { c.schemaVersion = '1.2.0'; c.data.unshift({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) }],
  ['list en accessibility.properties', (c) => { c.schemaVersion = '1.2.0'; c.accessibility.properties.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) }],
  ['list de config sin items', (c) => { c.schemaVersion = '1.2.0'; c.config.push({ name: 'fechas', type: 'list', description: 'Prueba.' }) }],
  ['list de config con un default que no es lista', (c) => { c.schemaVersion = '1.2.0'; c.config.push({ name: 'fechas', type: 'list', items: 'string', default: 'a', description: 'Prueba.' }) }],
  ['items en una propiedad que no es list', (c) => { c.config.push(prop({ name: 'otra', items: 'string' })) }],
  ['list en config con la norma 1.0.0', (c) => { c.config.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) }],
  ['list en config con la norma 1.1.0', (c) => { c.schemaVersion = '1.1.0'; c.config.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) }],
  ['schemaVersion de una norma futura', (c) => { c.schemaVersion = '1.7.0' }],
  ['No aplica con una norma que no existe', (c) => { c.schemaVersion = '1.7.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba.' } }],
  // Listas de números en config (norma 1.5.0, CDS-T55, 23/11/2026)
  ['list de números con la norma 1.4.0', (c) => { c.schemaVersion = '1.4.0'; c.config.push({ name: 'plazos', type: 'list', items: 'number', default: [], description: 'Prueba.' }) }],
  ['default con un texto en una list de números', (c) => { c.schemaVersion = '1.5.0'; c.config.push({ name: 'plazos', type: 'list', items: 'number', default: ['6'], description: 'Prueba.' }) }],
  ['default con un número en una list de textos', (c) => { c.schemaVersion = '1.5.0'; c.config.push({ name: 'fechas', type: 'list', items: 'string', default: [6], description: 'Prueba.' }) }],
  ['list de config con items de un tipo que no existe', (c) => { c.schemaVersion = '1.5.0'; c.config.push({ name: 'plazos', type: 'list', items: 'boolean', default: [], description: 'Prueba.' }) }],
  ['list de números en un binding', (c) => { c.schemaVersion = '1.5.0'; c.bindings.push({ name: 'plazos', type: 'list', items: 'number', default: [], changeEvent: 'onPress', description: 'Prueba.' }) }],
  // Lo pinta el sistema (norma 1.4.0, CDS-T72, 23/11/2026)
  ['Lo pinta el sistema con la norma 1.3.0', (c) => { c.schemaVersion = '1.3.0'; c.systemRendered = { ios: 'Control segmentado.' } }],
  ['Lo pinta el sistema sin motivo', (c) => { c.schemaVersion = '1.4.0'; c.systemRendered = { ios: '' } }],
  ['Lo pinta el sistema en una plataforma que no aplica', (c) => { c.schemaVersion = '1.4.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba.' }; c.systemRendered = { ios: 'Control segmentado.' } }],
  ['Lo pinta el sistema en una plataforma que no existe', (c) => { c.schemaVersion = '1.4.0'; c.systemRendered = { desktop: 'Prueba.' } }],
  ['Lo pinta el sistema vacío', (c) => { c.schemaVersion = '1.4.0'; c.systemRendered = {} }],
  // Lo pinta un proveedor externo (norma 1.6.0, CDS-T118, 09/12/2026)
  ['Lo pinta un proveedor con la norma 1.5.0', (c) => { c.schemaVersion = '1.5.0'; c.vendorRendered = { ios: 'Prueba: el widget del proveedor.' } }],
  ['Lo pinta un proveedor sin motivo', (c) => { c.schemaVersion = '1.6.0'; c.vendorRendered = { ios: '' } }],
  ['Lo pinta un proveedor en una plataforma que no aplica', (c) => { c.schemaVersion = '1.6.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba.' }; c.vendorRendered = { ios: 'Prueba: el widget del proveedor.' } }],
  ['Lo pinta un proveedor en una plataforma que no existe', (c) => { c.schemaVersion = '1.6.0'; c.vendorRendered = { desktop: 'Prueba.' } }],
  ['Lo pinta un proveedor vacío', (c) => { c.schemaVersion = '1.6.0'; c.vendorRendered = {} }],
  ['Lo pintan a la vez el sistema y un proveedor', (c) => { c.schemaVersion = '1.6.0'; c.systemRendered = { ios: 'Control segmentado.' }; c.vendorRendered = { ios: 'Prueba: el widget del proveedor.' } }],
  // Un hijo que no se usa suelto (13/11/2026, el Radio): partOf es el id de otro componente
  ['partOf mal escrito', (c) => { c.partOf = 'Radio Group' }],
  ['partOf que no es un texto', (c) => { c.partOf = ['radio-group'] }],
  // Una plataforma que no aplica (norma 1.1.0, 15/11/2026)
  ['No aplica sin motivo', (c) => { c.schemaVersion = '1.1.0'; c.platforms.ios = 'not-applicable' }],
  ['Motivo sin no aplica', (c) => { c.schemaVersion = '1.1.0'; c.notApplicable = { ios: 'Prueba.' } }],
  ['Motivo vacío', (c) => { c.schemaVersion = '1.1.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: '' } }],
  ['No aplica con la norma 1.0.0', (c) => { c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba.' } }],
  ['Motivo para una plataforma que no existe', (c) => { c.schemaVersion = '1.1.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba.', desktop: 'Prueba.' } }],
  ['No aplica en ninguna plataforma', (c) => { c.schemaVersion = '1.1.0'; c.platforms = { web: 'not-applicable', android: 'not-applicable', ios: 'not-applicable' }; c.notApplicable = { web: 'a', android: 'b', ios: 'c' } }],
]
const soloSite = [
  ['El valor por defecto no está entre los valores', (c) => { c.config.push(prop({ name: 'otra', type: 'enum', values: ['sm', 'md'], default: 'lg' })) }],
  ['Un nombre repetido dentro de una parte', (c) => { c.data.push(prop({ name: 'otra' }), prop({ name: 'otra' })) }],
  ['value repetido en state', (c) => { c.state.push(prop({ name: 'value' })) }],
  ['part que no está en anatomy', (c) => { c.data[0].part = 'texto' }],
  ['Interacción en una parte que no es interactive', (c) => { c.interactions.etiqueta = ['hover'] }],
  ['overrides hacia un evento que no existe', (c) => { c.state[0].overrides = ['events.onClick'] }],
  ['Constraint hacia una propiedad que no existe', (c) => { conRestriccion(c); c.constraints[0].require = { present: 'data.icono' } }],
  ['Binding con un evento de cambio que no existe', (c) => { c.bindings.push({ name: 'value', type: 'string', changeEvent: 'onCambio', description: 'Prueba.' }) }],
  ['validation en algo que no es un campo', (c) => { c.validation = { checks: ['required'], showOn: 'blur', sets: 'state.disabled', message: 'data.label' } }],
  ['partOf hacia un componente que no existe', (c) => { c.partOf = 'grupo-radio' }],
  ['partOf hacia un componente que ya es hijo', (c) => { c.partOf = 'radio' }],
]
const romper = (cambiar) => { const c = JSON.parse(base[C].texto); cambiar(c); return c }
const conContrato = (c) => ({ ...base, [C]: { ...base[C], texto: JSON.stringify(c, null, 2) } })
let malos = []
for (const [n, cambiar] of casos) {
  const c = romper(cambiar), rechazaEsquema = !validar(c), rechazaSite = errsSite(conContrato(c)) > limpio
  if (!rechazaEsquema || !rechazaSite) malos.push(`${n}: ${rechazaEsquema ? '' : 'el esquema lo acepta '}${rechazaSite ? '' : 'el site lo acepta'}`.trim())
}
console.log(`${malos.length ? '✗' : '✓'} Paridad: ${casos.length - malos.length} de ${casos.length} casos rechazados por el esquema y por el site`)
malos.forEach((m) => console.log('    ' + m)); fallos += malos.length
// Y lo bueno lo aceptan los dos: un contrato con una plataforma que no aplica, bien escrito (sin su documento de plataforma)
{
  const c = romper((c) => { c.schemaVersion = '1.1.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba: no existe en iOS.' } })
  const sinIos = { ...conContrato(c) }; delete sinIos['componentes/button/button.ios.md']
  const aceptaEsquema = validar(c), errs = ctx.Nucleo.cargar(sinIos).avisos.filter((a) => a.gravedad === 'error' && /componentes\/button\//.test(a.archivo)).length
  const bien = aceptaEsquema && errs === limpio
  console.log(`${bien ? '✓' : '✗'} Una plataforma que no aplica, bien escrita, la aceptan el esquema${aceptaEsquema ? '' : ' (NO)'} y el site${errs === limpio ? '' : ' (NO: ' + errs + ' errores)'}`)
  if (!bien) fallos++
}
// CDS-T23 (17/11/2026): «1.1.0 o posterior» y «1.2.0 o posterior», sin listas. Con la norma más nueva, una plataforma que no aplica y una
// list en config las aceptan los dos. Con listas fijas que no la incluyeran, este caso cae
{
  const c = romper((c) => { c.schemaVersion = '1.3.0'; c.platforms.ios = 'not-applicable'; c.notApplicable = { ios: 'Prueba: no existe en iOS.' }; c.config.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) })
  const sinIos = { ...conContrato(c) }; delete sinIos['componentes/button/button.ios.md']
  const aceptaEsquema = validar(c), errs = ctx.Nucleo.cargar(sinIos).avisos.filter((a) => a.gravedad === 'error' && /componentes\/button\//.test(a.archivo)).length
  const bien = aceptaEsquema && errs === limpio
  console.log(`${bien ? '✓' : '✗'} La norma 1.3.0 admite lo de la 1.1.0 y la 1.2.0: lo aceptan el esquema${aceptaEsquema ? '' : ' (NO)'} y el site${errs === limpio ? '' : ' (NO: ' + errs + ' errores)'}`)
  if (!bien) fallos++
}
// CDS-T55 (23/11/2026): una list de números, bien escrita con la norma 1.5.0, la aceptan los dos. Es el control positivo de los cinco
// casos de las listas de números: sin él, su rechazo podría venir de otra cosa
{
  const c = romper((c) => { c.schemaVersion = '1.5.0'; c.config.push({ name: 'plazos', type: 'list', items: 'number', default: [6, 12, 18, 24, 36, 48], description: 'Prueba.' }) })
  const aceptaEsquema = validar(c), errs = errsSite(conContrato(c))
  const bien = aceptaEsquema && errs === limpio
  console.log(`${bien ? '✓' : '✗'} Una list de números, bien escrita con la norma 1.5.0, la aceptan el esquema${aceptaEsquema ? '' : ' (NO)'} y el site${errs === limpio ? '' : ' (NO: ' + errs + ' errores)'}`)
  if (!bien) fallos++
}
// CDS-T72 (23/11/2026): lo que pinta el sistema, bien escrito con la norma 1.4.0, lo aceptan los dos. Es el control positivo de los
// cinco casos de «Lo pinta el sistema»: sin él, su rechazo podría venir de otra cosa
{
  const c = romper((c) => { c.schemaVersion = '1.4.0'; c.systemRendered = { ios: 'Prueba: el control segmentado del sistema.' } })
  const aceptaEsquema = validar(c), errs = errsSite(conContrato(c))
  const bien = aceptaEsquema && errs === limpio
  console.log(`${bien ? '✓' : '✗'} Lo que pinta el sistema, bien escrito, lo aceptan el esquema${aceptaEsquema ? '' : ' (NO)'} y el site${errs === limpio ? '' : ' (NO: ' + errs + ' errores)'}`)
  if (!bien) fallos++
}
// CDS-T118 (09/12/2026): lo que pinta un proveedor, bien escrito con la norma 1.6.0, lo aceptan los dos. Es el control positivo de los
// seis casos de «Lo pinta un proveedor»: sin él, su rechazo podría venir de otra cosa
{
  const c = romper((c) => { c.schemaVersion = '1.6.0'; c.vendorRendered = { ios: 'Prueba: el widget del proveedor, con su SDK.' } })
  const aceptaEsquema = validar(c), errs = errsSite(conContrato(c))
  const bien = aceptaEsquema && errs === limpio
  console.log(`${bien ? '✓' : '✗'} Lo que pinta un proveedor, bien escrito, lo aceptan el esquema${aceptaEsquema ? '' : ' (NO)'} y el site${errs === limpio ? '' : ' (NO: ' + errs + ' errores)'}`)
  if (!bien) fallos++
}
malos = []
for (const [n, cambiar] of soloSite) {
  const c = romper(cambiar)
  if (!(errsSite(conContrato(c)) > limpio)) malos.push(`${n}: el site lo acepta`)
}
console.log(`${malos.length ? '✗' : '✓'} Reglas que el esquema no expresa: ${soloSite.length - malos.length} de ${soloSite.length} rechazadas por el site`)
malos.forEach((m) => console.log('    ' + m)); fallos += malos.length
// Control positivo: una list bien formada la aceptan los dos. Sin él, un rechazo de los casos de arriba podría venir de otra cosa
const bien = romper((c) => { c.bindings.push({ name: 'seleccion', type: 'list', items: 'string', default: [], changeEvent: 'onPress', description: 'Prueba.' }) })
const aceptaEsquema = validar(bien), aceptaSite = errsSite(conContrato(bien)) === limpio
console.log(`${aceptaEsquema && aceptaSite ? '✓' : '✗'} Una list bien formada: la acepta${aceptaEsquema ? '' : ' (el esquema no)'}${aceptaSite ? '' : ' (el site no)'}`)
if (!aceptaEsquema || !aceptaSite) fallos++
// Control positivo de la norma 1.2.0 (15/11/2026): una list en config con la 1.2.0 la aceptan los dos, y un contrato de la 1.0.0 sin
// listas sigue valiendo. Sin él, los rechazos de arriba podrían venir de que la 1.2.0 no se admite
const conf = romper((c) => { c.schemaVersion = '1.2.0'; c.config.push({ name: 'fechas', type: 'list', items: 'string', default: [], description: 'Prueba.' }) })
const confEsquema = validar(conf), confSite = errsSite(conContrato(conf)) === limpio
console.log(`${confEsquema && confSite ? '✓' : '✗'} Una list en config con la norma 1.2.0: la acepta${confEsquema ? '' : ' (el esquema no)'}${confSite ? '' : ' (el site no)'}`)
if (!confEsquema || !confSite) fallos++
const vieja = romper((c) => { c.schemaVersion = '1.0.0' }), viejaEsquema = validar(vieja), viejaSite = errsSite(conContrato(vieja)) === limpio
console.log(`${viejaEsquema && viejaSite ? '✓' : '✗'} Un contrato de la norma 1.0.0 sin listas en config: sigue valiendo${viejaEsquema ? '' : ' (el esquema no)'}${viejaSite ? '' : ' (el site no)'}`)
if (!viejaEsquema || !viejaSite) fallos++
// Control positivo del hijo: un partOf hacia un padre que existe lo aceptan los dos (los errores de la guía son de otro fichero)
const hijo = romper((c) => { c.partOf = 'radio-group' })
const hijoEsquema = validar(hijo), hijoSite = errsSite(conContrato(hijo)) === limpio
console.log(`${hijoEsquema && hijoSite ? '✓' : '✗'} Un partOf bien formado: lo acepta${hijoEsquema ? '' : ' (el esquema no)'}${hijoSite ? '' : ' (el site no)'}`)
if (!hijoEsquema || !hijoSite) fallos++
process.exit(fallos ? 1 : 0)
