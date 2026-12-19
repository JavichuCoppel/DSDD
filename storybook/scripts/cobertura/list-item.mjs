// Comprobaciones en Chrome del componente vivo «list-item» (DsListItem, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato. La historia pinta
// dos filas en un ul: la primera con los controles y una segunda fija («Direcciones»), con el mismo inicio, final y tamaño.
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, movimiento, avisos }) {
  const c = contrato('list-item'), h = 'componentes-contenedores-listitem-web--principal'
  const size = de(c, 'config', 'size'), leading = de(c, 'config', 'leading'), trailing = de(c, 'config', 'trailing')
  const LEER = `function(v){ var li = v.querySelector('[data-dsdd-list-item]'); if (!li) return null; var f = li.querySelector('[data-dsdd-list-item-fila]'), s = getComputedStyle(f), b = f.getBoundingClientRect(),
      ini = f.querySelector('[data-dsdd-list-item-inicio]'), isv = ini && ini.querySelector(':scope > svg'), av = f.querySelector('[data-dsdd-avatar]'), im = f.querySelector('[data-dsdd-image]'), imgEl = im && im.querySelector('img'),
      tit = f.querySelector('[id$=-titulo]'), desc = f.querySelector('[id$=-descripcion]'), sob = f.querySelector('[id$=-texto]'), fin = f.querySelector('[id$=-final]'), fl = f.querySelector('[data-dsdd-list-item-flecha] svg'),
      chk = f.querySelector('[data-dsdd-checkbox]'), chkC = chk && chk.querySelector('[data-part=control]'), sw = f.querySelector('[data-dsdd-switch]'), swC = sw && sw.querySelector('[data-part=control]'),
      inp = f.querySelector('input'), d = li.querySelector(':scope > .dsdd-divider'), lab = (f.getAttribute('aria-labelledby') || '').split(' ').map(function(x){ var e = document.getElementById(x); return e ? e.textContent : '' }).join(' '),
      des = (f.getAttribute('aria-describedby') || '').split(' ').filter(Boolean).map(function(x){ var e = document.getElementById(x); return e ? e.textContent : '?' }).join('|');
    var o = { liTag: li.tagName, padre: li.parentElement.tagName, clase: li.className, filaTag: f.tagName, href: f.getAttribute('href'), tipo: f.getAttribute('type'), desactivado: f.disabled === true, ariaDis: f.getAttribute('aria-disabled'),
      nombre: f.getAttribute('aria-label') || lab, describe: des, liNombre: li.getAttribute('aria-label'), foco: f.tabIndex,
      fondo: s.backgroundColor, color: s.color, minAlto: s.minHeight, alto: b.height, rellenoX: s.paddingLeft, rellenoY: s.paddingTop, hueco: s.columnGap, cursor: s.cursor, trans: s.transitionProperty, dur: s.transitionDuration,
      tituloLetra: tit ? getComputedStyle(tit).fontSize : null, tituloPeso: tit ? getComputedStyle(tit).fontWeight : null, tituloColor: tit ? getComputedStyle(tit).color : null,
      descLetra: desc ? getComputedStyle(desc).fontSize : null, descPeso: desc ? getComputedStyle(desc).fontWeight : null, descColor: desc ? getComputedStyle(desc).color : null,
      sobre: sob ? sob.textContent : null, sobreLetra: sob ? getComputedStyle(sob).fontSize : null, sobrePeso: sob ? getComputedStyle(sob).fontWeight : null,
      final: fin ? fin.textContent : null, finalColor: fin ? getComputedStyle(fin).color : null,
      inicio: av ? 'avatar' : im ? 'image' : isv ? 'icon' : ini ? 'otro' : 'none', iconoLado: isv ? getComputedStyle(isv).width + 'x' + getComputedStyle(isv).height : null, iconoColor: isv ? getComputedStyle(isv).color : null, iconoOculto: ini ? ini.getAttribute('aria-hidden') : null,
      avatarLado: av ? getComputedStyle(av).width : null, avatarOculto: av ? av.getAttribute('aria-hidden') : null,
      imagenLado: im ? Math.round(im.getBoundingClientRect().width) + 'x' + Math.round(im.getBoundingClientRect().height) : null, imagenClase: im ? im.className : null, imagenFondo: im ? getComputedStyle(im).backgroundColor : null, imagenAlt: imgEl ? imgEl.getAttribute('alt') : null,
      flecha: fl ? fl.querySelector('path').getAttribute('d') : null, flechaLado: fl ? getComputedStyle(fl).width : null, flechaColor: fl ? getComputedStyle(fl).color : null,
      control: chk ? 'checkbox' : sw ? 'switch' : null, controlLado: chkC ? getComputedStyle(chkC).width : swC ? getComputedStyle(swC).width + 'x' + getComputedStyle(swC).height : null,
      marcado: inp ? inp.checked : null, inpDesactivado: inp ? inp.disabled : null, inpRol: inp ? (inp.getAttribute('role') || inp.type) : null };
    if (d) { var sd = getComputedStyle(d), bd = d.getBoundingClientRect(), bl = li.getBoundingClientRect(); o.linea = JSON.stringify({ color: sd.borderTopColor, grosor: sd.borderTopWidth, abajo: Math.round(bl.bottom - bd.bottom), ancho: Math.round(bd.width) === Math.round(bl.width), debajo: bd.top >= b.bottom - 0.5 }) } else o.linea = null;
    return o }`
  const j = (x) => (x ? JSON.parse(x) : null)

  // --- Semántica: un li dentro del ul de quien la usa; con la flecha, un button (o un a con href) que ocupa toda la fila
  const base = await medir(h, {}, '', LEER)
  comprobar('ListItem: un li dentro de un ul, con la clase de su receta', !!base && base.liTag === 'LI' && base.padre === 'UL' && /\bdsdd-list-item__root\b/.test(base.clase), base && `${base.liTag} ${base.padre} ${base.clase}`)
  comprobar('ListItem chevron: la fila es un button que ocupa todo el li, nombrado por el título y descrito por la línea de contexto, la descripción y el dato final',
    !!base && base.filaTag === 'BUTTON' && base.tipo === 'button' && base.nombre === 'Mis pedidos' && base.describe === 'Pedido 4521|Revisa el estado de tus compras|2 en camino', base && `${base.filaTag} ${base.nombre} ${base.describe}`)
  const enlace = await medir(h, { enlace: true }, '', LEER)
  comprobar('ListItem chevron con href: la fila es un a con su destino', !!enlace && enlace.filaTag === 'A' && enlace.href === '#mis-pedidos', enlace && `${enlace.filaTag} ${enlace.href}`)
  // --- config.trailing: qué va al final y qué es la fila. La flecha es el icono chevron-right de la librería, decorativo
  await porValor('ListItem', h, trailing, { leer: LEER, esperado: (t) => ({ filaTag: t === 'chevron' ? 'BUTTON' : 'DIV', control: t === 'checkbox' || t === 'switch' ? t : null,
    flecha: t === 'chevron' ? TRAZOS.siguiente.d : null, cursor: t === 'none' ? 'default' : 'pointer', foco: t === 'chevron' ? 0 : -1 }) })
  // --- config.size, en los dos temas: alto mínimo, relleno, hueco, letras e iconos de list-item.size.*; el fondo y los colores de los textos
  for (const tema of ['', 'coppel-dark']) {
    await porValor('ListItem', h, size, { temas: [tema], leer: LEER, esperado: (s) => {
      const t = (x) => px(token(`list-item.size.${s}.${x}`))
      return { minAlto: t('height'), rellenoX: t('padding-horizontal'), rellenoY: t('padding-vertical'), hueco: t('gap'), tituloLetra: t('font-size'), descLetra: t('secondary-font-size'),
        sobreLetra: t('overline-font-size'), sobrePeso: String(token('list-item.overline-font-weight')), descPeso: String(token('list-item.secondary-font-weight')),
        iconoLado: `${t('icon')}x${t('icon')}`, flechaLado: t('icon'), fondo: token('list-item.bg.default', tema), tituloColor: token('list-item.text.default', tema),
        descColor: token('list-item.secondary.text.default', tema), finalColor: token('list-item.secondary.text.default', tema), iconoColor: token('list-item.icon.default', tema), flechaColor: token('list-item.icon.default', tema),
        tituloPeso: String(token('list-item.font-weight')) } } })
  }
  const alto = await medir(h, { overline: '', description: '', trailingText: '' }, '', LEER)
  comprobar('ListItem: con solo el título mide su alto mínimo (geometría)', !!alto && Math.abs(alto.alto - token('list-item.size.md.height')) < 0.6, alto && String(alto.alto))
  // --- Hover y pulsado (contract interactions): el fondo y el texto de list-item.*.hover y .active en la fila que se pulsa (los estados
  // de la receta, con data-hover y data-active), en los dos temas; ni en la que solo enseña ni en la deshabilitada
  const HOVER = `function(v){ var f = v.querySelector('[data-dsdd-list-item-fila]'); f.setAttribute('data-hover', '') }`
  const ACTIVE = `function(v){ var f = v.querySelector('[data-dsdd-list-item-fila]'); f.removeAttribute('data-hover'); f.setAttribute('data-active', '') }`
  for (const tema of ['', 'coppel-dark']) {
    await medir(h, {}, tema, LEER)
    const enc = await tras(HOVER, LEER), pul = await tras(ACTIVE, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`ListItem hover${t}: list-item.bg.hover y list-item.text.hover`, !!enc && igualColor(enc.fondo, token('list-item.bg.hover', tema)) && igualColor(enc.color, token('list-item.text.hover', tema)), enc && `${enc.fondo} ${enc.color}`)
    comprobar(`ListItem pulsado${t}: list-item.bg.active y list-item.text.active`, !!pul && igualColor(pul.fondo, token('list-item.bg.active', tema)) && igualColor(pul.color, token('list-item.text.active', tema)), pul && `${pul.fondo} ${pul.color}`)
  }
  for (const [que, args, fondo] of [['sin nada al final (solo enseña)', { trailing: 'none' }, 'list-item.bg.default'], ['deshabilitada', { disabled: true }, 'list-item.bg.disabled']]) {
    await medir(h, args, '', LEER)
    const enc = await tras(HOVER, LEER), pul = await tras(ACTIVE, LEER)
    comprobar(`ListItem ${que}: ni el cursor ni el pulsado cambian el fondo`, !!enc && !!pul && igualColor(enc.fondo, token(fondo)) && igualColor(pul.fondo, token(fondo)), enc && `${enc.fondo} ${pul.fondo}`)
  }
  // --- La transición del fondo; con «reducir movimiento», no anima (propiedad y duración juntas)
  const anima = (r) => !!r && r.trans !== 'none' && parseFloat(r.dur) > 0
  comprobar('ListItem: el fondo cambia con list-item.transition-duration', anima(base) && /background-color/.test(base.trans) && base.dur === `${token('list-item.transition-duration') / 1000}s`, base && `${base.trans} ${base.dur}`)
  await movimiento('reduce')
  const reduce = await medir(h, {}, '', LEER)
  comprobar('ListItem «reducir movimiento»: la fila no anima', !!reduce && !anima(reduce), reduce && `${reduce.trans} ${reduce.dur}`)
  await movimiento()

  // --- config.leading y regla 31: un icono decorativo de list-item.size.<tamaño>.icon; un DsAvatar del tamaño de la fila (su lado de
  // avatar.size.<tamaño>.box) y decorativo; una DsImage 1-1 decorativa (su clase, su fondo y su alt vacío) del lado list-item.size.<tamaño>.media
  await porValor('ListItem', h, leading, { leer: LEER, esperado: (l) => ({ inicio: l, iconoOculto: l === 'none' ? null : l === 'icon' ? 'true' : null }) })
  for (const s of size.values) {
    const av = await medir(h, { leading: 'avatar', size: s }, '', LEER)
    comprobar(`ListItem leading=avatar size=${s}: es un DsAvatar del mismo tamaño (avatar.size.${s}.box), decorativo`, !!av && av.inicio === 'avatar' && av.avatarLado === px(token(`avatar.size.${s}.box`)) && av.avatarOculto === 'true', av && `${av.avatarLado} ${av.avatarOculto}`)
    const im = await medir(h, { leading: 'image', size: s }, '', LEER), m = token(`list-item.size.${s}.media`)
    comprobar(`ListItem leading=image size=${s}: es una DsImage 1-1 decorativa de list-item.size.${s}.media`, !!im && im.inicio === 'image' && /\bdsdd-image__root\b/.test(im.imagenClase) && im.imagenLado === `${m}x${m}` && igualColor(im.imagenFondo, token('image.placeholder.bg.default')) && im.imagenAlt === '', im && `${im.imagenLado} ${im.imagenClase} ${im.imagenAlt}`)
  }
  // --- La casilla y el interruptor (regla 31): un DsCheckbox y un DsSwitch del tamaño de la fila (su caja y su carril de sus tokens),
  // nombrados por el título; el dato final no se pinta a su lado (restricción del contrato) y avisa
  for (const s of size.values) {
    const ck = await medir(h, { trailing: 'checkbox', size: s }, '', LEER)
    comprobar(`ListItem trailing=checkbox size=${s}: es un DsCheckbox de checkbox.size.${s}.box, sin dato final`, !!ck && ck.control === 'checkbox' && ck.controlLado === px(token(`checkbox.size.${s}.box`)) && ck.inpRol === 'checkbox' && ck.final === null, ck && `${ck.controlLado} ${ck.final}`)
    const sw = await medir(h, { trailing: 'switch', size: s }, '', LEER)
    comprobar(`ListItem trailing=switch size=${s}: es un DsSwitch de switch.size.${s}.width × height`, !!sw && sw.control === 'switch' && sw.controlLado === `${px(token(`switch.size.${s}.width`))}x${px(token(`switch.size.${s}.height`))}` && sw.inpRol === 'switch', sw && `${sw.controlLado} ${sw.inpRol}`)
  }
  let n0 = avisos.length
  await medir(h, { trailing: 'checkbox' }, '', LEER)
  comprobar('ListItem checkbox con dato final: avisa (va en la descripción)', avisos.slice(n0).some((x) => /DsListItem: un dato al final al lado de la casilla/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))
  n0 = avisos.length
  await medir(h, { trailing: 'switch' }, '', LEER)
  comprobar('ListItem switch con dato final: avisa', avisos.slice(n0).some((x) => /DsListItem: un dato al final al lado del interruptor/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))

  // --- config.divider y regla 31: un DsDivider subtle al pie del li, de lado a lado, debajo de la fila, en los dos temas
  await porBooleano('ListItem', h, de(c, 'config', 'divider'))
  for (const tema of ['', 'coppel-dark']) {
    const l = j((await medir(h, { divider: true }, tema, LEER) || {}).linea), t = tema ? ' [' + tema + ']' : ''
    comprobar(`ListItem divider${t}: un DsDivider subtle al pie de la fila, de lado a lado`, !!l && igualColor(l.color, token('divider.subtle.border.default', tema)) && l.grosor === px(token('divider.border-width')) && l.abajo === 0 && l.ancho && l.debajo, l && JSON.stringify(l))
  }
  const sinLinea = await medir(h, { divider: false }, '', LEER)
  comprobar('ListItem divider=false: sin separador', !!sinLinea && sinLinea.linea === null, sinLinea && sinLinea.linea)

  // --- events.onPress: pulsar la fila con flecha (button y a), y con el teclado: Tab desde el botón de antes e Intro
  const PULSAR = (sel) => `function(v){ v.querySelector('[data-dsdd-list-item] ${sel}').click() }`
  await medir(h, {}, '', 'function(){ return true }')
  comprobar('ListItem chevron: pulsar la fila (su título) emite onPress', (await tras(PULSAR('[id$=-titulo]'), EVENTOS)) === 'onPress')
  await medir(h, { enlace: true }, '', 'function(){ return true }')
  comprobar('ListItem chevron con href: pulsar la fila emite onPress', (await tras(PULSAR('[data-dsdd-list-item-fila]'), EVENTOS)) === 'onPress')
  const ACTIVO = `function(v){ var d = document.activeElement, lis = [].slice.call(v.querySelectorAll('[data-dsdd-list-item]')); for (var i = 0; i < lis.length; i++) if (lis[i].contains(d)) return 'fila' + i + ':' + d.tagName + (d.getAttribute('role') ? ':' + d.getAttribute('role') : ''); return d ? 'fuera:' + d.tagName : null }`
  const conTab = async (args) => {
    await medir(h, args, '', 'function(){ return true }')
    await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, 'function(){ return true }')
    await tecla('Tab', 'Tab', '')
    return tras('function(){}', ACTIVO)
  }
  const ESTILO_FOCO = `function(v){ var f = v.querySelector('[data-dsdd-list-item-fila]'), s = getComputedStyle(f); return { estilo: s.outlineStyle, ancho: s.outlineWidth, color: s.outlineColor, desfase: s.outlineOffset } }`
  comprobar('ListItem teclado: Tab llega a la fila con flecha (su button)', (await conTab({})) === 'fila0:BUTTON')
  const anillo = await tras('function(){}', ESTILO_FOCO), g = token('list-item.focus-ring-width')
  comprobar('ListItem foco de teclado: anillo de list-item.focus-ring-width y list-item.focus-ring, por dentro de la fila', !!anillo && anillo.estilo === 'solid' && anillo.ancho === px(g) && igualColor(anillo.color, token('list-item.focus-ring')) && anillo.desfase === px(-g), anillo && JSON.stringify(anillo))
  await tecla('Enter', 'Enter', '\r')
  comprobar('ListItem teclado: Intro en la fila con flecha emite onPress', (await tras('function(){}', EVENTOS)) === 'onPress')
  comprobar('ListItem teclado: Tab llega a la fila enlace (a)', (await conTab({ enlace: true })) === 'fila0:A')
  await tecla('Enter', 'Enter', '\r')
  comprobar('ListItem teclado: Intro en la fila enlace emite onPress', (await tras('function(){}', EVENTOS)) === 'onPress')
  comprobar('ListItem teclado: sin nada al final, Tab no se detiene en la fila', (await conTab({ trailing: 'none' })) !== 'fila0:BUTTON' && (await tras('function(){}', ACTIVO)).indexOf('fila0') < 0)

  // --- events.onCheckedChange y bindings.checked: la fila entera cambia el control, una sola vez por clic, con el valor nuevo; no controlada
  // se marca sola; controlada, la cambia quien la usa
  for (const t of ['checkbox', 'switch']) {
    await medir(h, { trailing: t }, '', 'function(){ return true }')
    const ev1 = await tras(PULSAR('[id$=-titulo]'), EVENTOS), m1 = (await tras('function(){}', LEER)).marcado
    comprobar(`ListItem ${t}: pulsar el título marca el control y emite una sola vez onCheckedChange:true`, ev1 === 'onCheckedChange:true' && m1 === true, `${ev1} ${m1}`)
    const ev2 = await tras(PULSAR('[data-scope=' + t + ']'), EVENTOS), m2 = (await tras('function(){}', LEER)).marcado
    comprobar(`ListItem ${t}: pulsar el propio control lo desmarca y emite una sola vez onCheckedChange:false`, ev2 === 'onCheckedChange:true,onCheckedChange:false' && m2 === false, `${ev2} ${m2}`)
    await medir(h, { trailing: t, checked: false }, '', 'function(){ return true }')
    const ev3 = await tras(PULSAR('[id$=-titulo]'), EVENTOS), m3 = (await tras('function(){}', LEER)).marcado
    comprobar(`ListItem ${t} controlada (checked=false): el clic emite onCheckedChange:true y el control sigue sin marcar`, ev3 === 'onCheckedChange:true' && m3 === false, `${ev3} ${m3}`)
    // Teclado: Tab llega al control (el input del DsCheckbox o del DsSwitch), el anillo va en la fila, y Espacio lo cambia
    comprobar(`ListItem ${t} teclado: Tab llega al control de la fila`, (await conTab({ trailing: t })) === `fila0:INPUT${t === 'switch' ? ':switch' : ''}`)
    const anilloC = await tras('function(){}', ESTILO_FOCO)
    comprobar(`ListItem ${t} foco de teclado: el anillo va en la fila`, !!anilloC && anilloC.estilo === 'solid' && anilloC.ancho === px(g), anilloC && JSON.stringify(anilloC))
    await tecla(' ', 'Space', ' ')
    const ev4 = await tras('function(){}', EVENTOS)
    comprobar(`ListItem ${t} teclado: Espacio emite onCheckedChange:true`, ev4 === 'onCheckedChange:true', ev4)
  }
  await porBinding('ListItem', h, de(c, 'bindings', 'checked'), true, { args: { trailing: 'checkbox' } })
  const marcada = await medir(h, { trailing: 'switch', checked: true }, '', LEER)
  comprobar('ListItem switch controlada (checked=true): el interruptor encendido', !!marcada && marcada.marcado === true, marcada && String(marcada.marcado))

  // --- state.disabled: no se pulsa ni cambia, el foco la salta (Tab va a la fila siguiente) y los textos y el icono a sus tokens disabled
  await porBooleano('ListItem', h, de(c, 'state', 'disabled'))
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { disabled: true }, tema, LEER), t = tema ? ' [' + tema + ']' : ''
    comprobar(`ListItem disabled${t}: textos, icono y flecha en list-item.*.disabled`, !!r && igualColor(r.tituloColor, token('list-item.text.disabled', tema)) && igualColor(r.descColor, token('list-item.secondary.text.disabled', tema)) && igualColor(r.iconoColor, token('list-item.icon.disabled', tema)) && igualColor(r.flechaColor, token('list-item.icon.disabled', tema)) && igualColor(r.fondo, token('list-item.bg.disabled', tema)), r && `${r.tituloColor} ${r.descColor} ${r.iconoColor}`)
  }
  for (const args of [{ disabled: true }, { disabled: true, enlace: true }, { disabled: true, trailing: 'checkbox' }, { disabled: true, trailing: 'switch' }]) {
    const quien = args.enlace ? 'a' : args.trailing || 'button'
    comprobar(`ListItem disabled (${quien}): Tab la salta y va a la fila siguiente`, /^fila1:/.test(await conTab(args)))
    await medir(h, args, '', 'function(){ return true }')
    const ev = await tras(PULSAR('[id$=-titulo]'), EVENTOS)
    comprobar(`ListItem disabled (${quien}): pulsarla no emite nada`, ev === '', ev)
  }
  const apagada = await medir(h, { disabled: true, enlace: true }, '', LEER)
  comprobar('ListItem disabled con href: un a sin destino, con role=link y aria-disabled', !!apagada && apagada.filaTag === 'A' && apagada.href === null && apagada.ariaDis === 'true', apagada && `${apagada.href} ${apagada.ariaDis}`)
  const apagadaC = await medir(h, { disabled: true, trailing: 'checkbox' }, '', LEER)
  comprobar('ListItem disabled con casilla: el DsCheckbox deshabilitado', !!apagadaC && apagadaC.inpDesactivado === true, apagadaC && String(apagadaC.inpDesactivado))

  // --- accessibility.label: el nombre accesible de la fila, en lo que se pulsa (y en el li si solo enseña)
  await porAccesible('ListItem checkbox', h, 'label', { args: { trailing: 'checkbox' } })
  await porAccesible('ListItem switch', h, 'label', { args: { trailing: 'switch' } })
  await porAccesible('ListItem none', h, 'label', { args: { trailing: 'none' } })
  await porAccesible('ListItem chevron', h, 'label', { args: { trailing: 'chevron' } })

  // --- Límites del contrato: título vacío y de más de cinco palabras, línea de contexto y dato final largos
  const avisa = async (que, args, patron) => { const n = avisos.length; await medir(h, args, '', LEER); comprobar(que, avisos.slice(n).some((x) => patron.test(String(x))), avisos.slice(n).join(' | ').slice(0, 100)) }
  await avisa('ListItem título vacío: avisa', { label: '' }, /falta el título/)
  await avisa('ListItem título de seis palabras: avisa (maxWords 5)', { label: 'uno dos tres cuatro cinco seis' }, /el título pasa de cinco palabras/)
  await avisa('ListItem línea de contexto de cinco palabras: avisa (maxWords 4)', { overline: 'uno dos tres cuatro cinco' }, /la línea de contexto pasa/)
  await avisa('ListItem dato final de cuatro palabras: avisa (maxWords 3)', { trailingText: 'uno dos tres cuatro' }, /el dato final pasa/)
  n0 = avisos.length
  await medir(h, {}, '', LEER)
  comprobar('ListItem con los textos de la historia: no avisa', !avisos.slice(n0).some((x) => /DsListItem:/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))
  const vacios = await medir(h, { overline: '', description: '', trailingText: '' }, '', LEER)
  comprobar('ListItem textos opcionales vacíos: no pinta sus huecos ni los cita en aria-describedby', !!vacios && vacios.sobre === null && vacios.final === null && vacios.describe === '', vacios && `${vacios.sobre} ${vacios.final} ${vacios.describe}`)

  cubre('list-item', 'config.size', 'config.leading', 'config.trailing', 'events.onPress', 'events.onCheckedChange')
}
