// Comprobaciones en Chrome del componente vivo «card» (DsCard, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus utilidades;
// cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato. La historia pinta la tarjeta de un
// pedido en una caja de ancho fijo: título, texto y, si no se pulsa, un DsButton en las acciones.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porAccesible, tecla, movimiento, avisos }) {
  const c = contrato('card'), h = 'componentes-contenedores-card-web--principal'
  const variant = de(c, 'config', 'variant'), padding = de(c, 'config', 'padding')
  // La sombra calculada empieza por el color y el token por las medidas: se comparan las dos partes
  const sombra = (s) => { const m = String(s).match(/rgba?\([^)]*\)/); return m ? { color: m[0], medidas: String(s).replace(m[0], '').trim() } : { color: null, medidas: String(s) } }
  const igualSombra = (a, b) => { const x = sombra(a), y = sombra(b); return !!x.color && igualColor(x.color, y.color) && x.medidas === y.medidas }
  const LEER = `function(v){ var r = v.querySelector('[data-dsdd-card]'); if (!r) return null; var s = getComputedStyle(r), b = r.getBoundingClientRect(), caja = v.querySelector('[data-dsdd-caja]'),
      t = r.querySelector('[data-dsdd-card-title]'), e = r.querySelector('[data-dsdd-card-enlace]'), tx = r.querySelector('[data-dsdd-card-texto]'), ul = r.querySelector('[data-dsdd-card-body] > ul'),
      li = ul && ul.querySelector('[data-dsdd-list-item] [id$=-titulo]'), bl = parseFloat(s.borderLeftWidth), bt = tx && tx.getBoundingClientRect(),
      enPunto = bt ? document.elementFromPoint(bt.left + bt.width / 2, bt.top + bt.height / 2) : null, nombre = r.getAttribute('aria-labelledby');
    return { rol: r.getAttribute('role'), clase: r.className, variante: r.getAttribute('data-variant'), nombre: nombre ? (document.getElementById(nombre) || {}).textContent : r.getAttribute('aria-label'),
      partes: [].slice.call(r.children).map(function(x){ return x.hasAttribute('data-dsdd-card-header') ? 'header' : x.hasAttribute('data-dsdd-card-body') ? 'body' : x.hasAttribute('data-dsdd-card-footer') ? 'footer' : x.hasAttribute('data-dsdd-card-enlace') ? 'enlace' : x.tagName }).join(','),
      titulo: t ? t.tagName + ':' + t.textContent : null, enlace: e ? e.tagName : null, href: e ? e.getAttribute('href') : null, enlaceNombre: e ? (e.getAttribute('aria-label') || e.textContent) : null,
      enlaceDis: e ? (e.disabled === true || e.getAttribute('aria-disabled') === 'true') : null, enlaceEnTitulo: !!(e && t && t.contains(e)), cubre: enPunto ? (enPunto === e ? 'enlace' : enPunto.tagName) : null,
      boton: !!r.querySelector('[data-dsdd-card-footer] .dsdd-button'), botonRadio: (function(){ var btn = r.querySelector('[data-dsdd-card-footer] .dsdd-button'); return btn ? getComputedStyle(btn).borderTopLeftRadius : null })(),
      fondo: s.backgroundColor, borde: s.borderTopColor, grosor: s.borderTopWidth, radio: s.borderTopLeftRadius, sombra: s.boxShadow, opacidad: s.opacity, cursor: s.cursor,
      relleno: s.paddingTop + ' ' + s.paddingLeft, hueco: s.rowGap, trans: s.transitionProperty, dur: s.transitionDuration,
      ancho: caja ? Math.round(b.width) === Math.round(caja.getBoundingClientRect().width) : null, tituloIzq: t ? Math.round(t.getBoundingClientRect().left - b.left - bl) : null,
      sangre: ul ? Math.round(ul.getBoundingClientRect().left - b.left - bl) + ',' + Math.round(b.right - bl - ul.getBoundingClientRect().right) : null,
      filaAlineada: li && t ? Math.round(li.getBoundingClientRect().left - t.getBoundingClientRect().left) : null } }`

  // --- Semántica: un grupo nombrado por su título (un h3), con la cabecera, el cuerpo y las acciones en ese orden; el botón de las acciones
  // es el DsButton que pone quien la usa
  const base = await medir(h, {}, '', LEER)
  comprobar('Card: un grupo con la clase de su receta, nombrado por el título de la cabecera', !!base && base.rol === 'group' && /\bdsdd-card__root\b/.test(base.clase) && base.nombre === 'Pedido 4521' && base.titulo === 'H3:Pedido 4521', base && `${base.rol} ${base.nombre} ${base.titulo}`)
  comprobar('Card: cabecera, cuerpo y acciones, en ese orden; sin enlace si no se pulsa', !!base && base.partes === 'header,body,footer' && base.enlace === null && base.boton, base && base.partes)
  comprobar('Card: el botón de acciones usa la receta real de DsButton (button.radius)', !!base && base.botonRadio === px(token('button.radius')), base && String(base.botonRadio))
  comprobar('Card: ocupa el ancho de su contenedor (geometría)', !!base && base.ancho === true, base && String(base.ancho))
  // --- config.variant, en los dos temas: outline, el fondo y el borde de card.outline.*; elevated, el fondo y la sombra de card.elevated.*
  // y un borde sin color del mismo grosor
  await porValor('Card', h, variant, { temas: ['', 'coppel-dark'], leer: LEER, esperado: (v, tema) => (v === 'outline'
    ? { fondo: token('card.outline.bg.default', tema), borde: token('card.outline.border.default', tema), grosor: px(token('card.border-width')), radio: px(token('card.radius')), sombra: 'none' }
    : { fondo: token('card.elevated.bg.default', tema), grosor: px(token('card.border-width')), radio: px(token('card.radius')) }) })
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { variant: 'elevated' }, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`Card elevated${t}: la sombra de card.elevated.shadow y el borde sin color`, !!r && igualSombra(r.sombra, token('card.elevated.shadow', tema)) && igualColor(r.borde, 'rgba(0, 0, 0, 0)'), r && `${r.sombra} ${r.borde}`)
  }
  // --- config.padding: el relleno (la variable --card-padding) y la separación entre partes, de card.padding.* y card.gap.*; el título empieza tras el
  // borde y el relleno
  await porValor('Card', h, padding, { leer: LEER, esperado: (p) => ({ relleno: `${px(token(`card.padding.${p}`))} ${px(token(`card.padding.${p}`))}`, hueco: px(token(`card.gap.${p}`)), tituloIzq: token(`card.padding.${p}`) }) })
  // Una lista de filas ListItem del tamaño del relleno va a sangre (de borde a borde) y el título de cada fila empieza donde el de la tarjeta
  await porValor('Card', h, padding, { args: { lista: true }, leer: LEER, esperado: () => ({ sangre: '0,0', filaAlineada: 0 }) })

  // --- config.pressable: el enlace va en el título (un button, o un a con href), y su ::before cubre la tarjeta: en el centro del texto del
  // cuerpo está el enlace. Sin acciones (no se pulsan una dentro de otra)
  await porBooleano('Card', h, de(c, 'config', 'pressable'), { args: { acciones: false } })
  const pul = await medir(h, { pressable: true, acciones: false }, '', LEER)
  comprobar('Card pressable: un button en el título, nombrado por el título, que cubre la tarjeta entera', !!pul && pul.enlace === 'BUTTON' && pul.enlaceEnTitulo && pul.enlaceNombre === 'Pedido 4521' && pul.cubre === 'enlace' && pul.cursor === 'pointer', pul && `${pul.enlace} ${pul.enlaceNombre} ${pul.cubre}`)
  const conHref = await medir(h, { pressable: true, acciones: false, enlace: true }, '', LEER)
  comprobar('Card pressable con href: el enlace del título es un a con su destino, y cubre la tarjeta', !!conHref && conHref.enlace === 'A' && conHref.href === '#pedido-4521' && conHref.cubre === 'enlace', conHref && `${conHref.enlace} ${conHref.href} ${conHref.cubre}`)
  comprobar('Card sin pressable: el texto del cuerpo es solo texto', !!base && base.cubre === 'SPAN', base && base.cubre)
  // Sin título, con accessibility.label: el enlace va solo, nombrado por aria-label, y cubre la tarjeta igual
  const sinTit = await medir(h, { pressable: true, acciones: false, titulo: '', 'aria-label': 'Ver el pedido 4521' }, '', LEER)
  comprobar('Card pressable sin título, con aria-label: el enlace va solo, con ese nombre, y cubre la tarjeta', !!sinTit && sinTit.titulo === null && sinTit.partes === 'body,enlace' && sinTit.enlaceNombre === 'Ver el pedido 4521' && sinTit.cubre === 'enlace' && sinTit.nombre === 'Ver el pedido 4521', sinTit && `${sinTit.partes} ${sinTit.enlaceNombre}`)

  // --- events.onPress: al pulsar en cualquier punto de la tarjeta (el texto del cuerpo), y con el teclado
  const PULSAR = `function(v){ var tx = v.querySelector('[data-dsdd-card-texto]').getBoundingClientRect(); document.elementFromPoint(tx.left + tx.width / 2, tx.top + tx.height / 2).click() }`
  for (const enlace of [false, true]) {
    await medir(h, { pressable: true, acciones: false, enlace }, '', 'function(){ return true }')
    const ev = await tras(PULSAR, EVENTOS)
    comprobar(`Card pressable${enlace ? ' con href' : ''}: pulsar en el cuerpo emite onPress`, ev === 'onPress', ev)
  }
  await medir(h, {}, '', 'function(){ return true }')
  comprobar('Card sin pressable: pulsar en el cuerpo no emite nada', (await tras(PULSAR, EVENTOS)) === '')
  const ACTIVO = `function(v){ var d = document.activeElement, r = v.querySelector('[data-dsdd-card]'); return d && r && r.contains(d) ? (d.hasAttribute('data-dsdd-card-enlace') ? 'enlace:' : '') + d.tagName + (d.closest('.dsdd-button') || d.classList.contains('dsdd-button') ? ':boton' : '') : 'fuera' }`
  const conTab = async (args) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
    return tras('function(){}', ACTIVO)
  }
  const ANILLO = `function(v){ var s = getComputedStyle(v.querySelector('[data-dsdd-card]')); return { estilo: s.outlineStyle, ancho: s.outlineWidth, color: s.outlineColor, desfase: s.outlineOffset } }`
  comprobar('Card pressable teclado: Tab llega al enlace del título', (await conTab({ pressable: true, acciones: false })) === 'enlace:BUTTON')
  const anillo = await tras('function(){}', ANILLO)
  comprobar('Card foco de teclado: el anillo en la raíz, de card.focus-ring-width, card.focus-ring y card.focus-ring-offset', !!anillo && anillo.estilo === 'solid' && anillo.ancho === px(token('card.focus-ring-width')) && igualColor(anillo.color, token('card.focus-ring')) && anillo.desfase === px(token('card.focus-ring-offset')), anillo && JSON.stringify(anillo))
  await tecla('Enter', 'Enter', '\r')
  comprobar('Card pressable teclado: Intro emite onPress', (await tras('function(){}', EVENTOS)) === 'onPress')
  comprobar('Card pressable con href teclado: Tab llega al a del título', (await conTab({ pressable: true, acciones: false, enlace: true })) === 'enlace:A')
  await tecla('Enter', 'Enter', '\r')
  comprobar('Card pressable con href teclado: Intro emite onPress', (await tras('function(){}', EVENTOS)) === 'onPress')
  comprobar('Card sin pressable teclado: Tab va a sus acciones (el DsButton)', (await conTab({})) === 'BUTTON:boton')
  const sinAnillo = await tras('function(){}', ANILLO)
  comprobar('Card sin pressable: el foco en sus acciones no pinta el anillo de la tarjeta', !!sinAnillo && sinAnillo.estilo === 'none', sinAnillo && sinAnillo.estilo)

  // --- Cursor encima y pulsado (contract interactions): el borde y el fondo de card.outline.*.hover y .active en la tarjeta que se pulsa,
  // en los dos temas (los estados de la receta, con data-hover y data-active); ni en la que no se pulsa ni en la deshabilitada
  const HOVER = `function(v){ v.querySelector('[data-dsdd-card]').setAttribute('data-hover', '') }`
  const ACTIVE = `function(v){ var r = v.querySelector('[data-dsdd-card]'); r.removeAttribute('data-hover'); r.setAttribute('data-active', '') }`
  for (const tema of ['', 'coppel-dark']) {
    await medir(h, { pressable: true, acciones: false }, tema, LEER)
    const enc = await tras(HOVER, LEER), act = await tras(ACTIVE, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`Card pressable hover${t}: card.outline.border.hover y card.outline.bg.hover`, !!enc && igualColor(enc.borde, token('card.outline.border.hover', tema)) && igualColor(enc.fondo, token('card.outline.bg.hover', tema)), enc && `${enc.borde} ${enc.fondo}`)
    comprobar(`Card pressable pulsada${t}: card.outline.border.active y card.outline.bg.active`, !!act && igualColor(act.borde, token('card.outline.border.active', tema)) && igualColor(act.fondo, token('card.outline.bg.active', tema)), act && `${act.borde} ${act.fondo}`)
  }
  for (const [que, args, borde] of [['sin pressable', {}, 'card.outline.border.default'], ['deshabilitada', { pressable: true, disabled: true, acciones: false }, 'card.outline.border.disabled']]) {
    await medir(h, args, '', LEER)
    const enc = await tras(HOVER, LEER), act = await tras(ACTIVE, LEER)
    comprobar(`Card ${que}: ni el cursor ni el pulsado cambian el borde`, !!enc && !!act && igualColor(enc.borde, token(borde)) && igualColor(act.borde, token(borde)), enc && `${enc.borde} ${act.borde}`)
  }
  // --- La transición del borde; con «reducir movimiento», no anima (propiedad y duración juntas)
  const anima = (r) => !!r && r.trans !== 'none' && parseFloat(r.dur) > 0
  comprobar('Card: el borde cambia con card.transition-duration', anima(pul) && /border-color/.test(pul.trans) && pul.dur === `${token('card.transition-duration') / 1000}s`, pul && `${pul.trans} ${pul.dur}`)
  await movimiento('reduce')
  const reduce = await medir(h, { pressable: true, acciones: false }, '', LEER)
  comprobar('Card «reducir movimiento»: la tarjeta no anima', !!reduce && !anima(reduce), reduce && `${reduce.trans} ${reduce.dur}`)
  await movimiento()

  // --- state.disabled (solo con pressable): atenuada con card.disabled-opacity y el borde disabled, en los dos temas; el foco la salta y
  // pulsarla no emite nada; con href, un a sin destino, con role link y aria-disabled
  await porBooleano('Card', h, de(c, 'state', 'disabled'), { args: { pressable: true, acciones: false } })
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { pressable: true, disabled: true, acciones: false }, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`Card disabled${t}: card.disabled-opacity, card.outline.border.disabled y card.outline.bg.disabled`, !!r && r.opacidad === String(token('card.disabled-opacity')) && igualColor(r.borde, token('card.outline.border.disabled', tema)) && igualColor(r.fondo, token('card.outline.bg.disabled', tema)) && r.enlaceDis === true && r.cursor === 'not-allowed', r && `${r.opacidad} ${r.borde} ${r.cursor}`)
  }
  for (const enlace of [false, true]) {
    const args = { pressable: true, disabled: true, acciones: false, enlace }
    comprobar(`Card disabled${enlace ? ' con href' : ''}: Tab la salta`, (await conTab(args)) === 'fuera')
    await medir(h, args, '', 'function(){ return true }')
    const ev = await tras(PULSAR, EVENTOS)
    comprobar(`Card disabled${enlace ? ' con href' : ''}: pulsarla no emite nada`, ev === '', ev)
  }
  const disHref = await medir(h, { pressable: true, disabled: true, acciones: false, enlace: true }, '', `function(v){ var a = v.querySelector('[data-dsdd-card-enlace]'); return a.tagName + ' ' + a.getAttribute('href') + ' ' + a.getAttribute('role') + ' ' + a.getAttribute('aria-disabled') }`)
  comprobar('Card disabled con href: un a sin destino, con role link y aria-disabled', disHref === 'A null link true', disHref)

  // --- Restricciones del contrato (severity error): se cumplen y avisan
  let n0 = avisos.length
  const elev = await medir(h, { variant: 'elevated', pressable: true, acciones: false }, '', LEER)
  comprobar('Card elevated con pressable: se pinta outline (borde de card.outline.border.default, sin sombra) y avisa',
    !!elev && elev.variante === 'outline' && igualColor(elev.borde, token('card.outline.border.default')) && elev.sombra === 'none' && avisos.slice(n0).some((x) => /DsCard: una tarjeta que se pulsa necesita un borde de 3:1/.test(String(x))), elev && `${elev.variante} ${elev.sombra}`)
  n0 = avisos.length
  const disSin = await medir(h, { disabled: true }, '', LEER)
  comprobar('Card disabled sin pressable: no se atenúa ni cambia, y avisa', !!disSin && disSin.opacidad === '1' && igualColor(disSin.borde, token('card.outline.border.default')) && avisos.slice(n0).some((x) => /DsCard: solo se deshabilita una tarjeta que se pulsa/.test(String(x))), disSin && `${disSin.opacidad}`)
  // Las reglas «never» que se pueden ver: acciones en una tarjeta que se pulsa, y una tarjeta que se pulsa sin nombre
  const avisa = async (que, args, patron) => { const n = avisos.length; await medir(h, args, '', LEER); comprobar(que, avisos.slice(n).some((x) => patron.test(String(x))), avisos.slice(n).join(' | ').slice(0, 100)) }
  await avisa('Card pressable con acciones: avisa', { pressable: true, acciones: true }, /DsCard: una tarjeta que se pulsa entera no lleva acciones/)
  await avisa('Card pressable sin título ni aria-label: avisa', { pressable: true, acciones: false, titulo: '' }, /DsCard: una tarjeta que se pulsa necesita un DsCard.Title o aria-label/)
  n0 = avisos.length
  await medir(h, { pressable: true, acciones: false }, '', LEER)
  comprobar('Card pressable con título y sin acciones: no avisa', !avisos.slice(n0).some((x) => /DsCard:/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))
  // Textos vacíos: sin título, el grupo no tiene cabecera ni aria-labelledby; con el cuerpo vacío, la tarjeta sigue entera
  const vacia = await medir(h, { titulo: '', texto: '' }, '', LEER)
  comprobar('Card sin título y con el cuerpo vacío: sin cabecera ni aria-labelledby, con el cuerpo y las acciones', !!vacia && vacia.partes === 'body,footer' && vacia.nombre === null, vacia && `${vacia.partes} ${vacia.nombre}`)

  // --- accessibility.label: en la raíz, y también en el enlace cuando se pulsa
  await porAccesible('Card', h, 'label')
  await porAccesible('Card pressable', h, 'label', { args: { pressable: true, acciones: false } })

  cubre('card', 'config.variant', 'config.padding', 'events.onPress')
}
