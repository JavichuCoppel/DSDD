// ============================================================
// piezas/segmented-button.mjs — El SegmentedButton del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T3)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Base: SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText, ItemHiddenInput).
// El SegmentedButtonItem no es un componente autónomo: vive siempre dentro del SegmentedButton.
// Sus slots y tokens se gestionan aquí en la misma receta.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSegmentedButton' }

export const PARTES_SEGMENTED_BUTTON = ['root', 'indicator', 'item', 'itemText', 'detail']

export function receta(c, ref) {
  const id = 'segmented-button', idItem = 'segmented-button-item'

  const trans = {
    transitionProperty: 'background-color, color',
    transitionDuration: ref(`${id}.transition-duration`),
    transitionTimingFunction: ref(`${id}.transition-easing`),
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
  }

  const base = {
    // SegmentGroup.Root — el carril del grupo
    root: {
      display: 'inline-flex',
      flexDirection: 'row',
      alignItems: 'stretch',
      position: 'relative',
      height: ref(`${id}.height`),
      padding: ref(`${id}.padding`),
      paddingInlineStart: ref(`${id}.padding-horizontal`),
      paddingInlineEnd: ref(`${id}.padding-horizontal`),
      gap: ref(`${id}.gap`),
      bg: ref(`${id}.bg`),
      borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.border-width`),
      borderStyle: 'solid',
      borderColor: ref(`${id}.border`),
      fontFamily: ref(`${id}.font-family`),
      lineHeight: ref(`${id}.line-height`),
      outline: 'none',
      flexWrap: 'nowrap',
    },
    // SegmentGroup.Indicator — la caja de superficie deslizante del segmento elegido
    indicator: {
      position: 'absolute',
      // Lo coloca Ark con las variables que mide del segmento elegido; un inset lo estiraba a todo el carril
      top: 'var(--top)', left: 'var(--left)', width: 'var(--width)', height: 'var(--height)',
      boxSizing: 'border-box',
      borderRadius: ref(`${idItem}.radius`),
      bg: ref(`${idItem}.selected.bg.default`),
      borderWidth: ref(`${idItem}.border-width`),
      borderStyle: 'solid',
      borderColor: ref(`${idItem}.selected.border.default`),
      ...trans,
      zIndex: 0,
    },
    // SegmentGroup.Item — cada segmento: el contenedor interactivo
    item: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      paddingInline: ref(`${id}.padding-horizontal`),
      minWidth: 0,
      cursor: 'pointer',
      userSelect: 'none',
      zIndex: 1,
      outline: 'none',
      borderRadius: ref(`${idItem}.radius`),
      color: ref(`${idItem}.unselected.text.default`),
      fontSize: ref(`${id}.font-size`),
      fontWeight: ref(`${id}.font-weight`),
      ...trans,
      // elegido
      '&[data-state=checked]': {
        color: ref(`${idItem}.selected.text.default`),
      },
      // hover no-elegido
      '&:not([data-state=checked]):not([data-disabled]):hover': {
        bg: ref(`${idItem}.unselected.bg.hover`),
      },
      // press no-elegido
      '&:not([data-state=checked]):not([data-disabled]):active': {
        bg: ref(`${idItem}.unselected.bg.active`),
      },
      // foco con teclado
      '&[data-focus-visible]': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idItem}.focus-ring.width`),
        outlineOffset: ref(`${idItem}.focus-ring.offset`),
        outlineColor: ref(`${idItem}.unselected.focus-ring`),
      },
      // deshabilitado
      '&[data-disabled]': {
        cursor: 'not-allowed',
        color: ref(`${idItem}.unselected.text.disabled`),
        opacity: 1,
      },
    },
    // SegmentGroup.ItemText — el label y el contenedor de label+detail
    itemText: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    // Slot extra para el texto de detalle (config.type detail)
    // El color lo hereda del item (ya cambia con data-state=checked y data-disabled)
    detail: {
      fontSize: ref(`${id}.detail.font-size`),
      fontWeight: ref(`${id}.detail.font-weight`),
      paddingTop: ref(`${id}.detail.padding-vertical`),
      lineHeight: ref(`${id}.line-height`),
    },
  }

  const variants = {
    // config.fullWidth: los ítems se reparten el ancho
    fullWidth: {
      true: {
        root: { display: 'flex', width: '100%' },
        item: { flex: 1 },
      },
      false: {},
    },
    // config.emphasized: el indicador usa relleno de marca
    emphasized: {
      true: {
        indicator: {
          bg: ref(`${idItem}.emphasized.bg.default`),
          borderColor: ref(`${idItem}.emphasized.border.default`),
        },
        item: {
          '&[data-state=checked]': {
            color: ref(`${idItem}.emphasized.text.default`),
          },
        },
      },
      false: {},
    },
    // config.type: solo afecta a la visibilidad del icono (el item en sí es el mismo)
    type: {
      text: {},
      detail: {},
      icon: {
        item: {
          fontSize: ref(`${id}.icon-size`),
        },
      },
    },
  }

  return {
    className: 'dsdd-segmented-button',
    slots: PARTES_SEGMENTED_BUTTON,
    base,
    variants,
    defaultVariants: {
      fullWidth: false,
      emphasized: false,
      type: 'text',
    },
  }
}

export function tipos(valores) {
  return `export interface DsSegmentedButtonItemProps extends HTMLAttributes<HTMLElement> {
  /** data.value: el valor que identifica la opción (required) */ value: string
  /** data.icon: icono de la librería, como elemento (solo con config.type icon en el padre) */ icon?: ReactNode
  /** data.label: nombre de la opción (required) */ label: string
  /** data.detail: texto de detalle debajo de la etiqueta (solo con config.type detail en el padre) */ detail?: string
  /** state.selected: si esta opción es la elegida (lo gestiona el padre) */ selected?: boolean
  /** state.disabled: esta opción no se puede elegir */ disabled?: boolean
  /** accessibility.hint: pista adicional para el lector de pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export interface DsSegmentedButtonProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** bindings.value: el valor del segmento elegido (string) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el valor del segmento elegido */ onValueChange?: (valor: string) => void
  /** config.type: qué muestran los segmentos */ type?: ${valores('type')}
  /** config.fullWidth: ocupa todo el ancho de su contenedor */ fullWidth?: boolean
  /** config.emphasized: el segmento elegido va relleno del color de marca */ emphasized?: boolean
  /** accessibility.label: nombre accesible del grupo (required si no hay título visible) */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
  /** Solo en web: los DsSegmentedButton.Item que forman las opciones */ children?: React.ReactNode
}
export declare const DsSegmentedButton: ForwardRefExoticComponent<DsSegmentedButtonProps & RefAttributes<HTMLElement>> & {
  Item: ForwardRefExoticComponent<DsSegmentedButtonItemProps & RefAttributes<HTMLElement>>
}`
}
