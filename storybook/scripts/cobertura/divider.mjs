// Comprobaciones en Chrome del componente vivo «divider» (DsDivider, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, comprobar, cubre, token, px, porValor }) {
  const c = contrato('divider'), h = 'componentes-contenedores-divider-web--principal'
  const variant = de(c, 'config', 'variant'), orientation = de(c, 'config', 'orientation'), inset = de(c, 'config', 'inset')
  // La línea, su caja y la de su contenedor (la caja de la historia), medidas en Chrome
  const leer = `function(v){ var d = v.querySelector('[data-dsdd-divider]'), k = v.querySelector('[data-dsdd-caja]'); if (!d) return null; var s = getComputedStyle(d), r = d.getBoundingClientRect(), q = k.getBoundingClientRect();
    return { tag: d.tagName, rol: d.getAttribute('role'), orient: d.getAttribute('aria-orientation'), foco: d.tabIndex, clase: d.className,
      arriba: s.borderTopWidth, arribaColor: s.borderTopColor, arribaEstilo: s.borderTopStyle, inicio: s.borderLeftWidth, inicioColor: s.borderLeftColor, abajo: s.borderBottomWidth,
      ancho: r.width, alto: r.height, mi: parseFloat(s.marginLeft), md: parseFloat(s.marginRight), ma: parseFloat(s.marginTop), mb: parseFloat(s.marginBottom),
      izq: r.left - q.left, der: q.right - r.right, sup: r.top - q.top, inf: q.bottom - r.bottom, cajaAncho: q.width, cajaAlto: q.height } }`
  const grosor = token('divider.border-width'), margen = token('divider.inset')
  // --- config.variant, en los dos temas y en las dos orientaciones: el color de su grupo, en el borde que pinta la línea
  for (const o of orientation.values) {
    await porValor(`Divider ${o}`, h, variant, { temas: ['', 'coppel-dark'], args: { orientation: o }, leer,
      esperado: (v, tema) => (o === 'horizontal'
        ? { arribaColor: token(`${variant.tokenGroups[v]}.border.default`, tema), arriba: px(grosor), arribaEstilo: 'solid', abajo: '0px' }
        : { inicioColor: token(`${variant.tokenGroups[v]}.border.default`, tema), inicio: px(grosor), arriba: '0px' }) })
  }
  // --- config.orientation: geometría medida. Horizontal, a lo ancho de su contenedor y del alto del grosor; vertical, del ancho del
  // grosor y del alto de su fila (stretch). Rol separator, aria-orientation y sin foco
  const cerca = (a, b) => Math.abs(a - b) <= 0.5
  const hz = await medir(h, { orientation: 'horizontal' }, '', leer)
  comprobar('Divider horizontal: ocupa el ancho de su contenedor, de borde a borde', !!hz && cerca(hz.ancho, hz.cajaAncho) && cerca(hz.izq, 0) && cerca(hz.der, 0), hz && `${hz.ancho} de ${hz.cajaAncho}`)
  comprobar('Divider horizontal: el alto es el grosor divider.border-width', !!hz && cerca(hz.alto, grosor), hz && String(hz.alto))
  const vt = await medir(h, { orientation: 'vertical' }, '', leer)
  comprobar('Divider vertical: el ancho es el grosor divider.border-width', !!vt && cerca(vt.ancho, grosor), vt && String(vt.ancho))
  comprobar('Divider vertical: toma el alto de su fila (stretch)', !!vt && vt.alto > 0 && cerca(vt.alto, vt.cajaAlto), vt && `${vt.alto} de ${vt.cajaAlto}`)
  comprobar('Divider: es un span con role=separator, sin foco', !!hz && hz.tag === 'SPAN' && hz.rol === 'separator' && hz.foco < 0, hz && `${hz.tag} ${hz.rol} ${hz.foco}`)
  comprobar('Divider vertical: aria-orientation=vertical', !!vt && vt.orient === 'vertical', vt && vt.orient)
  comprobar('Divider: lleva la clase de su receta (dsdd-divider)', !!hz && /\bdsdd-divider\b/.test(hz.clase), hz && hz.clase)
  // --- config.inset, en las dos orientaciones: el margen divider.inset al inicio o a los dos lados, en el eje de la línea, y la línea
  // se acorta en lo mismo (medido contra su contenedor)
  for (const o of orientation.values) for (const i of inset.values) {
    const r = await medir(h, { orientation: o, inset: i }, '', leer)
    const ini = i === 'none' ? 0 : margen, fin = i === 'both' ? margen : 0
    const ok = !!r && (o === 'horizontal'
      ? cerca(r.izq, ini) && cerca(r.der, fin) && cerca(r.ancho, r.cajaAncho - ini - fin) && cerca(r.ma, 0) && cerca(r.mb, 0)
      : cerca(r.sup, ini) && cerca(r.inf, fin) && cerca(r.alto, r.cajaAlto - ini - fin) && cerca(r.mi, 0) && cerca(r.md, 0))
    comprobar(`Divider ${o} inset=${i}: margen ${ini} al inicio y ${fin} al final, en el eje de la línea`, ok,
      r && (o === 'horizontal' ? `izq ${r.izq} der ${r.der} ancho ${r.ancho}/${r.cajaAncho}` : `sup ${r.sup} inf ${r.inf} alto ${r.alto}/${r.cajaAlto}`))
  }
  cubre('divider', 'config.variant', 'config.orientation', 'config.inset')
}
