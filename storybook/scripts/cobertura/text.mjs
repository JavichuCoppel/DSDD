// Comprobaciones en Chrome del componente vivo «text» (CDS-T116 F5, tanda T1).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, ESTILO, EVENTOS, porValor, letra, ventana, MOVIL }) {
  const c = contrato('text'), h = 'componentes-tipografía-text-web--principal'
  const estiloConf = de(c, 'config', 'textStyle'), colorConf = de(c, 'config', 'color'), alinear = de(c, 'config', 'align')
  const leer = `function(v){ var b = v.querySelector('[data-dsdd-text]'); var s = (${ESTILO})(b); return Object.assign(s, { tag: b.tagName, alineacion: getComputedStyle(b).textAlign }) }`
  // Cada estilo: color del token default en ambos temas (el textStyle lo marca el font-size)
  await porValor('Text estilo', h, estiloConf, {
    temas: ['', 'coppel-dark'],
    leer,
    esperado: (_v, tema) => ({ color: token(colorConf.tokens[colorConf.values.indexOf(colorConf.default)], tema) }),
  })
  // Colores: 8 valores → 8 tokens semánticos (Coppel Light)
  await porValor('Text color', h, colorConf, {
    temas: ['', 'coppel-dark'],
    leer,
    esperado: (v, tema) => ({ color: token(colorConf.tokens[colorConf.values.indexOf(v)], tema) }),
  })
  // Alineación: textAlign coincide con el valor
  await porValor('Text alineación', h, alinear, {
    leer,
    esperado: (v) => ({ alineacion: v }),
  })
  // Tamaño de letra de cada estilo: el de su estilo de texto en escritorio, y su mobileFontSize por debajo del punto de quiebre md
  for (const [ancho, clave] of [[null, 'escritorio'], [MOVIL, 'movil']]) {
    if (ancho) await ventana(ancho)
    for (const [i, v] of estiloConf.values.entries()) {
      const t = letra(estiloConf.tokens[i]), r = await medir(h, { textStyle: v }, '', leer)
      comprobar(`Text textStyle=${v}: en ${ancho ? `móvil (${ancho} px)` : 'escritorio'}, fontSize ${t[clave]} (${estiloConf.tokens[i]})`, r && r.letra === t[clave], r && r.letra)
    }
    if (ancho) await ventana()
  }
  // maxLines: con maxLines=2 el elemento tiene la propiedad -webkit-line-clamp
  const leerClamp = `function(v){ var b = v.querySelector('[data-dsdd-text]'); return { clamp: getComputedStyle(b).webkitLineClamp } }`
  const sinClamp = await medir(h, {}, '', leerClamp)
  comprobar('Text: sin maxLines, sin line-clamp', sinClamp && (sinClamp.clamp === 'none' || sinClamp.clamp === '' || sinClamp.clamp === 'auto'), sinClamp && sinClamp.clamp)
  const conClamp = await medir(h, { maxLines: 2 }, '', leerClamp)
  comprobar('Text: con maxLines=2, -webkit-line-clamp=2', conClamp && String(conClamp.clamp) === '2', conClamp && conClamp.clamp)
  // Etiqueta semántica: p
  const r = await medir(h, {}, '', leer)
  comprobar('Text: etiqueta p', r && r.tag === 'P', r && r.tag)
  // onLinkPress: al pulsar el enlace se emite con su href y DsText evita la navegación. El clic es un MouseEvent cancelable: dispatchEvent
  // devuelve false solo si alguien llamó a preventDefault, y aquí nadie más lo hace. Si DsText no lo evitara, el iframe navegaría y la
  // lectura no encontraría el lienzo
  await medir(h, { withLink: true }, '', leer)
  const evEnlace = await tras(
    `function(v){ var a = v.querySelector('a[href]'); if (!a) return; v.dataset.prevenido = String(!a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))) }`,
    `function(v){ return v ? { eventos: v.dataset.eventos || '', prevenido: v.dataset.prevenido } : null }`)
  comprobar('Text: onLinkPress se emite al pulsar el enlace, con su href', evEnlace && evEnlace.eventos === 'onLinkPress:/terminos', evEnlace && evEnlace.eventos)
  comprobar('Text: con onLinkPress, el clic en el enlace no navega (preventDefault)', evEnlace && evEnlace.prevenido === 'true', evEnlace && evEnlace.prevenido)
  // Estilo de enlace: color text.link.default
  const leerEnlace = `function(v){ var a = v.querySelector('[data-dsdd-text] a'); return a ? { color: getComputedStyle(a).color } : null }`
  const enlace = await medir(h, { withLink: true }, '', leerEnlace)
  comprobar('Text: el enlace tiene color text.link.default', enlace && igualColor(enlace.color, token('text.link.default')), enlace && enlace.color + ' vs ' + token('text.link.default'))
  cubre('text', 'config.textStyle', 'config.color', 'config.align', 'config.maxLines', 'events.onLinkPress')
}
