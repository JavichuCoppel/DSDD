// Comprobaciones en Chrome del componente vivo «image» (DsImage, CDS-T116 F5, tanda T5). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
// La historia elige la foto con el arg `imagen`: carga (SVG incrustado), falla (una dirección que no existe), vacia (src vacío) y
// diferida (loading="lazy" fuera de la primera pantalla: se queda cargando hasta que se desplaza hasta ella).
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, porValor, porBooleano, movimiento, avisos }) {
  const c = contrato('image'), h = 'componentes-contenedores-image-web--principal'
  const aspectRatio = de(c, 'config', 'aspectRatio'), fit = de(c, 'config', 'fit')
  const LEER = `function(v){ var m = v.querySelector('[data-dsdd-image]'); if (!m) return null; var i = m.querySelector('img'), r = m.querySelector('[data-dsdd-image-respaldo]'), ic = r && r.querySelector('svg'),
      sm = getComputedStyle(m), si = i && getComputedStyle(i), b = m.getBoundingClientRect(), bi = i && i.getBoundingClientRect(), bc = ic && ic.getBoundingClientRect();
    return { tag: m.tagName, clase: m.className, estado: m.getAttribute('data-estado'), rol: m.getAttribute('role'), etiqueta: m.getAttribute('aria-label'), oculto: m.getAttribute('aria-hidden'), foco: m.tabIndex,
      fondo: sm.backgroundColor, radio: sm.borderTopLeftRadius, recorte: sm.overflow, ancho: b.width, alto: b.height,
      img: !!i, alt: i ? i.getAttribute('alt') : null, ajuste: si ? si.objectFit : null, opacidad: si ? si.opacity : null, trans: si ? si.transitionProperty : null, dur: si ? si.transitionDuration : null,
      imgLlena: !!bi && Math.abs(bi.width - b.width) < 0.6 && Math.abs(bi.height - b.height) < 0.6,
      icono: !!ic, iconoOculto: ic ? ic.getAttribute('aria-hidden') : null, iconoColor: ic ? getComputedStyle(ic).color : null, iconoLado: bc ? bc.width + 'x' + bc.height : null,
      iconoCentro: !!bc && Math.abs((bc.left + bc.right) / 2 - (b.left + b.right) / 2) < 0.6 && Math.abs((bc.top + bc.bottom) / 2 - (b.top + b.bottom) / 2) < 0.6 } }`
  // Espera a que la imagen termine (cargada o sin imagen): el fundido lleva image.fade-duration
  const ESPERA = 'function(){}'
  const fase = async (args, tema = '') => { await medir(h, args, tema, 'function(){ return true }'); let r = null; for (let i = 0; i < 10; i++) { r = await tras(ESPERA, LEER); if (r && r.estado !== 'cargando') break } return r }
  const icono = token('image.placeholder.icon-size')

  // --- El marco, en los dos temas: el fondo de respaldo, las esquinas image.radius y el recorte; sin imagen, el icono image centrado,
  // de image.placeholder.icon-size y en image.placeholder.icon.default, con aria-hidden
  for (const tema of ['', 'coppel-dark']) {
    const t = tema ? ' [' + tema + ']' : ''
    const r = await fase({ imagen: 'vacia' }, tema)
    comprobar(`Image sin imagen${t}: el marco pinta image.placeholder.bg.default con image.radius y recorta`, !!r && igualColor(r.fondo, token('image.placeholder.bg.default', tema)) && r.radio === px(token('image.radius')) && r.recorte === 'hidden', r && `${r.fondo} ${r.radio} ${r.recorte}`)
    comprobar(`Image sin imagen${t}: el icono image, centrado, de image.placeholder.icon-size y en image.placeholder.icon.default, con aria-hidden`,
      !!r && r.icono && !r.img && r.iconoLado === `${icono}x${icono}` && igualColor(r.iconoColor, token('image.placeholder.icon.default', tema)) && r.iconoCentro && r.iconoOculto === 'true', r && JSON.stringify(r).slice(0, 160))
  }
  // --- config.aspectRatio: el ancho es el de su sitio (la caja de la historia) y el alto sale de la proporción, con y sin imagen
  const proporcion = (v) => { const [a, b] = v.split('-').map(Number); return a / b }
  for (const imagen of ['carga', 'vacia']) {
    await porValor(`Image ${imagen}`, h, aspectRatio, { args: { imagen },
      leer: `function(v){ var r = (${LEER})(v); return r && { ancho: r.ancho, proporcion: r.alto > 0 ? Math.round(r.ancho / r.alto * 100) / 100 : 0 } }`,
      esperado: (v) => ({ ancho: 240, proporcion: proporcion(v) }) })
  }
  // --- config.fit: object-fit de la imagen, que llena el marco; con contain el fondo del marco se ve donde la imagen no llega
  await porValor('Image', h, fit, { args: { imagen: 'carga' }, leer: LEER, esperado: (v) => ({ ajuste: v, imgLlena: true }) })
  // --- Fases: cargada (opacidad 1, sin icono), sin imagen cuando la carga falla, y cargando mientras no llega (lazy fuera de pantalla)
  const ok = await fase({ imagen: 'carga' })
  comprobar('Image cargada: la imagen entra (opacidad 1), sin icono de respaldo', !!ok && ok.estado === 'cargada' && ok.img && ok.opacidad === '1' && !ok.icono, ok && `${ok.estado} ${ok.opacidad} ${ok.icono}`)
  const falla = await fase({ imagen: 'falla' })
  comprobar('Image falla la carga: el marco enseña el icono de respaldo y no pinta la imagen', !!falla && falla.estado === 'sin-imagen' && falla.icono && !falla.img, falla && `${falla.estado} ${falla.icono} ${falla.img}`)
  await medir(h, { imagen: 'diferida' }, '', 'function(){ return true }')
  const espera = await tras(ESPERA, LEER)
  comprobar('Image cargando: el marco con su fondo y la imagen transparente, sin icono', !!espera && espera.estado === 'cargando' && espera.img && espera.opacidad === '0' && !espera.icono && igualColor(espera.fondo, token('image.placeholder.bg.default')), espera && `${espera.estado} ${espera.opacidad} ${espera.icono}`)
  await tras(`function(v){ v.querySelector('[data-dsdd-image]').scrollIntoView() }`, 'function(){ return true }')
  let llega = null
  for (let i = 0; i < 10 && !(llega && llega.estado === 'cargada'); i++) llega = await tras(ESPERA, LEER)
  comprobar('Image cargando → cargada al llegar la foto (lazy, al desplazarse hasta ella)', !!llega && llega.estado === 'cargada' && llega.opacidad === '1', llega && `${llega.estado} ${llega.opacidad}`)
  // --- Si cambia src en la misma imagen, vuelve a cargar: de una que falló a una que llega (los args cambian sin volver a montar)
  await fase({ imagen: 'falla' })
  await tras(`function(){ var id = new URLSearchParams(location.search).get('id'); window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId: id, updatedArgs: { imagen: 'carga' } }) }`, 'function(){ return true }')
  let otra = null
  for (let i = 0; i < 10 && !(otra && otra.estado === 'cargada'); i++) otra = await tras(ESPERA, LEER)
  comprobar('Image: al cambiar src tras un fallo, vuelve a cargar la nueva (no se queda sin imagen)', !!otra && otra.estado === 'cargada' && otra.img && otra.opacidad === '1', otra && `${otra.estado} ${otra.img}`)
  // --- El fundido: opacidad con image.fade-duration; con «reducir movimiento», no anima (propiedad y duración juntas)
  const anima = (r) => !!r && r.trans !== 'none' && parseFloat(r.dur) > 0
  const conFundido = await fase({ imagen: 'carga' })
  comprobar('Image: el fundido anima la opacidad con image.fade-duration', anima(conFundido) && conFundido.trans === 'opacity' && conFundido.dur === `${token('image.fade-duration') / 1000}s`, conFundido && `${conFundido.trans} ${conFundido.dur}`)
  await movimiento('reduce')
  const sinFundido = await fase({ imagen: 'carga' })
  comprobar('Image «reducir movimiento»: la imagen no anima al entrar', !!sinFundido && !anima(sinFundido) && sinFundido.opacidad === '1', sinFundido && `${sinFundido.trans} ${sinFundido.dur}`)
  await movimiento()
  // --- config.decorative: true y false se pintan distinto; y la accesibilidad de cada caso
  await porBooleano('Image', h, de(c, 'config', 'decorative'), { args: { imagen: 'carga' } })
  const nombrada = await fase({ imagen: 'carga' })
  comprobar('Image: el nombre es alt, en el img; el marco no recibe el foco', !!nombrada && nombrada.alt === 'Sofá de tres plazas gris' && nombrada.rol === null && nombrada.foco < 0, nombrada && `${nombrada.alt} ${nombrada.rol} ${nombrada.foco}`)
  const nombradaSin = await fase({ imagen: 'vacia' })
  comprobar('Image sin imagen: el marco lleva role=img y aria-label con el texto alternativo', !!nombradaSin && nombradaSin.rol === 'img' && nombradaSin.etiqueta === 'Sofá de tres plazas gris' && nombradaSin.oculto === null, nombradaSin && `${nombradaSin.rol} ${nombradaSin.etiqueta}`)
  // Restricción del contrato (warning): decorativa con alt, se ignora alt y avisa
  let n0 = avisos.length
  const deco = await fase({ imagen: 'carga', decorative: true })
  comprobar('Image decorative con alt: alt="" (se ignora el texto) y avisa', !!deco && deco.alt === '' && avisos.slice(n0).some((x) => /DsImage: una imagen decorativa no lleva texto alternativo/.test(String(x))), deco && `${JSON.stringify(deco.alt)} · ${avisos.slice(n0).join(' | ').slice(0, 100)}`)
  const decoSin = await fase({ imagen: 'vacia', decorative: true })
  comprobar('Image decorative sin imagen: el marco con aria-hidden y sin rol', !!decoSin && decoSin.oculto === 'true' && decoSin.rol === null, decoSin && `${decoSin.oculto} ${decoSin.rol}`)
  // Restricción del contrato (error): sin decorative y sin alt (texto vacío), avisa y la imagen se oculta con alt=""
  n0 = avisos.length
  const sinAlt = await fase({ imagen: 'carga', alt: '' })
  comprobar('Image sin decorative y con alt vacío: avisa (WCAG 1.1.1) y alt=""', !!sinAlt && sinAlt.alt === '' && avisos.slice(n0).some((x) => /DsImage: falta el texto alternativo/.test(String(x))), sinAlt && `${JSON.stringify(sinAlt.alt)} · ${avisos.slice(n0).join(' | ').slice(0, 100)}`)
  n0 = avisos.length
  await fase({ imagen: 'carga', decorative: true, alt: '' })
  comprobar('Image decorative sin alt: no avisa', !avisos.slice(n0).some((x) => /DsImage:/.test(String(x))), avisos.slice(n0).join(' | ').slice(0, 100))
  comprobar('Image: el marco lleva la clase de su receta (dsdd-image__root)', !!ok && /\bdsdd-image__root\b/.test(ok.clase), ok && ok.clase)
  cubre('image', 'config.aspectRatio', 'config.fit')
}
