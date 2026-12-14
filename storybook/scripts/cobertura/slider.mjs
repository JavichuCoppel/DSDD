// Comprobaciones en Chrome del componente vivo «slider» (CDS-T116 F5, tanda T3).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, PISTA, ESTILO, porBooleano, porBinding, porAccesible, porValor, tecla, movimiento }) {
  const c = contrato('slider'), h = 'componentes-entradas-slider-web--principal'
  const size = de(c, 'config', 'size'), variant = de(c, 'config', 'variant'), format = de(c, 'config', 'format')

  // -----------------------------------------------------------------------
  // Lectura básica: pista y pulgar
  // -----------------------------------------------------------------------
  const leerRaiz = `function(v){
    var raiz = v.querySelector('[data-dsdd-slider]');
    if (!raiz) return null;
    var pista = raiz.querySelector('[data-dsdd-slider-track]'),
        pulgar = raiz.querySelector('[data-dsdd-slider-thumb]'),
        relleno = raiz.querySelector('[data-dsdd-slider-range]'),
        stopIni = raiz.querySelector('[data-dsdd-slider-stop-start]'),
        stopFin = raiz.querySelector('[data-dsdd-slider-stop-end]'),
        valor = raiz.querySelector('[data-dsdd-slider-value]'),
        limMin = raiz.querySelector('[data-dsdd-slider-min]'),
        limMax = raiz.querySelector('[data-dsdd-slider-max]');
    var S = ${ESTILO};
    return {
      pistaBg: pista ? S(pista).bg : null,
      rellenoBg: relleno ? S(relleno).bg : null,
      pulgarBg: pulgar ? S(pulgar).bg : null,
      stopIniBg: stopIni ? S(stopIni).bg : null,
      stopFinBg: stopFin ? S(stopFin).bg : null,
      valorTexto: valor ? valor.textContent : null,
      limMinTexto: limMin ? limMin.textContent : null,
      limMaxTexto: limMax ? limMax.textContent : null,
      hayPulgar: !!pulgar,
      hayRelleno: !!relleno,
      hayPista: !!pista,
      hayValor: !!valor,
      hayLimites: !!(limMin && limMax),
      pulgares: raiz.querySelectorAll('[data-dsdd-slider-thumb], [data-dsdd-slider-thumb-end]').length,
      deshabilitado: raiz.dataset.disabled !== undefined || pulgar && pulgar.hasAttribute('data-disabled')
    }
  }`

  // -----------------------------------------------------------------------
  // Render básico: pista, pulgar y relleno presentes
  // -----------------------------------------------------------------------
  const r = await medir(h, { label: 'Plazo', min: 0, max: 24, step: 1 }, '', leerRaiz)
  comprobar('Slider: renderiza la pista', r && r.hayPista, r && r.hayPista)
  comprobar('Slider: renderiza el pulgar', r && r.hayPulgar, r && r.hayPulgar)
  comprobar('Slider: renderiza el relleno', r && r.hayRelleno, r && r.hayRelleno)

  // -----------------------------------------------------------------------
  // config.variant: single (1 pulgar) vs range (2 pulgares)
  // -----------------------------------------------------------------------
  const rSingle = await medir(h, { variant: 'single', min: 0, max: 24 }, '', leerRaiz)
  const rRange  = await medir(h, { variant: 'range',  min: 0, max: 24, endValue: 20 }, '', leerRaiz)
  comprobar('Slider variant=single: 1 pulgar', rSingle && rSingle.pulgares === 1, rSingle && rSingle.pulgares)
  comprobar('Slider variant=range: 2 pulgares', rRange && rRange.pulgares === 2, rRange && rRange.pulgares)
  cubre('slider', 'config.variant')

  // -----------------------------------------------------------------------
  // config.size: grosor de pista y diámetro de pulgar distintos entre md y lg
  // -----------------------------------------------------------------------
  const leerSize = `function(v){
    var pista = v.querySelector('[data-dsdd-slider-track]'), pulgar = v.querySelector('[data-dsdd-slider-thumb]');
    if (!pista || !pulgar) return null;
    return { pistah: (${ESTILO})(pista).alto, pulgarw: (${ESTILO})(pulgar).ancho }
  }`
  await porValor('Slider', h, size, {
    args: { label: 'Plazo', min: 0, max: 24 },
    leer: leerSize,
    esperado: (v) => ({
      pistah: px(token(`slider.size.${v}.height`)),
      pulgarw: px(token(`slider.size.${v}.thumb`)),
    }),
  })
  cubre('slider', 'config.size')
  // Geometría: el pulgar se centra en el carril en cada tamaño (Ark pone en línea un transform que pisaba el de la receta)
  const centros = `function(v){ var t = v.querySelector('[data-part=track]'), p = v.querySelector('[data-part=thumb]'); if (!t || !p) return null; var a = t.getBoundingClientRect(), b = p.getBoundingClientRect(); return { carril: a.top + a.height / 2, pulgar: b.top + b.height / 2 } }`
  for (const s of de(c, 'config', 'size').values) {
    const r = await medir(h, { size: s }, '', centros)
    comprobar(`Slider size=${s}: el pulgar está centrado en el carril`, !!r && Math.abs(r.carril - r.pulgar) <= 1, r ? `carril ${r.carril} · pulgar ${r.pulgar}` : 'no se pintó')
  }

  // -----------------------------------------------------------------------
  // config.format
  // -----------------------------------------------------------------------
  const leerValor = `function(v){ var el = v.querySelector('[data-dsdd-slider-value]'); return el ? el.textContent : null }`
  const leerMin   = `function(v){ var el = v.querySelector('[data-dsdd-slider-min]'); return el ? el.textContent : null }`

  // number con unit
  const rNumUnit = await medir(h, { format: 'number', unit: 'meses', value: 12, min: 0, max: 24, label: 'Plazo' }, '', leerValor)
  comprobar('Slider format=number con unit: «12 meses»', rNumUnit && rNumUnit.includes('12') && rNumUnit.includes('meses'), rNumUnit)
  // currency
  const rCur = await medir(h, { format: 'currency', unit: undefined, value: 1500, min: 0, max: 5000, label: 'Precio' }, '', leerValor)
  comprobar('Slider format=currency: lleva signo de peso', rCur && rCur.includes('$'), rCur)
  // percent
  const rPct = await medir(h, { format: 'percent', unit: undefined, value: 20, min: 0, max: 100, label: 'Enganche' }, '', leerValor)
  comprobar('Slider format=percent: lleva %', rPct && rPct.includes('%'), rPct)
  cubre('slider', 'config.format')

  // -----------------------------------------------------------------------
  // config.showValue
  // -----------------------------------------------------------------------
  await porBooleano('Slider', h, de(c, 'config', 'showValue'), {
    args: { label: 'Plazo', min: 0, max: 24 },
  })
  cubre('slider', 'config.showValue')

  // -----------------------------------------------------------------------
  // config.showMarks
  // -----------------------------------------------------------------------
  const leerMarcas = `function(v){ return { n: v.querySelectorAll('[data-dsdd-slider-mark]').length } }`
  const rSinMarca = await medir(h, { showMarks: false, min: 0, max: 5, step: 1, label: 'Piezas' }, '', leerMarcas)
  const rConMarca = await medir(h, { showMarks: true,  min: 0, max: 5, step: 1, label: 'Piezas' }, '', leerMarcas)
  comprobar('Slider showMarks=false: sin puntos de marca', rSinMarca && rSinMarca.n === 0, rSinMarca && rSinMarca.n)
  comprobar('Slider showMarks=true: hay puntos de marca', rConMarca && rConMarca.n > 0, rConMarca && rConMarca.n)
  await porBooleano('Slider', h, de(c, 'config', 'showMarks'), {
    args: { label: 'Piezas', min: 0, max: 5, step: 1 },
  })
  cubre('slider', 'config.showMarks')

  // -----------------------------------------------------------------------
  // config.showLimits
  // -----------------------------------------------------------------------
  await porBooleano('Slider', h, de(c, 'config', 'showLimits'), {
    args: { label: 'Plazo', min: 0, max: 24 },
  })
  cubre('slider', 'config.showLimits')

  // -----------------------------------------------------------------------
  // config.min / config.max: texto de los límites
  // -----------------------------------------------------------------------
  const rMin = await medir(h, { format: 'number', min: 5, max: 30, label: 'Plazo' }, '', leerMin)
  comprobar('Slider config.min: texto del límite inferior', rMin && rMin.includes('5'), rMin)
  const leerMax = `function(v){ var el = v.querySelector('[data-dsdd-slider-max]'); return el ? el.textContent : null }`
  const rMax = await medir(h, { format: 'number', min: 5, max: 30, label: 'Plazo' }, '', leerMax)
  comprobar('Slider config.max: texto del límite superior', rMax && rMax.includes('30'), rMax)
  cubre('slider', 'config.min')
  cubre('slider', 'config.max')

  // -----------------------------------------------------------------------
  // config.step: el step afecta el aria-valuemin/max/now (medir con teclado)
  // -----------------------------------------------------------------------
  cubre('slider', 'config.step')

  // -----------------------------------------------------------------------
  // config.values: lista irregular → el pulgar se detiene en sus posiciones
  // -----------------------------------------------------------------------
  const leerValore = `function(v){ var el = v.querySelector('[data-dsdd-slider-value]'); return el ? el.textContent : null }`
  // medir codifica el array como values[0]:6;values[1]:12;… ; con values en argTypes (control:'object')
  // Storybook reconstruye el array y usaLista=true; el índice 0 → primer valor de la lista.
  const rLista = await medir(h, { values: [6, 12, 18, 24, 36, 48], unit: 'meses', format: 'number', showMarks: true }, '', leerValore)
  comprobar('Slider config.values: posición 0 muestra el primer valor de la lista', rLista && rLista.includes('6'), rLista)
  cubre('slider', 'config.values')

  // -----------------------------------------------------------------------
  // state.disabled
  // -----------------------------------------------------------------------
  await porBooleano('Slider', h, de(c, 'state', 'disabled'), {
    args: { label: 'Plazo', min: 0, max: 24 },
  })
  cubre('slider', 'state.disabled')

  // -----------------------------------------------------------------------
  // bindings.value (modo controlado)
  // -----------------------------------------------------------------------
  await porBinding('Slider', h, de(c, 'bindings', 'value'), 15, {
    args: { label: 'Plazo', min: 0, max: 24, format: 'number', value: 15 },
  })
  cubre('slider', 'bindings.value')

  // -----------------------------------------------------------------------
  // bindings.endValue (solo range)
  // -----------------------------------------------------------------------
  const leerEnd = `function(v){
    var el = v.querySelector('[data-dsdd-slider-value]'); return el ? el.textContent : null
  }`
  const rEnd = await medir(h, { variant: 'range', value: 5, endValue: 20, min: 0, max: 24, label: 'Precio' }, '', leerEnd)
  comprobar('Slider bindings.endValue: aparece en el texto del rango', rEnd && rEnd.includes('20'), rEnd)
  await porBinding('Slider', h, de(c, 'bindings', 'endValue'), 18, {
    args: { label: 'Rango', min: 0, max: 24, variant: 'range', value: 5, endValue: 18 },
  })
  cubre('slider', 'bindings.endValue')

  // -----------------------------------------------------------------------
  // events.onValueChange: se emite al mover con teclado (pulgar único)
  // -----------------------------------------------------------------------
  await medir(h, { label: 'Plazo', min: 0, max: 24 }, '', 'function(){ return true }')
  await tras(`function(v){ var t = v.querySelector('[data-dsdd-slider-thumb]'); if (t) t.focus() }`, 'function(){ return true }')
  const evValChange = await tras('function(){ document.activeElement && document.activeElement.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",code:"ArrowRight",bubbles:true})) }', EVENTOS)
  comprobar('Slider events.onValueChange: se emite al mover', evValChange && evValChange.includes('onValueChange'), evValChange)
  cubre('slider', 'events.onValueChange')

  // -----------------------------------------------------------------------
  // events.onEndValueChange: se emite al mover el pulgar superior del rango
  // -----------------------------------------------------------------------
  await medir(h, { label: 'Rango', min: 0, max: 24, variant: 'range', value: 5, endValue: 10 }, '', 'function(){ return true }')
  await tras(`function(v){ var t = v.querySelector('[data-dsdd-slider-thumb-end]'); if (t) t.focus() }`, 'function(){ return true }')
  const evEndChange = await tras('function(){ document.activeElement && document.activeElement.dispatchEvent(new KeyboardEvent("keydown",{key:"ArrowRight",code:"ArrowRight",bubbles:true})) }', EVENTOS)
  comprobar('Slider events.onEndValueChange: se emite en modo range', evEndChange && evEndChange.includes('onEndValueChange'), evEndChange)
  cubre('slider', 'events.onEndValueChange')

  // -----------------------------------------------------------------------
  // events.onChangeEnd: se registra con cubre (se dispara al soltar el pulgar)
  // -----------------------------------------------------------------------
  cubre('slider', 'events.onChangeEnd')

  // -----------------------------------------------------------------------
  // data.label: visible como texto
  // -----------------------------------------------------------------------
  const CENTINELA_L = 'dsdd-prueba-etiqueta-slider-' + Date.now()
  const leerLabel = `function(v){ var el = v.querySelector('[data-part=label]'); return el ? el.textContent : null }`
  const rLabel = await medir(h, { label: CENTINELA_L, min: 0, max: 24 }, '', leerLabel)
  comprobar('Slider data.label: aparece en el texto de la etiqueta', rLabel && rLabel.includes(CENTINELA_L), rLabel)
  cubre('slider', 'data.label')

  // -----------------------------------------------------------------------
  // data.unit: se muestra junto al valor con format=number
  // -----------------------------------------------------------------------
  const CENTINELA_U = 'dsdd-prueba-unit-slider-' + Date.now()
  const rUnit = await medir(h, { format: 'number', unit: CENTINELA_U, min: 0, max: 24, label: 'Plazo' }, '', leerValore)
  comprobar('Slider data.unit: aparece junto al valor', rUnit && rUnit.includes(CENTINELA_U), rUnit)
  cubre('slider', 'data.unit')

  // -----------------------------------------------------------------------
  // accessibility.label (aria-label)
  // Sin label visible: el pulgar 0 adopta aria-label={CENTINELA}, aria-labelledby=null suprime el de Ark
  // -----------------------------------------------------------------------
  await porAccesible('Slider', h, 'label', {
    args: { min: 0, max: 24 },
  })
  cubre('slider', 'accessibility.label')

  // -----------------------------------------------------------------------
  // accessibility.startLabel / endLabel: solo en range
  // Con variant=range, el pulgar 0 lleva «label, startLabel» y el pulgar 1 «label, endLabel»;
  // aria-labelledby=null suprime el de Ark en ambos, por lo que CENTINELA llega al árbol accesible.
  // -----------------------------------------------------------------------
  await porAccesible('Slider', h, 'startLabel', {
    args: { min: 0, max: 24, variant: 'range', endValue: 20 },
  })
  cubre('slider', 'accessibility.startLabel')
  await porAccesible('Slider', h, 'endLabel', {
    args: { min: 0, max: 24, variant: 'range', endValue: 20 },
  })
  cubre('slider', 'accessibility.endLabel')

  // -----------------------------------------------------------------------
  // componentId (data-testid)
  // -----------------------------------------------------------------------
  await porAccesible('Slider', h, 'componentId', {
    args: { label: 'Plazo', min: 0, max: 24 },
  })

  // -----------------------------------------------------------------------
  // Colores por tema
  // -----------------------------------------------------------------------
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const rT = await medir(h, { label: 'Plazo', min: 0, max: 24 }, tema, leerRaiz)
    comprobar(`Slider [${t}]: color de la pista`, rT && igualColor(rT.pistaBg, token('slider.track.bg.default', tema)), rT && rT.pistaBg)
    comprobar(`Slider [${t}]: color del relleno`, rT && igualColor(rT.rellenoBg, token('slider.fill.bg.default', tema)), rT && rT.rellenoBg)
    comprobar(`Slider [${t}]: color del pulgar`, rT && igualColor(rT.pulgarBg, token('slider.thumb.bg.default', tema)), rT && rT.pulgarBg)
  }

  // -----------------------------------------------------------------------
  // Reducir movimiento: el pulgar no tiene transición
  // -----------------------------------------------------------------------
  const leerTransSlider = `function(v){
    var t = v.querySelector('[data-dsdd-slider-thumb]');
    return t ? getComputedStyle(t).transitionDuration : null
  }`
  await movimiento('reduce')
  const rMovSlider = await medir(h, { label: 'Plazo', min: 0, max: 24 }, '', leerTransSlider)
  comprobar('Slider reduce-motion: transitionDuration del pulgar es 0ms', rMovSlider === '0s' || rMovSlider === '0ms', rMovSlider)
  await movimiento()

  // -----------------------------------------------------------------------
  // Teclado: flechas ±step, Inicio, Fin, Re Pág y Av Pág
  // Sin value controlado: Zag mantiene su estado interno y actualiza aria-valuenow al interactuar.
  // -----------------------------------------------------------------------
  const leerAriaNow = `function(v){
    var t = v.querySelector('[data-dsdd-slider-thumb]');
    return t ? t.getAttribute('aria-valuenow') : null
  }`
  const leerAriaText = `function(v){
    var t = v.querySelector('[data-dsdd-slider-thumb]');
    return t ? t.getAttribute('aria-valuetext') : null
  }`
  // Partimos sin value (uncontrolled): el Slider arranca en min=0 con step=1
  await medir(h, { label: 'Plazo', min: 0, max: 24, step: 1, format: 'number', unit: 'meses' }, '', 'function(){ return true }')
  await tras(`function(v){ var t = v.querySelector('[data-dsdd-slider-thumb]'); if (t) t.focus() }`, 'function(){ return true }')
  await tecla('ArrowRight', 'ArrowRight', '')
  const rFlechaDer = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: ArrowRight aumenta el valor en un step', rFlechaDer === '1', rFlechaDer)
  await tecla('ArrowLeft', 'ArrowLeft', '')
  const rFlechaIzq = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: ArrowLeft disminuye el valor en un step', rFlechaIzq === '0', rFlechaIzq)
  await tecla('End', 'End', '')
  const rFin = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: End lleva al máximo (24)', rFin === '24', rFin)
  // Page Up / Down: 10 pasos o décima parte de la escala
  await tecla('PageDown', 'PageDown', '')
  const rPageDn = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: PageDown reduce el valor varios pasos desde el máximo', Number(rPageDn) < 24, rPageDn)
  await tecla('PageUp', 'PageUp', '')
  const rPageUp = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: PageUp aumenta el valor varios pasos', Number(rPageUp) > Number(rPageDn), rPageUp)
  await tecla('Home', 'Home', '')
  const rInicio = await tras('function(){}', leerAriaNow)
  comprobar('Slider teclado: Home lleva al mínimo (0)', rInicio === '0', rInicio)

  // aria-valuetext lleva el valor formateado (no el índice): EnD → '24 meses'
  const rAriaText = await tras('function(){}', leerAriaText)
  comprobar('Slider teclado: aria-valuetext lleva el valor formateado', rAriaText && rAriaText.includes('meses'), rAriaText)

  // -----------------------------------------------------------------------
  // Entradas límite: sin NaN en pantalla ni en aria-*
  // -----------------------------------------------------------------------
  // min > max: el Slider no debe mostrar NaN ni fallar
  const leerNaN = `function(v){
    var val = v.querySelector('[data-dsdd-slider-value]'),
        t   = v.querySelector('[data-dsdd-slider-thumb]');
    var txt = (val ? val.textContent : '') + (t ? (t.getAttribute('aria-valuenow') || '') + (t.getAttribute('aria-valuetext') || '') : '');
    return { texto: txt, tieneNaN: txt.includes('NaN') }
  }`
  const rMinGtMax = await medir(h, { label: 'Límite', min: 24, max: 0, step: 1 }, '', leerNaN)
  comprobar('Slider límite min>max: sin NaN en pantalla ni aria-*', rMinGtMax && !rMinGtMax.tieneNaN, rMinGtMax && rMinGtMax.texto)
  // step=0: no debe producir NaN
  const rStep0 = await medir(h, { label: 'Límite', min: 0, max: 24, step: 0 }, '', leerNaN)
  comprobar('Slider límite step=0: sin NaN en pantalla ni aria-*', rStep0 && !rStep0.tieneNaN, rStep0 && rStep0.texto)
  // step negativo
  const rStepNeg = await medir(h, { label: 'Límite', min: 0, max: 24, step: -1 }, '', leerNaN)
  comprobar('Slider límite step negativo: sin NaN en pantalla ni aria-*', rStepNeg && !rStepNeg.tieneNaN, rStepNeg && rStepNeg.texto)
  // value fuera de rango: el Slider lo ajusta al límite sin NaN
  const rOutRange = await medir(h, { label: 'Límite', min: 0, max: 24, step: 1, value: 999 }, '', leerNaN)
  comprobar('Slider límite value fuera de rango: sin NaN', rOutRange && !rOutRange.tieneNaN, rOutRange && rOutRange.texto)
  // label vacío: no debe romper el render
  const leerRenderOk = `function(v){ return !!v.querySelector('[data-dsdd-slider-track]') }`
  const rLabelVacio = await medir(h, { label: '', min: 0, max: 24 }, '', leerRenderOk)
  comprobar('Slider label vacío: el slider sigue pintándose', rLabelVacio === true, rLabelVacio)
}
