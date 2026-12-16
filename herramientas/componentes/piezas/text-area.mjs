// ============================================================
// piezas/text-area.mjs — El TextArea del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Field + Textarea de Chakra UI v3 (que usa Field.Textarea de Ark-UI con autoresize).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTextArea' }

export const PARTES_TEXT_AREA = ['root', 'label', 'indicador', 'box', 'textarea', 'ayuda', 'error', 'contador']

export function receta(c, ref) {
  const id = 'text-area', talla = contrato(c, 'size')
  // Los selectores de estado de Chakra van en Field.Root (data-dsdd-area identifica el componente)
  const enRoot = (estado) => `[data-dsdd-area][data-${estado}] &`
  const base = {
    root: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', width: '100%',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`) },
    label: { display: 'inline-block', marginBottom: ref(`${id}.label-gap`),
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`), [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) } },
    // En línea con la etiqueta: si ocupa dos líneas, el asterisco va detrás de la última palabra
    indicador: { display: 'inline', marginInlineStart: '0.25em', color: 'inherit' },
    box: {
      display: 'flex', alignItems: 'stretch', cursor: 'text',
      borderStyle: 'solid', borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`),
      bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      '&:focus-within': { borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`), bg: ref(`${id}.box.bg.focus`) },
      [enRoot('invalid')]: { borderColor: ref(`${id}.box.border.invalid`) },
      [`${enRoot('invalid')}:focus-within`]: { borderWidth: ref(`${id}.box.border-width.focus`) },
      [enRoot('readonly')]: { borderColor: ref(`${id}.box.border.read-only`), bg: ref(`${id}.box.bg.read-only`) },
      [enRoot('disabled')]: { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
    },
    textarea: {
      flex: '1', minWidth: 0, bg: 'transparent', border: 'none', outline: 'none', margin: 0,
      display: 'block', width: '100%', resize: 'none',
      fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      lineHeight: 'inherit',
      color: ref(`${id}.value.text.default`),
      '&::placeholder': { color: ref(`${id}.value.text.placeholder`), opacity: 1 },
      [`${enRoot('readonly')}::placeholder`]: { color: ref(`${id}.value.text.placeholder-read-only`) },
      [`${enRoot('disabled')}::placeholder`]: { color: ref(`${id}.value.text.disabled`) },
      _disabled: { color: ref(`${id}.value.text.disabled`), cursor: 'not-allowed' },
      // min-height y max-height dinámicos: el componente pone --ta-rows y --ta-max-rows; --ta-pad-v viene de la variante de tamaño
      minHeight: 'calc(var(--ta-rows, 3) * 1lh + 2 * var(--ta-pad-v, 8px))',
      maxHeight: 'calc(var(--ta-max-rows, 6) * 1lh + 2 * var(--ta-pad-v, 8px))',
      overflowY: 'hidden',
      // Barra de desplazamiento personalizada cuando llega al máximo
      scrollbarWidth: 'thin',
      scrollbarColor: `${ref(`${id}.scroll.thumb`)} transparent`,
      '&::-webkit-scrollbar': { width: '6px' },
      '&::-webkit-scrollbar-thumb': { background: ref(`${id}.scroll.thumb`), borderRadius: '9999px' },
    },
    ayuda: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.helper.text.default`),
      [enRoot('disabled')]: { color: ref(`${id}.helper.text.disabled`) } },
    error: { display: 'flex', alignItems: 'flex-start', gap: '0.25em', marginTop: ref(`${id}.helper-gap`),
      fontSize: ref(`${id}.helper-font-size`), color: ref(`${id}.error.text`),
      '& svg': { color: ref(`${id}.error.icon`), flexShrink: 0, width: ref(`${id}.helper-icon`), height: ref(`${id}.helper-icon`) } },
    contador: { marginTop: ref(`${id}.helper-gap`), marginInlineStart: 'auto', fontSize: ref(`${id}.helper-font-size`),
      color: ref(`${id}.helper.text.default`), fontVariantNumeric: 'tabular-nums' },
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    size[s] = {
      box: { paddingInline: ref(`${p}.padding-horizontal`), paddingBlock: ref(`${p}.padding-vertical`) },
      textarea: {
        fontSize: ref(`${p}.font-size`),
        // --ta-pad-v se usa en el calc de min-height/max-height del textarea
        '--ta-pad-v': ref(`${p}.padding-vertical`),
        // La caja tiene el padding; el textarea no añade el suyo cuando está dentro de la caja
        paddingBlock: 0, paddingInline: 0,
      },
    }
  }
  return { className: 'dsdd-text-area', slots: PARTES_TEXT_AREA, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsTextAreaProps {
  /** data.label */ label: string
  /** config.size */ size?: ${valores('size')}
  /** bindings.value */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLTextAreaElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLTextAreaElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.rows */ rows?: number
  /** config.maxRows */ maxRows?: number
  /** config.showCounter (con maxLength) */ showCounter?: boolean
  /** config.required */ required?: boolean
  /** config.minLength */ minLength?: number
  /** config.maxLength */ maxLength?: number
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del textarea (si no, uno propio) */ id?: string
  /** componentId, en el textarea */ 'data-testid'?: string
}
export declare const DsTextArea: ForwardRefExoticComponent<DsTextAreaProps & RefAttributes<HTMLTextAreaElement>>
`
