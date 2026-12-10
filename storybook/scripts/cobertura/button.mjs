// Comprobaciones en Chrome del componente vivo «button» (CDS-T116 F5; fichero propio desde la tanda T0). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESCRIBIR, ESTILO, CONMUTABLES }) {
  const c = contrato('button'), h = 'componentes-acciones-button-web--principal', variant = de(c, 'config', 'variant'), size = de(c, 'config', 'size')
  const leer = `function(v){ var b = v.querySelector('button'); return Object.assign((${ESTILO})(b), { disabled: b.disabled, busy: b.getAttribute('aria-busy'), cargando: b.hasAttribute('data-loading') }) }`
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const g = variant.tokenGroups[v], r = await medir(h, { variant: v }, tema, leer), t = tema || 'claro'
    comprobar(`Button ${v} [${t}] fondo`, r && igualColor(r.bg, token(`${g}.bg.default`, tema)), r && `${r.bg} ≠ ${token(`${g}.bg.default`, tema)}`)
    comprobar(`Button ${v} [${t}] texto`, r && igualColor(r.color, token(`${g}.text.default`, tema)), r && `${r.color} ≠ ${token(`${g}.text.default`, tema)}`)
    comprobar(`Button ${v} [${t}] borde`, r && igualColor(r.borde, token(`${g}.border.default`, tema)), r && `${r.borde} ≠ ${token(`${g}.border.default`, tema)}`)
  }
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', leer), p = `button.size.${s}`
    comprobar(`Button ${s} alto mínimo`, r && r.minAlto === px(token(`${p}.height`)), r && `${r.minAlto} ≠ ${token(`${p}.height`)}`)
    comprobar(`Button ${s} relleno`, r && r.relleno === px(token(`${p}.padding-horizontal`)), r && r.relleno)
    comprobar(`Button ${s} letra`, r && r.letra === px(token(`${p}.font-size`)), r && r.letra)
  }
  const g = variant.tokenGroups[variant.default]
  const cargando = await medir(h, { loading: true }, '', leer)
  comprobar('Button loading: aria-busy, deshabilitado y data-loading', cargando && cargando.busy === 'true' && cargando.disabled && cargando.cargando)
  comprobar('Button loading: colores de reposo', cargando && igualColor(cargando.bg, token(`${g}.bg.default`)), cargando && cargando.bg)
  const apagado = await medir(h, { disabled: true }, '', leer)
  comprobar('Button disabled: deshabilitado y sus colores', apagado && apagado.disabled && igualColor(apagado.bg, token(`${g}.bg.disabled`)), apagado && apagado.bg)
  await medir(h, {}, '', leer)
  const pulsado = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  cubre('button', 'config.variant', 'config.size', 'state.loading', 'state.disabled', 'events.onPress')
  comprobar('Button: events.onPress al pulsar', pulsado === 'onPress', pulsado)
  await medir(h, { disabled: true }, '', leer)
  const sinEvento = await tras(`function(v){ v.querySelector('button').click() }`, EVENTOS)
  comprobar('Button disabled: no emite onPress', sinEvento === '', sinEvento)
  await medir(h, { hint: 'pista-de-prueba' }, '', leer)
  const pista = await tras('function(){}', PISTA)
  comprobar('Button: accessibility.hint por aria-describedby', pista === 'pista-de-prueba', pista)
}
