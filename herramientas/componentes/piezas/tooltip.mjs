// ============================================================
// piezas/tooltip.mjs — El Tooltip del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Tooltip de Chakra UI v3 (Ark/zag), con la capa junto al control, sin Portal, para que herede el tema.
// La receta es recetaTooltip de recetas.mjs, y esta pieza la registra con la clave dsddTooltip. El IconButton no tiene otra: usa
// el propio DsTooltip (regla 31).
// Los valores por defecto (placement, align, showArrow) los pone web/DsTooltip.jsx: no son variantes de la receta, porque el lado y la
// alineación que se pintan son los que resuelve floating-ui al abrirse (data-side y data-placement), no los pedidos.
// ============================================================

import { recetaTooltip } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTooltip' }

export function receta(c, ref) {
  return recetaTooltip(ref)
}

export function tipos(valores) {
  return `export interface DsTooltipProps {
  /** data.text */ text: ReactNode
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange: el valor nuevo */ onOpenChange?: (abierto: boolean) => void
  /** config.placement */ placement?: ${valores('placement')}
  /** config.align */ align?: ${valores('align')}
  /** config.showArrow */ showArrow?: boolean
  /** Solo en web: el control que lo abre, un único elemento que recibe el foco (DsButton, DsIconButton con tooltip={false}, DsLink) */ children: ReactElement
  /** componentId, en Tooltip.Content */ 'data-testid'?: string
}
export declare const DsTooltip: ForwardRefExoticComponent<DsTooltipProps & RefAttributes<HTMLDivElement>>
`
}
