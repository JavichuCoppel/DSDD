// Comprobaciones en Chrome del componente vivo «toast» (DsToast y DsToastRegion, CDS-T116 F5, tanda T4). Las llama cobertura-vivos.mjs
// con sus utilidades. El aviso se pinta en la región (DsToastRegion), que la historia pone dentro del lienzo; se lee en `document`.
// El tiempo en pantalla se prueba con el reloj real: se espera de verdad el tiempo por defecto de la plataforma, que se lee del propio
// paquete de Ark (zag), no de un número escrito aquí.
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const requerir = createRequire(import.meta.url)
const zag = path.join(path.dirname(requerir.resolve('@zag-js/toast/package.json')), 'dist', 'toast.utils.mjs')
const { defaultTimeouts } = await import(pathToFileURL(zag).href)

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, porValor, porBooleano, porBinding, porAccesible, movimiento, tecla, avisos }) {
  const c = contrato('toast'), h = 'componentes-feedback-toast-web--principal', hv = 'componentes-feedback-toast-web--variantes'
  const variant = de(c, 'config', 'variant')
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  // El tiempo por defecto de Ark (el que no es de un tipo concreto: DsToast crea todos los avisos con él)
  const DEFECTO = defaultTimeouts.DEFAULT
  // Un tiempo corto (solo en web, prop `duration`) para probar la pausa sin esperar el de por defecto
  const CORTO = Math.round(DEFECTO / 6)
  // Lo que tarda en irse un aviso cerrado (fundido y retirada de zag), con margen
  const IRSE = 800

  const LEER = `function(v){
    var t = document.querySelector('[data-dsdd-toast]'), g = document.querySelector('[data-dsdd-toast-region]');
    var caja = function(e){ var r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } };
    var base = { hay: !!t, cuantos: document.querySelectorAll('[data-dsdd-toast]').length, eventos: v.dataset.eventos || '', ancho: innerWidth };
    if (!t) return base;
    var s = getComputedStyle(t), i = t.querySelector('[data-dsdd-toast-icono]'), m = t.querySelector('[data-part=description]'), ti = t.querySelector('[data-part=title]');
    var a = t.querySelector('[data-dsdd-toast-accion]'), x = t.querySelector('[data-dsdd-toast-cerrar]'), d = document.activeElement;
    var estilo = function(e){ if (!e) return null; var q = getComputedStyle(e); return { borde: q.borderTopColor, bordeAncho: q.borderTopWidth, texto: q.color, fondo: q.backgroundColor, alto: e.getBoundingClientRect().height, ancho: e.getBoundingClientRect().width, relleno: q.paddingLeft, nombre: e.getAttribute('aria-label'), texto2: e.textContent } };
    return Object.assign(base, { dentro: v.contains(t), rol: t.getAttribute('role'), vivo: t.getAttribute('aria-live'), regionRol: g.getAttribute('role'), regionNombre: g.getAttribute('aria-label'),
      duracion: t.style.getPropertyValue('--duration'), pausa: t.hasAttribute('data-paused'),
      bg: s.backgroundColor, borde: s.borderTopColor, icono: i ? getComputedStyle(i).color : null, iconoSvg: i ? !!i.querySelector('svg') : false,
      mensaje: m ? m.textContent : null, mensajeColor: m ? getComputedStyle(m).color : null,
      titulo: ti ? ti.textContent : null, tituloColor: ti ? getComputedStyle(ti).color : null, tituloTam: ti ? getComputedStyle(ti).fontSize : null, tituloPeso: ti ? getComputedStyle(ti).fontWeight : null,
      accion: estilo(a), cerrar: estilo(x), cerrarIcono: x && x.querySelector('svg') ? getComputedStyle(x.querySelector('svg')).color : null,
      foco: d === t ? 'aviso' : d === a ? 'accion' : d === x ? 'cerrar' : d && d.hasAttribute('data-dsdd-antes') ? 'antes' : (d && d.tagName),
      caja: caja(t), capa: getComputedStyle(g).zIndex, fijo: getComputedStyle(g).position }) }`
  const leer = () => `function(v){ return (${LEER})(v) }`
  const ahora = () => tras('function(){}', leer())
  const nada = 'function(){ return true }'
  const cuenta = (texto, ev) => (texto.match(new RegExp('(^|,)' + ev + '(,|$)', 'g')) || []).length

  // ── Colores de cada tipo en Coppel Light y Coppel Dark: el tema llega a la región ───────────────────────────────────────────────────
  await porValor('Toast', h, variant, { temas: ['', 'coppel-dark'], args: { persistent: true }, leer: leer(),
    esperado: (v, tema) => ({ bg: token(`toast.${v}.bg.default`, tema), borde: token(`toast.${v}.border.default`, tema),
      icono: token(`toast.${v}.icon.default`, tema), mensajeColor: token(`toast.${v}.text.default`, tema) }) })

  // ── Lo que se pinta: mensaje, título, icono, región arriba a la derecha y la capa del token ─────────────────────────────────────────
  const r0 = await medir(h, { persistent: true, title: 'Producto agregado' }, '', leer())
  comprobar('Toast: se pinta en la región, dentro del lienzo', !!r0 && r0.hay && r0.dentro, r0 && `${r0.hay} ${r0.dentro}`)
  comprobar('Toast: lleva data.message', !!r0 && r0.mensaje === 'Agregaste el producto a tu carrito', r0 && r0.mensaje)
  comprobar('Toast: lleva data.title con los tokens del título', !!r0 && r0.titulo === 'Producto agregado' && igualColor(r0.tituloColor, token('toast.title.text.default'))
    && parseFloat(r0.tituloTam) === token('toast.title.font-size') && String(r0.tituloPeso) === String(token('toast.title.font-weight')), r0 && `${r0.titulo} ${r0.tituloColor} ${r0.tituloTam} ${r0.tituloPeso}`)
  comprobar('Toast: sin title, no hay título', (await medir(h, { persistent: true }, '', leer())).titulo === null, 'pinta un título')
  comprobar('Toast: con el icono del tipo', !!r0 && r0.iconoSvg === true, r0 && String(r0.iconoSvg))
  const borde = token('toast.edge-offset')
  comprobar('Toast: región arriba a la derecha, a toast.edge-offset de los bordes', !!r0 && Math.abs(r0.caja.t - borde) < 1 && Math.abs(r0.ancho - r0.caja.r - borde) < 1, r0 && JSON.stringify(r0.caja))
  comprobar('Toast: la región va fija y en la capa toast.layer', !!r0 && r0.fijo === 'fixed' && Number(r0.capa) === token('toast.layer'), r0 && `${r0.fijo} ${r0.capa}`)
  // Mensaje vacío (límite): se pinta sin error
  const r1 = await medir(h, { persistent: true, message: '' }, '', leer())
  comprobar('Toast con mensaje vacío: se pinta sin error', !!r1 && r1.hay && r1.mensaje === '', r1 && JSON.stringify(r1.mensaje))

  // ── Región viva: role=status (polite) y `error` con prioridad (role=alert, assertive) ───────────────────────────────────────────────
  comprobar('Toast: role=status y aria-live polite', !!r0 && r0.rol === 'status' && r0.vivo === 'polite', r0 && `${r0.rol} ${r0.vivo}`)
  comprobar('Toast: la región es un landmark con nombre', !!r0 && r0.regionRol === 'region' && !!r0.regionNombre, r0 && `${r0.regionRol} ${r0.regionNombre}`)
  const re = await medir(h, { persistent: true, variant: 'error' }, '', leer())
  comprobar('Toast error: se anuncia con prioridad (role=alert, aria-live assertive)', !!re && re.rol === 'alert' && re.vivo === 'assertive', re && `${re.rol} ${re.vivo}`)

  // ── Uno a la vez: abrir dos tipos seguidos deja uno en pantalla ─────────────────────────────────────────────────────────────────────
  await medir(hv, { persistent: true }, '', nada)
  const dos = await tras(`function(v){ var b = v.querySelectorAll('[data-dsdd-abrir]'); b[0].click(); b[1].click() }`, nada)
  await espera(IRSE)
  const uno = await ahora()
  comprobar('Toast: la región muestra uno a la vez', !!dos && uno.cuantos === 1, String(uno.cuantos))

  // ── Tiempo en pantalla, con el reloj real ───────────────────────────────────────────────────────────────────────────────────────────
  // Sin persistent: dura el tiempo por defecto de Ark; antes de acabarlo sigue, y al acabar se va y emite onClose (no controlado)
  const t0 = await medir(h, {}, '', leer())
  comprobar('Toast sin persistent: su tiempo es el de Ark por defecto', !!t0 && t0.duracion === `${DEFECTO}ms`, t0 && t0.duracion)
  await espera(DEFECTO * 0.7)
  const t1 = await ahora()
  comprobar('Toast sin persistent: antes de su tiempo sigue en pantalla', t1.hay === true, String(t1.hay))
  await espera(DEFECTO * 0.3 + IRSE)
  const t2 = await ahora()
  comprobar('Toast sin persistent: al acabar su tiempo se cierra solo', t2.hay === false, String(t2.hay))
  comprobar('Toast: al cerrarse solo emite onClose una vez', cuenta(t2.eventos, 'onClose') === 1, t2.eventos)
  // Con persistent, y con acción (que lo vuelve persistente): pasado el tiempo por defecto, siguen
  for (const [nombre, args] of [['con persistent', { persistent: true }], ['con acción y sin persistent', { actionLabel: 'Deshacer' }]]) {
    const p0 = await medir(h, args, '', leer())
    await espera(DEFECTO + IRSE)
    const p1 = await ahora()
    comprobar(`Toast ${nombre}: pasado su tiempo, no se cierra solo`, !!p0 && p0.hay && p1.hay === true && !p1.eventos.includes('onClose'), `${p1.hay} ${p1.eventos}`)
  }
  comprobar('Toast con acción y sin persistent: avisa de la restricción del contrato', avisos.some((a) => a.includes('DsToast') && a.includes('actionLabel') && a.includes('persistent')), avisos.slice(-3).join(' | '))
  // Y en la huella del lienzo, con un tiempo mínimo: sin persistent el aviso ya se ha ido; con él, sigue
  await porBooleano('Toast', h, de(c, 'config', 'persistent'), { args: { duration: 1 } })

  // ── Pausa: con el cursor encima o el foco dentro, el tiempo se detiene; al salir vuelve a correr ────────────────────────────────────
  await medir(h, { duration: CORTO }, '', nada)
  await tras(`function(){ var t = document.querySelector('[data-dsdd-toast]'); if (t) t.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, relatedTarget: document.body })) }`, nada)
  await espera(CORTO * 2)
  const h1 = await ahora()
  comprobar('Toast: con el cursor encima, el tiempo se detiene', h1.hay === true && h1.pausa === true, `${h1.hay} ${h1.pausa}`)
  await tras(`function(){ var t = document.querySelector('[data-dsdd-toast]'); if (t) t.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, relatedTarget: document.body })) }`, nada)
  await espera(CORTO + IRSE)
  const h2 = await ahora()
  comprobar('Toast: al salir el cursor, el tiempo vuelve a correr y se cierra', h2.hay === false && h2.eventos.includes('onClose'), `${h2.hay} ${h2.eventos}`)
  // El foco: con Tab desde el botón de antes se entra en el aviso
  await medir(h, { duration: CORTO }, '', nada)
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, nada)
  await tecla('Tab', 'Tab', '')
  await espera(CORTO * 2)
  const f1 = await ahora()
  comprobar('Toast: con el foco dentro, el tiempo se detiene', f1.hay === true && ['aviso', 'cerrar', 'accion'].includes(f1.foco), `${f1.hay} ${f1.foco}`)
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, nada)
  await espera(CORTO + IRSE)
  const f2 = await ahora()
  comprobar('Toast: al salir el foco, el tiempo vuelve a correr y se cierra', f2.hay === false, String(f2.hay))

  // ── La acción ES un DsButton secondary-inverse sm y emite onActionPress, antes de cerrarse con onClose ─────────────────────────────────────
  const a0 = await medir(h, { actionLabel: 'Deshacer', persistent: true }, '', leer())
  const ac = a0 && a0.accion
  comprobar('Toast: la acción es un DsButton secondary-inverse (borde y texto de button.secondary-inverse)', !!ac && igualColor(ac.borde, token('button.secondary-inverse.border.default')) && igualColor(ac.texto, token('button.secondary-inverse.text.default'))
    && igualColor(ac.fondo, token('button.secondary-inverse.bg.default')), ac && `${ac.borde} ${ac.texto} ${ac.fondo}`)
  comprobar('Toast: la acción es un DsButton sm (alto y relleno de button.size.sm)', !!ac && ac.alto === token('button.size.sm.height') && parseFloat(ac.relleno) === token('button.size.sm.padding-horizontal'), ac && `${ac.alto} ${ac.relleno}`)
  comprobar('Toast: la acción lleva data.actionLabel', !!ac && ac.texto2 === 'Deshacer', ac && ac.texto2)
  comprobar('Toast: sin actionLabel, no hay acción', !!r0 && r0.accion === null, r0 && JSON.stringify(r0.accion))
  // Con el teclado: Tab hasta la acción y Enter
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, nada)
  await tecla('Tab', 'Tab', '')
  let foco = (await ahora()).foco
  if (foco === 'aviso') { await tecla('Tab', 'Tab', ''); foco = (await ahora()).foco }
  comprobar('Toast: la acción se alcanza con Tab', foco === 'accion', String(foco))
  await tecla('Enter', 'Enter', '\r')
  await espera(IRSE)
  const a1 = await ahora()
  comprobar('Toast: Enter en la acción emite onActionPress y cierra el aviso', a1.hay === false && cuenta(a1.eventos, 'onActionPress') === 1, `${a1.hay} ${a1.eventos}`)
  comprobar('Toast: onActionPress se emite antes que onClose', a1.eventos.indexOf('onActionPress') >= 0 && a1.eventos.indexOf('onActionPress') < a1.eventos.indexOf('onClose'), a1.eventos)
  cubre('toast', 'data.actionLabel', 'events.onActionPress', 'data.title', 'data.message')

  // ── Cerrar ES un DsIconButton tertiary-inverse sm, con accessibility.closeLabel ────────────────────────────────────────────────────
  const x = r0 && r0.cerrar
  comprobar('Toast: cerrar es un DsIconButton tertiary-inverse (fondo e icono de icon-button.tertiary-inverse)', !!x && igualColor(x.fondo, token('icon-button.tertiary-inverse.bg.default'))
    && igualColor(r0.cerrarIcono, token('icon-button.tertiary-inverse.icon.default')), x && `${x.fondo} ${r0.cerrarIcono}`)
  comprobar('Toast: cerrar es un DsIconButton sm (icon-button.size.sm)', !!x && x.alto === token('icon-button.size.sm.height') && x.ancho === token('icon-button.size.sm.height'), x && `${x.ancho}×${x.alto}`)
  comprobar('Toast: cerrar se llama «Cerrar» por defecto', !!x && x.nombre === c.accessibility.properties.find((p) => p.name === 'closeLabel').default, x && x.nombre)
  await porAccesible('Toast', h, 'closeLabel', { args: { persistent: true } })
  // Pulsar cerrar: se va y emite onClose
  await tras(`function(){ var x = document.querySelector('[data-dsdd-toast-cerrar]'); if (x) x.click() }`, nada)
  await espera(IRSE)
  const x1 = await ahora()
  comprobar('Toast: pulsar cerrar lo cierra y emite onClose una vez', x1.hay === false && cuenta(x1.eventos, 'onClose') === 1, `${x1.hay} ${x1.eventos}`)
  // Escape con el foco dentro
  await medir(h, { persistent: true }, '', nada)
  await tras(`function(v){ v.querySelector('[data-dsdd-antes]').focus() }`, nada)
  await tecla('Tab', 'Tab', '')
  await tecla('Escape', 'Escape', '')
  await espera(IRSE)
  const e1 = await ahora()
  comprobar('Toast: Escape con el foco dentro lo cierra y emite onClose', e1.hay === false && cuenta(e1.eventos, 'onClose') === 1, `${e1.hay} ${e1.eventos}`)
  // La segunda restricción: persistente sin cerrar ni acción no se podría cerrar; se pinta cerrar y se avisa
  const s0 = await medir(h, { persistent: true, dismissible: false }, '', leer())
  comprobar('Toast persistente sin dismissible ni acción: se pinta cerrar igualmente', !!s0 && s0.cerrar !== null, s0 && JSON.stringify(s0.cerrar))
  comprobar('Toast persistente sin dismissible ni acción: avisa de la restricción del contrato', avisos.some((a) => a.includes('DsToast') && a.includes('dismissible')), avisos.slice(-3).join(' | '))
  // Control positivo: sin persistent, dismissible en false quita cerrar
  const s1 = await medir(h, { dismissible: false }, '', leer())
  comprobar('Toast sin dismissible (y no persistente): no hay botón de cerrar', !!s1 && s1.hay && s1.cerrar === null, s1 && JSON.stringify(s1.cerrar))
  cubre('toast', 'events.onClose')

  // ── bindings.open: controlado (la historia guarda open, el cierre lo pone a false y se puede volver a abrir) y no controlado ────────
  await medir(h, { conEstado: true, persistent: true }, '', nada)
  const c0 = await ahora()
  comprobar('Toast controlado: con open en false no se pinta', c0.hay === false, String(c0.hay))
  await tras(`function(v){ v.querySelector('[data-dsdd-abrir]').click() }`, nada)
  await espera(IRSE)
  const c1 = await ahora()
  comprobar('Toast controlado: con open en true se pinta', c1.hay === true, String(c1.hay))
  await tras(`function(){ var x = document.querySelector('[data-dsdd-toast-cerrar]'); if (x) x.click() }`, nada)
  await espera(IRSE)
  const c2 = await ahora()
  comprobar('Toast controlado: cerrar emite onClose y quien lo usa lo pone a false', c2.hay === false && cuenta(c2.eventos, 'onClose') === 1, `${c2.hay} ${c2.eventos}`)
  await tras(`function(v){ v.querySelector('[data-dsdd-abrir]').click() }`, nada)
  await espera(IRSE)
  const c3 = await ahora()
  comprobar('Toast controlado: se puede volver a abrir', c3.hay === true && c3.cuantos === 1, `${c3.hay} ${c3.cuantos}`)
  await porBinding('Toast', h, de(c, 'bindings', 'open'), false, { args: { persistent: true } })

  // ── config.showIcon y config.dismissible (huella del lienzo) ───────────────────────────────────────────────────────────────────────
  await porBooleano('Toast', h, de(c, 'config', 'showIcon'), { args: { persistent: true } })
  await porBooleano('Toast', h, de(c, 'config', 'dismissible'), { args: { persistent: true, actionLabel: 'Deshacer' } })

  // ── «Reducir movimiento»: el fundido anima o no ─────────────────────────────────────────────────────────────────────────────────────
  const ANIMA = `function(v){ var t = document.querySelector('[data-dsdd-toast]'); if (!t) return null; var s = getComputedStyle(t);
    var conDur = function(d){ return d.split(',').some(function(x){ return parseFloat(x) > 0 }) };
    return ((s.transitionProperty !== 'none' && conDur(s.transitionDuration)) || (s.animationName !== 'none' && conDur(s.animationDuration))) + ' · ' + s.transitionProperty + ' ' + s.transitionDuration + ' · ' + s.animationName }`
  const conMov = await medir(h, { persistent: true }, '', ANIMA)
  comprobar('Toast: aparece y se va con un fundido (anima)', typeof conMov === 'string' && conMov.startsWith('true') && conMov.includes(`${token('toast.transition-duration') / 1000}s`), conMov)
  await movimiento('reduce')
  const sinMov = await medir(h, { persistent: true }, '', ANIMA)
  await movimiento()
  comprobar('Toast con «reducir movimiento»: no anima', typeof sinMov === 'string' && sinMov.startsWith('false'), sinMov)

  // ── componentId: en el aviso ────────────────────────────────────────────────────────────────────────────────────────────────────────
  await porAccesible('Toast', h, 'componentId', { args: { persistent: true } })

  cubre('toast', 'config.variant')
}
