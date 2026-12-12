// Comprobaciones en Chrome del componente vivo «skeleton» (CDS-T116 F5, tanda T1). Las llama cobertura-vivos.mjs con sus
// utilidades; cada campo comprobado se declara con `cubre`, y la guarda de completitud exige todos los del contrato.
export default async function ({ contrato, de, medir, tras, comprobar, cubre, token, igualColor, px, ESTILO, porValor, movimiento }) {
  const c = contrato('skeleton'), h = 'componentes-estado-skeleton-web--principal'
  const variant = de(c, 'config', 'variant')

  // Función de lectura: fondo y radio del primer elemento con estilo de receta.
  // Para text, el data-dsdd-skeleton está en el wrapper <div>; el estilo real está en el primer <span> interior.
  // Para circle/rectangle, el data-dsdd-skeleton está directamente en el <span>.
  const leerLinea = `function(v){ var el = v.querySelector('[data-dsdd-skeleton]'); if (el && el.tagName === 'DIV') { el = el.querySelector('span') || el; } if (!el) return null; var s = getComputedStyle(el); return { bg: s.backgroundColor, radio: s.borderRadius, aria: el.getAttribute('aria-hidden') } }`
  const leerLineas = `function(v){ var wrap = v.querySelector('[data-dsdd-skeleton]'); if (!wrap) return { spans: 0 }; var inner = wrap.tagName === 'DIV' ? wrap : wrap; return { spans: inner.querySelectorAll('[aria-hidden=true]').length || (inner.getAttribute('aria-hidden') === 'true' ? 1 : 0) } }`

  // config.variant: el color de fondo y el radio vienen de los tokens de cada grupo
  await porValor('Skeleton variante', h, variant, { leer: leerLinea,
    esperado: (vv) => ({
      bg: token(`${variant.tokenGroups[vv]}.bg.default`),
      radio: vv === 'circle' ? px(token('skeleton.circle.radius')) : vv === 'rectangle' ? px(token('skeleton.rectangle.radius')) : px(token('skeleton.text.radius')),
    }) })

  // config.lines: en la variante text, el número de spans debe coincidir con lines
  const r3 = await medir(h, { variant: 'text', lines: 3 }, '', leerLineas)
  comprobar('Skeleton: config.lines=3 genera 3 líneas', r3 && r3.spans === 3, r3 && String(r3.spans))

  const r5 = await medir(h, { variant: 'text', lines: 5 }, '', leerLineas)
  comprobar('Skeleton: config.lines=5 genera 5 líneas', r5 && r5.spans === 5, r5 && String(r5.spans))

  // La última línea de texto debe ser más corta (60 %) que las anteriores
  const rAncho = await medir(h, { variant: 'text', lines: 3 }, '', `function(v){ var wrap = v.querySelector('[data-dsdd-skeleton]'); var spans = Array.from(wrap.querySelectorAll('[aria-hidden=true]')); if (spans.length < 2) return null; var ultw = getComputedStyle(spans[spans.length-1]).width; var priw = getComputedStyle(spans[0]).width; return { ultima: ultw, primera: priw } }`)
  comprobar('Skeleton text: última línea más corta que la primera', rAncho && parseInt(rAncho.ultima) < parseInt(rAncho.primera), rAncho && `ult=${rAncho.ultima} pri=${rAncho.primera}`)

  // aria-hidden: todos los skeletons deben tenerlo
  const rAria = await medir(h, { variant: 'text', lines: 1 }, '', leerLinea)
  comprobar('Skeleton: aria-hidden="true" en cada elemento', rAria && rAria.aria === 'true', rAria && String(rAria.aria))

  // OPACIDAD DE PULSO: --ds-pulse-opacity viene del token skeleton.pulse-opacity
  // (mutante de valor: cambiar a otro token —p.ej. skeleton.text.line-gap— hace fallar esta comprobación)
  // El valor puede ser numérico ('0.5') o una referencia var(--chakra-skeleton-pulse-opacity)
  const rPulse = await medir(h, { variant: 'text', lines: 1 }, '', `function(v){ var el = v.querySelector('[data-dsdd-skeleton]'); if (el && el.tagName === 'DIV') { el = el.querySelector('span') || el; } return el ? getComputedStyle(el).getPropertyValue('--ds-pulse-opacity').trim() : null }`)
  comprobar('Skeleton: --ds-pulse-opacity viene del token skeleton.pulse-opacity', rPulse && (rPulse === String(token('skeleton.pulse-opacity')) || rPulse.includes('pulse-opacity')), rPulse)

  // «Reducir movimiento»: el pulso se quita y la forma queda a opacidad plena
  const anims = `function(v){ var b = v.querySelector('[data-dsdd-skeleton]'); if (!b) return null; var n = {}; [b].concat([].slice.call(b.querySelectorAll('*'))).forEach(function(e){ var a = getComputedStyle(e).animationName; if (a && a !== 'none') n[a] = 1 }); return Object.keys(n).sort().join(',') || 'none' }`
  const conMov = await medir(h, { variant: 'rectangle' }, '', anims)
  await movimiento('reduce')
  const sinMov = await medir(h, { variant: 'rectangle' }, '', anims)
  await movimiento()
  comprobar('Skeleton: pulsa (dsddPulso)', conMov === 'dsddPulso', conMov)
  comprobar('Skeleton: con «reducir movimiento», sin animación', sinMov === 'none', sinMov)
  cubre('skeleton', 'config.variant', 'config.lines')
}
