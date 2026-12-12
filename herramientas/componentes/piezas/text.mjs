// ============================================================
// piezas/text.mjs — El Text del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
//
// Decisiones de texto.web.md:
//   - textStyle: lg/md/sm → typography.body.lg/md/sm. El tamaño no cambia en móvil (el contrato lo confirma).
//   - color: 8 valores → text.body.*, text.disabled, text.states.*.*. Los de bajo contraste sobre blanco
//     (secondary, inverse, disabled, states.*) existen en el contrato; el producto es responsable de usarlos sobre
//     el fondo correcto. La receta solo aplica el token; no corrige el contraste.
//   - maxLines: CSS line-clamp mediante la prop nativa de Chakra. El valor es un número; sin valor, el texto es completo.
//   - onLinkPress: event handler en el componente; la receta aplica estilos a los <a> hijos (color, subrayado, foco).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'recipes', clave: 'dsddText' }

export function receta(c, ref) {
  const estilo = contrato(c, 'textStyle'), color = contrato(c, 'config') ? c.config.find((x) => x.name === 'color') : null
  const colorConf = c.config.find((x) => x.name === 'color')
  const estiloConf = c.config.find((x) => x.name === 'textStyle')
  const alinear = c.config.find((x) => x.name === 'align')
  // Cada textStyle: su textStyle tipográfico (typography.body.lg/md/sm). Los valores están alineados con los tokens.
  const textStyle = {}
  for (let i = 0; i < estiloConf.values.length; i++) textStyle[estiloConf.values[i]] = { textStyle: ref.texto(estiloConf.tokens[i]) }
  // Colores: 8 valores → 8 tokens semánticos, uno a uno.
  const col = {}
  for (let i = 0; i < colorConf.values.length; i++) col[colorConf.values[i]] = { color: ref(colorConf.tokens[i]) }
  // Alineación: sin tokens, puro CSS.
  const align = {}
  for (const v of alinear.values) align[v] = { textAlign: v }
  // Los enlaces <a> hijos heredan el color semántico del componente Link (text.link.*), con subrayado y foco.
  const estilosEnlace = {
    '& a': {
      color: ref('text.link.default'),
      textDecorationLine: 'underline',
      textDecorationThickness: ref('link.underline.width'),
      textUnderlineOffset: ref('link.underline.offset'),
      transitionProperty: 'color',
      transitionDuration: ref('link.transition-duration'),
      transitionTimingFunction: ref('link.transition-easing'),
      _hover: { color: ref('text.link.hover') },
      _active: { color: ref('text.link.active') },
      _focusVisible: {
        outlineStyle: 'solid',
        outlineWidth: ref('link.focus-ring-width'),
        outlineOffset: ref('link.focus-ring-offset'),
        outlineColor: ref('link.focus-ring'),
        borderRadius: ref('link.radius'),
      },
    },
  }
  return {
    className: 'dsdd-text',
    base: { margin: 0, ...estilosEnlace },
    variants: { textStyle, color: col, align },
    defaultVariants: { textStyle: estiloConf.default, color: colorConf.default, align: alinear.default },
  }
}

export const tipos = (valores) => `export interface DsTextProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'children' | 'onClick'> {
  /** config.textStyle */ textStyle?: ${valores('textStyle')}
  /** config.color */ color?: ${valores('color')}
  /** config.align */ align?: ${valores('align')}
  /** config.maxLines · número máximo de líneas; sin valor, el texto se ve entero */ maxLines?: number
  /** data.text · el texto, que puede incluir elementos <a> como hijos para los enlaces */ children?: ReactNode
  /** events.onLinkPress · se llama al pulsar un enlace hijo, con su href */ onLinkPress?: (href: string) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsText: ForwardRefExoticComponent<DsTextProps & RefAttributes<HTMLParagraphElement>>
`
