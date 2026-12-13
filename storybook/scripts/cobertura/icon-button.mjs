// Comprobaciones en Chrome del componente vivo «icon-button» (CDS-T116 F5; fichero propio desde la tanda T0). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES, porBooleano, porBinding }) {
  const c = contrato('icon-button'), h = 'componentes-acciones-iconbutton-web--principal', variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const leer = `function(v){ var b = v.querySelector('button'); return Object.assign((${ESTILO})(b), { nombre: b.getAttribute('aria-label'), pulsado: b.getAttribute('aria-pressed'), disabled: b.disabled, busy: b.getAttribute('aria-busy') }) }`
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const g = variant.tokenGroups[v], r = await medir(h, { variant: v }, tema, leer), t = tema || 'claro'
    comprobar(`IconButton ${v} [${t}] fondo`, r && igualColor(r.bg, token(`${g}.bg.default`, tema)), r && `${r.bg} ≠ ${token(`${g}.bg.default`, tema)}`)
    comprobar(`IconButton ${v} [${t}] icono`, r && igualColor(r.color, token(`${g}.icon.default`, tema)), r && `${r.color} ≠ ${token(`${g}.icon.default`, tema)}`)
  }
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), lado = px(token(`icon-button.size.${s}.height`))
    comprobar(`IconButton ${s} círculo`, r && r.alto === lado && r.ancho === lado, r && `${r.ancho}×${r.alto} ≠ ${lado}`)
  }
  const r = await medir(h, {}, '', leer)
  comprobar('IconButton: aria-label = data.label', r && r.nombre === 'Cerrar', r && String(r.nombre))
  // toggleable: solo en las variantes que el contrato permite; en las demás no hay aria-pressed
  comprobar('IconButton conmutables = «Solo en …» del contrato', de(c, 'config', 'toggleable').description.includes(`Solo en ${CONMUTABLES.join(' y ')}`), CONMUTABLES.join(', '))
  for (const v of variant.values) {
    const x = await medir(h, { variant: v, toggleable: true, selected: true }, '', leer), g = variant.tokenGroups[v]
    if (CONMUTABLES.includes(v)) comprobar(`IconButton ${v} activado: aria-pressed y sus colores`, x && x.pulsado === 'true' && igualColor(x.bg, token(`${g}.selected.bg.default`)), x && `${x.pulsado} ${x.bg}`)
    else comprobar(`IconButton ${v}: toggleable no hace nada`, x && x.pulsado === null, x && String(x.pulsado))
  }
  const cargando = await medir(h, { loading: true }, '', leer)
  comprobar('IconButton loading: aria-busy y deshabilitado', cargando && cargando.busy === 'true' && cargando.disabled)
  const apagado = await medir(h, { disabled: true, variant: 'primary' }, '', leer)
  const gp = variant.tokenGroups.primary
  comprobar('IconButton disabled: deshabilitado y sus colores', apagado && apagado.disabled && igualColor(apagado.bg, token(`${gp}.bg.disabled`)), apagado && `${apagado.disabled} ${apagado.bg}`)
  const sinEvento = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  comprobar('IconButton disabled: no emite onPress', sinEvento === '', sinEvento)
  await medir(h, { variant: CONMUTABLES[0], toggleable: true }, '', leer)
  const conmuta = await tras(`function(v){ v.querySelector('button').click() }`, `function(v){ return v.dataset.eventos + ' ' + v.querySelector('button').getAttribute('aria-pressed') }`)
  comprobar('IconButton toggleable: events.onPress y events.onSelectedChange(true) al pulsar, y aria-pressed pasa a true', conmuta === 'onPress,onSelectedChange:true true', conmuta)
  await medir(h, { hint: 'pista-de-prueba' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('IconButton: accessibility.hint por aria-describedby', pista === 'pista-de-prueba', pista)
  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('icon-button', h, de(c, 'config', 'toggleable'), {})
  // Genérico (tanda T2): el binding en modo controlado
  await porBinding('icon-button', h, de(c, 'bindings', 'selected'), true, { args: { toggleable: true } })
  cubre('icon-button', 'config.variant', 'config.size', 'config.toggleable', 'state.loading', 'state.disabled', 'events.onPress', 'events.onSelectedChange')
}
