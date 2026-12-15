// ============================================================
// piezas/toast.mjs — El Toast del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Toaster y Toast de Chakra UI v3 (createToaster de Ark/zag): la cola, el tiempo, la pausa con el cursor o el foco dentro,
// la pausa con la pestaña oculta y Escape son suyos. DsToast es declarativo (bindings.open) y se pinta en la región de avisos,
// DsToastRegion, una por página. La acción es un DsButton y cerrar un DsIconButton: sin tokens propios (regla 31).
// Partes: region (el Toaster), raiz (Toast.Root), icono, textos, titulo y mensaje.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddToast' }

export function receta(c, ref) {
  const id = 'toast', variante = contrato(c, 'variant')
  const icono = ref(`${id}.icon-size`)
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      raiz: { bg: ref(`${g}.bg.default`), borderColor: ref(`${g}.border.default`) },
      icono: { color: ref(`${g}.icon.default`) },
      mensaje: { color: ref(`${g}.text.default`) },
    }
  }
  return {
    className: 'dsdd-toast',
    slots: ['region', 'raiz', 'icono', 'textos', 'titulo', 'mensaje'],
    base: {
      // La región: zag la fija con estilos en línea; su separación del borde (offsets de createToaster) y su capa (style) leen estas
      // dos variables. En una pantalla estrecha ocupa el ancho menos la separación a cada lado
      region: {
        '--ds-toast-borde': ref(`${id}.edge-offset`), '--ds-toast-capa': ref(`${id}.layer`),
        insetInlineStart: { base: 'var(--ds-toast-borde)', sm: 'auto' },
      },
      raiz: {
        display: 'flex', alignItems: 'flex-start', gap: ref(`${id}.gap`), boxSizing: 'border-box',
        width: { base: '100%', sm: 'auto' }, minWidth: { sm: ref(`${id}.min-width`) }, maxWidth: { sm: ref(`${id}.max-width`) },
        paddingInline: ref(`${id}.padding-horizontal`), paddingBlock: ref(`${id}.padding-vertical`),
        borderStyle: 'solid', borderWidth: ref(`${id}.border-width`), borderRadius: ref(`${id}.radius`), boxShadow: ref(`${id}.shadow`),
        fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
        outline: 'none',
        // Entra y sale con un fundido: zag marca data-mounted al montarlo y data-state=closed mientras se va (su removeDelay)
        opacity: 0, transitionProperty: 'opacity',
        transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
        '&[data-mounted][data-state=open]': { opacity: 1 },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      },
      icono: { display: 'inline-flex', flexShrink: 0, '& svg': { width: icono, height: icono } },
      textos: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: 0, gap: ref(`${id}.content-gap`), paddingTop: ref(`${id}.content-offset`) },
      titulo: {
        fontFamily: ref(`${id}.title.font-family`), fontSize: ref(`${id}.title.font-size`), fontWeight: ref(`${id}.title.font-weight`),
        lineHeight: ref(`${id}.title.line-height`), color: ref(`${id}.title.text.default`),
      },
      mensaje: { overflowWrap: 'break-word' },
    },
    variants: { variant },
    defaultVariants: { variant: variante.default },
  }
}

export function tipos(valores) {
  return `export interface DsToastProps {
  /** data.message */ message: ReactNode
  /** data.title */ title?: ReactNode
  /** data.actionLabel: con ella, el toast es persistente */ actionLabel?: string
  /** config.variant */ variant?: ${valores('variant')}
  /** config.persistent */ persistent?: boolean
  /** config.showIcon */ showIcon?: boolean
  /** config.dismissible */ dismissible?: boolean
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla (por defecto, abierto) */ defaultOpen?: boolean
  /** events.onClose */ onClose?: () => void
  /** events.onActionPress */ onActionPress?: () => void
  /** accessibility.closeLabel */ closeLabel?: string
  /** Solo en web: milisegundos en pantalla sin persistent; sin ella, la duración por defecto del toaster de Ark */ duration?: number
  /** componentId, en Toast.Root */ 'data-testid'?: string
}
export declare const DsToast: ForwardRefExoticComponent<DsToastProps & RefAttributes<HTMLDivElement>>
export interface DsToastRegionProps {
  /** Solo en web: nombre accesible de la región de avisos */ label?: string
}
/** La región de avisos: una por página, dentro del elemento que lleva el tema. Los DsToast se pintan aquí, uno a la vez. */
export declare function DsToastRegion(props: DsToastRegionProps): ReactElement
`
}
