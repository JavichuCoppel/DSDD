// Comprobaciones en Chrome del componente vivo «stepper» (CDS-T116 F5). Las llama cobertura-vivos.mjs con sus
// utilidades. También cubre los campos de «stepper-step» (partOf: stepper, sin historia web propia):
// config.size, state.status y state.progress se comprueban aquí en Chrome; su cobertura se declara con
// cubre('stepper-step', …) al final.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, ESTILO, EVENTOS, porAccesible }) {
  const c = contrato('stepper'), h = 'componentes-estado-stepper-web--principal'
  const size = de(c, 'config', 'size')
  const orientation = de(c, 'config', 'orientation')

  // ── Leer función: leer un paso por índice (1-based) ──────────────────────
  // Usa data-dsdd-* para encontrar los elementos (Chakra usa CSS atómico, sin clases BEM predecibles)
  const leerPaso = `function(v, idx){
    var pasos = v.querySelectorAll('[data-dsdd-stepper-step]');
    var li = pasos[idx - 1];
    if (!li) return null;
    var ind = li.querySelector('[data-dsdd-step-indicator]');
    var con = li.querySelector('[data-dsdd-step-connector]');
    var etiqueta = li.querySelector('[data-dsdd-step-label]');
    var si = ind ? getComputedStyle(ind) : {};
    var sc = con ? getComputedStyle(con) : {};
    var sl = etiqueta ? getComputedStyle(etiqueta) : {};
    return {
      indicatorBg: si.backgroundColor, indicatorBorder: si.borderTopColor,
      connectorBg: sc.backgroundColor,
      labelColor: sl.color,
      ariaCurrent: li.getAttribute('aria-current'),
      dataStatus: li.dataset.status,
      hasCheckmark: !!(ind && ind.querySelector('svg')),
      hasNumber: !!(li.querySelector('[data-dsdd-step-number]')),
      boxSide: si.width
    }
  }`

  // ── config.orientation: horizontal (flex-row) vs vertical (flex-col) ─────
  for (const o of orientation.values) {
    const r = await medir(h, { orientation: o, currentStep: 2 }, '', `function(v){ var ol = v.querySelector('ol[data-dsdd-stepper]'); return ol ? getComputedStyle(ol).flexDirection : null }`)
    const esperado = o === 'horizontal' ? 'row' : 'column'
    comprobar(`Stepper orientation=${o}: flex-direction=${esperado}`, r === esperado, r)
  }

  // ── config.size: indicador del tamaño correcto ───────────────────────────
  for (const s of size.values) {
    const r = await medir(h, { size: s, currentStep: 2 }, '', `function(v){ return (${leerPaso})(v, 2) }`)
    const esperadoBox = px(token(`stepper-step.size.${s}.box`))
    comprobar(`Stepper size=${s}: indicador ${esperadoBox}`, r && r.boxSide === esperadoBox, r && r.boxSide)
  }

  // ── state.currentStep: status de cada paso según currentStep ─────────────
  const r2 = await medir(h, { currentStep: 2 }, '', `function(v){ return [(${leerPaso})(v,1),(${leerPaso})(v,2),(${leerPaso})(v,3)] }`)
  comprobar('Stepper currentStep=2: paso 1 complete', r2 && r2[0] && r2[0].dataStatus === 'complete', r2 && r2[0] && r2[0].dataStatus)
  comprobar('Stepper currentStep=2: paso 2 current + aria-current=step', r2 && r2[1] && r2[1].dataStatus === 'current' && r2[1].ariaCurrent === 'step', r2 && r2[1] && `${r2[1].dataStatus} ${r2[1].ariaCurrent}`)
  comprobar('Stepper currentStep=2: paso 3 pending', r2 && r2[2] && r2[2].dataStatus === 'pending', r2 && r2[2] && r2[2].dataStatus)

  // ── state.status: colores del indicador por status (en los dos temas) ────
  // Con currentStep=2: paso1=complete, paso2=current, paso3=pending.
  // Para el conector del pending: necesitamos un paso pending QUE NO SEA EL ÚLTIMO (el último no renderiza conector).
  // Con currentStep=1: paso1=current, paso2=pending (con conector), paso3=pending (sin conector, último).
  for (const tema of ['', 'coppel-dark']) {
    const t = tema || 'claro'
    const r3 = await medir(h, { currentStep: 2 }, tema, `function(v){ return [(${leerPaso})(v,1),(${leerPaso})(v,2),(${leerPaso})(v,3)] }`)
    // Lectura extra para el pending connector: paso2 con currentStep=1 (pending con conector visible)
    const r3p = await medir(h, { currentStep: 1 }, tema, `function(v){ return (${leerPaso})(v,2) }`)
    for (const [idx, st] of [[0, 'complete'], [1, 'current'], [2, 'pending']]) {
      const paso = r3 && r3[idx]
      comprobar(`Stepper status=${st} [${t}] indicador bg`, paso && igualColor(paso.indicatorBg, token(`stepper-step.${st}.bg.default`, tema)), paso && `${paso.indicatorBg} ≠ ${token(`stepper-step.${st}.bg.default`, tema)}`)
      // Para pending, usamos el paso2 de la lectura con currentStep=1 (que sí tiene conector)
      const pasoConector = st === 'pending' ? r3p : paso
      comprobar(`Stepper status=${st} [${t}] conector bg`,
        pasoConector && igualColor(pasoConector.connectorBg, token(`stepper-step.${st}.connector`, tema)),
        pasoConector && pasoConector.connectorBg)
    }
  }

  // ── state.stepProgress: barra de progreso en el paso actual ──────────────
  const progLeer = `function(v){
    var li = v.querySelectorAll('[data-dsdd-stepper-step]')[1];
    if (!li) return null;
    var bar = li.querySelector('[data-dsdd-step-progress]');
    if (!bar) return { tiene: false }
    return { tiene: true, ancho: bar.style.width, alto: bar.style.height }
  }`
  const sinProg = await medir(h, { currentStep: 2, stepProgress: undefined }, '', progLeer)
  comprobar('Stepper sin stepProgress: sin barra de progreso', sinProg && !sinProg.tiene, sinProg)
  const conProg = await medir(h, { currentStep: 2, stepProgress: 60 }, '', progLeer)
  comprobar('Stepper state.stepProgress=60: barra visible al 60 %', conProg && conProg.tiene && (conProg.ancho === '60%' || conProg.alto === '60%'), conProg && JSON.stringify(conProg))

  // ── Medidas y jerarquía (CDS-T76) ─────────────────────────────────────────
  const n = (id) => parseFloat(px(token(id)))
  const leerMedidas = `function(v){
    var ps = Array.prototype.slice.call(v.querySelectorAll('[data-dsdd-stepper-step]')); if (ps.length < 2) return null
    var q = function(p, s){ return p.querySelector('[data-dsdd-step-' + s + ']') }, c = function(p, s){ var e = q(p, s); return e ? e.getBoundingClientRect() : null }
    var i1 = c(ps[0],'indicator'), l1 = c(ps[0],'connector'), i2 = c(ps[1],'indicator'), t1 = c(ps[0],'text'), e1 = c(ps[0],'label')
    var pesos = ps.map(function(p){ return getComputedStyle(q(p,'label')).fontWeight }), d = q(ps[0],'description')
    var dot = q(ps[1],'dot'), av = q(ps[1],'progress'), r = function(x){ return Math.round(x * 100) / 100 }, o = { pesos: pesos, desc: d ? getComputedStyle(d).fontWeight : null }
    o.antes = r(l1.left - i1.right); o.despues = r(i2.left - l1.right); o.inicio = r(t1.left - i1.left); o.alinea = getComputedStyle(q(ps[0],'text')).textAlign
    o.baja = r(e1.top - i1.top); o.encima = r(l1.top - i1.bottom); o.debajo = r(i2.top - l1.bottom)
    if (dot) { var D = dot.getBoundingClientRect(), A = av.getBoundingClientRect(); o.puntoX = r(D.left + D.width / 2 - A.right); o.puntoY = r(D.top + D.height / 2 - A.bottom); o.recorta = getComputedStyle(q(ps[1],'connector')).overflow; o.lado = D.width }
    return o
  }`
  for (const s of size.values) {
    const f = await medir(h, { size: s, currentStep: 2, stepProgress: 60 }, '', leerMedidas), gh = n('stepper.gap.horizontal')
    comprobar(`Stepper fila ${s}: la línea deja ${gh} a cada lado`, f && Math.abs(f.antes - gh) < 0.6 && Math.abs(f.despues - gh) < 0.6, f && `${f.antes} · ${f.despues}`)
    comprobar(`Stepper fila ${s}: el texto empieza donde su círculo`, f && Math.abs(f.inicio) < 0.6 && f.alinea === 'start', f && `${f.inicio} ${f.alinea}`)
    comprobar(`Stepper fila ${s}: el punto, entero y al final del avance`, f && f.recorta === 'visible' && Math.abs(f.puntoX) < 0.6 && Math.abs(f.lado - n(`stepper-step.size.${s}.progress-dot`)) < 0.1, f && JSON.stringify(f))
    const v = await medir(h, { size: s, orientation: 'vertical', currentStep: 2, stepProgress: 60 }, '', leerMedidas), g = n('stepper-step.connector-gap')
    comprobar(`Stepper columna ${s}: el texto baja content-offset`, v && Math.abs(v.baja - n(`stepper-step.size.${s}.content-offset`)) < 0.6, v && v.baja)
    comprobar(`Stepper columna ${s}: la línea deja ${g} arriba y abajo`, v && Math.abs(v.encima - g) < 0.6 && Math.abs(v.debajo - g) < 0.6, v && `${v.encima} · ${v.debajo}`)
    comprobar(`Stepper columna ${s}: el punto, al final del avance`, v && Math.abs(v.puntoY) < 0.6, v && v.puntoY)
    if (s === size.default) comprobar('Stepper: las etiquetas pesan más que la descripción', f && f.pesos.every((x) => x === String(token('stepper-step.font-weight'))) && f.desc === String(token('stepper-step.description-font-weight')) && Number(f.pesos[0]) > Number(f.desc), f && `${f.pesos} / ${f.desc}`)
  }

  // ── Accesibilidad: role=list, aria-label, VisuallyHidden en pasos ─────────
  const a11yLeer = `function(v){
    var ol = v.querySelector('ol[data-dsdd-stepper]');
    var li2 = v.querySelectorAll('[data-dsdd-stepper-step]')[1];
    var hidden = li2 ? li2.querySelector('[aria-hidden=true]') : null;
    var vhidden = li2 ? Array.from(li2.querySelectorAll('*')).find(function(x){ var s = getComputedStyle(x); return s.position === 'absolute' && parseInt(s.width) <= 1 }) : null;
    return {
      role: ol ? ol.getAttribute('role') : null,
      ariaLabel: ol ? ol.getAttribute('aria-label') : null,
      hasVH: !!vhidden,
      headAriaHidden: hidden ? 'yes' : 'no'
    }
  }`
  const a11y = await medir(h, { currentStep: 2 }, '', a11yLeer)
  comprobar('Stepper: ol tiene role=list', a11y && a11y.role === 'list', a11y && a11y.role)
  comprobar('Stepper: accessibility.label en aria-label', a11y && a11y.ariaLabel === 'Proceso de compra', a11y && a11y.ariaLabel)
  comprobar('Stepper: cabecera con aria-hidden=true (decorativo)', a11y && a11y.headAriaHidden === 'yes', a11y && a11y.headAriaHidden)
  comprobar('Stepper: texto oculto de estado (VisuallyHidden) en el paso', a11y && a11y.hasVH, a11y)

  // ── stepper-step state.status: checkmark en complete, número en current ──
  comprobar('Stepper: paso completado tiene checkmark (SVG)', r2 && r2[0] && r2[0].hasCheckmark, r2 && r2[0])
  comprobar('Stepper: paso actual tiene número', r2 && r2[1] && r2[1].hasNumber, r2 && r2[1])

  // ── Declaración de cobertura ──────────────────────────────────────────────
  // Los campos de stepper-step se verifican aquí (Chrome) porque es una parte sin historia web propia.
  cubre('stepper', 'config.size', 'config.orientation', 'state.currentStep', 'state.stepProgress')
  // data.icon (stepper-step): llega como elemento y sustituye al número en el actual y los pendientes; el completado lleva su marca
  const ic = await medir(h, { currentStep: 2, iconos: true }, '', `function(v){ var ps = v.querySelectorAll('[data-dsdd-step-indicator]'); return ps.length ? Array.prototype.map.call(ps, function(p){ return (p.querySelector('svg') ? 'svg' : '') + (p.querySelector('[data-dsdd-step-number]') ? 'num' : '') }).join(',') : null }`)
  comprobar('Stepper data.icon: el icono sustituye al número en el actual y el pendiente', ic === 'svg,svg,svg', ic)
  cubre('stepper-step', 'config.size', 'state.status', 'state.progress')
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('StepperStep', h, 'componentId', { hijo: 'stepper-step', prop: 'pasoTestId' })
}
