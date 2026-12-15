// ============================================================
// piezas/link.mjs — El Link del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// Lo compone el Breadcrumb (cada nivel superior) y el Alert (su enlace): regla 31 de /dsdd.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddLink' }

// Deshabilitado: el componente pone aria-disabled y quita el href (link.web.md, «Cómo se llama cada parte del contrato»)
const APAGADO = '&[aria-disabled=true]'

export function receta(c, ref) {
  const id = 'link', talla = contrato(c, 'size')
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon-size`)
    size[s] = { fontSize: ref(`${p}.font-size`), '& svg': { width: icono, height: icono } }
  }
  const minimo = ref('spacing.24')
  return {
    className: 'dsdd-link',
    base: {
      display: 'inline-flex', alignItems: 'flex-start', gap: ref(`${id}.gap`), position: 'relative', verticalAlign: 'top',
      fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      color: ref(`${id}.text.default`), textDecoration: 'none', borderRadius: ref(`${id}.radius`), cursor: 'pointer', outline: 'none',
      transitionProperty: 'color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      // La etiqueta, siempre subrayada en el color del texto (también deshabilitada): el color solo no distingue un enlace (WCAG 1.4.1)
      '& [data-dsdd-link-texto]': {
        textDecorationLine: 'underline', textDecorationColor: 'currentColor',
        textDecorationThickness: ref(`${id}.underline.width`), textUnderlineOffset: ref(`${id}.underline.offset`),
      },
      // Los iconos, centrados con la primera línea del texto: su caja mide una línea (1lh) aunque el texto pase a dos
      '& [data-dsdd-link-icono]': { display: 'inline-flex', alignItems: 'center', height: '1lh', flexShrink: 0 },
      '& svg': { flexShrink: 0 },
      // Área de pulsación de WCAG 2.5.8 sin que crezca el dibujo (link.web.md, «Área táctil y texto»): una caja invisible, centrada,
      // de al menos el mínimo, que es parte del enlace
      '&::after': {
        content: '""', position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
        width: '100%', height: '100%', minWidth: minimo, minHeight: minimo,
      },
      _focusVisible: {
        outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring-width`), outlineOffset: ref(`${id}.focus-ring-offset`),
        outlineColor: ref(`${id}.focus-ring`),
      },
      '&:is(:hover, [data-hover]):not([aria-disabled=true])': { color: ref(`${id}.text.hover`) },
      '&:is(:active, [data-active]):not([aria-disabled=true])': { color: ref(`${id}.text.active`) },
      [APAGADO]: { color: ref(`${id}.text.disabled`), cursor: 'not-allowed' },
    },
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export const tipos = (valores) => `export interface DsLinkProps extends Omit<HTMLAttributes<HTMLAnchorElement>, 'children' | 'onClick'> {
  /** data.href: el destino. Obligatorio, salvo con asChild (lo lleva el enlace hijo); con disabled no se pinta */ href?: string
  /** data.label: el texto del enlace, como hijo */ children?: ReactNode
  /** data.startIcon: un icono de la biblioteca del DSDD, como elemento, antes del texto */ startIcon?: ReactNode
  /** data.endIcon: un icono de la biblioteca del DSDD, como elemento, después del texto */ endIcon?: ReactNode
  /** config.size */ size?: ${valores('size')}
  /** state.disabled: sin href, con aria-disabled, fuera del orden de tabulación y sin onPress */ disabled?: boolean
  /** events.onPress: recibe el destino (data.href) y el evento del clic; preventDefault() deja la navegación a quien lo usa */ onPress?: (href: string, evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** Solo en web: el clic nativo, antes de onPress; con disabled no se llama */ onClick?: MouseEventHandler<HTMLAnchorElement>
  /** accessibility.label: el nombre accesible cuando el texto no basta fuera de contexto; empieza por el texto visible */ 'aria-label'?: string
  /** Solo en web: abrir en otra pestaña; con _blank, rel lleva noopener y noreferrer */ target?: '_self' | '_blank'
  /** Solo en web: la relación con el destino */ rel?: string
  /** Solo en web: descarga el archivo en vez de abrirlo */ download?: boolean | string
  /** Solo en web: aplica el enlace al hijo, el enlace de un enrutador (Next.js, React Router) */ asChild?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsLink: ForwardRefExoticComponent<DsLinkProps & RefAttributes<HTMLAnchorElement>>
`
