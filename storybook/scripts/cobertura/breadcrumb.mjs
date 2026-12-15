// Comprobaciones en Chrome del componente vivo «breadcrumb» (DsBreadcrumb, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs con
// sus utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
// La historia arma los niveles con `niveles` (cuántos hay encima): Inicio (#inicio), Hombres (#hombres), Calzado (#calzado)…
import { TRAZOS } from '../../../generado/componentes/iconos.mjs'

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, porValor, tecla, ventana, MOVIL, avisos }) {
  const c = contrato('breadcrumb'), h = 'componentes-navegación-breadcrumb-web--principal', size = de(c, 'config', 'size')
  // Cada nivel: lo que identifica a un DsLink pintado (color de reposo, subrayado de su etiqueta, letra de su tamaño y su área de
  // pulsación ::after), no solo que sea un <a>
  const NIVEL = `function(a){ var s = getComputedStyle(a), t = a.querySelector('[data-dsdd-link-texto]'), ts = t ? getComputedStyle(t) : {}, af = getComputedStyle(a, '::after');
    return { color: s.color, letra: s.fontSize, peso: s.fontWeight, raya: ts.textDecorationLine || 'none', grosor: ts.textDecorationThickness || '', area: af.height, texto: a.textContent, href: a.getAttribute('href') } }`
  const LEER = `function(v){ var n = v.querySelector('nav'); if (!n) return null; var sep = n.querySelector('li[aria-hidden=true]'), cur = n.querySelector('[aria-current=page]'), ss = sep ? getComputedStyle(sep) : {}, sv = sep ? sep.querySelector('svg') : null;
    return { nombre: n.getAttribute('aria-label'), niveles: [].map.call(n.querySelectorAll('a'), ${NIVEL}), lis: n.querySelectorAll('ol > li').length, separadores: n.querySelectorAll('ol > li[aria-hidden=true]').length,
      separador: sv ? getComputedStyle(sv).width : null, colorSeparador: ss.color, trazo: sv ? sv.querySelector('path').getAttribute('d') : null,
      actual: cur ? { tag: cur.tagName, rol: cur.getAttribute('role'), href: cur.getAttribute('href'), texto: cur.textContent, letra: getComputedStyle(cur).fontSize, color: getComputedStyle(cur).color, peso: getComputedStyle(cur).fontWeight, ultimo: cur.closest('li') === n.querySelector('ol > li:last-child') } : null } }`

  // config.size, en los dos temas: la letra de la página actual y el separador (breadcrumb.size.*), y cada Link del mismo tamaño
  await porValor('Breadcrumb', h, size, { temas: ['', 'coppel-dark'], leer: LEER,
    esperado: (s, tema) => ({ separador: px(token(`breadcrumb.size.${s}.separator-size`)), colorSeparador: token('breadcrumb.separator.icon.default', tema) }) })
  for (const s of size.values) {
    const r = await medir(h, { size: s }, '', LEER)
    comprobar(`Breadcrumb ${s}: página actual en breadcrumb.size.${s}.font-size`, !!r && !!r.actual && r.actual.letra === px(token(`breadcrumb.size.${s}.font-size`)), r && r.actual && r.actual.letra)
    comprobar(`Breadcrumb ${s}: cada nivel es un Link ${s} (link.size.${s}.font-size)`, !!r && r.niveles.length === 2 && r.niveles.every((n) => n.letra === px(token(`link.size.${s}.font-size`))), r && r.niveles.map((n) => n.letra).join(' '))
  }
  // Composición (regla 31): cada nivel superior ES un DsLink — su color, su subrayado y su área de pulsación —, en los dos temas
  for (const tema of ['', 'coppel-dark']) {
    const r = await medir(h, { niveles: 3 }, tema, LEER)
    const t = tema ? ` [${tema}]` : ''
    comprobar(`Breadcrumb${t}: los tres niveles superiores son DsLink (color link.text.default, subrayado de link.underline.width, peso link.font-weight)`,
      !!r && r.niveles.length === 3 && r.niveles.every((n) => igualColor(n.color, token('link.text.default', tema)) && n.raya === 'underline' && n.grosor === px(token('link.underline.width')) && String(n.peso) === String(token('link.font-weight'))),
      r && r.niveles.map((n) => `${n.texto}:${n.color}/${n.raya}/${n.peso}`).join(' '))
    comprobar(`Breadcrumb${t}: cada nivel lleva el área de pulsación del Link (spacing.24)`, !!r && r.niveles.every((n) => parseFloat(n.area) >= token('spacing.24')), r && r.niveles.map((n) => n.area).join(' '))
    comprobar(`Breadcrumb${t}: la página actual en breadcrumb.current.text.default y breadcrumb.font-weight`, !!r && !!r.actual && igualColor(r.actual.color, token('breadcrumb.current.text.default', tema)) && String(r.actual.peso) === String(token('breadcrumb.font-weight')), r && r.actual && `${r.actual.color} ${r.actual.peso}`)
  }
  // Marcado: nav con su nombre, una lista con un elemento por nivel y la página actual; separadores aria-hidden con el icono siguiente;
  // la página actual, un span con aria-current="page", sin enlace ni rol, la última
  const m = await medir(h, { niveles: 3 }, '', LEER)
  comprobar('Breadcrumb: <nav aria-label="Ruta de navegación"> (accessibility.label por defecto)', !!m && m.nombre === 'Ruta de navegación', m && m.nombre)
  comprobar('Breadcrumb: tres niveles, la página actual y tres separadores en la lista', !!m && m.niveles.length === 3 && m.lis === 7 && m.separadores === 3, m && `${m.niveles.length} ${m.lis} ${m.separadores}`)
  comprobar('Breadcrumb: los niveles, en orden y con su destino', !!m && m.niveles.map((n) => n.texto + n.href).join(' ') === 'Inicio#inicio Hombres#hombres Calzado#calzado', m && m.niveles.map((n) => n.texto + n.href).join(' '))
  comprobar('Breadcrumb: el separador es el icono siguiente (chevron-right)', !!m && m.trazo === TRAZOS.siguiente.d, m && String(m.trazo).slice(0, 30))
  comprobar('Breadcrumb: la página actual, un span con aria-current="page", sin enlace ni rol, al final', !!m && !!m.actual && m.actual.tag === 'SPAN' && m.actual.rol === null && m.actual.href === null && m.actual.texto === 'Tenis' && m.actual.ultimo === true, m && JSON.stringify(m.actual))

  // Teclado: los niveles reciben el foco y la página actual no; Intro sobre un nivel navega (activate)
  await medir(h, { niveles: 2 }, '', LEER)
  const focos = await tras('function(){}', `function(v){ var n = v.querySelector('nav'), r = []; [].forEach.call(n.querySelectorAll('a, [aria-current]'), function(e){ e.focus(); r.push(document.activeElement === e) }); return r.join(' ') }`)
  comprobar('Breadcrumb: los dos niveles reciben el foco y la página actual no', focos === 'true true false', focos)
  await tras(`function(v){ history.replaceState(null, '', location.pathname + location.search); v.querySelectorAll('nav a')[1].focus() }`, 'function(){ return true }')
  await tecla('Enter', 'Enter', '\r')
  const intro = await tras('function(){}', `function(v){ return (v.dataset.eventos || '') + '|' + location.hash }`)
  comprobar('Breadcrumb: Intro sobre un nivel lo activa y navega a su destino', intro === 'onLinkPress:#hombres|#hombres', intro)

  // Pantalla estrecha (por debajo de sm): solo el DsLink a la página madre, con el icono anterior; la lista no está en el DOM
  await ventana(MOVIL)
  const e = await medir(h, { niveles: 3 }, '', `function(v){ var n = v.querySelector('nav'); if (!n) return null; var a = n.querySelectorAll('a'), s = a[0] ? a[0].querySelector('svg path') : null;
    return { enlaces: a.length, listas: n.querySelectorAll('ol, li').length, texto: a[0] && a[0].textContent, href: a[0] && a[0].getAttribute('href'), icono: s ? s.getAttribute('d') : null, nombre: n.getAttribute('aria-label'), actual: !!n.querySelector('[aria-current]'), letra: a[0] && getComputedStyle(a[0]).fontSize } }`)
  await ventana()
  comprobar('Breadcrumb estrecho: un solo enlace, a la página madre, sin lista ni página actual en el DOM', !!e && e.enlaces === 1 && e.listas === 0 && e.texto === 'Calzado' && e.href === '#calzado' && e.actual === false, e && JSON.stringify(e).slice(0, 160))
  comprobar('Breadcrumb estrecho: con el icono anterior (chevron-left), del tamaño del Breadcrumb, y el nav con su nombre', !!e && e.icono === TRAZOS.anterior.d && e.letra === px(token('link.size.md.font-size')) && e.nombre === 'Ruta de navegación', e && `${String(e.icono).slice(0, 20)} ${e.letra} ${e.nombre}`)
  const ancho = await medir(h, { niveles: 3 }, '', `function(v){ return v.querySelectorAll('nav a').length }`)
  comprobar('Breadcrumb: de vuelta al ancho de escritorio, la fila entera', ancho === 3, ancho)

  // Límites: sin niveles superiores, avisa y pinta solo la página actual; sin currentLabel, avisa y no pinta página actual ni el
  // separador del final
  let n0 = avisos.length
  const cero = await medir(h, { niveles: 0 }, '', LEER)
  comprobar('Breadcrumb sin niveles superiores: avisa en la consola y pinta solo la página actual', !!cero && cero.niveles.length === 0 && cero.separadores === 0 && !!cero.actual && avisos.slice(n0).some((x) => /DsBreadcrumb: sin niveles/.test(String(x))), cero && `${cero.niveles.length} ${cero.separadores}`)
  n0 = avisos.length
  const vacio = await medir(h, { currentLabel: '' }, '', LEER)
  comprobar('Breadcrumb con currentLabel vacío: avisa, sin página actual ni separador al final', !!vacio && vacio.actual === null && vacio.separadores === 1 && vacio.niveles.length === 2 && avisos.slice(n0).some((x) => /DsBreadcrumb: falta la página actual/.test(String(x))), vacio && `${vacio.separadores} ${vacio.niveles.length}`)

  cubre('breadcrumb', 'config.size')
}
