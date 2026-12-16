// ============================================================
// piezas/date-picker.mjs — El DatePicker del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T3)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddDatePicker' }

// Partes del componente. Field.Root (data-dsdd-dp) lleva data-invalid/data-disabled/data-readonly/data-required de Chakra.
// caja = DatePicker.Control: recibe data-disabled/data-readonly/data-focus de Ark/Zag.
export const PARTES_DATE_PICKER = ['root', 'label', 'indicador', 'caja', 'input', 'accion', 'calendario', 'cabecera', 'mes', 'nav', 'semana', 'celda', 'dia', 'ayuda', 'error']

export function receta(c, ref) {
  const id = 'date-picker', talla = contrato(c, 'size')
  // Selector de Field.Root (data-dsdd-dp) para label, ayuda, error e indicador
  const enCampo = (estado) => `[data-dsdd-dp][data-${estado}] &`
  // Selector de DatePicker.Root para la caja (recibe data-disabled/data-readonly/data-focus de Ark)
  const enCaja = (estado) => `[data-${estado}] &`

  const base = {
    root: {
      display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
    },
    label: {
      display: 'inline-block', marginBottom: ref(`${id}.label-gap`),
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`),
      [enCampo('disabled')]: { color: ref(`${id}.label.text.disabled`) },
    },
    // En línea con la etiqueta: si ocupa dos líneas, el asterisco va detrás de la última palabra
    indicador: { display: 'inline', marginInlineStart: '0.25em', color: 'inherit' },
    // caja = DatePicker.Control: lleva data-disabled/data-readonly/data-focus de Ark;
    // data-invalid viene de Field.Root (data-dsdd-dp) vía enCampo
    caja: {
      display: 'flex', alignItems: 'center', cursor: 'text', borderStyle: 'solid',
      borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`),
      bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover:not([data-disabled], [data-readonly])': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      '&[data-focus], &:focus-within': {
        borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`),
        bg: ref(`${id}.box.bg.focus`),
      },
      [enCampo('invalid')]: { borderColor: ref(`${id}.box.border.invalid`) },
      [`${enCampo('invalid')} &[data-focus], ${enCampo('invalid')} &:focus-within`]: { borderWidth: ref(`${id}.box.border-width.focus`) },
      [enCaja('readonly')]: { borderColor: ref(`${id}.box.border.read-only`), bg: ref(`${id}.box.bg.read-only`), cursor: 'default' },
      [enCaja('disabled')]: { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none', transitionDuration: '0ms' },
    },
    input: {
      flex: '1', minWidth: 0, alignSelf: 'stretch', bg: 'transparent', border: 'none', outline: 'none',
      padding: 0, margin: 0, fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.value_.text.default`),
      '&::placeholder': { color: ref(`${id}.value_.text.placeholder`), opacity: 1 },
      [`${enCaja('readonly')}::placeholder`]: { color: ref(`${id}.value_.text.placeholder-read-only`) },
      [`${enCaja('disabled')}::placeholder`]: { color: ref(`${id}.value_.text.disabled`) },
      _disabled: { color: ref(`${id}.value_.text.disabled`), cursor: 'not-allowed' },
    },
    accion: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      padding: 0, border: 'none', borderRadius: '9999px',
      bg: 'transparent', color: ref(`${id}.action.icon.default`), cursor: 'pointer', outline: 'none',
      transitionProperty: 'background-color, color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.action.focus-ring`), outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
      _disabled: { color: ref(`${id}.action.icon.disabled`), cursor: 'not-allowed', pointerEvents: 'none' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none', transitionDuration: '0ms' },
    },
    // calendario = DatePicker.Content: flota en Portal; sube sobre todo con layer
    calendario: {
      display: 'flex', flexDirection: 'column', gap: ref(`${id}.calendar.gap`),
      padding: ref(`${id}.calendar.padding`), borderRadius: ref(`${id}.calendar.radius`),
      borderStyle: 'solid', borderWidth: ref(`${id}.calendar.border-width`), borderColor: ref(`${id}.calendar.border`),
      bg: ref(`${id}.calendar.bg`), boxShadow: ref(`${id}.calendar.shadow`), zIndex: ref(`${id}.calendar.layer`),
      '@media (prefers-reduced-motion: reduce)': { transition: 'none', animation: 'none' },
    },
    cabecera: {
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    },
    mes: {
      flex: '1', textAlign: 'center', fontFamily: ref(`${id}.font-family`),
      fontSize: ref(`${id}.month-font-size`), fontWeight: ref(`${id}.month-font-weight`), color: ref(`${id}.month.text`),
    },
    nav: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      padding: 0, border: 'none', borderRadius: '9999px',
      bg: 'transparent', color: ref(`${id}.nav.icon.default`), cursor: 'pointer', outline: 'none',
      transitionProperty: 'background-color, color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { bg: ref(`${id}.nav.halo.hover`), color: ref(`${id}.nav.icon.hover`) },
      '&:active': { bg: ref(`${id}.nav.halo.active`), color: ref(`${id}.nav.icon.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.nav.focus-ring`), outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
      _disabled: { color: ref(`${id}.nav.icon.disabled`), cursor: 'not-allowed', pointerEvents: 'none' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none', transitionDuration: '0ms' },
    },
    semana: {
      fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.weekday-font-size`), fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.weekday.text`), textAlign: 'center', padding: 0,
    },
    // celda = DatePicker.TableCell: la celda del calendario (td), con el botón o vacía para días fuera del mes
    celda: { padding: 0, textAlign: 'center' },
    // dia = DatePicker.TableCellTrigger: el botón de cada día
    dia: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      padding: 0, margin: 0, border: 'none', borderRadius: ref(`${id}.day-radius`),
      bg: ref(`${id}.day.bg.default`), color: ref(`${id}.day.text.default`),
      fontFamily: ref(`${id}.font-family`), fontSize: 'inherit', fontWeight: ref(`${id}.font-weight`),
      cursor: 'pointer', outline: 'none', transitionProperty: 'background-color, color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { bg: ref(`${id}.day.bg.hover`), color: ref(`${id}.day.text.hover`) },
      '&:active': { bg: ref(`${id}.day.bg.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.day.focus-ring`), outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
      // Hoy: contorno
      '&[data-today]': { outline: `${ref(`${id}.today-border-width`)} solid ${ref(`${id}.today.border`)}`, outlineOffset: `-${ref(`${id}.today-border-width`)}` },
      // Elegido: fondo sólido (gana al anillo de hoy)
      '&[data-selected]': { bg: ref(`${id}.selected.bg.default`), color: ref(`${id}.selected.text.default`), fontWeight: ref(`${id}.selected-font-weight`), outline: 'none' },
      '&[data-selected]:hover': { bg: ref(`${id}.selected.bg.hover`), color: ref(`${id}.selected.text.hover`) },
      '&[data-selected]:active': { bg: ref(`${id}.selected.bg.active`) },
      // No disponible y fuera de rango: apagado y tachado
      '&[data-unavailable], &[data-disabled]': { bg: ref(`${id}.day.bg.disabled`), color: ref(`${id}.day.text.disabled`), cursor: 'not-allowed', pointerEvents: 'none' },
      '&[data-unavailable]': { textDecoration: 'line-through' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none', transitionDuration: '0ms' },
    },
    ayuda: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.helper.text.default`),
      [enCampo('disabled')]: { color: ref(`${id}.helper.text.disabled`) },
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
      caja: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`) },
      input: { fontSize: ref(`${p}.font-size`) },
      accion: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
      nav: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
      dia: { width: ref(`${p}.day`), height: ref(`${p}.day`), fontSize: ref(`${p}.day-font-size`) },
      semana: {},
    }
  }

  return { className: 'dsdd-date-picker', slots: PARTES_DATE_PICKER, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsDatePickerProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: string
  /** data.errorText */ errorText?: string
  /** config.size */ size?: ${valores('size')}
  /** config.displayFormat */ displayFormat?: ${valores('displayFormat')}
  /** config.unavailableDates (AAAA-MM-DD) */ unavailableDates?: string[]
  /** config.required */ required?: boolean
  /** config.min (AAAA-MM-DD) */ min?: string
  /** config.max (AAAA-MM-DD) */ max?: string
  /** bindings.value (AAAA-MM-DD o '') */ value?: string
  /** Solo en web: valor inicial sin controlarlo (AAAA-MM-DD o '') */ defaultValue?: string
  /** bindings.open */ open?: boolean
  /** Solo en web: estado inicial del calendario sin controlarlo */ defaultOpen?: boolean
  /** events.onValueChange (AAAA-MM-DD o '') */ onValueChange?: (valor: string) => void
  /** events.onOpenChange */ onOpenChange?: (abierto: boolean) => void
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.calendarButtonLabel */ calendarButtonLabel?: string
  /** accessibility.previousMonthLabel */ previousMonthLabel?: string
  /** accessibility.nextMonthLabel */ nextMonthLabel?: string
  /** Solo en web: nombre para el formulario HTML (AAAA-MM-DD) */ name?: string
  /** Solo en web: id del input (si no, uno propio) */ id?: string
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsDatePicker: ForwardRefExoticComponent<DsDatePickerProps & RefAttributes<HTMLInputElement>>
`
