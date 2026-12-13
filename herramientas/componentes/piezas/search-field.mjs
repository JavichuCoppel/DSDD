// ============================================================
// piezas/search-field.mjs — El SearchField del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5; tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: chakra.form + chakra.input (gestión manual de aria; no se usa Field.Root porque la raíz semántica es el form).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSearchField' }

export const PARTES_SEARCH_FIELD = ['root', 'label', 'box', 'icono', 'input', 'accion', 'botonBuscar']

export function receta(c, ref) {
  const id = 'search-field', talla = contrato(c, 'size')
  // data-dsdd-busqueda está en la raíz (el form); data-disabled también
  const enRoot = (estado) => `[data-dsdd-busqueda][data-${estado}] &`
  const base = {
    root: { display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%',
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
      position: 'relative' },
    label: {
      // visible (data-visible) o visualmente oculto (por defecto, labelHidden=true)
      fontSize: ref(`${id}.label-font-size`), fontWeight: ref(`${id}.label-font-weight`),
      color: ref(`${id}.label.text.default`), marginBottom: ref(`${id}.label-gap`),
      [enRoot('disabled')]: { color: ref(`${id}.label.text.disabled`) },
      // La etiqueta está fuera del flujo visual cuando está oculta (el componente pone data-oculto)
      '&[data-oculto]': {
        position: 'absolute', clip: 'rect(0 0 0 0)', clipPath: 'inset(50%)',
        width: '1px', height: '1px', overflow: 'hidden', whiteSpace: 'nowrap',
      },
    },
    box: {
      display: 'flex', alignItems: 'center', flex: '1', cursor: 'text',
      borderStyle: 'solid', borderRadius: ref(`${id}.radius`),
      borderWidth: ref(`${id}.box.border-width.default`), borderColor: ref(`${id}.box.border.default`),
      bg: ref(`${id}.box.bg.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: ref(`${id}.transition-duration`),
      transitionTimingFunction: ref(`${id}.transition-easing`),
      '&:hover': { borderColor: ref(`${id}.box.border.hover`), bg: ref(`${id}.box.bg.hover`) },
      '&:focus-within': { borderColor: ref(`${id}.box.border.focus`), borderWidth: ref(`${id}.box.border-width.focus`), bg: ref(`${id}.box.bg.focus`) },
      [enRoot('disabled')]: { borderColor: ref(`${id}.box.border.disabled`), bg: ref(`${id}.box.bg.disabled`), cursor: 'not-allowed' },
      // Sin border-radius derecho cuando el botón de buscar está visible
      '&[data-con-envio]': { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
      '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
    },
    icono: { display: 'inline-flex', flexShrink: 0, color: ref(`${id}.icon.default`),
      [enRoot('disabled')]: { color: ref(`${id}.icon.disabled`) } },
    input: {
      flex: '1', minWidth: 0, alignSelf: 'stretch', bg: 'transparent', border: 'none', outline: 'none',
      padding: 0, margin: 0, font: 'inherit', fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      color: ref(`${id}.value.text.default`),
      '&::placeholder': { color: ref(`${id}.value.text.placeholder`), opacity: 1 },
      _disabled: { color: ref(`${id}.value.text.disabled`), cursor: 'not-allowed' },
      // Quitar el botón de cancelar nativo de los navegadores Webkit en type=search
      '&::-webkit-search-cancel-button': { display: 'none' },
    },
    accion: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      padding: 0, border: 'none', borderRadius: '9999px', bg: 'transparent',
      color: ref(`${id}.action.icon.default`), cursor: 'pointer', outline: 'none',
      '&:hover': { bg: ref(`${id}.action.halo.hover`), color: ref(`${id}.action.icon.hover`) },
      '&:active': { bg: ref(`${id}.action.halo.active`), color: ref(`${id}.action.icon.active`) },
      _focusVisible: { outlineStyle: 'solid', outlineColor: ref(`${id}.action.focus-ring`),
        outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`) },
    },
    botonBuscar: {
      // El botón de buscar es un DsButton primary que tapa el borde derecho de la caja
      borderTopLeftRadius: 0, borderBottomLeftRadius: 0, flexShrink: 0,
    },
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, icono = ref(`${p}.icon`), accion = ref(`${p}.action`)
    size[s] = {
      box: { minHeight: ref(`${p}.height`), paddingInline: ref(`${p}.padding-horizontal`), gap: ref(`${p}.gap`) },
      input: { fontSize: ref(`${p}.font-size`) },
      icono: { '& svg': { width: icono, height: icono } },
      accion: { width: accion, height: accion, '& svg': { width: icono, height: icono } },
    }
  }
  return { className: 'dsdd-search-field', slots: PARTES_SEARCH_FIELD, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsSearchFieldProps {
  /** data.label */ label: string
  /** config.size */ size?: ${valores('size')}
  /** bindings.value */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.submitText */ submitText?: string
  /** config.labelHidden */ labelHidden?: boolean
  /** config.showSubmitButton */ showSubmitButton?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.clearLabel */ clearLabel?: string
  /** events.onSubmit: recibe el texto recortado; no se emite si está vacío tras recortar */ onSubmit?: (texto: string) => void
  /** Solo en web: el nombre del parámetro de búsqueda en el formulario */ name?: string
  /** Solo en web: la URL de resultados (si la búsqueda navega sin JavaScript) */ action?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsSearchField: ForwardRefExoticComponent<DsSearchFieldProps & RefAttributes<HTMLInputElement>>
`
