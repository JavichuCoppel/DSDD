// ============================================================
// piezas/card.mjs — La Card del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// La tarjeta es el Card de Chakra (Root, Header, Body, Footer y Title) sin su receta. La que se pulsa lleva un LinkOverlay en el título,
// que con su ::before cubre toda la tarjeta: por eso la raíz va con position relative (lo que haría un LinkBox). El relleno es la
// variable --card-padding, que también usa la lista de filas ListItem del cuerpo para ir a sangre.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCard' }

// Una tarjeta que se pulsa y se puede usar (no deshabilitada)
const PULSABLE = '&[data-pulsable]:not([data-disabled])'

export function receta(c, ref) {
  const id = 'card', variant = contrato(c, 'variant'), padding = contrato(c, 'padding')
  return {
    className: 'dsdd-card',
    slots: ['root', 'header', 'body', 'footer', 'title', 'enlace'],
    base: {
      root: {
        position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0, boxSizing: 'border-box',
        padding: 'var(--card-padding)', borderRadius: ref(`${id}.radius`), borderWidth: ref(`${id}.border-width`), borderStyle: 'solid',
        transitionProperty: 'border-color, background-color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        [PULSABLE]: { cursor: 'pointer' },
        // El anillo de foco, en la raíz y solo con teclado, cuando el foco está en el enlace del título
        '&:has([data-dsdd-card-enlace]:focus-visible)': {
          outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring-width`), outlineColor: ref(`${id}.focus-ring`), outlineOffset: ref(`${id}.focus-ring-offset`),
        },
        '&[data-disabled]': { opacity: ref(`${id}.disabled-opacity`), cursor: 'not-allowed' },
      },
      header: { display: 'flex', flexDirection: 'column', minWidth: 0 },
      // Una lista de filas ListItem del cuerpo va a sangre: se sale del relleno por los dos lados y cada fila pone el suyo
      body: { display: 'flex', flexDirection: 'column', minWidth: 0, '& > :is(ul, ol):has(> [data-dsdd-list-item])': { marginInline: 'calc(var(--card-padding) * -1)', paddingInline: 0, listStyleType: 'none' } },
      footer: { display: 'flex', flexWrap: 'wrap', alignItems: 'center' },
      title: { margin: 0, font: 'inherit', overflowWrap: 'anywhere' },
      // El enlace del título: sin estilo propio (el título se ve como título) y sin anillo (lo pinta la raíz)
      enlace: { color: 'inherit', textDecoration: 'none', font: 'inherit', textAlign: 'inherit', bg: 'transparent', border: 0, padding: 0, margin: 0, cursor: 'inherit', outline: 'none', appearance: 'none' },
    },
    variants: {
      variant: {
        outline: {
          root: {
            bg: ref(`${variant.tokenGroups.outline}.bg.default`), borderColor: ref(`${variant.tokenGroups.outline}.border.default`),
            // Cursor encima y pulsado, solo en la tarjeta que se pulsa (como los condicionales de Chakra, con data-hover y data-active)
            [`${PULSABLE}:is(:hover, [data-hover])`]: { bg: ref(`${variant.tokenGroups.outline}.bg.hover`), borderColor: ref(`${variant.tokenGroups.outline}.border.hover`) },
            [`${PULSABLE}:is(:active, [data-active])`]: { bg: ref(`${variant.tokenGroups.outline}.bg.active`), borderColor: ref(`${variant.tokenGroups.outline}.border.active`) },
            '&[data-disabled]': { bg: ref(`${variant.tokenGroups.outline}.bg.disabled`), borderColor: ref(`${variant.tokenGroups.outline}.border.disabled`) },
          },
        },
        // elevated: la sombra; el borde, del mismo grosor y sin color, para que las dos variantes midan lo mismo
        elevated: { root: { bg: ref(`${variant.tokenGroups.elevated}.bg.default`), borderColor: 'transparent', boxShadow: ref(`${variant.tokenGroups.elevated}.shadow`) } },
      },
      padding: Object.fromEntries(padding.values.map((p) => [p, { root: { '--card-padding': ref(`${id}.padding.${p}`), gap: ref(`${id}.gap.${p}`) }, header: { gap: ref(`${id}.gap.${p}`) }, body: { gap: ref(`${id}.gap.${p}`) }, footer: { gap: ref(`${id}.gap.${p}`) } }])),
    },
    defaultVariants: { variant: variant.default, padding: padding.default },
  }
}

export const tipos = (valores) => `export interface DsCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** config.variant: borde (outline) o sombra (elevated); la que se pulsa, siempre outline */ variant?: ${valores('variant')}
  /** config.padding: relleno y separación entre partes */ padding?: ${valores('padding')}
  /** config.pressable: toda la tarjeta se pulsa, con el enlace en su título */ pressable?: boolean
  /** Solo en web: con pressable, el destino; el enlace del título es un a en vez de un button */ href?: string
  /** state.disabled: una tarjeta que se pulsa deja de pulsarse y se atenúa */ disabled?: boolean
  /** events.onPress: al pulsar una tarjeta con pressable */ onPress?: MouseEventHandler<HTMLElement>
  /** accessibility.label: el nombre accesible cuando no hay título o tiene que ser otro */ 'aria-label'?: string
  /** componentId: en la raíz */ 'data-testid'?: string
  /** Solo en web: las partes, DsCard.Header, DsCard.Body y DsCard.Footer, en ese orden */ children?: ReactNode
}
/** Solo en web: las partes de la anatomía (header, body y actions) y el título de la cabecera, que nombra la tarjeta */
export interface DsCardParteProps extends HTMLAttributes<HTMLDivElement> {
  /** Solo en web: lo que pone quien la usa */ children?: ReactNode
}
export interface DsCardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Solo en web: el nivel del título según la página; h3 por defecto */ as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Solo en web: el texto del título, el nombre de la tarjeta */ children?: ReactNode
}
export declare const DsCard: ForwardRefExoticComponent<DsCardProps & RefAttributes<HTMLDivElement>> & {
  Header: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Body: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Footer: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Title: ForwardRefExoticComponent<DsCardTitleProps & RefAttributes<HTMLHeadingElement>>
}
`
