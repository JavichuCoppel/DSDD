// ============================================================
// piezas/list-item.mjs — El ListItem del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// La fila es un `li` con un bloque (`fila`) en flex: inicio, textos, texto final y flecha o control. Con la flecha el bloque es un `a` o
// un `button`; con casilla o interruptor, un `div` que se pulsa entero. El Avatar, la Image, el Checkbox, el Switch y el Divider son
// esos componentes del paquete (regla 31): aquí solo se reserva su sitio (el lado de la Image, list-item.size.<tamaño>.media).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddListItem' }

// Una fila que se pulsa y se puede usar (no deshabilitada)
const PULSABLE = '&[data-pulsable]:not([data-disabled])'

export function receta(c, ref) {
  const id = 'list-item', size = contrato(c, 'size')
  const anillo = ref(`${id}.focus-ring-width`)
  const foco = { outlineStyle: 'solid', outlineWidth: anillo, outlineColor: ref(`${id}.focus-ring`), outlineOffset: `calc(${anillo} * -1)` }
  return {
    className: 'dsdd-list-item',
    slots: ['root', 'fila', 'inicio', 'medio', 'textos', 'overline', 'titulo', 'descripcion', 'final', 'icono'],
    base: {
      root: { display: 'block', listStyleType: 'none', margin: 0, padding: 0 },
      fila: {
        display: 'flex', alignItems: 'center', width: '100%', boxSizing: 'border-box', margin: 0, border: 0, textAlign: 'start', textDecoration: 'none',
        font: 'inherit', fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`), color: ref(`${id}.text.default`),
        bg: ref(`${id}.bg.default`), borderRadius: ref(`${id}.radius`), outline: 'none', appearance: 'none', cursor: 'default',
        transitionProperty: 'background-color, color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        [PULSABLE]: { cursor: 'pointer' },
        // Cursor encima y pulsado, como los condicionales de Chakra (:hover o data-hover, :active o data-active)
        [`${PULSABLE}:is(:hover, [data-hover])`]: { bg: ref(`${id}.bg.hover`), color: ref(`${id}.text.hover`) },
        [`${PULSABLE}:is(:active, [data-active])`]: { bg: ref(`${id}.bg.active`), color: ref(`${id}.text.active`) },
        '&[data-disabled]': { bg: ref(`${id}.bg.disabled`), color: ref(`${id}.text.disabled`), cursor: 'not-allowed' },
        // El anillo de foco, solo con teclado y por dentro de la fila: el del a o el button, o el del control que lleva dentro
        '&:is(a, button):focus-visible': foco,
        '&[data-con-control]:has(:focus-visible)': foco,
      },
      inicio: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: ref(`${id}.icon.default`), '[data-disabled] &': { color: ref(`${id}.icon.disabled`) } },
      medio: { display: 'block', flexShrink: 0 },
      textos: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', minWidth: 0 },
      overline: { display: 'block', fontWeight: ref(`${id}.overline-font-weight`), color: ref(`${id}.secondary.text.default`), overflowWrap: 'anywhere', '[data-disabled] &': { color: ref(`${id}.secondary.text.disabled`) } },
      titulo: { display: 'block', fontWeight: ref(`${id}.font-weight`), overflowWrap: 'anywhere' },
      descripcion: { display: 'block', fontWeight: ref(`${id}.secondary-font-weight`), color: ref(`${id}.secondary.text.default`), overflowWrap: 'anywhere', '[data-disabled] &': { color: ref(`${id}.secondary.text.disabled`) } },
      final: { display: 'block', flexShrink: 0, textAlign: 'end', fontWeight: ref(`${id}.secondary-font-weight`), color: ref(`${id}.secondary.text.default`), '[data-disabled] &': { color: ref(`${id}.secondary.text.disabled`) } },
      icono: { display: 'inline-flex', flexShrink: 0, color: ref(`${id}.icon.default`), '[data-disabled] &': { color: ref(`${id}.icon.disabled`) } },
    },
    variants: {
      size: Object.fromEntries(size.values.map((s) => {
        const t = (x) => ref(`${id}.size.${s}.${x}`)
        return [s, {
          fila: { minHeight: t('height'), paddingInline: t('padding-horizontal'), paddingBlock: t('padding-vertical'), gap: t('gap') },
          titulo: { fontSize: t('font-size') },
          overline: { fontSize: t('overline-font-size') }, descripcion: { fontSize: t('secondary-font-size') }, final: { fontSize: t('secondary-font-size') },
          inicio: { '& > svg': { width: t('icon'), height: t('icon') } }, icono: { '& > svg': { width: t('icon'), height: t('icon') } },
          medio: { width: t('media'), height: t('media') },
        }]
      })),
    },
    defaultVariants: { size: size.default },
  }
}

export const tipos = (valores) => `export interface DsListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'children' | 'onClick'> {
  /** config.size: alto, relleno y textos de la fila; el DsAvatar, el DsCheckbox y el DsSwitch toman el mismo */ size?: ${valores('size')}
  /** config.leading: qué va al inicio */ leading?: ${valores('leading')}
  /** data.leadingIcon: con leading icon, un icono de la librería del DSDD, como elemento; decorativo */ leadingIcon?: ReactNode
  /** Solo en web: con leading avatar o image, el DsAvatar o la DsImage, con su propia API; la fila les pone el tamaño */ leadingContent?: ReactElement
  /** data.overline: la línea de contexto encima del título */ overline?: string
  /** data.label: el título de la fila y su nombre accesible */ label: string
  /** data.description: el texto de apoyo, debajo del título */ description?: string
  /** data.trailingText: el dato corto al final; solo con trailing none o chevron */ trailingText?: string
  /** config.trailing: qué va al final y qué hace la fila */ trailing?: ${valores('trailing')}
  /** bindings.checked: con trailing checkbox o switch, marcado o encendido (controlado) */ checked?: boolean
  /** Solo en web: el valor inicial de checked sin controlarlo */ defaultChecked?: boolean
  /** events.onCheckedChange: al pulsar la fila con casilla o interruptor, con el valor nuevo */ onCheckedChange?: (checked: boolean) => void
  /** events.onPress: al pulsar la fila con trailing chevron */ onPress?: MouseEventHandler<HTMLElement>
  /** Solo en web: con trailing chevron, el destino; la fila es un enlace (a) en vez de un botón */ href?: string
  /** config.divider: un DsDivider subtle al pie de la fila */ divider?: boolean
  /** state.disabled: no se pulsa ni cambia, y el foco la salta */ disabled?: boolean
  /** accessibility.label: el nombre accesible cuando tiene que ser distinto del título */ 'aria-label'?: string
  /** componentId: en el li */ 'data-testid'?: string
}
export declare const DsListItem: ForwardRefExoticComponent<DsListItemProps & RefAttributes<HTMLLIElement>>
`
