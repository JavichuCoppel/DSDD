// Comprobaciones en Chrome del componente vivo «badge» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, px, ESTILO, porValor }) {
  const c = contrato('badge'), h = 'componentes-estado-badge-web--principal', variant = de(c, 'config', 'variant')
  const leer = `function(v){ var b = v.querySelector('[data-dsdd-badge]'), i = b.querySelector('svg'); return Object.assign((${ESTILO})(b), { icono: i ? getComputedStyle(i).color : null, tag: b.tagName, foco: b.tabIndex }) }`
  // Cada tono con caja, en los dos temas: fondo, texto e icono de su grupo
  await porValor('Badge', h, variant, { temas: ['', 'coppel-dark'], args: { appearance: 'subtle' }, leer,
    esperado: (v, tema) => { const g = variant.tokenGroups[v]; return { bg: token(`${g}.bg.default`, tema), color: token(`${g}.text.default`, tema), icono: token(`${g}.icon.default`, tema) } } })
  // Sin caja: transparente, con el color y el relleno de badge.plain; la promoción se queda con caja
  await porValor('Badge plain', h, { name: 'variant', values: variant.values.filter((v) => v !== 'promotion') }, { args: { appearance: 'plain' }, leer,
    esperado: (v) => ({ bg: 'transparent', color: token(`badge.plain.${v}.text.default`), icono: token(`badge.plain.${v}.icon.default`), relleno: px(token('badge.plain.padding-horizontal')) }) })
  const promo = await medir(h, { variant: 'promotion', appearance: 'plain' }, '', leer)
  comprobar('Badge promotion con plain: se queda con su caja (restricción del contrato)', promo && promo.bg !== 'rgba(0, 0, 0, 0)' && promo.relleno === px(token('badge.padding-horizontal')), promo && `${promo.bg} ${promo.relleno}`)
  // Medidas y semántica: un span, sin foco
  const r = await medir(h, {}, '', leer)
  comprobar('Badge: letra y relleno de sus tokens', r && r.letra === px(token('badge.font-size')) && r.relleno === px(token('badge.padding-horizontal')), r && `${r.letra} ${r.relleno}`)
  comprobar('Badge: es un span y no recibe el foco', r && r.tag === 'SPAN' && r.foco < 0, r && `${r.tag} ${r.foco}`)
  // accessibility.label: oculto, y la etiqueta visible queda fuera del lector
  await medir(h, { accessibilityLabel: 'Producto en oferta' }, '', leer)
  const a11y = await tras('function(){}', `function(v){ var b = v.querySelector('[data-dsdd-badge]'), o = b.querySelector('[aria-hidden=true]'); return (o ? 'oculta ' : 'visible ') + b.textContent.replace('Oferta', '') }`)
  comprobar('Badge accessibility.label: texto oculto para el lector y la etiqueta, con aria-hidden', a11y === 'oculta Producto en oferta', a11y)
  cubre('badge', 'config.variant', 'config.appearance')
}
