// Comprobaciones en Chrome del componente vivo «display» (CDS-T116 F5, tanda T1).
export default async function ({ contrato, de, medir, comprobar, cubre, token, ESTILO, porValor, letra, ventana, MOVIL }) {
  const c = contrato('display'), h = 'componentes-tipografía-display-web--principal'
  const color = de(c, 'config', 'color'), alinear = de(c, 'config', 'align')
  const leer = `function(v){ var b = v.querySelector('[data-dsdd-display]'); var s = (${ESTILO})(b); return Object.assign(s, { tag: b.tagName, alineacion: getComputedStyle(b).textAlign }) }`
  // Color: default y inverse, en ambos temas
  await porValor('Display color', h, color, {
    temas: ['', 'coppel-dark'],
    leer,
    esperado: (v, tema) => ({ color: token(color.tokens[color.values.indexOf(v)], tema) }),
  })
  // Alineación: textAlign coincide con el valor del contrato
  await porValor('Display alineación', h, alinear, {
    leer,
    esperado: (v) => ({ alineacion: v }),
  })
  // Etiqueta semántica: h1 por defecto (uno por pantalla, titular de portada)
  const r = await medir(h, {}, '', leer)
  comprobar('Display: etiqueta h1 por defecto', r && r.tag === 'H1', r && r.tag)
  // Tamaño de letra: el de escritorio a partir del punto de quiebre md, y el de móvil por debajo (typography.display)
  const t = letra('typography.display')
  comprobar(`Display: en escritorio, fontSize ${t.escritorio} (typography.display)`, r && r.letra === t.escritorio, r && r.letra)
  await ventana(MOVIL)
  const rm = await medir(h, {}, '', leer)
  await ventana()
  comprobar(`Display: en móvil (${MOVIL} px), fontSize ${t.movil} (mobileFontSize de typography.display)`, rm && rm.letra === t.movil, rm && rm.letra)
  cubre('display', 'config.color', 'config.align')
}
