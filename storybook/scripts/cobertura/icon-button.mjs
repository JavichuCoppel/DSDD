// Comprobaciones en Chrome del componente vivo «icon-button» (CDS-T116 F5; fichero propio desde la tanda T0). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES, porBooleano, porBinding, tecla }) {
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
  // El tooltip (`tooltip`, solo de web) ES el DsTooltip (regla 31, tanda T4). Se monta al abrirse, y zag solo lo abre con el foco de
  // teclado (una tecla de verdad, no un focus() por script): se llega con Tab desde la página. Abierto, es la capa del DsTooltip con el
  // nombre del botón y su pico; Escape lo cierra sin mover el foco (WCAG 1.4.13); con tooltip=false no hay capa
  const TIP = `function(v){ var t = v.querySelector('[data-dsdd-tooltip]'), b = v.querySelector('button'); return { hay: !!t, texto: t ? t.textContent : null, pico: !!(t && t.querySelector('[data-dsdd-tooltip-pico]')), abierto: !!t && t.getAttribute('data-state') === 'open', foco: document.activeElement === b } }`
  const conTab = async (args) => { await medir(h, args, '', leer); await tras('function(){ if (document.activeElement) document.activeElement.blur() }', 'function(){ return true }'); await tecla('Tab', 'Tab', ''); return tras('function(){}', TIP) }
  const tip = await conTab({})
  comprobar('IconButton: llegar con el teclado abre su tooltip', !!tip && tip.foco && tip.abierto, tip && JSON.stringify(tip))
  comprobar('IconButton: su tooltip es el DsTooltip, con el nombre del botón y su pico', !!tip && tip.hay && tip.texto === 'Cerrar' && tip.pico, tip && JSON.stringify(tip))
  await tecla('Escape', 'Escape', '')
  const tipEsc = await tras('function(){}', TIP)
  comprobar('IconButton (WCAG 1.4.13): Escape cierra su tooltip sin mover el foco', !!tipEsc && !tipEsc.abierto && tipEsc.foco, tipEsc && JSON.stringify(tipEsc))
  const sinTip = await conTab({ tooltip: false })
  comprobar('IconButton tooltip=false: con el foco de teclado, sin tooltip', !!sinTip && sinTip.foco && !sinTip.hay, sinTip && JSON.stringify(sinTip))
  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('icon-button', h, de(c, 'config', 'toggleable'), {})
  // Genérico (tanda T2): el binding en modo controlado
  await porBinding('icon-button', h, de(c, 'bindings', 'selected'), true, { args: { toggleable: true } })
  cubre('icon-button', 'config.variant', 'config.size', 'config.toggleable', 'state.loading', 'state.disabled', 'events.onPress', 'events.onSelectedChange')
}
