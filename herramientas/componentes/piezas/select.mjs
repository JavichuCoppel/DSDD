// ============================================================
// piezas/select.mjs — El Select del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T3)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Select de Chakra UI v3 (combobox de solo selección, con createListCollection), envuelto
// en Field.Root para etiqueta, ayuda y error. La parte select-option (partOf: select) no tiene pieza
// propia; sus tipos se declaran aquí en DsSelectOptionProps.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSelect' }

export const PARTES_SELECT = [
  'root', 'label', 'indicador',
  'box', 'valor', 'icono',
  'lista', 'opcion', 'opcionTexto', 'opcionCheck',
  'ayuda', 'error',
]

export function receta(c, ref) {
  const id = 'select', idO = 'select-option', talla = contrato(c, 'size')
  // Los selectores de estado van en Select.Root (data-dsdd-select identifica el componente)
  const enRoot = (estado) => `[data-dsdd-select][data-${estado}] &`

  const base = {
    root: {
      display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
    },
    label: {
      display: 'inline-block', marginBottom: ref(`${id}.label-gap`),
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) },
    },
    // En línea con la etiqueta: si ocupa dos líneas, el asterisco va detrás de la última palabra
    indicador: { display: 'inline', marginInlineStart: '0.25em', color: 'inherit' },
    box: {
      display: 'flex', alignItems: 'center', cursor: 'pointer',
      borderStyle: 'solid', borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`),
      bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      '&:focus-within': {
        borderColor: ref(`${id}.box.border.focus`),
        borderWidth: ref(`${id}.box.border-width.focus`),
        bg: ref(`${id}.box.bg.focus`),
      },
      [enRoot('invalid')]: { borderColor: ref(`${id}.box.border.invalid`) },
      [`${enRoot('invalid')}:focus-within`]: { borderWidth: ref(`${id}.box.border-width.focus`) },
      [enRoot('readonly')]: {
        borderColor: ref(`${id}.box.border.read-only`),
        bg: ref(`${id}.box.bg.read-only`),
        cursor: 'default',
        pointerEvents: 'none',
      },
      [enRoot('disabled')]: {
        borderColor: ref(`${id}.box.border.disabled`),
        bg: ref(`${id}.box.bg.disabled`),
        cursor: 'not-allowed',
      },
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
    },
    valor: {
      flex: '1', minWidth: 0,
      fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.value.text.default`),
      // Ark marca el vacío en el botón (data-placeholder-shown), no en el texto
      '[data-placeholder-shown] &': { color: ref(`${id}.value.text.placeholder`) },
      '[data-dsdd-select][data-readonly]:not([data-disabled]) [data-placeholder-shown] &': { color: ref(`${id}.value.text.placeholder-read-only`) },
      [enRoot('disabled')]: { color: ref(`${id}.value.text.disabled`) },
      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
    },
    icono: {
      display: 'inline-flex', flexShrink: 0,
      color: ref(`${id}.icon.default`),
      transitionProperty: 'transform',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
      '[data-state=open] &': { transform: 'rotate(180deg)' },
      [enRoot('disabled')]: { color: ref(`${id}.icon.disabled`) },
    },
    lista: {
      bg: ref(`${id}.list.bg`),
      borderStyle: 'solid',
      borderWidth: ref(`${id}.list.border-width`),
      borderColor: ref(`${id}.list.border`),
      borderRadius: ref(`${id}.list.radius`),
      boxShadow: ref(`${id}.list.shadow`),
      paddingBlock: ref(`${id}.list.padding-vertical`),
      overflowY: 'auto',
      zIndex: ref(`${id}.list.layer`),
      display: 'flex', flexDirection: 'column', gap: ref(`${id}.list.gap`),
    },
    opcion: {
      display: 'flex', alignItems: 'center',
      cursor: 'pointer', userSelect: 'none',
      fontFamily: ref(`${idO}.font-family`), fontWeight: ref(`${idO}.font-weight`),
      lineHeight: ref(`${idO}.line-height`),
      color: ref(`${idO}.text.default`),
      bg: ref(`${idO}.bg.default`),
      borderRadius: ref(`${idO}.radius`),
      transitionProperty: 'background-color, color',
      transitionDuration: ref(`${idO}.transition-duration`),
      transitionTimingFunction: ref(`${idO}.transition-easing`),
      '&[data-highlighted], &:hover': {
        bg: ref(`${idO}.bg.hover`),
        color: ref(`${idO}.text.hover`),
        // anillo de foco visible por teclado (data-highlighted lo pone zag con el teclado)
        '&[data-highlighted]': {
          boxShadow: `inset 0 0 0 2px ${ref(`${idO}.focus-ring.color`)}`,
        },
      },
      '&[data-state=checked]': {
        fontWeight: ref(`${idO}.selected-font-weight`),
      },
      '&[data-active], &:active': { bg: ref(`${idO}.bg.active`), color: ref(`${idO}.text.active`) },
      '&[data-disabled]': {
        color: ref(`${idO}.text.disabled`),
        bg: ref(`${idO}.bg.disabled`),
        cursor: 'not-allowed',
        pointerEvents: 'none',
      },
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
    },
    opcionTexto: {
      flex: '1', minWidth: 0,
      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
    },
    opcionCheck: {
      display: 'inline-flex', flexShrink: 0,
      color: ref(`${idO}.check.icon`),
      '[data-state!=checked] &': { visibility: 'hidden' },
      '[data-disabled] &': { color: ref(`${idO}.check.icon-disabled`) },
    },
    ayuda: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em',
      marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.helper.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) },
    },
    error: {
      display: 'flex', alignItems: 'flex-start', gap: '0.25em',
      marginTop: ref(`${id}.helper-gap`), fontSize: ref(`${id}.helper-font-size`),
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
    const p = `${id}.size.${s}`, po = `${idO}.size.${s}`
    const icono = ref(`${p}.icon`), iconoO = ref(`${po}.icon`)
    size[s] = {
      box: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`) },
      valor: { fontSize: ref(`${p}.font-size`) },
      icono: { '& svg': { width: icono, height: icono } },
      opcion: { minHeight: ref(`${po}.height`), paddingInline: ref(`${po}.padding-horizontal`), gap: ref(`${po}.gap`) },
      opcionTexto: { fontSize: ref(`${po}.font-size`) },
      opcionCheck: { '& svg': { width: iconoO, height: iconoO } },
    }
  }

  return {
    className: 'dsdd-select',
    slots: PARTES_SELECT,
    base,
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export function tipos(valores) {
  return `export interface DsSelectProps {
  /** data.label */ label: string
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.size */ size?: ${valores('size')}
  /** config.required */ required?: boolean
  /** bindings.value (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange */ onOpenChange?: (abierto: boolean) => void
  /** state.invalid */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** Solo en web: nombre en el formulario HTML */ name?: string
  /** Solo en web: los hijos son DsSelect.Option */ children?: ReactNode
  /** componentId, en Select.Trigger */ 'data-testid'?: string
}
export interface DsSelectOptionProps {
  /** data.value */ value: string
  /** data.label */ label: string
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSelect: ForwardRefExoticComponent<DsSelectProps & RefAttributes<HTMLButtonElement>> & {
  /** Una opción de la lista. Solo como hijo directo de DsSelect. */
  Option: ForwardRefExoticComponent<DsSelectOptionProps & RefAttributes<HTMLDivElement>>
}
`
}
