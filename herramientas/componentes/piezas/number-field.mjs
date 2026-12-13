// ============================================================
// piezas/number-field.mjs — El NumberField del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddNumberField' }

// Partes del componente. El box es NumberInput.Root (lleva data-invalid/data-disabled/data-readonly/data-warning de zag-js y del DS).
// boton: botones de dec/inc en modo sides. flechas: contenedor de flechas en modo end. flecha: cada flecha individual en modo end.
export const PARTES_NUMBER_FIELD = ['root', 'label', 'box', 'boton', 'input', 'flechas', 'flecha', 'ayuda', 'aviso', 'error']

export function receta(c, ref) {
  const id = 'number-field', talla = contrato(c, 'size')
  // Para label, ayuda, aviso y error (dentro de Field.Root[data-dsdd-nf] que lleva data-disabled/data-invalid/data-readonly de Ark Field)
  const enRoot = (estado) => `[data-dsdd-nf][data-${estado}] &`
  // Para flechas (dentro de NumberInput.Root que lleva data-invalid/data-disabled/data-readonly de zag-js)
  const enCaja = (estado) => `[data-${estado}] &`

  const base = {
    root: {
      display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
    },
    label: {
      display: 'inline-flex', gap: '0.25em', marginBottom: ref(`${id}.label-gap`),
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) },
    },
    // box = NumberInput.Root: recibe data-invalid/data-disabled/data-readonly/data-focus de zag-js, data-warning del DS
    box: {
      display: 'flex', alignItems: 'stretch', cursor: 'default', borderStyle: 'solid',
      borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`),
      bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover:not([data-disabled], [data-readonly])': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      '&:focus-within, &[data-focus]': { borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`) },
      '&[data-warning]': { borderColor: ref(`${id}.box.border.warning`) },
      '&[data-invalid]': { borderColor: ref(`${id}.box.border.invalid`) },
      '&[data-invalid]:focus-within, &[data-invalid][data-focus]': { borderWidth: ref(`${id}.box.border-width.focus`) },
      '&[data-readonly]': { borderColor: ref(`${id}.box.border.read-only`), bg: ref(`${id}.box.bg.read-only`) },
      '&[data-disabled]': { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
    },
    // boton: botones de decrementar / incrementar / eliminar en modo sides
    boton: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      cursor: 'pointer', border: 'none', padding: 0, margin: 0, borderRadius: 0,
      bg: 'transparent', color: ref(`${id}.action.icon.default`), outline: 'none',
      transitionProperty: 'background-color, color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover:not([disabled], [data-disabled])': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active:not([disabled], [data-disabled])': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      '&[disabled], &[data-disabled]': { color: ref(`${id}.action.icon.disabled`), cursor: 'not-allowed', pointerEvents: 'none' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
    },
    input: {
      flex: '1', minWidth: 0, alignSelf: 'stretch', bg: 'transparent', border: 'none', outline: 'none',
      padding: 0, margin: 0, font: 'inherit', fontFamily: ref(`${id}.font-family`),
      fontWeight: ref(`${id}.font-weight`), color: ref(`${id}.value.text.default`),
      textAlign: 'center',
      _disabled: { color: ref(`${id}.value.text.disabled`), cursor: 'not-allowed' },
    },
    // flechas: contenedor de las dos flechas apiladas en modo end (NumberInput.Control)
    flechas: {
      display: 'flex', flexDirection: 'column', flexShrink: 0,
      width: ref(`${id}.arrows.width`),
      borderInlineStartStyle: 'solid',
      borderInlineStartWidth: ref(`${id}.box.border-width.default`),
      borderInlineStartColor: ref(`${id}.box.border.default`),
      [enCaja('invalid')]: { borderInlineStartColor: ref(`${id}.box.border.invalid`) },
      [enCaja('warning')]: { borderInlineStartColor: ref(`${id}.box.border.warning`) },
      [enCaja('readonly')]: { borderInlineStartColor: ref(`${id}.box.border.read-only`) },
      [enCaja('disabled')]: { borderInlineStartColor: ref(`${id}.box.border.disabled`) },
    },
    // flecha: cada flecha individual en modo end
    flecha: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', border: 'none', padding: 0, margin: 0, borderRadius: 0,
      bg: 'transparent', color: ref(`${id}.action.icon.default`), outline: 'none', flex: 1,
      transitionProperty: 'background-color, color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover:not([disabled], [data-disabled])': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active:not([disabled], [data-disabled])': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      '&[disabled], &[data-disabled]': { color: ref(`${id}.action.icon.disabled`), cursor: 'not-allowed', pointerEvents: 'none' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
    },
    ayuda: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.helper.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) },
    },
    aviso: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.warning.text`),
      '& svg': { color: ref(`${id}.warning.icon`), flexShrink: 0, width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`) },
    },
    error: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.error.text`),
      '& svg': { color: ref(`${id}.error.icon`), flexShrink: 0, width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`) },
    },
  }

  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon`), accion = ref(`${p}.action`)
    size[s] = {
      box: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`) },
      boton: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
      input: { fontSize: ref(`${p}.font-size`), minWidth: ref(`${p}.value-width`) },
      flecha: { '& svg': { width: ref(`${id}.arrows.icon`), height: ref(`${id}.arrows.icon`) } },
    }
  }

  return { className: 'dsdd-number-field', slots: PARTES_NUMBER_FIELD, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsNumberFieldProps {
  /** data.label */ label: string
  /** config.size */ size?: ${valores('size')}
  /** config.buttons */ buttons?: ${valores('buttons')}
  /** config.removable */ removable?: boolean
  /** config.min */ min?: number
  /** config.max */ max?: number
  /** config.step */ step?: number
  /** bindings.value */ value?: number
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: number
  /** events.onValueChange */ onValueChange?: (valor: number) => void
  /** events.onRemove (solo con config.removable en el mínimo) */ onRemove?: () => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** data.helperText */ helperText?: ReactNode
  /** data.warningText */ warningText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** state.warning */ warning?: boolean
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.decrementLabel */ decrementLabel?: string
  /** accessibility.incrementLabel */ incrementLabel?: string
  /** accessibility.removeLabel */ removeLabel?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
  /** Solo en web: si es campo requerido en el formulario */ required?: boolean
}
export declare const DsNumberField: ForwardRefExoticComponent<DsNumberFieldProps & RefAttributes<HTMLInputElement>>
`
