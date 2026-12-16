// ============================================================
// piezas/text-field.mjs — El TextField del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; pieza propia desde la tanda T0)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTextField' }

// El TextField es un componente con partes: una receta por slot. Los estados vienen de los atributos de Field.Root de Chakra
// (data-invalid, data-readonly, data-disabled), que también llevan las partes.
export const PARTES_TEXT_FIELD = ['root', 'label', 'indicador', 'box', 'input', 'afijo', 'icono', 'accion', 'ayuda', 'error', 'contador']

export function receta(c, ref) {
  const id = 'text-field', talla = contrato(c, 'size')
  const enRoot = (estado) => `[data-dsdd-campo][data-${estado}] &`
  const base = {
    root: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%', fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`) },
    label: { display: 'inline-block', marginBottom: ref(`${id}.label-gap`), fontSize: ref(`${id}.label-font-size`),
      fontWeight: ref(`${id}.label-font-weight`), color: ref(`${id}.label.text.default`), [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) } },
    // En línea con la etiqueta: si ocupa dos líneas, el asterisco va detrás de la última palabra
    indicador: { display: 'inline', marginInlineStart: '0.25em', color: 'inherit' },
    box: {
      display: 'flex', alignItems: 'center', cursor: 'text', borderStyle: 'solid', borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`), bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      // El foco se pinta en la caja: pulsar un botón interno no lo quita del campo (text-field.web.md, «Estados»)
      '&:focus-within': { borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`), bg: ref(`${id}.box.bg.focus`) },
      [enRoot('invalid')]: { borderColor: ref(`${id}.box.border.invalid`) },
      [`${enRoot('invalid')}:focus-within`]: { borderWidth: ref(`${id}.box.border-width.focus`) },
      [enRoot('readonly')]: { borderColor: ref(`${id}.box.border.read-only`), bg: ref(`${id}.box.bg.read-only`) },
      [enRoot('disabled')]: { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
    },
    input: {
      flex: '1', minWidth: 0, alignSelf: 'stretch', bg: 'transparent', border: 'none', outline: 'none', padding: 0, margin: 0,
      font: 'inherit', fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), color: ref(`${id}.value.text.default`),
      '&::placeholder': { color: ref(`${id}.value.text.placeholder`), opacity: 1 },
      [`${enRoot('readonly')}::placeholder`]: { color: ref(`${id}.value.text.placeholder-read-only`) },
      [`${enRoot('disabled')}::placeholder`]: { color: ref(`${id}.value.text.disabled`) },
      _disabled: { color: ref(`${id}.value.text.disabled`), cursor: 'not-allowed' },
    },
    afijo: { flexShrink: 0, color: ref(`${id}.affix.text.default`), [enRoot('disabled')]: { color: ref(`${id}.affix.text.disabled`) } },
    icono: { display: 'inline-flex', flexShrink: 0, color: ref(`${id}.icon.default`), [enRoot('disabled')]: { color: ref(`${id}.icon.disabled`) } },
    accion: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0, border: 'none', borderRadius: '9999px',
      bg: 'transparent', color: ref(`${id}.action.icon.default`), cursor: 'pointer', outline: 'none',
      '&:hover': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.action.focus-ring`), outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
    },
    ayuda: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.helper.text.default`), [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) } },
    error: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.error.text`), '& svg': { color: ref(`${id}.error.icon`), flexShrink: 0, width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`) } },
    contador: { marginTop: ref(`${id}.helper-gap`), marginInlineStart: 'auto', fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.helper.text.default`),
      fontVariantNumeric: 'tabular-nums' },
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon`), accion = ref(`${p}.action`)
    size[s] = {
      box: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`) },
      input: { fontSize: ref(`${p}.font-size`) },
      afijo: { fontSize: ref(`${p}.font-size`) },
      icono: { '& svg': { width: icono, height: icono } },
      accion: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
    }
  }
  return { className: 'dsdd-text-field', slots: PARTES_TEXT_FIELD, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsTextFieldProps {
  /** data.label */ label: string
  /** config.type */ type?: ${valores('type')}
  /** config.size */ size?: ${valores('size')}
  /** bindings.value (con currency, el importe sin formato) */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** data.leadingIcon */ leadingIcon?: ReactNode
  /** data.trailingIcon */ trailingIcon?: ReactNode
  /** data.prefix */ prefix?: string
  /** data.suffix */ suffix?: string
  /** config.clearable */ clearable?: boolean
  /** config.showCounter (con maxLength) */ showCounter?: boolean
  /** config.required */ required?: boolean
  /** config.minLength */ minLength?: number
  /** config.maxLength */ maxLength?: number
  /** config.pattern */ pattern?: string
  /** config.autocomplete */ autoComplete?: string
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.clearLabel */ clearLabel?: string
  /** accessibility.showPasswordLabel */ showPasswordLabel?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsTextField: ForwardRefExoticComponent<DsTextFieldProps & RefAttributes<HTMLInputElement>>
`
