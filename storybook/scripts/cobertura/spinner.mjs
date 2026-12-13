// Comprobaciones en Chrome del componente vivo «spinner» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, ESTILO, porValor, movimiento, porBooleano }) {
  const c = contrato('spinner'), h = 'componentes-estado-spinner-web--principal'
  const size = de(c, 'config', 'size'), appearance = de(c, 'config', 'appearance')

  // Función de lectura: dimensiones del indicador y texto de la etiqueta
  const leerCaja = `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), ind = b && b.querySelector('[aria-hidden=true]'); var s = ind ? getComputedStyle(ind) : null; return { ancho: s ? s.width : null, alto: s ? s.height : null, role: b && b.getAttribute('role'), label: b && b.getAttribute('aria-label') } }`

  // config.size: el indicador tiene el ancho y alto del token
  await porValor('Spinner tamaño', h, size, { leer: leerCaja,
    esperado: (s) => ({ ancho: px(token('spinner.size.' + s + '.box')), alto: px(token('spinner.size.' + s + '.box')) }) })

  // config.appearance default: el indicador tiene un icono SVG
  const rDef = await medir(h, { appearance: 'default' }, '', `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), ind = b && b.querySelector('[aria-hidden=true]'); return ind ? (ind.querySelector('svg') ? 'svg' : 'nada') : 'ausente' }`)
  comprobar('Spinner appearance=default: indicador contiene un SVG', rDef === 'svg', rDef)

  // config.appearance brand: el indicador tiene 4 puntos
  const rBrand = await medir(h, { appearance: 'brand' }, '', `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), ind = b && b.querySelector('[aria-hidden=true]'); return ind ? ind.querySelectorAll('[data-punto]').length : 0 }`)
  comprobar('Spinner appearance=brand: indicador tiene 4 puntos', rBrand === 4, String(rBrand))

  // config.appearance brand: color de los puntos desde el token (mutante de valor: cambiar a brand-navy.dot falla aquí)
  const rBrandColor = await medir(h, { appearance: 'brand' }, '', `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), ind = b && b.querySelector('[aria-hidden=true]'), punto = ind && ind.querySelector('[data-punto]'); return punto ? getComputedStyle(ind).color : null }`)
  comprobar('Spinner appearance=brand: color del token brand.dot', rBrandColor && igualColor(rBrandColor, token('spinner.brand.dot')), rBrandColor)

  // config.appearance brand-navy: 4 puntos con color distinto
  const rNavy = await medir(h, { appearance: 'brand-navy' }, '', `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), ind = b && b.querySelector('[aria-hidden=true]'); return ind ? ind.querySelectorAll('[data-punto]').length : 0 }`)
  comprobar('Spinner appearance=brand-navy: indicador tiene 4 puntos', rNavy === 4, String(rNavy))

  // config.labelHidden=true: el texto no debe ser visible (sr-only); el role sigue siendo status y aria-label tiene la etiqueta
  const leerLabel = `function(v){ var b = v.querySelector('[data-dsdd-spinner]'), lab = b && b.querySelector('[data-parte="label"]'); if (!lab) return 'ausente'; var s = getComputedStyle(lab); return s.position === 'absolute' && s.width === '1px' ? 'oculto' : 'visible' }`
  const rHidden = await medir(h, { labelHidden: true, appearance: 'default' }, '', leerLabel)
  comprobar('Spinner labelHidden=true: etiqueta visualmente oculta (sr-only)', rHidden === 'oculto', rHidden)

  const rVisible = await medir(h, { labelHidden: false, appearance: 'default' }, '', leerLabel)
  comprobar('Spinner labelHidden=false: etiqueta visible', rVisible === 'visible', rVisible)

  // brand fuerza labelHidden=false aunque se pase true
  const rBrandHidden = await medir(h, { appearance: 'brand', labelHidden: true }, '', leerLabel)
  comprobar('Spinner appearance=brand: etiqueta siempre visible (fuerza labelHidden=false)', rBrandHidden === 'visible', rBrandHidden)

  // data.label: el texto llega al aria-label del contenedor
  const rLabelText = await medir(h, { label: 'Enviando factura' }, '', leerCaja)
  comprobar('Spinner data.label se expone en aria-label', rLabelText && rLabelText.label === 'Enviando factura', rLabelText && rLabelText.label)

  // role="status" en el contenedor
  const rRole = await medir(h, {}, '', leerCaja)
  comprobar('Spinner: role="status" en el contenedor', rRole && rRole.role === 'status', rRole && String(rRole.role))

  // «Reducir movimiento»: ni el icono gira ni los puntos van en ola, y la etiqueta oculta se hace visible
  const anims = `function(v){ var b = v.querySelector('[data-dsdd-spinner]'); if (!b) return null; var n = {}; [b].concat([].slice.call(b.querySelectorAll('*'))).forEach(function(e){ var a = getComputedStyle(e).animationName; if (a && a !== 'none') n[a] = 1 }); return Object.keys(n).sort().join(',') || 'none' }`
  const giro = await medir(h, { appearance: 'default' }, '', anims), ola = await medir(h, { appearance: 'brand-navy' }, '', anims)
  const leerEtiqueta = `function(v){ var l = v.querySelector('[data-dsdd-spinner] [data-parte="label"]'); return l ? Math.round(l.getBoundingClientRect().width) : null }`
  await movimiento('reduce')
  const giroR = await medir(h, { appearance: 'default' }, '', anims), olaR = await medir(h, { appearance: 'brand-navy' }, '', anims)
  const etiquetaR = await medir(h, { labelHidden: true }, '', leerEtiqueta)
  await movimiento()
  const etiqueta = await medir(h, { labelHidden: true }, '', leerEtiqueta)
  comprobar('Spinner: el icono gira (dsddGiro) y los puntos van en ola (dsddOla)', giro === 'dsddGiro' && ola === 'dsddOla', giro + ' · ' + ola)
  comprobar('Spinner: con «reducir movimiento», sin animación en el icono ni en los puntos', giroR === 'none' && olaR === 'none', giroR + ' · ' + olaR)
  comprobar('Spinner: labelHidden oculta la etiqueta, y con «reducir movimiento» se ve', etiqueta !== null && etiqueta <= 1 && etiquetaR > 1, etiqueta + ' · ' + etiquetaR)
  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('spinner', h, de(c, 'config', 'labelHidden'), {})
  cubre('spinner', 'config.size', 'config.appearance', 'config.labelHidden', 'data.label')
}
