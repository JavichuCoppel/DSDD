// ============================================================
// piezas/checkbox-group.mjs — El CheckboxGroup del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// El grupo usa los slots de un fieldset: leyenda, casilla madre (selectAll), opciones (slot) y textos de ayuda/error.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCheckboxGroup' }

// Slots: el fieldset raíz, la leyenda, la casilla madre (opcional), las opciones, el texto de ayuda y el de error
export const PARTES_CHECKBOX_GROUP = ['root', 'legend', 'madre', 'opciones', 'ayuda', 'error']

export function receta(c, ref) {
  const id = 'checkbox-group', talla = contrato(c, 'size'), ori = contrato(c, 'orientation')
  // Los estados de grupo viven en un data-* del fieldset raíz
  const enRoot = (sel) => `[data-dsdd-checkbox-group]${sel} &`
  const base = {
    root: {
      display: 'flex', flexDirection: 'column', gap: 0, border: 'none', padding: 0, margin: 0,
      fontFamily: ref(`${id}.font-family`), lineHeight: ref(`${id}.line-height`),
    },
    legend: {
      fontSize: ref(`${id}.legend-font-size`), fontWeight: ref(`${id}.legend-font-weight`),
      color: ref(`${id}.legend.text.default`), paddingBottom: ref(`${id}.legend-gap`),
      display: 'block', width: '100%',
      [enRoot('[data-disabled]')]: { color: ref(`${id}.legend.text.disabled`) },
    },
    madre: {
      paddingBottom: ref(`${id}.text-gap`),
    },
    opciones: {
      display: 'flex', flexDirection: 'column', flexWrap: 'wrap', gap: ref(`${id}.gap.vertical`),
      // La orientación horizontal se controla con la variante
    },
    ayuda: {
      fontSize: ref(`${id}.helper-font-size`), fontWeight: ref(`${id}.helper-font-weight`),
      color: ref(`${id}.helper.text.default`), paddingTop: ref(`${id}.text-gap`),
      [enRoot('[data-disabled]')]: { color: ref(`${id}.helper.text.disabled`) },
    },
    error: {
      fontSize: ref(`${id}.helper-font-size`), fontWeight: ref(`${id}.helper-font-weight`),
      color: ref(`${id}.error.text.default`), paddingTop: ref(`${id}.text-gap`),
    },
  }
  const variants = {
    orientation: {
      vertical: {
        opciones: { flexDirection: 'column', gap: ref(`${id}.gap.vertical`) },
      },
      horizontal: {
        opciones: { flexDirection: 'row', gap: ref(`${id}.gap.horizontal`) },
      },
    },
    // size: se pasa a cada DsCheckbox hijo por prop, no afecta el layout del grupo en sí
    size: Object.fromEntries(talla.values.map((s) => [s, {}])),
  }
  return { className: 'dsdd-checkbox-group', slots: PARTES_CHECKBOX_GROUP, base, variants, defaultVariants: { size: talla.default, orientation: ori.default } }
}

export const tipos = (valores) => `export interface DsCheckboxGroupProps extends Omit<HTMLAttributes<HTMLFieldSetElement>, 'children'> {
  /** data.label (leyenda del grupo, obligatoria) */ label: string
  /** data.selectAllLabel (etiqueta de la casilla madre, obligatoria con config.selectAll) */ selectAllLabel?: string
  /** data.helperText */ helperText?: string
  /** data.errorText (obligatorio con state.invalid) */ errorText?: string
  /** bindings.value */ value?: string[]
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string[]
  /** events.onValueChange */ onValueChange?: (value: string[]) => void
  /** config.size */ size?: ${valores('size')}
  /** config.orientation */ orientation?: ${valores('orientation')}
  /** config.labelHidden */ labelHidden?: boolean
  /** config.selectAll */ selectAll?: boolean
  /** config.required */ required?: boolean
  /** state.invalid */ invalid?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** componentId */ 'data-testid'?: string
  /** Solo en web */ children: ReactNode
}
export declare const DsCheckboxGroup: ForwardRefExoticComponent<DsCheckboxGroupProps & RefAttributes<HTMLFieldSetElement>>
`
