// Comprobaciones en Chrome del componente vivo «announcement-bar» (DsAnnouncementBar, CDS-T116 F5, tanda T4). Las llama
// cobertura-vivos.mjs con sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del
// contrato. El mensaje con tilde y emoji y el destino (#bebes) van en los args por defecto de la historia: no pasan por la URL.
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, tecla, movimiento, avisos }) {
  const c = contrato('announcement-bar'), h = 'componentes-feedback-announcementbar-web--principal', variant = de(c, 'config', 'variant')
  const LEER = `function(v){ var r = v.querySelector('[data-dsdd-announcement-bar]'); if (!r) return null; var s = getComputedStyle(r), a = r.querySelector('a'), l = a ? a.lastElementChild : null, sv = l ? l.querySelector('svg') : null;
    return { tag: r.tagName, region: r.getAttribute('aria-label'), bg: s.backgroundColor, color: s.color, minAlto: s.minHeight, rellenoV: s.paddingTop, rellenoH: s.paddingLeft, letra: s.fontSize,
      anillo: [s.outlineStyle, s.outlineWidth, s.outlineOffset, s.outlineColor].join(' '), anima: s.transitionProperty !== 'none' && parseFloat(s.transitionDuration) > 0, transicion: s.transitionProperty + ' ' + s.transitionDuration,
      enlaces: r.querySelectorAll('a').length, enfocables: r.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])').length,
      nombre: a ? a.getAttribute('aria-label') : null, href: a ? a.getAttribute('href') : null, emoji: [].map.call(r.querySelectorAll('[aria-hidden=true]'), function(e){ return e.tagName + ':' + e.textContent.trim() }).join(' '),
      etiqueta: l ? { texto: l.textContent, peso: getComputedStyle(l).fontWeight, raya: getComputedStyle(l).textDecorationLine, icono: sv ? getComputedStyle(sv).width : null, trazo: sv ? sv.querySelector('path').getAttribute('d') : null, oculto: sv ? sv.getAttribute('aria-hidden') : null } : null } }`
  // Contraste WCAG entre el texto y el relleno que Chrome pinta (no los tokens): reposo, cursor y pulsado
  const contraste = (a, b) => {
    const L = (s) => { const [r, g, bl] = (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * bl }
    const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05)
  }

  // config.variant, en los dos temas: relleno y texto de su grupo; alto mínimo, relleno y letra de announcement-bar.*
  await porValor('AnnouncementBar', h, variant, { temas: ['', 'coppel-dark'], leer: LEER,
    esperado: (v, tema) => { const g = variant.tokenGroups[v]; return { bg: token(`${g}.bg.default`, tema), color: token(`${g}.text.default`, tema), minAlto: px(token('announcement-bar.min-height')), rellenoV: px(token('announcement-bar.padding-vertical')), rellenoH: px(token('announcement-bar.padding-horizontal')), letra: px(token('announcement-bar.font-size')) } } })
  // Cursor encima y pulsado (con enlace): bg.hover y bg.active; y el contraste de lo pintado, el mínimo de WCAG 1.4.3 para texto
  // normal, en los tres estados y en los dos temas (la guía cita el de brand en Coppel Dark)
  for (const tema of ['', 'coppel-dark']) for (const v of variant.values) {
    const g = variant.tokenGroups[v], t = `${v}${tema ? ' [' + tema + ']' : ''}`
    const reposo = await medir(h, { variant: v }, tema, LEER)
    const enc = await tras(`function(v){ v.querySelector('[data-dsdd-announcement-bar]').setAttribute('data-hover', '') }`, LEER)
    const pul = await tras(`function(v){ var r = v.querySelector('[data-dsdd-announcement-bar]'); r.removeAttribute('data-hover'); r.setAttribute('data-active', '') }`, LEER)
    comprobar(`AnnouncementBar ${t}: cursor encima, bg.hover`, !!enc && igualColor(enc.bg, token(`${g}.bg.hover`, tema)) && igualColor(enc.color, token(`${g}.text.hover`, tema)), enc && enc.bg)
    comprobar(`AnnouncementBar ${t}: pulsado, bg.active`, !!pul && igualColor(pul.bg, token(`${g}.bg.active`, tema)) && igualColor(pul.color, token(`${g}.text.active`, tema)), pul && pul.bg)
    const ratios = [reposo, enc, pul].map((x) => (x ? contraste(x.color, x.bg) : 0))
    comprobar(`AnnouncementBar ${t}: el texto llega a 4,5:1 sobre la franja en reposo, cursor y pulsado`, ratios.every((x) => x >= 4.5), ratios.map((x) => x.toFixed(2)).join(' · '))
  }

  // La franja entera se pulsa: cualquier punto (esquinas y centro) es el enlace, que es el único destino de tabulación; al pulsar ese
  // punto se emite onPress y navega a su destino
  await medir(h, {}, '', LEER)
  const puntos = await tras('function(){}', `function(v){ var r = v.querySelector('[data-dsdd-announcement-bar]'), a = r.querySelector('a'), b = r.getBoundingClientRect();
    return [[b.left + 1, b.top + 1], [b.right - 2, b.top + 1], [b.left + 1, b.bottom - 2], [b.right - 2, b.bottom - 2], [b.left + b.width / 2, b.top + b.height / 2]].map(function(p){ return document.elementFromPoint(p[0], p[1]) === a }).join(' ') }`)
  comprobar('AnnouncementBar: las cuatro esquinas y el centro de la franja son el enlace', puntos === 'true true true true true', puntos)
  const una = await tras('function(){}', LEER)
  comprobar('AnnouncementBar: un solo enlace y un solo destino de tabulación', !!una && una.enlaces === 1 && una.enfocables === 1, una && `${una.enlaces} ${una.enfocables}`)
  const esquina = await tras(`function(v){ history.replaceState(null, '', location.pathname + location.search); var r = v.querySelector('[data-dsdd-announcement-bar]'), b = r.getBoundingClientRect(); document.elementFromPoint(b.right - 2, b.bottom - 2).click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('AnnouncementBar: pulsar la esquina de la franja emite onPress y navega a data.href', esquina === 'onPress|#bebes', esquina)
  // Teclado real: Intro sobre el enlace (activate); el anillo, por dentro de la franja (offset negativo) y del color focus-ring-inset
  await medir(h, {}, '', LEER)
  await tras(`function(v){ var b = document.createElement('button'); b.textContent = 'antes'; v.parentNode.insertBefore(b, v); b.focus() }`, 'function(){ return true }')
  await tecla('Tab', 'Tab', '')
  const anillo = await tras('function(){}', `function(v){ var a = v.querySelector('[data-dsdd-announcement-bar] a'); return document.activeElement === a ? (${LEER})(v).anillo : 'sin foco' }`)
  const fr = token('announcement-bar.brand.focus-ring-inset')
  comprobar('AnnouncementBar: Tab llega al enlace y la franja lleva el anillo por dentro',
    anillo === `solid ${px(token('announcement-bar.focus-ring-width'))} ${px(-token('announcement-bar.focus-ring-offset'))} rgb(${[1, 3, 5].map((i) => parseInt(fr.slice(i, i + 2), 16)).join(', ')})`, anillo)
  await tras(`function(){ history.replaceState(null, '', location.pathname + location.search) }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  const intro = await tras('function(){}', `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('AnnouncementBar: Intro sobre el enlace emite onPress y navega (teclado real)', intro === 'onPress|#bebes', intro)

  // Accesibilidad: un section con nombre («Anuncio»); el enlace se llama «mensaje. etiqueta», sin el emoji, que va aria-hidden; la
  // etiqueta en negrita (link.font-weight) y subrayada, con el chevron siguiente decorativo
  const a = await medir(h, {}, '', LEER)
  comprobar('AnnouncementBar: la raíz es un section con aria-label «Anuncio»', !!a && a.tag === 'SECTION' && a.region === 'Anuncio', a && `${a.tag} ${a.region}`)
  comprobar('AnnouncementBar: el enlace se llama «Quiero todo para mi bebé. Ver artículos»', !!a && a.nombre === 'Quiero todo para mi bebé. Ver artículos', a && a.nombre)
  comprobar('AnnouncementBar: el emoji, fuera del lector (aria-hidden)', !!a && /SPAN:👶/.test(a.emoji), a && a.emoji)
  comprobar('AnnouncementBar: la etiqueta, en announcement-bar.link.font-weight y subrayada, con el chevron siguiente oculto al lector',
    !!a && !!a.etiqueta && a.etiqueta.texto === 'Ver artículos' && String(a.etiqueta.peso) === String(token('announcement-bar.link.font-weight')) && a.etiqueta.raya === 'underline' && a.etiqueta.icono === px(token('announcement-bar.icon-size')) && a.etiqueta.trazo === TRAZOS.siguiente.d && a.etiqueta.oculto === 'true',
    a && JSON.stringify(a.etiqueta))

  // Sin linkLabel: la franja no se pulsa (sin enlace ni destino de tabulación, sin cursor ni onPress)
  const sin = await medir(h, { linkLabel: '' }, '', LEER)
  comprobar('AnnouncementBar sin linkLabel: sin enlace ni destino de tabulación', !!sin && sin.enlaces === 0 && sin.enfocables === 0, sin && `${sin.enlaces} ${sin.enfocables}`)
  const sinClic = await tras(`function(v){ var r = v.querySelector('[data-dsdd-announcement-bar]'); r.click(); r.setAttribute('data-hover', '') }`, `function(v){ return (v.dataset.eventos || '') + '|' + getComputedStyle(v.querySelector('[data-dsdd-announcement-bar]')).backgroundColor }`)
  comprobar('AnnouncementBar sin linkLabel: pulsar no emite onPress y el cursor no cambia el relleno', sinClic.split('|')[0] === '' && igualColor(sinClic.split('|')[1], token('announcement-bar.brand.bg.default')), sinClic)
  // Sin href: el enlace no navega (el clic llega prevenido) y emite onPress
  await medir(h, { href: '' }, '', LEER)
  const prev = await tras(`function(v){ window.__prevenido = null; window.addEventListener('click', function(e){ window.__prevenido = e.defaultPrevented; e.preventDefault() }, { once: true }); v.querySelector('[data-dsdd-announcement-bar] a').click() }`, `function(v){ return (v.dataset.eventos || '') + '|' + window.__prevenido }`)
  comprobar('AnnouncementBar sin href: el clic emite onPress y no navega', prev === 'onPress|true', prev)

  // «Reducir movimiento»: el cambio de relleno anima, y con reduce no (propiedad y duración juntas)
  const anima = await medir(h, {}, '', LEER)
  await movimiento('reduce')
  const quieto = await medir(h, {}, '', LEER)
  await movimiento()
  comprobar('AnnouncementBar: el cambio de relleno anima con announcement-bar.transition-duration', !!anima && anima.anima === true && anima.transicion.endsWith(`${token('announcement-bar.transition-duration') / 1000}s`), anima && anima.transicion)
  comprobar('AnnouncementBar «reducir movimiento»: no anima', !!quieto && quieto.anima === false, quieto && quieto.transicion)

  // Límites del contrato (maxWords): mensaje de más de ocho palabras y etiqueta de más de tres avisan; un mensaje vacío también
  for (const [args, re, que] of [[{ message: 'Uno dos tres cuatro cinco seis siete ocho nueve' }, /mensaje pasa de ocho/, 'un mensaje de nueve palabras'],
    [{ linkLabel: 'Ver todos los articulos' }, /etiqueta pasa de tres/, 'una etiqueta de cuatro palabras'], [{ message: '' }, /falta el mensaje/, 'un mensaje vacío']]) {
    const n0 = avisos.length
    await medir(h, args, '', LEER)
    comprobar(`AnnouncementBar: ${que} avisa en la consola`, avisos.slice(n0).some((x) => new RegExp('DsAnnouncementBar: .*' + re.source).test(String(x))), avisos.slice(n0).join(' | ').slice(0, 120))
  }
  const n1 = avisos.length
  await medir(h, { message: 'Uno dos tres cuatro cinco seis siete ocho', linkLabel: 'Ver todos ya' }, '', LEER)
  comprobar('AnnouncementBar: ocho palabras de mensaje y tres de etiqueta no avisan', !avisos.slice(n1).some((x) => /DsAnnouncementBar/.test(String(x))), avisos.slice(n1).join(' | ').slice(0, 120))

  cubre('announcement-bar', 'config.variant', 'events.onPress')
}
