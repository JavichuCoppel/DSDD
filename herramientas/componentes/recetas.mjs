// ============================================================
// recetas.mjs — Recetas de Chakra UI v3 de los componentes React del DSDD, desde el contrato y los tokens (CDS-T116 F5, 09/12/2026)
//
// No se ejecuta solo: lo usa compilar.mjs, que escribe generado/componentes/recetas.mjs.
//
// Cada receta solo nombra tokens, y siempre con la referencia completa de Chakra (`{colors.button.primary.bg.default}`): un nombre
// corto solo se resuelve en la categoría de esa propiedad, y `minHeight: 'button.size.md.height'` salía tal cual en el CSS (medido el
// 09/12/2026). Si un token que la receta pide no existe en el tema, la compilación para con su nombre: no hay valores sueltos.
//
// Las variantes salen de `config.variant.tokenGroups` del contrato y los tamaños de `config.size.values`: un valor nuevo en el
// contrato entra en la receta al compilar, y uno sin tokens para la compilación.
//
// Aquí vive lo común (referencias, colores por estado, la base de los botones y el Tooltip). La receta de cada componente está en
// piezas/<id>.mjs, con sus tipos; compilar.mjs descubre las piezas por el directorio (CDS-T116 F5, tanda T0).
// ============================================================

import { rutaChakra } from '../tokens/nombres.mjs'

// La referencia de Chakra de un token: `{categoría.ruta}`. Para con el id si no está en el tema.
export function referencias(config) {
  const ramas = [config.theme.tokens, config.theme.semanticTokens]
  const buscar = (o, r) => r.reduce((x, p) => (x ? x[p] : undefined), o)
  const usados = new Set()
  const encontrar = (id) => {
    const ruta = rutaChakra(id.split('.'))
    for (const rama of ramas) for (const cat of Object.keys(rama)) {
      const hoja = buscar(rama[cat], ruta)
      if (hoja && 'value' in hoja) return `{${cat}.${ruta.join('.')}}`
    }
    return null
  }
  const ref = (id) => {
    const r = encontrar(id)
    if (!r) throw new Error(`la receta pide el token ${id}, que no está en el tema de Chakra`)
    usados.add(id); return r
  }
  ref.existe = (id) => encontrar(id) !== null
  // Un token tipográfico compuesto (familia, tamaño, peso, interlineado y espaciado) es un textStyle de Chakra, no un token:
  // `textStyle: ref.texto('countdown.size.md.typography')`. Para con el id si no está en el tema. Nunca sus primitivos a mano.
  ref.texto = (id) => {
    const ruta = rutaChakra(id.split('.')), hoja = buscar(config.theme.textStyles || {}, ruta)
    if (!hoja || !('value' in hoja)) throw new Error(`la receta pide el estilo de texto ${id}, que no está en el tema de Chakra`)
    usados.add(id); return ruta.join('.')
  }
  return { ref, usados }
}

export const contrato = (c, nombre) => c.config.find((x) => x.name === nombre)

// Los colores de una variante en un estado: fondo, texto (o icono) y borde
export function colores(ref, g, estado, texto = 'text') {
  return { bg: ref(`${g}.bg.${estado}`), color: ref(`${g}.${texto}.${estado}`), borderColor: ref(`${g}.border.${estado}`) }
}

// Hover y pulsado solo sobre un botón que se puede usar; deshabilitado; y cargando con los colores de reposo (button.web.md, «Reglas»)
export const HOVER = '&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])'
export const PULSADO = '&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])'
export const APAGADO = '&:is(:disabled, [disabled], [data-disabled]):not([data-loading])'
export const CARGANDO = '&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])'

// El IconButton no tiene texto, ni tokens de letra: `conTexto` falso no los pide
export function botonComun(ref, id, conTexto = true) {
  return {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative',
    ...(conTexto ? { fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`) } : {}),
    borderRadius: ref(`${id}.radius`), borderWidth: ref(`${id}.border-width`), borderStyle: 'solid',
    cursor: 'pointer', userSelect: 'none', textAlign: 'center', textDecoration: 'none', appearance: 'none', outline: 'none',
    transitionProperty: 'background-color, color, border-color, box-shadow',
    transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
    _focusVisible: { outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
    [APAGADO]: { cursor: 'not-allowed' },
    '&[data-loading]': { cursor: 'progress' },
    '& svg': { flexShrink: 0 },
  }
}

// El Tooltip del DSDD (fuente/componentes/tooltip). Es la receta de DsTooltip (piezas/tooltip.mjs la devuelve tal cual) y la del
// tooltip del IconButton (icon-button.web.md, «Solo en esta plataforma»: `tooltip`): una parte que es otro componente se pinta con los
// tokens de ese componente (regla 31 de /dsdd). Vive aquí porque compilar.mjs la registra con la clave dsddTooltip. Desde la T4 el
// IconButton usa el propio DsTooltip, así que solo quedan sus partes.
//   · capa, burbuja y pico: las de DsTooltip. La capa es el Positioner, en la capa tooltip.layer y en flex, para que el margen de la
//     burbuja cuente en su caja: floating-ui la pega al control (gutter nulo) y el hueco lo pone ese margen, tooltip.offset más el alto
//     de la flecha si la hay. Así la punta queda a tooltip.offset del control, como dice la guía, sin pasar por un número en JavaScript.
//   · El pico es un triángulo de alto tooltip.arrow-size y base el doble, en el lado que mira al control (data-side, el lado real tras
//     dar la vuelta si no cabe) y al inicio, en el centro o al final de ese lado (la alineación de data-placement), separado del borde
//     el radio del contenedor.
//   · El fundido sale de tooltip.transition-* con una transición de opacidad que también lleva `display` (allow-discrete) y arranca de
//     @starting-style: así hay fundido al aparecer y al irse sin un keyframe propio. Con «reducir movimiento», sin transición.
export function recetaTooltip(ref) {
  const id = 'tooltip'
  const superficie = {
    bg: ref(`${id}.bg.default`), color: ref(`${id}.text.default`), fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`),
    fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`), borderRadius: ref(`${id}.radius`), maxWidth: ref(`${id}.max-width`),
    paddingInline: ref(`${id}.padding-horizontal`), paddingBlock: ref(`${id}.padding-vertical`),
  }
  const radio = ref(`${id}.radius`), alto = ref(`${id}.arrow-size`)
  const base2 = `calc(${alto} * 2)`
  // El pico en cada lado: dónde va (fuera del borde que mira al control), su caja y su forma
  const lado = {
    top: { top: '100%', width: base2, height: alto, clipPath: 'polygon(0 0, 100% 0, 50% 100%)' },
    bottom: { bottom: '100%', width: base2, height: alto, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' },
    left: { left: '100%', width: alto, height: base2, clipPath: 'polygon(0 0, 100% 50%, 0 100%)' },
    right: { right: '100%', width: alto, height: base2, clipPath: 'polygon(100% 0, 100% 100%, 0 50%)' },
  }
  const pico = { position: 'absolute', bg: ref(`${id}.bg.default`) }
  for (const [s, estilo] of Object.entries(lado)) {
    const vertical = s === 'top' || s === 'bottom'
    pico[`[data-side=${s}] > &`] = estilo
    // Centro: sin sufijo en data-placement; inicio y fin: -start y -end, en el sentido de lectura (arriba y abajo en los lados)
    pico[`[data-placement=${s}] > &`] = vertical ? { left: '50%', translate: '-50% 0' } : { top: '50%', translate: '0 -50%' }
    pico[`[data-placement=${s}-start] > &`] = vertical ? { insetInlineStart: radio } : { top: radio }
    pico[`[data-placement=${s}-end] > &`] = vertical ? { insetInlineEnd: radio } : { bottom: radio }
  }
  // El hueco con el control: margen de la burbuja en el lado que lo mira
  const hueco = { '--ds-tooltip-hueco': ref(`${id}.offset`), '&[data-con-pico]': { '--ds-tooltip-hueco': `calc(${ref(`${id}.offset`)} + ${alto})` } }
  const margen = { top: 'marginBottom', bottom: 'marginTop', left: 'marginRight', right: 'marginLeft' }
  for (const [s, m] of Object.entries(margen)) hueco[`&[data-side=${s}]`] = { [m]: 'var(--ds-tooltip-hueco)' }
  return {
    className: 'dsdd-tooltip', slots: ['capa', 'burbuja', 'pico'],
    base: {
      capa: { display: 'flex', zIndex: ref(`${id}.layer`) },
      burbuja: {
        ...superficie, ...hueco, position: 'relative', overflowWrap: 'break-word',
        opacity: 1, transitionProperty: 'opacity, display', transitionBehavior: 'allow-discrete',
        transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
        '&[hidden], &[data-state=closed]': { opacity: 0 },
        '@starting-style': { opacity: 0 },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      },
      pico,
    },
  }
}

