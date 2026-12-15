// Comprobaciones en Chrome del componente vivo «empty-state» (CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ avisos, contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porAccesible, tecla, letra, ventana, MOVIL }) {
  const c = contrato('empty-state'), h = 'componentes-feedback-emptystate-web--principal', size = de(c, 'config', 'size')
  const grupos = de(contrato('button'), 'config', 'variant').tokenGroups
  // La talla del Button de las acciones en cada talla (anatomía del contrato: «md en lg y sm en sm»)
  const TALLA = { lg: 'md', sm: 'sm' }
  // Todo lo que se mide del bloque pintado, en claves planas (porValor compara clave a clave). Los botones, por su atributo de parte
  const leer = `function(v){
    var r = v.querySelector('[data-dsdd-empty-state]'); if (!r) return { hay: false };
    var s = getComputedStyle(r), q = r.getBoundingClientRect(), ind = r.querySelector('[data-dsdd-empty-state-illustration]'), svg = r.querySelector('svg[data-ilustracion]'),
      t = r.querySelector('[data-dsdd-empty-state-title]'), d = r.querySelector('[data-dsdd-empty-state-description]'), acc = r.querySelector('[data-dsdd-empty-state-actions]');
    var o = { hay: true, tag: r.tagName, rol: r.getAttribute('role'), botones: r.querySelectorAll('button').length,
      encabezados: r.querySelectorAll('h1, h2, h3, h4, h5, h6, [role=heading]').length,
      maxAncho: s.maxWidth, rellenoV: s.paddingTop, rellenoH: s.paddingLeft, contenido: Math.round(q.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight)),
      ind: !!ind, dibujo: svg ? Math.round(svg.getBoundingClientRect().width) + 'px' : null, dibujoGap: ind ? getComputedStyle(ind).marginBottom : null,
      icono: svg ? getComputedStyle(svg).color : null,
      svgSinAriaHidden: svg ? !svg.hasAttribute('aria-hidden') : null, svgOculta: !!(svg && svg.closest('[aria-hidden=true]') && r.contains(svg.closest('[aria-hidden=true]'))),
      titulo: t ? t.tagName : null, tituloColor: t ? getComputedStyle(t).color : null, tituloLetra: t ? getComputedStyle(t).fontSize : null,
      tituloMargen: t ? getComputedStyle(t).marginTop : null, tituloTab: t ? t.tabIndex : null,
      desc: !!d, descColor: d ? getComputedStyle(d).color : null, descLetra: d ? getComputedStyle(d).fontSize : null, textoGap: d ? getComputedStyle(d).marginTop : null,
      acciones: !!acc, accionesGap: acc ? getComputedStyle(acc).marginTop : null, accionGap: acc ? getComputedStyle(acc).columnGap : null,
      accionesAncho: acc ? Math.round(acc.getBoundingClientRect().width) : null,
      fuera: document.activeElement === document.body || !r.contains(document.activeElement) };
    // El círculo de un spot pinta con var(--spot-accent): se resuelve en un elemento de prueba dentro del indicador y se quita
    if (ind) { var i = document.createElement('i'); i.style.color = 'var(--spot-accent)'; ind.appendChild(i); o.acento = getComputedStyle(i).color; i.remove() }
    [['principal', '[data-dsdd-empty-state-primary]'], ['secundaria', '[data-dsdd-empty-state-secondary]']].forEach(function(p){
      var b = r.querySelector(p[1]); if (!b) return; var x = getComputedStyle(b), k = b.getBoundingClientRect();
      o[p[0] + 'Tag'] = b.tagName; o[p[0] + 'Tipo'] = b.getAttribute('type'); o[p[0] + 'Clases'] = String(b.className);
      o[p[0] + 'Bg'] = x.backgroundColor; o[p[0] + 'Texto'] = x.color; o[p[0] + 'Borde'] = x.borderTopColor; o[p[0] + 'MinAlto'] = x.minHeight;
      o[p[0] + 'Letra'] = x.fontSize; o[p[0] + 'X'] = Math.round(k.left); o[p[0] + 'Y'] = Math.round(k.top); o[p[0] + 'Ancho'] = Math.round(k.width) });
    return o
  }`
  const ARGS_ARBOL = { illustration: 'cart' }

  // --- config.size, en los dos temas: colores del bloque y de la ilustración, medidas y letra de sus tokens; y las dos acciones son
  // DsButton primary y secondary con la talla de la anatomía (regla 31): sus colores, su alto y su letra son los tokens del Button
  await porValor('EmptyState', h, size, { temas: ['', 'coppel-dark'], args: ARGS_ARBOL, leer,
    esperado: (v, tema) => {
      const p = `empty-state.size.${v}`, b = `button.size.${TALLA[v]}`
      const e = {
        tituloColor: token('empty-state.title.text.default', tema), descColor: token('empty-state.description.text.default', tema),
        icono: token('empty-state.illustration.icon.default', tema), acento: token('empty-state.illustration.accent', tema),
        maxAncho: px(token(`${p}.max-width`)), rellenoV: px(token(`${p}.padding-vertical`)), rellenoH: px(token(`${p}.padding-horizontal`)),
        dibujo: px(token(`${p}.illustration-size`)), dibujoGap: px(token(`${p}.illustration-gap`)),
        tituloLetra: letra(`${p}.title-typography`).escritorio, descLetra: letra(`${p}.description-typography`).escritorio, tituloMargen: '0px',
        textoGap: px(token(`${p}.text-gap`)), accionesGap: px(token(`${p}.actions-gap`)), accionGap: px(token(`${p}.action-gap`)),
      }
      for (const [parte, variante] of [['principal', 'primary'], ['secundaria', 'secondary']]) {
        const g = grupos[variante]
        Object.assign(e, { [`${parte}Tag`]: 'BUTTON', [`${parte}Tipo`]: 'button', [`${parte}Bg`]: token(`${g}.bg.default`, tema), [`${parte}Borde`]: token(`${g}.border.default`, tema),
          [`${parte}Texto`]: token(`${g}.text.default`, tema), [`${parte}MinAlto`]: px(token(`${b}.height`)), [`${parte}Letra`]: px(token(`${b}.font-size`)) })
      }
      return e
    },
  })

  // --- Regla 31: además de sus valores (arriba: variante y talla por sus colores, su alto y su letra), las acciones llevan la receta del
  // Button del paquete, que las marca con su clase dsdd-button (Chakra no pone clases de variante: la variante la prueban los valores)
  for (const v of size.values) {
    const r = await medir(h, { ...ARGS_ARBOL, size: v }, '', leer)
    comprobar(`EmptyState ${v}: las dos acciones son el DsButton del paquete (clase de su receta)`,
      !!r && /\bdsdd-button\b/.test(r.principalClases || '') && /\bdsdd-button\b/.test(r.secundariaClases || ''), r && `${r.principalClases} · ${r.secundariaClases}`)
  }

  // --- accessibility.role (status), la ilustración oculta y el foco
  const base = await medir(h, ARGS_ARBOL, '', leer)
  comprobar('EmptyState: el bloque es un div con role=status', !!base && base.tag === 'DIV' && base.rol === 'status', base && `${base.tag} ${base.rol}`)
  // El SVG de la historia llega SIN aria-hidden: si queda oculto es porque el componente lo envuelve en un indicador aria-hidden
  comprobar('EmptyState data.illustration: decorativa, oculta al lector por el indicador (el SVG no trae aria-hidden propio)',
    !!base && base.svgSinAriaHidden === true && base.svgOculta === true, base && `sin aria-hidden propio: ${base.svgSinAriaHidden} · oculta: ${base.svgOculta}`)
  comprobar('EmptyState: al pintarse no mueve el foco', !!base && base.fuera === true, base && String(base.fuera))
  const sinIlu = await medir(h, { illustration: 'ninguna', size: 'sm' }, '', leer)
  comprobar('EmptyState sin data.illustration: no pinta el indicador y empieza por el título', !!sinIlu && sinIlu.ind === false && sinIlu.titulo === 'H2', sinIlu && `${sinIlu.ind} ${sinIlu.titulo}`)
  // El título se puede enfocar desde el producto (tabIndex -1), sin entrar en el orden de Tab
  const enfocado = await tras(`function(v){ v.querySelector('[data-dsdd-empty-state-title]').focus() }`,
    `function(v){ var t = v.querySelector('[data-dsdd-empty-state-title]'); return document.activeElement === t && t.tabIndex === -1 }`)
  comprobar('EmptyState: el título se enfoca por código (tabIndex -1)', enfocado === true, String(enfocado))

  // --- accessibility.headingLevel: el título es un encabezado de ese nivel en el árbol de accesibilidad de Chrome, de 2 a 6
  await porAccesible('EmptyState', h, 'headingLevel', { args: ARGS_ARBOL, valores: [2, 3, 4, 5, 6], rol: 'heading', texto: 'Tu carrito' })
  // Fuera de 2 a 6 se queda en h2 y avisa
  for (const n of [1, 7]) {
    const desde = avisos.length, r = await medir(h, { ...ARGS_ARBOL, headingLevel: n }, '', leer)
    await new Promise((ok) => setTimeout(ok, 200))
    const avisado = avisos.slice(desde).some((a) => String(a).includes('headingLevel'))
    comprobar(`EmptyState headingLevel=${n}: se queda en h2 y avisa en la consola`, !!r && r.titulo === 'H2' && avisado, r && `${r.titulo} · aviso: ${avisado}`)
  }

  // --- events: pulsar cada acción emite su evento, sin cruzarse; y con el teclado (accessibility.keyboard: activate), Enter y Espacio
  await medir(h, ARGS_ARBOL, '', leer)
  const clicP = await tras(`function(v){ v.querySelector('[data-dsdd-empty-state-primary]').click() }`, EVENTOS)
  comprobar('EmptyState: pulsar la principal emite events.onPrimaryActionPress (y solo ese)', clicP === 'onPrimaryActionPress', clicP)
  await medir(h, ARGS_ARBOL, '', leer)
  const clicS = await tras(`function(v){ v.querySelector('[data-dsdd-empty-state-secondary]').click() }`, EVENTOS)
  comprobar('EmptyState: pulsar la secundaria emite events.onSecondaryActionPress (y solo ese)', clicS === 'onSecondaryActionPress', clicS)
  for (const [parte, sel, ev] of [['principal', 'primary', 'onPrimaryActionPress'], ['secundaria', 'secondary', 'onSecondaryActionPress']]) {
    for (const [k, code, text] of [['Enter', 'Enter', '\r'], [' ', 'Space', ' ']]) {
      await medir(h, ARGS_ARBOL, '', leer)
      await tras(`function(v){ v.querySelector('[data-dsdd-empty-state-${sel}]').focus() }`, 'function(){ return true }')
      await tecla(k, code, text)
      const r = await tras('function(){}', EVENTOS)
      comprobar(`EmptyState teclado: ${code} en la ${parte} emite ${ev}`, r === ev, r)
    }
  }
  // Tab: de la principal a la secundaria
  await medir(h, ARGS_ARBOL, '', leer)
  await tras(`function(v){ v.querySelector('[data-dsdd-empty-state-primary]').focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab')
  const trasTab = await tras('function(){}', `function(v){ return document.activeElement === v.querySelector('[data-dsdd-empty-state-secondary]') }`)
  comprobar('EmptyState teclado: Tab lleva de la principal a la secundaria', trasTab === true, String(trasTab))
  cubre('empty-state', 'config.size', 'events.onPrimaryActionPress', 'events.onSecondaryActionPress')

  // --- Límites del contrato: sin acciones, solo la secundaria (no sale, y avisa), sin descripción y título vacío
  const sinAcc = await medir(h, { ...ARGS_ARBOL, primaryActionLabel: '', secondaryActionLabel: '' }, '', leer)
  comprobar('EmptyState sin acciones: ni botones ni grupo de acciones', !!sinAcc && sinAcc.botones === 0 && sinAcc.acciones === false && sinAcc.titulo === 'H2', sinAcc && `${sinAcc.botones} botones · grupo ${sinAcc.acciones}`)
  let desde = avisos.length
  const soloSec = await medir(h, { ...ARGS_ARBOL, primaryActionLabel: '' }, '', leer)
  await new Promise((ok) => setTimeout(ok, 200))
  let avisado = avisos.slice(desde).some((a) => String(a).includes('secondaryActionLabel sin primaryActionLabel'))
  comprobar('EmptyState solo con data.secondaryActionLabel: la secundaria no sale sin principal, y avisa', !!soloSec && soloSec.botones === 0 && soloSec.acciones === false && avisado,
    soloSec && `${soloSec.botones} botones · aviso: ${avisado}`)
  const soloPri = await medir(h, { ...ARGS_ARBOL, secondaryActionLabel: '' }, '', leer)
  comprobar('EmptyState solo con la principal: un botón, el primary', !!soloPri && soloPri.botones === 1 && /\bdsdd-button\b/.test(soloPri.principalClases || '') && igualColor(soloPri.principalBg, token(`${grupos.primary}.bg.default`)), soloPri && `${soloPri.botones} ${soloPri.principalBg}`)
  const sinDesc = await medir(h, { ...ARGS_ARBOL, description: '' }, '', leer)
  comprobar('EmptyState sin data.description: no pinta el texto, y el título y las acciones siguen', !!sinDesc && sinDesc.desc === false && sinDesc.titulo === 'H2' && sinDesc.botones === 2, sinDesc && `${sinDesc.desc} ${sinDesc.titulo} ${sinDesc.botones}`)
  desde = avisos.length
  const sinTit = await medir(h, { ...ARGS_ARBOL, title: '' }, '', leer)
  await new Promise((ok) => setTimeout(ok, 200))
  avisado = avisos.slice(desde).some((a) => String(a).includes('falta title'))
  comprobar('EmptyState con data.title vacío: no pinta un encabezado vacío, sigue siendo status y avisa', !!sinTit && sinTit.encabezados === 0 && sinTit.rol === 'status' && sinTit.desc === true && avisado,
    sinTit && `${sinTit.encabezados} encabezados · ${sinTit.rol} · aviso: ${avisado}`)

  // --- Restricción del contrato (warning): lg sin ilustración avisa; lg con ilustración y sm sin ella, no
  for (const [args, debe, que] of [[{ size: 'lg', illustration: 'ninguna' }, true, 'lg sin ilustración avisa'], [{ size: 'lg', illustration: 'cart' }, false, 'lg con ilustración no avisa'],
    [{ size: 'sm', illustration: 'ninguna' }, false, 'sm sin ilustración no avisa']]) {
    desde = avisos.length
    const r = await medir(h, args, '', leer)
    await new Promise((ok) => setTimeout(ok, 200))
    avisado = avisos.slice(desde).some((a) => String(a).includes('size lg sin illustration'))
    comprobar(`EmptyState restricción del contrato: ${que}`, !!r && r.hay === true && avisado === debe, r && `aviso: ${avisado}`)
  }

  // --- Geometría de las acciones: en fila mientras caben, centradas y a su ancho; si no caben, apiladas a todo el ancho, la principal arriba
  const fila = await medir(h, ARGS_ARBOL, '', leer)
  comprobar('EmptyState acciones en escritorio: en una fila, la principal a la izquierda, sin estirarse al ancho del bloque',
    !!fila && fila.principalY === fila.secundariaY && fila.principalX < fila.secundariaX && fila.accionesAncho < fila.contenido,
    fila && `y ${fila.principalY}/${fila.secundariaY} · x ${fila.principalX}/${fila.secundariaX} · grupo ${fila.accionesAncho} de ${fila.contenido}`)
  await ventana(MOVIL)
  const largas = { ...ARGS_ARBOL, primaryActionLabel: 'Ver todos los productos', secondaryActionLabel: 'Ver todas las categorias' }
  const pila = await medir(h, largas, '', leer)
  await ventana()
  comprobar('EmptyState acciones que no caben: apiladas a todo el ancho del bloque, la principal arriba',
    !!pila && pila.principalY < pila.secundariaY && pila.principalAncho === pila.contenido && pila.secundariaAncho === pila.contenido,
    pila && `y ${pila.principalY}/${pila.secundariaY} · anchos ${pila.principalAncho}/${pila.secundariaAncho} de ${pila.contenido}`)
}
