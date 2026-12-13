// Comprobaciones en Chrome del componente vivo «price» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, comprobar, cubre, token, igualColor, px, ESTILO, porValor, porBooleano }) {
  const c = contrato('price'), h = 'componentes-estado-price-web--principal'

  // ---- Color del contenedor: variante regular ----
  const leer = `function(v){
    var p = v.querySelector('[data-dsdd-price]')
    var el = p && p.querySelector('[data-parte=price]')
    return p ? Object.assign((${ESTILO})(p), {
      priceFontSize: el ? getComputedStyle(el).fontSize : null,
      tabular: el ? getComputedStyle(el).fontVariantNumeric : null
    }) : null
  }`

  const rReg = await medir(h, { variant: 'regular', value: 10000, size: 'md' }, '', leer)
  comprobar('Price regular: color = price.regular.text.default', rReg && igualColor(rReg.color, token('price.regular.text.default')), rReg && rReg.color)

  const rRange = await medir(h, { variant: 'range', value: 1299, maxValue: 2499 }, '', leer)
  comprobar('Price range: color = price.range.text.default', rRange && igualColor(rRange.color, token('price.range.text.default')), rRange && rRange.color)

  const rPend = await medir(h, { variant: 'pending' }, '', leer)
  comprobar('Price pending: color = price.pending.text.default', rPend && igualColor(rPend.color, token('price.pending.text.default')), rPend && rPend.color)

  // ---- Color del contenedor en sale ----
  const rSale = await medir(h, { variant: 'sale', value: 5000, previousValue: 10000, discountPercent: 50 }, '', leer)
  comprobar('Price sale: color = price.sale.text.default', rSale && igualColor(rSale.color, token('price.sale.text.default')), rSale && rSale.color)

  // ---- previousPrice: color y tachado (text-decoration: line-through) ----
  const leerSale = `function(v){
    var prev = v.querySelector('[data-parte=previousPrice]')
    if (!prev) return null
    var s = getComputedStyle(prev)
    return { color: s.color, deco: s.textDecorationLine }
  }`
  const saleDetalle = await medir(h, { variant: 'sale', value: 5000, previousValue: 10000, discountPercent: 50 }, '', leerSale)
  comprobar('Price sale: previousPrice tiene text-decoration line-through', saleDetalle && saleDetalle.deco === 'line-through', saleDetalle && saleDetalle.deco)
  comprobar('Price sale: previousPrice color = price.previous.text.default', saleDetalle && igualColor(saleDetalle.color, token('price.previous.text.default')), saleDetalle && saleDetalle.color)

  // ---- discount: color ----
  const leerDiscount = `function(v){
    var d = v.querySelector('[data-parte=discount]')
    return d ? getComputedStyle(d).color : null
  }`
  const discountColor = await medir(h, { variant: 'sale', value: 5000, previousValue: 10000, discountPercent: 50 }, '', leerDiscount)
  comprobar('Price sale: discount color = price.discount.text.default', discountColor && igualColor(discountColor, token('price.discount.text.default')), discountColor)

  // ---- tabular-nums ----
  comprobar('Price: font-variant-numeric = tabular-nums', rReg && rReg.tabular === 'tabular-nums', rReg && rReg.tabular)

  // ---- Tamaños: sm < md < lg ----
  const leerFz = `function(v){ var el = v.querySelector('[data-parte=price]'); return el ? parseFloat(getComputedStyle(el).fontSize) : 0 }`
  const szSm = await medir(h, { value: 10000, variant: 'regular', size: 'sm' }, '', leerFz)
  const szMd = await medir(h, { value: 10000, variant: 'regular', size: 'md' }, '', leerFz)
  const szLg = await medir(h, { value: 10000, variant: 'regular', size: 'lg' }, '', leerFz)
  comprobar('Price: tamaño de letra sm < md < lg', szSm < szMd && szMd < szLg, `${szSm} ${szMd} ${szLg}`)

  // ---- config.negative: el precio visual lleva signo menos (U+2212) ----
  const leerNeg = `function(v){
    var el = v.querySelector('[data-parte=price]')
    return el ? el.textContent.trim() : null
  }`
  const negVal = await medir(h, { variant: 'regular', value: 1000, negative: true }, '', leerNeg)
  comprobar('Price negative: texto del precio empieza con «−»', negVal && negVal.startsWith('−'), negVal)

  // ---- accessibility: VisuallyHidden con el texto hablado ----
  const leerA11y = `function(v){
    var p = v.querySelector('[data-parte=dicho]')
    return p ? p.textContent.trim() : null
  }`
  const a11yRegular = await medir(h, { variant: 'regular', value: 10000 }, '', leerA11y)
  comprobar('Price regular: VisuallyHidden tiene texto no vacío', a11yRegular && a11yRegular.length > 0, a11yRegular)

  const a11yPending = await medir(h, { variant: 'pending' }, '', leerA11y)
  comprobar('Price pending: VisuallyHidden dice «Precio por confirmar»', a11yPending === 'Precio por confirmar', a11yPending)

  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('price', h, de(c, 'config', 'negative'), {})
  cubre('price', 'config.variant', 'config.size', 'config.negative', 'data.value', 'data.previousValue', 'data.discountPercent', 'data.maxValue')
}
