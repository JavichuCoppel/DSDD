// Comprobaciones en Chrome del componente vivo «alert» (DsAlert, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
// La historia no fija `open`: sin él en la URL el Alert es no controlado; con él, controlado (y la historia no lo cambia).
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'
import { lanzarChrome, abrirPagina } from '../../../herramientas/cdp.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, porBooleano, porBinding, porAccesible, tecla, avisos }) {
  const c = contrato('alert'), h = 'componentes-feedback-alert-web--principal', variant = de(c, 'config', 'variant')
  const ICONO = { info: 'info', success: 'checkmark', error: 'error', warning: 'aviso' }
  const LEER = `function(v){ var r = v.querySelector('[data-dsdd-alert]'); if (!r) return null; var s = getComputedStyle(r), ind = r.firstElementChild && r.firstElementChild.getAttribute('aria-hidden') === 'true' ? r.firstElementChild : null, iv = ind ? ind.querySelector('svg') : null,
      b = r.querySelector('button'), bs = b ? getComputedStyle(b) : null, bi = b ? b.querySelector('svg') : null, a = r.querySelector('a'), as = a ? getComputedStyle(a) : null, at = a ? a.querySelector('[data-dsdd-link-texto]') : null,
      ti = r.querySelector('[data-dsdd-alert] > div > div:first-child'), cen = function(e){ var x = e.getBoundingClientRect(); return x.top + x.height / 2 };
    return { rol: r.getAttribute('role'), bg: s.backgroundColor, borde: s.borderTopColor, color: s.color, ancho: s.borderTopWidth, radio: s.borderTopLeftRadius,
      icono: iv ? getComputedStyle(iv).color : null, iconoLado: iv ? getComputedStyle(iv).width : null, trazo: iv ? iv.querySelector('path').getAttribute('d') : null,
      cerrar: b ? { nombre: b.getAttribute('aria-label'), clase: b.className, alto: bs.height, ancho: bs.width, color: bs.color, fondo: bs.backgroundColor, icono: getComputedStyle(bi).width, trazo: bi.querySelector('path').getAttribute('d'), centro: cen(bi) } : null,
      centroIcono: iv ? cen(iv) : null,
      enlace: a ? { texto: a.textContent, href: a.getAttribute('href'), color: as.color, letra: as.fontSize, raya: getComputedStyle(at).textDecorationLine, grosor: getComputedStyle(at).textDecorationThickness, area: getComputedStyle(a, '::after').height } : null,
      textos: [].map.call(r.querySelectorAll('[data-dsdd-alert] > div > div'), function(d){ return { texto: d.textContent, rol: d.getAttribute('role'), tag: d.tagName, letra: getComputedStyle(d).fontSize, peso: getComputedStyle(d).fontWeight, color: getComputedStyle(d).color } }) } }`

  // config.variant, en los dos temas: fondo, borde, texto e icono de su grupo (alert.<variante>.*)
  await porValor('Alert', h, variant, { temas: ['', 'coppel-dark'], leer: LEER,
    esperado: (v, tema) => { const g = variant.tokenGroups[v]; return { bg: token(`${g}.bg.default`, tema), borde: token(`${g}.border.default`, tema), color: token(`${g}.text.default`, tema), icono: token(`${g}.icon.default`, tema) } } })
  // El icono de cada variante (alert.guia.md): info, check-mark, alert-info y alert-warning
  for (const v of variant.values) {
    const r = await medir(h, { variant: v }, '', LEER)
    comprobar(`Alert ${v}: el icono ${ICONO[v]} de la biblioteca, de alert.icon-size`, !!r && r.trazo === TRAZOS[ICONO[v]].d && r.iconoLado === px(token('alert.icon-size')), r && `${String(r.trazo).slice(0, 16)} ${r.iconoLado}`)
  }
  // El rol, en el árbol de accesibilidad que calcula Chrome (lo que oye un lector de pantalla): status en todas las variantes, como el
  // contrato, y alert solo cuando quien lo usa pasa role="alert" (tras una acción de la persona; alert.web.md). Las utilidades de la
  // cobertura no traen el árbol: se lee en una pestaña propia, sobre el mismo servidor, con la misma historia y los mismos args
  await medir(h, {}, '', LEER)
  const base = await tras('function(){}', 'function(){ return location.origin }')
  const cdp = await lanzarChrome()
  try {
    const pa = await abrirPagina(cdp, base + '/iframe.html', 900, 700)
    let n = 0
    const roles = async (args) => {
      const marca = `ax${++n}z`
      await pa.ev('location.href = ' + JSON.stringify(`${base}/iframe.html?id=${h}&viewMode=story&args=${Object.entries(args).map(([k, v]) => `${k}:${v}`).join(';')}&n=${marca}`) + '; true').catch(() => {})
      for (let i = 0; i < 60; i++) {
        await new Promise((ok) => setTimeout(ok, 120))
        if (await pa.ev(`location.href.indexOf(${JSON.stringify(marca)}) >= 0 && !!document.querySelector('#storybook-root [data-dsdd-alert]')`).catch(() => false)) break
      }
      return (await pa.accesibilidad()).filter((x) => x.rol === 'status' || x.rol === 'alert').map((x) => x.rol).join(' ')
    }
    for (const v of variant.values) {
      const r = await roles({ variant: v })
      comprobar(`Alert ${v}: rol status en el árbol de accesibilidad de Chrome (por defecto, en todas las variantes)`, r === 'status', r || 'ningún nodo status ni alert')
      const a = await roles({ variant: v, role: 'alert' })
      comprobar(`Alert ${v} con role="alert": rol alert en el árbol de accesibilidad de Chrome`, a === 'alert', a || 'ningún nodo status ni alert')
    }
  } finally { cdp.cerrar() }
  // Medidas de la superficie, y el título: texto (sin rol de encabezado) con alert.title.*
  const r = await medir(h, { title: 'No se guardo tu direccion' }, '', LEER)
  comprobar('Alert: borde y radio de alert.border-width y alert.radius', !!r && r.ancho === px(token('alert.border-width')) && r.radio === px(token('alert.radius')), r && `${r.ancho} ${r.radio}`)
  const ti = r && r.textos[0], me = r && r.textos[1]
  comprobar('Alert: el título es un div sin rol, con alert.title.font-size, font-weight y color', !!ti && ti.texto === 'No se guardo tu direccion' && ti.tag === 'DIV' && ti.rol === null && ti.letra === px(token('alert.title.font-size')) && String(ti.peso) === String(token('alert.title.font-weight')) && igualColor(ti.color, token('alert.title.text.default')), ti && JSON.stringify(ti))
  comprobar('Alert: el mensaje con alert.font-size y alert.font-weight', !!me && me.letra === px(token('alert.font-size')) && String(me.peso) === String(token('alert.font-weight')), me && JSON.stringify(me))

  // Composición (regla 31): cerrar ES un DsIconButton tertiary-neutral sm (su clase de receta, su alto, el color de su icono y su icono
  // de icon-button.size.sm.icon-size) con el icono close; el enlace ES un DsLink md (su color, su letra, su subrayado y su área)
  for (const tema of ['', 'coppel-dark']) {
    const x = await medir(h, {}, tema, LEER), t = tema ? ` [${tema}]` : ''
    const b = x && x.cerrar
    comprobar(`Alert${t}: cerrar es el DsIconButton tertiary-neutral sm, con el icono close`,
      !!b && /\bdsdd-icon-button\b/.test(b.clase) && b.alto === px(token('icon-button.size.sm.height')) && b.ancho === px(token('icon-button.size.sm.height')) && igualColor(b.color, token('icon-button.tertiary-neutral.icon.default', tema)) && igualColor(b.fondo, token('icon-button.tertiary-neutral.bg.default', tema)) && b.icono === px(token('icon-button.size.sm.icon-size')) && b.trazo === TRAZOS.borrar.d,
      b && `${b.clase} ${b.alto} ${b.color} ${b.fondo} ${b.icono}`)
    const a = x && x.enlace
    comprobar(`Alert${t}: el enlace es un DsLink md (color, letra, subrayado y área del Link)`,
      !!a && a.texto === 'Ver condiciones de envío' && igualColor(a.color, token('link.text.default', tema)) && a.letra === px(token('link.size.md.font-size')) && a.raya === 'underline' && a.grosor === px(token('link.underline.width')) && parseFloat(a.area) >= token('spacing.24'),
      a && JSON.stringify(a))
  }
  // Geometría: cerrar centra su icono en el alto del icono de tipo
  const g = await medir(h, {}, '', LEER)
  comprobar('Alert: el icono de cerrar, centrado con el icono de tipo', !!g && !!g.cerrar && Math.abs(g.cerrar.centro - g.centroIcono) <= 0.5, g && g.cerrar && `${g.cerrar.centro} y ${g.centroIcono}`)

  // config.showIcon y config.dismissible: el icono y cerrar, sí o no
  const sinIcono = await medir(h, { showIcon: false }, '', LEER)
  comprobar('Alert showIcon=false: sin icono de tipo', !!sinIcono && sinIcono.trazo === null, sinIcono && sinIcono.trazo)
  const fijo = await medir(h, { dismissible: false }, '', LEER)
  comprobar('Alert dismissible=false: sin cerrar', !!fijo && fijo.cerrar === null, fijo && JSON.stringify(fijo.cerrar))
  await porBooleano('Alert', h, de(c, 'config', 'showIcon'))
  await porBooleano('Alert', h, de(c, 'config', 'dismissible'))

  // bindings.open, no controlado: al pulsar cerrar se emite onClose y deja de verse
  await medir(h, {}, '', LEER)
  const cerrada = await tras(`function(v){ v.querySelector('[data-dsdd-alert] button').click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + !!v.querySelector('[data-dsdd-alert]') }`)
  comprobar('Alert no controlado: cerrar emite onClose y la alerta deja de verse', cerrada === 'onClose|false', cerrada)
  // Controlado con open=true: cerrar emite onClose y la alerta sigue (la cierra quien la usa); con open=false, no se pinta
  await medir(h, { open: true }, '', LEER)
  const sigue = await tras(`function(v){ v.querySelector('[data-dsdd-alert] button').click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + !!v.querySelector('[data-dsdd-alert]') }`)
  comprobar('Alert controlado (open=true): cerrar emite onClose y la alerta sigue', sigue === 'onClose|true', sigue)
  const oculta = await medir(h, { open: false }, '', `function(v){ return 'alertas ' + v.querySelectorAll('[data-dsdd-alert]').length }`)
  comprobar('Alert controlado (open=false): no se pinta', oculta === 'alertas 0', oculta)
  await porBinding('Alert', h, de(c, 'bindings', 'open'), false)

  // Teclado real (dismiss y activate): Intro y Espacio sobre cerrar la cierran; Intro sobre el enlace emite onLinkPress
  for (const [k, code, txt] of [['Enter', 'Enter', '\r'], [' ', 'Space', ' ']]) {
    await medir(h, {}, '', LEER)
    await tras(`function(v){ v.querySelector('[data-dsdd-alert] button').focus() }`, 'function(){ return true }')
    await tecla(k, code, txt)
    const t = await tras('function(){}', `function(v){ return (v.dataset.eventos || '') + '|' + !!v.querySelector('[data-dsdd-alert]') }`)
    comprobar(`Alert: ${code} sobre cerrar emite onClose y la cierra (teclado real)`, t === 'onClose|false', t)
  }
  await medir(h, {}, '', LEER)
  await tras(`function(v){ history.replaceState(null, '', location.pathname + location.search); v.querySelector('[data-dsdd-alert] a').focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  const enlace = await tras('function(){}', `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('Alert: Intro sobre el enlace emite onLinkPress y, sin linkHref, no navega', enlace === 'onLinkPress|', enlace)
  // Con linkHref, el enlace navega: el clic no llega prevenido (un oyente de la ventana, después del componente, lo mira y para la
  // navegación de la prueba); sin linkHref, llega prevenido
  const PREVENIDO = `function(v){ window.__prevenido = null; window.addEventListener('click', function(e){ window.__prevenido = e.defaultPrevented; e.preventDefault() }, { once: true }); v.querySelector('[data-dsdd-alert] a').click() }`
  const conDestino = await medir(h, { linkHref: 'envio' }, '', LEER)
  const navega = await tras(PREVENIDO, `function(v){ return (v.dataset.eventos || '') + '|' + window.__prevenido }`)
  comprobar('Alert con linkHref: el enlace lleva su destino, navega y emite onLinkPress', !!conDestino && conDestino.enlace.href === 'envio' && navega === 'onLinkPress|false', `${conDestino && conDestino.enlace.href} ${navega}`)
  await medir(h, {}, '', LEER)
  const noNavega = await tras(PREVENIDO, `function(v){ return (v.dataset.eventos || '') + '|' + window.__prevenido }`)
  comprobar('Alert sin linkHref: el clic en el enlace emite onLinkPress y no navega', noNavega === 'onLinkPress|true', noNavega)

  // accessibility.closeLabel: el nombre de cerrar (solo existe con dismissible)
  await porAccesible('Alert', h, 'closeLabel', { args: { dismissible: true } })
  const nombre = await medir(h, {}, '', LEER)
  comprobar('Alert: cerrar se llama «Cerrar» por defecto', !!nombre && !!nombre.cerrar && nombre.cerrar.nombre === 'Cerrar', nombre && nombre.cerrar && nombre.cerrar.nombre)

  // Límites: un título de más de seis palabras (data.title, maxWords) y un mensaje vacío avisan en la consola
  let n0 = avisos.length
  await medir(h, { title: 'Uno dos tres cuatro cinco seis siete' }, '', LEER)
  comprobar('Alert: un título de siete palabras avisa (maxWords 6)', avisos.slice(n0).some((x) => /DsAlert: el título pasa de seis palabras/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 120))
  n0 = avisos.length
  await medir(h, { title: 'Uno dos tres cuatro cinco seis' }, '', LEER)
  comprobar('Alert: un título de seis palabras no avisa', !avisos.slice(n0).some((x) => /DsAlert: el título/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 120))
  n0 = avisos.length
  const vacio = await medir(h, { message: '' }, '', LEER)
  comprobar('Alert: un mensaje vacío avisa en la consola y la alerta se pinta', !!vacio && avisos.slice(n0).some((x) => /DsAlert: falta el mensaje/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 120))

  cubre('alert', 'config.variant', 'events.onClose', 'events.onLinkPress')
}
