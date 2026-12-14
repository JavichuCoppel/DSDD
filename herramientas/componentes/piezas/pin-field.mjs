// ============================================================
// piezas/pin-field.mjs — El PinField del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T3)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Field de Chakra UI v3 (Field.Root, Field.Label, Field.HelperText y Field.ErrorText)
// con un solo input del DS que pinta las celdas, envuelto en DsPinField con una receta propia del DS.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddPinField' }

export const PARTES_PIN_FIELD = ['root', 'label', 'celdas', 'fila', 'celda', 'valor', 'input', 'ayuda', 'error']

export function receta(c, ref) {
  const id = 'pin-field', talla = contrato(c, 'size')
  const enRoot = (estado) => `[data-dsdd-pin][data-${estado}] &`

  const base = {
    root: {
      display: 'flex', flexDirection: 'column', alignItems: 'stretch',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
    },
    label: {
      display: 'inline-flex', gap: '0.25em', marginBottom: ref(`${id}.label-gap`),
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) },
    },
    // Contenedor relativo: las celdas visuales encima del input transparente
    celdas: {
      position: 'relative',
    },
    // Fila de celdas visuales (aria-hidden)
    fila: {
      display: 'flex',
      pointerEvents: 'none',
    },
    // Una celda visual individual
    celda: {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
      borderStyle: 'solid',
      borderWidth: ref(`${id}.cell.border-width.default`),
      borderColor: ref(`${id}.cell.border.default`),
      borderRadius: ref(`${id}.radius`),
      bg: ref(`${id}.cell.bg.default`),
      transitionProperty: 'background-color, border-color, box-shadow',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      // Hover: a través del estado del contenedor (input dentro de fila)
      '[data-dsdd-pin]:not([data-disabled]):not([data-readonly]) [data-dsdd-pin-cells]:hover &': {
        borderColor: ref(`${id}.cell.border.hover`),
        bg: ref(`${id}.cell.bg.hover`),
      },
      // Foco: la celda activa (--pin-focus-idx) lleva el borde de foco
      '&[data-active]': {
        borderWidth: ref(`${id}.cell.border-width.focus`),
        borderColor: ref(`${id}.cell.border.focus`),
        bg: ref(`${id}.cell.bg.focus`),
      },
      [enRoot('invalid')]: { borderColor: ref(`${id}.cell.border.invalid`) },
      [`${enRoot('invalid')} &[data-active]`]: { borderWidth: ref(`${id}.cell.border-width.focus`) },
      [enRoot('readonly')]: { borderColor: ref(`${id}.cell.border.read-only`), bg: ref(`${id}.cell.bg.read-only`) },
      [enRoot('disabled')]: { borderColor: ref(`${id}.cell.border.disabled`), bg: ref(`${id}.cell.bg.disabled`) },
    },
    // El carácter en cada celda
    valor: {
      fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.value.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.value.text.disabled`) },
      userSelect: 'none',
    },
    // El input real (transparente, encima)
    input: {
      position: 'absolute', inset: 0,
      opacity: 0,
      cursor: 'text',
      border: 'none', outline: 'none', background: 'transparent',
      zIndex: 1,
      caretColor: 'transparent',
      letterSpacing: '9999px', // mueve el cursor fuera de la vista
      _disabled: { cursor: 'not-allowed', pointerEvents: 'none' },
    },
    ayuda: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em',
      marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      fontWeight: ref(`${id}.helper-font-weight`),
      color: ref(`${id}.helper.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) },
    },
    error: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em',
      marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      fontWeight: ref(`${id}.helper-font-weight`),
      color: ref(`${id}.error.text`),
      '& svg': {
        color: ref(`${id}.error.icon`), flexShrink: 0,
        width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`),
      },
    },
  }

  // ── Variante size ──────────────────────────────────────────────────────────
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    size[s] = {
      celdas: { gap: ref(`${p}.gap`) },
      fila: { gap: ref(`${p}.gap`) },
      celda: { width: ref(`${p}.box`), height: ref(`${p}.box`) },
      valor: { fontSize: ref(`${p}.font-size`) },
    }
  }

  return {
    className: 'dsdd-pin-field',
    slots: PARTES_PIN_FIELD,
    base,
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export function tipos(valores) {
  return `export interface DsPinFieldProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.type */ type?: ${valores('type')}
  /** config.size */ size?: ${valores('size')}
  /** config.length: de 4 a 8 */ length?: number
  /** config.mask */ mask?: boolean
  /** config.autocomplete */ autoComplete?: string
  /** bindings.value (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** events.onComplete */ onComplete?: (valor: string) => void
  /** state.invalid */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.positionLabel: plantilla con {posición} y {total} */ positionLabel?: string
  /** Solo en web: nombre en el formulario HTML */ name?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsPinField: ForwardRefExoticComponent<DsPinFieldProps & RefAttributes<HTMLInputElement>>
`
}
