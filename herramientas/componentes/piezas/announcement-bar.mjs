// ============================================================
// piezas/announcement-bar.mjs — El AnnouncementBar del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
//
// La etiqueta NO es un Link del DSDD (announcement-bar.guia.md, decisión del 07/12/2026): el Link no tiene versión sobre un relleno de
// color. Con enlace, la franja entera es lo que se pulsa (LinkBox y LinkOverlay): cursor, pulsado y foco se pintan en la franja.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddAnnouncementBar' }

// La franja con enlace responde entera: el ::before del LinkOverlay la cubre, así que el cursor sobre cualquier punto es cursor sobre el
// enlace. [data-hover] y [data-active] son los mismos estados, puestos a mano (como en el Button)
const CON_ENLACE = '&:has([data-dsdd-announcement-bar-enlace])'
const HOVER = `${CON_ENLACE}:is(:hover, [data-hover])`
const PULSADO = `${CON_ENLACE}:is(:active, [data-active])`
const FOCO = `${CON_ENLACE}:has(:focus-visible)`

export function receta(c, ref) {
  const id = 'announcement-bar', variante = contrato(c, 'variant')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      root: {
        bg: ref(`${g}.bg.default`), color: ref(`${g}.text.default`), outlineColor: ref(`${g}.focus-ring-inset`),
        [HOVER]: { bg: ref(`${g}.bg.hover`), color: ref(`${g}.text.hover`) },
        [PULSADO]: { bg: ref(`${g}.bg.active`), color: ref(`${g}.text.active`) },
      },
    }
  }
  const icono = ref(`${id}.icon-size`)
  return {
    className: 'dsdd-announcement-bar',
    slots: ['root', 'overlay', 'message', 'link'],
    base: {
      root: {
        position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', boxSizing: 'border-box',
        minHeight: ref(`${id}.min-height`), paddingBlock: ref(`${id}.padding-vertical`), paddingInline: ref(`${id}.padding-horizontal`),
        fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
        textAlign: 'center', outline: 'none',
        transitionProperty: 'background-color, color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        [CON_ENLACE]: { cursor: 'pointer' },
        // El anillo, por dentro de la franja y solo con teclado: por fuera se cortaría en los bordes de la pantalla
        [FOCO]: { outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring-width`), outlineOffset: `calc(-1 * ${ref(`${id}.focus-ring-offset`)})` },
      },
      // El mensaje y la etiqueta, en una fila centrada que pasa a dos líneas antes de cortarse
      overlay: {
        display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', columnGap: ref(`${id}.gap`),
        color: 'inherit', textDecoration: 'none', outline: 'none',
      },
      message: { overflowWrap: 'anywhere' },
      link: {
        display: 'inline-flex', alignItems: 'center', gap: ref(`${id}.link-gap`), fontWeight: ref(`${id}.link.font-weight`),
        textDecorationLine: 'underline', textDecorationColor: 'currentColor', whiteSpace: 'nowrap',
        '& svg': { width: icono, height: icono, flexShrink: 0 },
      },
    },
    variants: { variant },
    defaultVariants: { variant: variante.default },
  }
}

export const tipos = (valores) => `export interface DsAnnouncementBarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** config.variant */ variant?: ${valores('variant')}
  /** data.message: el anuncio; un emoji al final no entra en el nombre accesible */ message: string
  /** data.linkLabel: lo que pasa al pulsar; con ella, la franja entera se pulsa */ linkLabel?: string
  /** data.href: adónde lleva la franja; sin él, solo emite onPress */ href?: string
  /** events.onPress: al pulsar la franja, solo con linkLabel */ onPress?: (evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** accessibility.label: el nombre de la región */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsAnnouncementBar: ForwardRefExoticComponent<DsAnnouncementBarProps & RefAttributes<HTMLElement>>
`
