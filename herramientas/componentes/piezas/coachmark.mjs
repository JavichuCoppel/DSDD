// ============================================================
// piezas/coachmark.mjs — El Coachmark del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Popover de Chakra UI v3 (Ark/zag), sin modal: no bloquea la página ni la oculta al lector de pantalla. La colocación
// (floating-ui), Escape y el foco inicial son suyos; la trampa de Tab y la vuelta del foco las pone DsCoachmark.
// El modelo es el del Tooltip (la capa junto al elemento señalado, el pico por el lado y la alineación que resuelve floating-ui), con
// sus propios tokens coachmark.*: no usa recetaTooltip. El pico lleva borde: un triángulo con coachmark.arrow.border y, dentro, otro
// con coachmark.arrow.fill desplazado coachmark.border-width hacia la tarjeta, que tapa el borde de la tarjeta bajo su base.
// Sin token de separación con el elemento: la punta del pico lo toca (el hueco es coachmark.arrow-size).
// Cerrar es un DsIconButton tertiary-neutral md, anterior un DsButton secondary-neutral md y siguiente un DsButton primary md
// (regla 31): esta receta no tiene tokens para ellos.
// Partes: capa (Popover.Positioner), tarjeta (Popover.Content), pico, cabecera, contador, titulo, descripcion, acciones y anuncio
// (el texto del paso para el lector de pantalla, oculto a la vista).
// ============================================================

export const tema = { tipo: 'slotRecipes', clave: 'dsddCoachmark' }

export function receta(c, ref) {
  const id = 'coachmark'
  const radio = ref(`${id}.radius`), alto = ref(`${id}.arrow-size`), borde = ref(`${id}.border-width`)
  // La caja del pico: el triángulo visible fuera de la tarjeta mide coachmark.arrow-size de alto y el doble de base; la caja mide
  // además el borde de la tarjeta, que el pico tapa
  const largo = `calc(${alto} + ${borde})`, ancho = `calc((${alto} + ${borde}) * 2)`
  const lado = {
    top: { top: '100%', width: ancho, height: largo, clipPath: 'polygon(0 0, 100% 0, 50% 100%)', '&::before': { translate: `0 calc(${borde} * -1)` } },
    bottom: { bottom: '100%', width: ancho, height: largo, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', '&::before': { translate: `0 ${borde}` } },
    left: { left: '100%', width: largo, height: ancho, clipPath: 'polygon(0 0, 100% 50%, 0 100%)', '&::before': { translate: `calc(${borde} * -1) 0` } },
    right: { right: '100%', width: largo, height: ancho, clipPath: 'polygon(100% 0, 100% 100%, 0 50%)', '&::before': { translate: `${borde} 0` } },
  }
  const pico = {
    position: 'absolute', bg: ref(`${id}.arrow.border`),
    '&::before': { content: '""', position: 'absolute', inset: 0, clipPath: 'inherit', bg: ref(`${id}.arrow.fill`) },
  }
  for (const [s, estilo] of Object.entries(lado)) {
    const vertical = s === 'top' || s === 'bottom'
    pico[`[data-side=${s}] > &`] = estilo
    pico[`[data-placement=${s}] > &`] = vertical ? { left: '50%', translate: '-50% 0' } : { top: '50%', translate: '0 -50%' }
    pico[`[data-placement=${s}-start] > &`] = vertical ? { insetInlineStart: radio } : { top: radio }
    pico[`[data-placement=${s}-end] > &`] = vertical ? { insetInlineEnd: radio } : { bottom: radio }
  }
  // El hueco con el elemento señalado: el alto del pico, en el lado que lo mira
  const hueco = {}
  const margen = { top: 'marginBottom', bottom: 'marginTop', left: 'marginRight', right: 'marginLeft' }
  for (const [s, m] of Object.entries(margen)) hueco[`&[data-side=${s}]`] = { [m]: alto }
  return {
    className: 'dsdd-coachmark',
    slots: ['capa', 'tarjeta', 'pico', 'cabecera', 'contador', 'titulo', 'descripcion', 'acciones', 'anuncio'],
    base: {
      capa: { display: 'flex', zIndex: ref(`${id}.layer`) },
      tarjeta: {
        ...hueco, position: 'relative', display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), boxSizing: 'border-box',
        // En una pantalla estrecha, el ancho disponible menos coachmark.padding a cada lado
        maxWidth: `min(${ref(`${id}.max-width`)}, calc(100vw - ${ref(`${id}.padding`)} * 2))`,
        padding: ref(`${id}.padding`), bg: ref(`${id}.bg.default`), borderStyle: 'solid', borderWidth: borde,
        borderColor: ref(`${id}.border.default`), borderRadius: radio, boxShadow: ref(`${id}.shadow`), outline: 'none',
        // Aparece y se va con un fundido, sin keyframes propios: la transición lleva `display` y arranca de @starting-style
        opacity: 1, transitionProperty: 'opacity, display', transitionBehavior: 'allow-discrete',
        transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing-enter`),
        '&[hidden]': { display: 'none' },
        '&[hidden], &[data-state=closed]': { opacity: 0, transitionTimingFunction: ref(`${id}.transition-easing-exit`) },
        '@starting-style': { opacity: 0 },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        '@media (forced-colors: active)': { boxShadow: 'none', borderColor: 'CanvasText' },
      },
      pico,
      cabecera: { display: 'flex', alignItems: 'flex-start', gap: ref(`${id}.header-gap`) },
      // Contador y título, en columna, a la izquierda de cerrar
      contador: { textStyle: ref.texto(`${id}.counter.typography`), color: ref(`${id}.counter.text`) },
      titulo: { margin: 0, textStyle: ref.texto(`${id}.title.typography`), color: ref(`${id}.title.text`), overflowWrap: 'anywhere' },
      descripcion: { margin: 0, textStyle: ref.texto(`${id}.description.typography`), color: ref(`${id}.description.text`), overflowWrap: 'anywhere' },
      acciones: { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: ref(`${id}.actions-gap`) },
      // Para el lector de pantalla, no para la vista
      anuncio: {
        position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden',
        clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', borderWidth: 0,
      },
    },
  }
}

export function tipos(valores) {
  return `export interface DsCoachmarkProps {
  /** data.totalSteps: el número de pasos del recorrido */ totalSteps: number
  /** data.title: el nombre accesible */ title?: ReactNode
  /** data.description */ description?: ReactNode
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange: el valor nuevo (false al cerrar, con Escape, cerrar o «Entendido») */ onOpenChange?: (abierto: boolean) => void
  /** bindings.currentStep (modo controlado), desde 1 */ currentStep?: number
  /** Solo en web: el paso inicial sin controlarlo */ defaultCurrentStep?: number
  /** events.onStepChange: el paso nuevo */ onStepChange?: (paso: number) => void
  /** config.placement */ placement?: ${valores('placement')}
  /** config.align */ align?: ${valores('align')}
  /** accessibility.label: el nombre accesible si no hay título */ 'aria-label'?: string
  /** accessibility.stepLabel: lo que anuncia el lector al cambiar de paso; sin ella, «Paso 2 de 5» */ stepLabel?: string
  /** accessibility.closeLabel: el nombre accesible de cerrar */ closeLabel?: string
  /** Solo en web: la etiqueta de anterior */ previousLabel?: string
  /** Solo en web: la etiqueta de siguiente */ nextLabel?: string
  /** Solo en web: la etiqueta de siguiente en el último paso */ finishLabel?: string
  /** Solo en web: el elemento señalado, un único elemento que acepta una ref (Popover.Anchor asChild) */ children: ReactElement
  /** componentId, en la tarjeta (Popover.Content) */ 'data-testid'?: string
}
export declare const DsCoachmark: ForwardRefExoticComponent<DsCoachmarkProps & RefAttributes<HTMLDivElement>>
`
}
