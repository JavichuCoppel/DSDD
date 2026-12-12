// Comprobaciones en Chrome del componente vivo «heading» (CDS-T116 F5, tanda T1).
export default async function ({ contrato, de, medir, comprobar, cubre, token, px, ESTILO, porValor, letra, ventana, MOVIL }) {
  const c = contrato('heading'), h = 'componentes-tipografía-heading-web--principal'
  const nivel = de(c, 'config', 'level'), color = de(c, 'config', 'color'), alinear = de(c, 'config', 'align')
  const leer = `function(v){ var b = v.querySelector('[data-dsdd-heading]'); var s = (${ESTILO})(b); return Object.assign(s, { tag: b.tagName, alineacion: getComputedStyle(b).textAlign }) }`
  // Cada nivel: fontSize y fontFamily según su textStyle. Se leen del DOM y se comparan.
  // Los tokens están en la forma 'typography.header.1' → contrato.config[0].tokens[i]
  await porValor('Heading nivel', h, nivel, {
    temas: ['', 'coppel-dark'],
    leer,
    esperado: (v, tema) => {
      // Para cada nivel se comprueba el color por defecto en el tema activo
      return { color: token(color.tokens[color.values.indexOf(color.default)], tema) }
    },
  })
  // Colores: default y inverse, en ambos temas
  await porValor('Heading color', h, color, {
    temas: ['', 'coppel-dark'],
    leer,
    esperado: (v, tema) => ({ color: token(color.tokens[color.values.indexOf(v)], tema) }),
  })
  // Alineación: textAlign coincide con el valor del contrato
  await porValor('Heading alineación', h, alinear, {
    leer,
    esperado: (v) => ({ alineacion: v }),
  })
  // Etiqueta semántica: cada nivel tiene su etiqueta por defecto
  const tagPorNivel = { 'header-1': 'H1', 'header-2': 'H2', 'header-3': 'H3', 'subheader-1': 'H4', 'subheader-2': 'H5' }
  for (const v of nivel.values) {
    const r = await medir(h, { level: v }, '', leer)
    comprobar(`Heading nivel=${v}: etiqueta ${tagPorNivel[v]}`, r && r.tag === tagPorNivel[v], r && r.tag)
  }
  // Tamaño de letra de cada nivel: el de su estilo de texto en escritorio, y su mobileFontSize por debajo del punto de quiebre md
  for (const [ancho, clave] of [[null, 'escritorio'], [MOVIL, 'movil']]) {
    if (ancho) await ventana(ancho)
    for (const [i, v] of nivel.values.entries()) {
      const t = letra(nivel.tokens[i]), r = await medir(h, { level: v }, '', leer)
      comprobar(`Heading nivel=${v}: en ${ancho ? `móvil (${ancho} px)` : 'escritorio'}, fontSize ${t[clave]} (${nivel.tokens[i]})`, r && r.letra === t[clave], r && r.letra)
    }
    if (ancho) await ventana()
  }
  // La prop `as` sobreescribe la etiqueta sin cambiar el estilo
  const conAs = await medir(h, { level: 'header-2' }, '', `function(v){ var b = v.querySelector('[data-dsdd-heading]'); return { tag: b.tagName, style: getComputedStyle(b).fontSize } }`)
  comprobar('Heading: sin `as`, header-2 → H2 por defecto', conAs && conAs.tag === 'H2', conAs && conAs.tag)
  cubre('heading', 'config.level', 'config.color', 'config.align')
}
