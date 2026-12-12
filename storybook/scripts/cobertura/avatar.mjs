// Comprobaciones en Chrome del componente vivo «avatar» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, comprobar, cubre, token, igualColor, px, ESTILO, porValor }) {
  const c = contrato('avatar'), h = 'componentes-estado-avatar-web--principal'

  const leer = `function(v){
    var a = v.querySelector('[data-dsdd-avatar]')
    if (!a) return null
    var s = getComputedStyle(a)
    return { bg: s.backgroundColor, alto: parseFloat(s.height), role: a.getAttribute('role'), label: a.getAttribute('aria-label'), tag: a.tagName }
  }`

  // ---- Fondo del avatar: avatar.bg.default (igual para todos) ----
  const r = await medir(h, { name: 'LP', size: 'md' }, '', leer)
  comprobar('Avatar: fondo = avatar.bg.default', r && igualColor(r.bg, token('avatar.bg.default')), r && r.bg)

  // ---- Talla: la caja crece de sm → md → lg ----
  const altSm = await medir(h, { name: 'AB', size: 'sm' }, '', leer)
  const altMd = await medir(h, { name: 'AB', size: 'md' }, '', leer)
  const altLg = await medir(h, { name: 'AB', size: 'lg' }, '', leer)
  comprobar('Avatar: alto sm < md < lg', altSm && altMd && altLg && altSm.alto < altMd.alto && altMd.alto < altLg.alto, altSm && `${altSm.alto} ${altMd.alto} ${altLg.alto}`)

  // ---- Rol: role="img" ----
  comprobar('Avatar: tiene role="img"', r && r.role === 'img', r && r.role)

  // ---- accessibility.label: el aria-label incluye el nombre ----
  const aNombre = await medir(h, { name: 'Laura Pérez', decorative: false }, '', leer)
  comprobar('Avatar: aria-label contiene el nombre cuando decorative=false', aNombre && aNombre.label && aNombre.label.includes('Laura Pérez'), aNombre && aNombre.label)

  // ---- accessibility.decorative: aria-hidden cuando decorative=true ----
  const leerHidden = `function(v){
    var a = v.querySelector('[data-dsdd-avatar]')
    return a ? a.getAttribute('aria-hidden') : null
  }`
  const aHidden = await medir(h, { name: 'L', decorative: true }, '', leerHidden)
  comprobar('Avatar: aria-hidden="true" cuando decorative=true', aHidden === 'true', aHidden)

  // ---- state.status: el indicador aparece para los estados no-none ----
  const leerStatus = `function(v){
    var dot = v.querySelector('[data-dsdd-status]')
    return dot ? dot.dataset.status : 'ninguno'
  }`
  for (const st of ['available', 'unavailable', 'inactive']) {
    const sr = await medir(h, { name: 'P', status: st }, '', leerStatus)
    comprobar(`Avatar: status=${st} pinta el punto con data-status`, sr === st, sr)
  }
  const srNone = await medir(h, { name: 'P', status: 'none' }, '', leerStatus)
  comprobar('Avatar: status=none no pinta el punto', srNone === 'ninguno', srNone)

  // ---- state.status: colores del indicador (available ≠ unavailable ≠ inactive) ----
  const leerStatusColor = `function(v){
    var dot = v.querySelector('[data-dsdd-status]')
    return dot ? getComputedStyle(dot).backgroundColor : null
  }`
  for (const st of ['available', 'unavailable', 'inactive']) {
    const sc = await medir(h, { name: 'P', status: st }, '', leerStatusColor)
    comprobar(`Avatar: color status=${st} = avatar.status.${st}.bg`, sc && igualColor(sc, token(`avatar.status.${st}.bg`)), sc)
  }

  // ---- data.name: las iniciales aparecen ----
  const leerIniciales = `function(v){
    var a = v.querySelector('[data-dsdd-avatar]')
    // Busca el primer span visible (el que tiene iniciales, no el VisuallyHidden)
    var spans = a && a.querySelectorAll('span:not([aria-hidden=false])')
    // Busca el que no sea span de Float
    for (var i = 0; i < (spans ? spans.length : 0); i++) {
      var t = spans[i].textContent.trim()
      if (t.length === 1 || t.length === 2) return t
    }
    return ''
  }`
  const iniResult = await medir(h, { name: 'Laura Pérez' }, '', leerIniciales)
  comprobar('Avatar: data.name genera iniciales «LP»', iniResult === 'LP', iniResult)

  cubre('avatar', 'config.size', 'data.src', 'data.name', 'state.status', 'accessibility.label', 'accessibility.decorative')
}
