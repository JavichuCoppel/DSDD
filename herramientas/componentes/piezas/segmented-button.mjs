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

export const PARTES_SEGMENTED_BUTTON = ['scroller', 'root', 'indicator', 'item', 'itemText', 'row', 'leading', 'image', 'detail']

export function receta(c, ref) {
  const id = 'segmented-button', idItem = 'segmented-button-item'

  const trans = {
    transitionProperty: 'background-color, color',
    transitionDuration: ref(`${id}.transition-duration`),
    transitionTimingFunction: ref(`${id}.transition-easing`),
    '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
  }

  const base = {
    // El contenedor propio del carril (texto grande, 14/12/2026): si el carril no cabe, se desplaza en horizontal aquí dentro, y nunca la
    // página ni el contenido de al lado. overflow-y hidden: con overflow-x auto, el visible de y pasaría a auto
    scroller: {
      display: 'inline-block',
      verticalAlign: 'top',
      maxWidth: '100%',
      overflowX: 'auto',
      overflowY: 'hidden',
    },
    // SegmentGroup.Root — el carril del grupo
    root: {
      // Una rejilla de columnas iguales: sin fullWidth, cada segmento mide lo que el más ancho (contrato, config.fullWidth); con flex
      // cada uno medía lo suyo. Cuando no caben (letra grande), las pistas 1fr se quedan cada una en su mínimo: el suelo
      // --dsdd-sb-col-min, el mínimo del segmento más ancho, lo mide DsSegmentedButton. Sin él, minmax(auto, 1fr) es 1fr
      display: 'inline-grid',
      gridAutoFlow: 'column',
      gridAutoColumns: 'minmax(var(--dsdd-sb-col-min, auto), 1fr)',
      alignItems: 'stretch',
      position: 'relative',
      // border-box: con fullWidth (width 100 %), el relleno y el borde van dentro del contenedor; con content-box el carril se salía
      // 2 × padding-horizontal + 2 × border-width (34 px a 328, 14/12/2026). El alto mínimo suma relleno y borde para que el carril
      // mida lo mismo que antes. Alto mínimo, no fijo: con la etiqueta en dos líneas el carril crece (contrato 0.2.0)
      boxSizing: 'border-box',
      // Ninguna palabra se sale de su segmento: el carril mide como mínimo lo que piden sus segmentos (y si no cabe, se desplaza)
      minWidth: 'min-content',
      minHeight: `calc(${ref(`${id}.height`)} + 2 * ${ref(`${id}.padding`)} + 2 * ${ref(`${id}.border-width`)})`,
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
      paddingBlock: ref(`${id}.padding-vertical`),
      // min-width auto (el de la rejilla): el segmento crece como mínimo hasta su palabra más larga, también con la letra ampliada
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
        // La imagen no se tiñe: deshabilitada, baja de opacidad (config.type image, contrato 0.3.0)
        '& [data-dsdd-sb-image]': { opacity: ref(`${idItem}.image.disabled-opacity`) },
      },
    },
    // SegmentGroup.ItemText — el label y el contenedor de label+detail
    itemText: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none',
      // La etiqueta nunca se recorta: si no cabe se parte en dos líneas, solo entre palabras, centrada. Nunca dentro de una palabra
      // (responsable del DSDD, 14/12/2026: «Nunca partir una palabra»): si una no cabe en su segmento, el contrato manda menos segmentos o etiquetas
      // más cortas. Antes, overflow-wrap anywhere la partía como red de seguridad
      whiteSpace: 'normal',
      textAlign: 'center',
      overflowWrap: 'normal',
      wordBreak: 'normal',
      hyphens: 'manual',
    },
    // La línea de la etiqueta, con el icono delante, centrado en el alto de la etiqueta
    row: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: ref(`${id}.leading.gap`),
      maxWidth: '100%',
    },
    // data.icon delante de la etiqueta (type text o detail)
    leading: {
      display: 'inline-flex',
      flexShrink: 0,
      fontSize: ref(`${id}.leading.icon-size`),
      '& svg': { width: '1em', height: '1em' },
    },
    // data.image (config.type image): sola, sin teñir, de image.height de alto y como mucho el ancho del segmento sin su relleno; si es
    // más ancha se reduce entera (el svg conserva su proporción; un img, object-fit contain). Versión clara u oscura según el fondo
    image: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: ref(`${id}.image.height`),
      maxWidth: '100%',
      minWidth: 0,
      '& svg, & img': { height: '100%', width: 'auto', maxWidth: '100%', objectFit: 'contain' },
      '&[data-dsdd-sb-image=dark]': { display: 'none' },
      '.dark &[data-dsdd-sb-image=dark]': { display: 'inline-flex' },
      '.dark &[data-dsdd-sb-image=light]': { display: 'none' },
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
        scroller: { display: 'block', width: '100%' },
        root: { display: 'grid', width: '100%' },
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
    // config.type: el tamaño del icono solo y el ancho de la imagen sola (el item en sí es el mismo)
    type: {
      text: {},
      detail: {},
      icon: {
        item: {
          fontSize: ref(`${id}.icon-size`),
        },
      },
      // La imagen no pasa del segmento: el texto del item ocupa su ancho y la imagen, como mucho, ese
      image: {
        item: { minWidth: 0 },
        itemText: { width: '100%', minWidth: 0 },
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
  /** data.icon: icono de la librería, como elemento. Con config.type icon, solo; con text o detail, delante de la etiqueta */ icon?: ReactNode
  /** data.image: la imagen sola de la opción (logotipo de la librería u otra), como elemento; solo con config.type image, sin icon ni detail */ image?: ReactNode
  /** data.imageOnDark: la versión de image para fondo oscuro (en Coppel Dark, en todos los segmentos); obligatoria con un logotipo */ imageOnDark?: ReactNode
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
  /** config.emphasized: el segmento elegido va relleno del color de marca. No con type image: se ignora y se avisa en la consola */ emphasized?: boolean
  /** accessibility.label: nombre accesible del grupo (required si no hay título visible) */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
  /** Solo en web: los DsSegmentedButton.Item que forman las opciones */ children?: React.ReactNode
}
export declare const DsSegmentedButton: ForwardRefExoticComponent<DsSegmentedButtonProps & RefAttributes<HTMLElement>> & {
  Item: ForwardRefExoticComponent<DsSegmentedButtonItemProps & RefAttributes<HTMLElement>>
}`
}
