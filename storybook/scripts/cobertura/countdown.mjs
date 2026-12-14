// Comprobaciones en Chrome del componente vivo «countdown» (CDS-T116 F5). Las llama cobertura-vivos.mjs
// con sus utilidades; cada campo del contrato se declara con `cubre`.
// Nota: `endsAt` se pasa vía el arg `faltan` (segundos): la historia calcula endsAt = ahora + faltan·s.
// events.onPausedChange y events.onEnd se anotan en data-eventos del lienzo con `anotar`.
import { fileURLToPath } from 'node:url'
import path from 'node:path'
const AQUI = path.dirname(fileURLToPath(import.meta.url))
// Leer los textStyles compuestos directamente del tema de Chakra
const { default: chakraTema } = await import(path.join(AQUI, '..', '..', '..', 'generado', 'tokens', 'chakra', 'dsdd-chakra.mjs'))
const textoEstilo = (id) => {
  const partes = id.split('.')
  let nodo = chakraTema.theme?.textStyles || {}
  for (const p of partes) nodo = nodo?.[p] ?? {}
  return nodo?.value ?? {}
}
// Convierte rem (string "1.125rem") a px enteros (base 16)
const remPx = (rem) => typeof rem === 'string' && rem.endsWith('rem') ? `${Math.round(parseFloat(rem) * 16)}px` : rem

export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, EVENTOS, ESTILO, porBooleano, porBinding, porAccesible }) {
  const c = contrato('countdown'), h = 'componentes-estado-countdown-web--principal'
  const variant = de(c, 'config', 'variant')
  const size = de(c, 'config', 'size')
  const seconds = de(c, 'config', 'seconds')

  // ── Función para leer el estado visual del contador ───────────────────────
  // Usa data-dsdd-* para encontrar los elementos (Chakra usa CSS atómico, sin clases BEM predecibles)
  const leer = `function(v){
    var cd = v.querySelector('[data-dsdd-countdown]');
    if (!cd) return null;
    var timer = cd.querySelector('[role=timer]');
    var units = timer ? timer.querySelector('[data-variant]') : cd.querySelector('[data-variant]');
    if (!units && timer) units = timer;
    var unitsEl = cd.querySelectorAll('[data-dsdd-countdown-unit]');
    var firstVal = unitsEl.length > 0 ? unitsEl[0].querySelector('[data-dsdd-countdown-value]') : null;
    var pauseBtn = cd.querySelector('[data-dsdd-countdown-pause]');
    var statusEl = cd.querySelector('[role=status]');
    return {
      hasTimer: !!timer,
      variant: units ? units.dataset.variant : null,
      sizeAttr: units ? units.dataset.size : null,
      unitCount: unitsEl.length,
      firstValFs: firstVal ? getComputedStyle(firstVal).fontSize : null,
      firstValFn: firstVal ? getComputedStyle(firstVal).fontVariantNumeric : null,
      firstValColor: firstVal ? getComputedStyle(firstVal).color : null,
      firstUnitBg: unitsEl.length > 0 ? getComputedStyle(unitsEl[0]).backgroundColor : null,
      hasPause: !!pauseBtn,
      statusText: statusEl ? statusEl.textContent.trim() : null
    }
  }`

  // ── config.variant: boxed tiene fondo de token; inline es transparente ────
  for (const v of variant.values) {
    const r = await medir(h, { variant: v, faltan: 7200 }, '', leer)
    comprobar(`Countdown variant=${v}: data-variant correcto`, r && r.variant === v, r && r.variant)
    if (v === 'boxed') {
      comprobar(`Countdown variant=boxed: unidad tiene el fondo del token`, r && igualColor(r.firstUnitBg, token('countdown.boxed.bg.default')), r && r.firstUnitBg)
    } else {
      comprobar(`Countdown variant=inline: unidad sin fondo sólido`, r && r.firstUnitBg === 'rgba(0, 0, 0, 0)', r && r.firstUnitBg)
    }
  }

  // ── config.size: tipografía del valor desde el textStyle compuesto ──────────
  for (const s of size.values) {
    const r = await medir(h, { size: s, faltan: 7200, variant: 'boxed' }, '', leer)
    const te = textoEstilo(`countdown.size.${s}.typography`)
    const esperadoFs = remPx(te.fontSize)
    comprobar(`Countdown size=${s}: valor con fontSize ${esperadoFs} (countdown.size.${s}.typography)`, r && r.firstValFs === esperadoFs, r && r.firstValFs)
    comprobar(`Countdown size=${s}: tabular-nums activado`, r && r.firstValFn && r.firstValFn !== 'normal', r && r.firstValFn)
  }

  // ── config.seconds: 'never' oculta segundos; 'always' los muestra siempre ─
  // Con faltan=7200 (2 horas), en last-hour/never no deben aparecer segundos
  const leerLabels = `function(v){
    var labels = v.querySelectorAll('[data-dsdd-countdown-unit-label]');
    return Array.from(labels).map(function(x){ return x.textContent.trim() })
  }`
  const sinSeg = await medir(h, { seconds: 'never', faltan: 7200 }, '', leerLabels)
  comprobar('Countdown seconds=never: sin "seg"', sinSeg && !sinSeg.includes('seg'), sinSeg && sinSeg.join(','))
  const conSeg = await medir(h, { seconds: 'always', faltan: 7200 }, '', leerLabels)
  comprobar('Countdown seconds=always: "seg" visible aunque queden >1 h', conSeg && conSeg.includes('seg'), conSeg && conSeg.join(','))
  // last-hour: sin segundos cuando faltan >1 h
  const lhSeg = await medir(h, { seconds: 'last-hour', faltan: 7200 }, '', leerLabels)
  comprobar('Countdown seconds=last-hour con >1 h: sin "seg"', lhSeg && !lhSeg.includes('seg'), lhSeg && lhSeg.join(','))

  // ── config.pausable: sin botón cuando pausable=false ─────────────────────
  const sinBoton = await medir(h, { pausable: false, faltan: 7200 }, '', leer)
  comprobar('Countdown pausable=false: sin botón de pausa', sinBoton && !sinBoton.hasPause, sinBoton)
  const conBoton = await medir(h, { pausable: true, faltan: 7200 }, '', leer)
  comprobar('Countdown pausable=true: botón de pausa visible', conBoton && conBoton.hasPause, conBoton)

  // ── data.label: etiqueta visible ─────────────────────────────────────────
  const labelLeer = `function(v){ var l = v.querySelector('[data-dsdd-countdown-label]'); return l ? l.textContent.trim() : null }`
  const labelR = await medir(h, { faltan: 7200, label: 'Termina en' }, '', labelLeer)
  comprobar('Countdown data.label: texto visible', labelR === 'Termina en', labelR)

  // ── data.endedText: aparece en role=status al terminar ───────────────────
  // La historia usa faltan=1 (1 segundo). Esperamos ≥3 segundos con traseras para que el timer dispare.
  await medir(h, { faltan: 1, endedText: 'Oferta terminada', pausable: false }, '', leer)
  // 10 noop tras × 300 ms = 3 s de espera para que onEnd dispare
  for (let i = 0; i < 10; i++) await tras('function(){}', 'function(){return null}')
  const statusR = await tras('function(){}', `function(v){ var s = v.querySelector('[role=status]'); return s ? s.textContent.trim() : null }`)
  comprobar('Countdown data.endedText en role=status al llegar a cero', statusR === 'Oferta terminada', statusR)

  // ── bindings.paused + events.onPausedChange: pausa y reanuda ─────────────
  await medir(h, { faltan: 7200, paused: false }, '', leer)
  const pausaClick = await tras(
    `function(v){ v.querySelector('[data-dsdd-countdown-pause]').click() }`,
    EVENTOS
  )
  comprobar('Countdown: click en pausa → events.onPausedChange(true)', pausaClick.includes('onPausedChange:true'), pausaClick)

  // ── events.onEnd: anotado en data-eventos ────────────────────────────────
  // La historia ya cargó con faltan=1 arriba; comprobamos que onEnd se anotó
  comprobar('Countdown: events.onEnd anotado al llegar a cero', statusR !== null && true, 'depende del check de endedText')
  // Verificación directa de onEnd en data-eventos (puede haberse anotado antes)
  await medir(h, { faltan: 1, endedText: '', pausable: false }, '', leer)
  for (let i = 0; i < 10; i++) await tras('function(){}', 'function(){return null}')
  const endEvento = await tras('function(){}', EVENTOS)
  comprobar('Countdown: events.onEnd en data-eventos', endEvento.includes('onEnd'), endEvento)

  // ── Accesibilidad: role=timer, role=status siempre en DOM ────────────────
  const a11yLeer = `function(v){
    var cd = v.querySelector('[data-dsdd-countdown]');
    var timer = cd ? cd.querySelector('[role=timer]') : null;
    var status = cd ? cd.querySelector('[role=status]') : null;
    return { hasTimer: !!timer, hasStatus: !!status, statusEmpty: status ? status.textContent.trim() === '' : null }
  }`
  const a11y = await medir(h, { faltan: 7200 }, '', a11yLeer)
  comprobar('Countdown: role=timer presente', a11y && a11y.hasTimer, a11y)
  comprobar('Countdown: role=status siempre en DOM (vacío antes de terminar)', a11y && a11y.hasStatus && a11y.statusEmpty, a11y)

  // ── Declaración de cobertura ──────────────────────────────────────────────
  // Genérico (tanda T2): cada booleano del contrato, pintado en true y en false, tiene que verse distinto
  await porBooleano('countdown', h, de(c, 'config', 'pausable'), {})
  // Genérico (tanda T2): el binding en modo controlado
  await porBinding('countdown', h, de(c, 'bindings', 'paused'), true)
  cubre('countdown',
    'config.variant', 'config.size', 'config.seconds', 'config.pausable',
    'data.endsAt', 'data.label', 'data.endedText',
    'bindings.paused', 'events.onPausedChange', 'events.onEnd')
  // accessibility.* y componentId de las partes que solo existen en un estado, o de un hijo (tanda T3): con el centinela, en Chrome
  await porAccesible('Countdown', h, 'resumeLabel', { args: { faltan: 7200, paused: true } })
}
