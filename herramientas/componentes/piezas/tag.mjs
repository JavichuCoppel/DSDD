// ============================================================
// piezas/tag.mjs — El Tag del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// El Tag usa Tag.Root de Chakra UI v3 con asChild (un <button> nativo) porque Tag.Root es un <div>
// puramente presentacional (no trae zag) y el contrato exige un botón accesible con teclado y aria-pressed.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTag' }

export const PARTES_TAG = ['root', 'start', 'swatch', 'label', 'end']

export function receta(c, ref) {
  const id = 'tag'
  const talla = contrato(c, 'size')
  const r = (p) => ref(`${id}.${p}`)
  // Selector de ancestro sobre el botón raíz
  const enc = (attr) => `[data-dsdd-tag]${attr} &`

  const base = {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      borderStyle: 'solid',
      borderWidth: r('border-width'),
      borderRadius: r('radius'),
      fontWeight: r('font-weight'),
      lineHeight: r('line-height'),
      cursor: 'pointer',
      boxSizing: 'border-box',
      // Eliminar estilos nativos del button
      outline: 'none',
      userSelect: 'none',
      WebkitTapHighlightColor: 'transparent',
      // Colores — no seleccionado por defecto
      bg: r('unselected.bg.default'),
      borderColor: r('unselected.border.default'),
      color: r('unselected.text.default'),
      // Hover (no-disabled)
      '&:hover:not(:disabled)': { bg: r('unselected.bg.hover'), borderColor: r('unselected.border.hover'), color: r('unselected.text.hover') },
      // Active (no-disabled)
      '&:active:not(:disabled)': { bg: r('unselected.bg.active'), borderColor: r('unselected.border.active'), color: r('unselected.text.active') },
      // Seleccionado
      '&[data-selected]': { bg: r('selected.bg.default'), borderColor: r('selected.border.default'), color: r('selected.text.default') },
      '&[data-selected]:hover:not(:disabled)': { bg: r('selected.bg.hover'), borderColor: r('selected.border.hover'), color: r('selected.text.hover') },
      '&[data-selected]:active:not(:disabled)': { bg: r('selected.bg.active'), borderColor: r('selected.border.active'), color: r('selected.text.active') },
      // Deshabilitado (después de hover/active: misma especificidad, gana por cascada)
      '&:disabled': { bg: r('unselected.bg.disabled'), borderColor: r('unselected.border.disabled'), color: r('unselected.text.disabled'), cursor: 'not-allowed' },
      '&[data-selected]:disabled': { bg: r('selected.bg.disabled'), borderColor: r('selected.border.disabled'), color: r('selected.text.disabled') },
      // Foco visible
      '&:focus-visible': {
        outlineStyle: 'solid',
        outlineWidth: r('focus-ring.width'),
        outlineOffset: r('focus-ring.offset'),
        outlineColor: r('unselected.focus-ring'),
      },
      '&[data-selected]:focus-visible': { outlineColor: r('selected.focus-ring') },
    },
    start: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color: r('unselected.icon.default'),
      '[data-dsdd-tag][data-selected] &': { color: r('selected.icon.default') },
      '[data-dsdd-tag]:disabled &': { color: r('unselected.icon.disabled') },
      '[data-dsdd-tag][data-selected]:disabled &': { color: r('selected.icon.disabled') },
    },
    swatch: {
      display: 'block',
      flexShrink: 0,
      borderRadius: '50%',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: r('swatch.border'),
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundColor: r('swatch.placeholder'),
      // Atenuación al deshabilitar: swatch y swatchImage con opacidad
      '[data-dsdd-tag]:disabled &': { opacity: r('swatch.disabled-opacity') },
    },
    label: {
      flex: '1',
      minWidth: 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    },
    end: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color: r('unselected.icon.default'),
      '[data-dsdd-tag]:disabled &': { color: r('unselected.icon.disabled') },
    },
  }

  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    const iconSize = ref(`${p}.icon-size`)
    size[s] = {
      root: {
        minHeight: ref(`${p}.height`),
        paddingInline: ref(`${p}.padding-horizontal`),
        gap: ref(`${p}.gap`),
        fontSize: ref(`${p}.font-size`),
      },
      start: { '& svg': { width: iconSize, height: iconSize } },
      swatch: { width: iconSize, height: iconSize },
      end: { '& svg': { width: iconSize, height: iconSize } },
    }
  }

  return {
    className: 'dsdd-tag',
    slots: PARTES_TAG,
    base,
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export const tipos = (valores) => `export interface DsTagProps {
  /** data.label */ label: string
  /** data.icon */ icon?: ReactNode
  /** data.swatch */ swatch?: string
  /** data.swatchImage */ swatchImage?: string
  /** data.count */ count?: number
  /** bindings.selected */ selected?: boolean
  /** Solo en web: valor inicial sin controlar */ defaultSelected?: boolean
  /** config.size */ size?: ${valores('size')}
  /** config.removable */ removable?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label: sobrescribe el aria-label automático */ 'aria-label'?: string
  /** accessibility.removeLabel: se antepone al nombre accesible de un Tag eliminable */ removeLabel?: string
  /** events.onSelectedChange */ onSelectedChange?: (selected: boolean) => void
  /** events.onRemove */ onRemove?: () => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsTag: ForwardRefExoticComponent<DsTagProps & Nativos & RefAttributes<HTMLButtonElement>>
`
