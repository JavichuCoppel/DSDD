// Comprobaciones en Chrome del componente vivo «progress-bar» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, ESTILO, porValor, movimiento, porBooleano , porAccesible }) {
  const c = contrato('progress-bar'), h = 'componentes-estado-progressbar-web--principal'
  const size = de(c, 'config', 'size')

  // Función de lectura: fondo del contenedor, alto de la barra y atributos ARIA
  const leerBarra = `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'), bar = b && b.querySelector('[data-parte="track"]'); var s = bar ? getComputedStyle(bar) : null; return { alto: s ? s.height : null, role: b && b.getAttribute('role'), amin: b && b.getAttribute('aria-valuemin'), amax: b && b.getAttribute('aria-valuemax'), anow: b && b.getAttribute('aria-valuenow') } }`

  // config.size: cada tamaño tiene un alto de barra distinto
  await porValor('ProgressBar tamaño', h, size, { leer: leerBarra,
    esperado: (s) => ({ alto: px(token('progress-bar.size.' + s + '.height')) }) })

  // COLOR DEL RELLENO: el fill tiene el color del token fill.bg.default (mutante de valor: cambiar a track.bg.default falla aquí)
  const rFillBg = await medir(h, { value: 50 }, '', `function(v){ var f = v.querySelector('[data-parte="fill"]'); return f ? getComputedStyle(f).backgroundColor : null }`)
  comprobar('ProgressBar: fill background desde token fill.bg.default', rFillBg && igualColor(rFillBg, token('progress-bar.fill.bg.default')), rFillBg)

  // data.value y la barra de relleno
  // El relleno mide value / max del ancho de la barra en la que va (fill.offsetParent)
  const leerFill = `function(v){ var f = v.querySelector('[data-parte="fill"]'); return f ? Math.round(f.getBoundingClientRect().width / f.offsetParent.getBoundingClientRect().width * 100) : null }`
  const r50 = await medir(h, { value: 50, max: 100 }, '', leerFill)
  comprobar('ProgressBar: con value=50 y max=100, el relleno mide el 50 % de la barra', r50 === 50, r50)
  const r25 = await medir(h, { value: 1, max: 4 }, '', leerFill)
  comprobar('ProgressBar: con value=1 y max=4, el relleno mide el 25 % de la barra', r25 === 25, r25)
  // Entrada fuera de rango: con max=0 o un value que no es un número no se pinta «NaN%» ni se anuncia NaN
  const leerRaro = `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'); return b ? b.textContent + ' | ' + b.getAttribute('aria-valuenow') + ' | ' + b.getAttribute('aria-valuemax') : null }`
  for (const raro of [{ value: 5, max: 0 }, { value: 'abc' }]) {
    const r = await medir(h, raro, '', leerRaro)
    comprobar(`ProgressBar: con ${JSON.stringify(raro)} no aparece NaN`, r && !/NaN/.test(r), r)
  }
  // «Reducir movimiento»: el relleno de la determinada salta sin transición; sin él, la transición es la del token
  const leerTrans = `function(v){ var f = v.querySelector('[data-parte="fill"]'); return f ? getComputedStyle(f).transitionProperty : null }`
  const conMov = await medir(h, { value: 50 }, '', leerTrans)
  comprobar('ProgressBar: el relleno de la determinada anima su ancho', conMov === 'width', conMov)
  await movimiento('reduce')
  const sinMov = await medir(h, { value: 50 }, '', leerTrans)
  const ind = await medir(h, { indeterminate: true }, '', `function(v){ var f = v.querySelector('[data-parte="fill"]'); return f ? getComputedStyle(f).animationName : null }`)
  await movimiento()
  comprobar('ProgressBar: con «reducir movimiento», el relleno de la determinada salta sin transición', sinMov === 'none', sinMov)
  comprobar('ProgressBar: con «reducir movimiento», la indeterminada pulsa (dsddPulso) en vez de desplazarse', ind === 'dsddPulso', ind)

  // data.value = 0: no hay elemento fill
  const r0 = await medir(h, { value: 0, max: 100 }, '', `function(v){ return v.querySelector('[data-parte="fill"]') ? 'existe' : 'ausente' }`)
  comprobar('ProgressBar: sin fill cuando value=0', r0 === 'ausente', r0)

  // data.value = 100: no hay track-bg ni stop-indicator (barra llena).
  // La función retorna 'nada' (truthy) cuando no hay ninguno, o 'track'/'stop'/'trackstop' cuando sí.
  // Importante: medir() retorna solo cuando el resultado es truthy; '' sería falso y dispararía el timeout.
  const r100 = await medir(h, { value: 100, max: 100 }, '', `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'); if (!b) return null; var t = (b.querySelector('[data-parte="track-bg"]') ? 'track' : '') + (b.querySelector('[data-parte="stop-indicator"]') ? 'stop' : ''); return t || 'nada' }`)
  comprobar('ProgressBar: sin track-bg ni stop-indicator cuando value=100', r100 === 'nada', String(r100))

  // config.showValue: el texto del valor aparece/desaparece
  const leerVal = `function(v){ var el = v.querySelector('[data-dsdd-progress-bar] [style]'); var vspan = Array.from(v.querySelectorAll('[data-dsdd-progress-bar] span')).find(function(s){ return s.dataset.parte === undefined && s.id === '' && s.textContent.includes('%') }); return vspan ? vspan.textContent : 'ausente' }`
  const sinVal = await medir(h, { showValue: false }, '', `function(v){ return v.querySelectorAll('[data-dsdd-progress-bar] .dsdd-progress-bar__value').length > 0 ? 'visible' : 'ausente' }`)
  // Con showValue=true, el texto del valor está en el cab
  const conVal = await medir(h, { showValue: true, value: 60 }, '', `function(v){ var cab = v.querySelector('[data-dsdd-progress-bar]'); return cab ? cab.textContent.includes('%') : false }`)
  comprobar('ProgressBar: config.showValue=true muestra el porcentaje', conVal === true, String(conVal))

  // data.valueText: texto personalizado en lugar del porcentaje
  const rVT = await medir(h, { valueText: 'Paso 2 de 4', value: 2, max: 4, showValue: true }, '', `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'); return b ? b.textContent.includes('Paso 2 de 4') : false }`)
  comprobar('ProgressBar: data.valueText se muestra en lugar del porcentaje', rVT === true, String(rVT))

  // config.max: aria-valuemax refleja el máximo
  const rMax = await medir(h, { max: 4, value: 2 }, '', `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'); return b && b.getAttribute('aria-valuemax') }`)
  comprobar('ProgressBar: aria-valuemax = config.max', rMax === '4', rMax)

  // data.label: texto de etiqueta visible y aria-labelledby al elemento con ese texto
  const rLabel = await medir(h, { label: 'Enviando archivo' }, '', `function(v){ var b = v.querySelector('[data-dsdd-progress-bar]'); var lab = b && b.querySelector('span[id]'); var by = b && b.getAttribute('aria-labelledby'); return { texto: lab ? lab.textContent : null, by: by ? 'tiene' : 'no' } }`)
  comprobar('ProgressBar: data.label muestra etiqueta visible', rLabel && rLabel.texto === 'Enviando archivo', rLabel && rLabel.texto)
  comprobar('ProgressBar: data.label activa aria-labelledby', rLabel && rLabel.by === 'tiene', rLabel && rLabel.by)

  // accessibility.label (aria-label sin etiqueta visible): la historia 'Variantes' tiene label:'' en sus story-level args,
  // lo que sobreescribe el default del meta (URL args con valor vacío no lo hacen). Se pasa ariaLabel sin espacios.
  const hVar = 'componentes-estado-progressbar-web--variantes'
  const rA11y = await medir(hVar, { ariaLabel: 'Cargando' }, '', `function(v){ var b = v.querySelector('[role="progressbar"]'); if (!b) return null; return b.getAttribute('aria-label') || 'sin-aria-label' }`)
  comprobar('ProgressBar: accessibility.label se expone como aria-label', rA11y === 'Cargando', String(rA11y))

  // state.indeterminate: sin aria-valuenow/min/max, animación del fill
  const rIndet = await medir(h, { indeterminate: true, label: 'Cargando' }, '', leerBarra)
  comprobar('ProgressBar: state.indeterminate elimina aria-valuenow', rIndet && rIndet.anow === null, rIndet && String(rIndet.anow))
  comprobar('ProgressBar: state.indeterminate elimina aria-valuemin', rIndet && rIndet.amin === null, rIndet && String(rIndet.amin))
  const rIndetFill = await medir(h, { indeterminate: true, label: 'Cargando' }, '', `function(v){ var f = v.querySelector('[data-parte="fill"]'); return f ? 'existe' : 'ausente' }`)
  comprobar('ProgressBar: state.indeterminate muestra fill animado', rIndetFill === 'existe', rIndetFill)

  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('progress-bar', h, de(c, 'config', 'showValue'), { args: { value: 40 } })
  cubre('progress-bar', 'config.size', 'config.showValue', 'config.max', 'data.label', 'data.valueText', 'data.value', 'state.indeterminate', 'accessibility.label')
  // accessibility.label es el nombre cuando NO hay etiqueta visible (contrato): se prueba sin ella (tanda T3)
  await porAccesible('ProgressBar', h, 'label', { args: { label: '' } })
}
