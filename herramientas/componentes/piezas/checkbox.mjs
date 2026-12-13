// ============================================================
// piezas/checkbox.mjs — El Checkbox del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddCheckbox' }

// Slots: el contenedor raíz (label de Ark), la caja con el halo, el control visual, el indicador (marca/parcial), la etiqueta,
// el texto de ayuda y el de error. Los estados llegan por data-state, [data-invalid] y [data-disabled] del Checkbox.Root de Ark.
export const PARTES_CHECKBOX = ['root', 'caja', 'control', 'indicador', 'etiqueta', 'ayuda', 'error']

export function receta(c, ref) {
  const id = 'checkbox', talla = contrato(c, 'size')
  // La caja con el estado vive en el Root de Ark (label): usamos el selector anidado para cada estado
  const enRoot = (sel) => `[data-dsdd-checkbox] label${sel} &, [data-dsdd-checkbox]${sel} &`
  const enRootDirecto = (sel) => `[data-dsdd-checkbox] label${sel}`
  const trans = `${ref(`${id}.transition-duration`)} ${ref(`${id}.transition-easing`)}`
  const base = {
    // El Root de Ark es un <label> que actúa como la fila entera (container + label)
    root: {
      display: 'inline-flex', alignItems: 'flex-start', cursor: 'pointer', userSelect: 'none',
      gap: ref(`${id}.text-gap`), fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`),
      lineHeight: ref(`${id}.line-height`),
      '&[data-disabled]': { cursor: 'not-allowed' },
    },
    // La caja: position:relative para el halo (::before)
    caja: {
      position: 'relative', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    },
    // El control visual (el cuadrado con borde)
    control: {
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      borderStyle: 'solid', borderWidth: ref(`${id}.border-width`), borderRadius: ref(`${id}.radius`),
      transitionProperty: 'background-color, border-color', transitionDuration: ref(`${id}.transition-duration`), transitionTimingFunction: ref(`${id}.transition-easing`),
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0s' },
      // Sin marcar: colores del estado unchecked
      borderColor: ref(`${id}.unchecked.border.default`), bg: ref(`${id}.unchecked.bg.default`),
      [enRoot(':hover:not([data-disabled])')]: { borderColor: ref(`${id}.unchecked.border.hover`), bg: ref(`${id}.unchecked.bg.hover`) },
      [enRoot(':active:not([data-disabled])')]: { borderColor: ref(`${id}.unchecked.border.active`), bg: ref(`${id}.unchecked.bg.active`) },
      // Marcado: colores del estado checked
      [enRoot('[data-state=checked]')]: { borderColor: ref(`${id}.checked.border.default`), bg: ref(`${id}.checked.bg.default`), color: ref(`${id}.checked.icon.default`) },
      [enRoot('[data-state=checked]:hover:not([data-disabled])')]: { borderColor: ref(`${id}.checked.border.hover`), bg: ref(`${id}.checked.bg.hover`) },
      [enRoot('[data-state=checked]:active:not([data-disabled])')]: { borderColor: ref(`${id}.checked.border.active`), bg: ref(`${id}.checked.bg.active`) },
      // Indeterminado: como marcado (mismo grupo visual)
      [enRoot('[data-state=indeterminate]')]: { borderColor: ref(`${id}.checked.border.default`), bg: ref(`${id}.checked.bg.default`), color: ref(`${id}.checked.icon.default`) },
      // Inválido sin marcar
      [enRoot('[data-invalid]:not([data-state=checked]):not([data-state=indeterminate])')]: { borderColor: ref(`${id}.unchecked-invalid.border.default`), bg: ref(`${id}.unchecked-invalid.bg.default`) },
      [enRoot('[data-invalid]:not([data-state=checked]):not([data-state=indeterminate]):hover:not([data-disabled])')]: { borderColor: ref(`${id}.unchecked-invalid.border.hover`), bg: ref(`${id}.unchecked-invalid.bg.hover`) },
      // Inválido marcado
      [enRoot('[data-invalid][data-state=checked]')]: { borderColor: ref(`${id}.checked-invalid.border.default`), bg: ref(`${id}.checked-invalid.bg.default`), color: ref(`${id}.checked-invalid.icon.default`) },
      // Deshabilitado (anula invalid)
      [enRoot('[data-disabled]')]: { borderColor: ref(`${id}.unchecked.border.disabled`), bg: ref(`${id}.unchecked.bg.disabled`) },
      [enRoot('[data-disabled][data-state=checked]')]: { borderColor: ref(`${id}.checked.border.disabled`), bg: ref(`${id}.checked.bg.disabled`), color: ref(`${id}.checked.icon.disabled`) },
      [enRoot('[data-disabled][data-state=indeterminate]')]: { borderColor: ref(`${id}.checked.border.disabled`), bg: ref(`${id}.checked.bg.disabled`), color: ref(`${id}.checked.icon.disabled`) },
      // Foco visible: contorno alrededor del control, solo con teclado
      [enRoot(':focus-visible')]: { outlineStyle: 'solid', outlineWidth: ref(`${id}.focus-ring.width`), outlineOffset: ref(`${id}.focus-ring.offset`), outlineColor: ref(`${id}.unchecked.focus-ring`) },
      [enRoot('[data-state=checked]:focus-visible')]: { outlineColor: ref(`${id}.checked.focus-ring`) },
      [enRoot('[data-state=indeterminate]:focus-visible')]: { outlineColor: ref(`${id}.checked.focus-ring`) },
      [enRoot('[data-invalid]:focus-visible')]: { outlineColor: ref(`${id}.unchecked-invalid.focus-ring`) },
      [enRoot('[data-invalid][data-state=checked]:focus-visible')]: { outlineColor: ref(`${id}.checked-invalid.focus-ring`) },
    },
    // El indicador: solo visible cuando hay marca o marca parcial; los dibuja el componente con trazo SVG
    indicador: {
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      '& svg': { width: '100%', height: '100%', overflow: 'visible' },
      '& polyline, & line': { strokeWidth: ref(`${id}.mark-width`) },
    },
    etiqueta: {
      color: ref(`${id}.label.text.default`),
      [enRoot('[data-disabled]')]: { color: ref(`${id}.label.text.disabled`) },
    },
    ayuda: {
      fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.helper-font-size`), fontWeight: ref(`${id}.helper-font-weight`),
      lineHeight: ref(`${id}.line-height`), color: ref(`${id}.helper.text.default`),
      '&[data-disabled]': { color: ref(`${id}.helper.text.disabled`) },
    },
    error: {
      fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.helper-font-size`), fontWeight: ref(`${id}.helper-font-weight`),
      lineHeight: ref(`${id}.line-height`), color: ref(`${id}.error.text.default`),
    },
  }
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, caja = ref(`${p}.box`), halo = ref(`${p}.halo`)
    size[s] = {
      caja: { width: halo, height: halo },
      control: { width: caja, height: caja },
      etiqueta: { fontSize: ref(`${p}.font-size`) },
      // Halo: pseudoelemento centrado en la caja, del diámetro del token .halo
      root: {
        [`& [data-dsdd-checkbox-caja]::before`]: {
          content: '""', position: 'absolute', inset: 0, borderRadius: '9999px',
          bg: ref(`${id}.halo.bg.hover`), opacity: 0,
          [`[data-dsdd-checkbox] label:hover:not([data-disabled]) &`]: { opacity: 1 },
          [`[data-dsdd-checkbox] label:active:not([data-disabled]) &`]: { bg: ref(`${id}.halo.bg.active`), opacity: 1 },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        },
      },
    }
  }
  return { className: 'dsdd-checkbox', slots: PARTES_CHECKBOX, base, variants: { size }, defaultVariants: { size: talla.default } }
}

export const tipos = (valores) => `export interface DsCheckboxProps extends Omit<HTMLAttributes<HTMLLabelElement>, 'children'> {
  /** data.label (texto de la opción, obligatorio) */ label: string
  /** data.value (identificador dentro de un CheckboxGroup) */ value?: string
  /** data.helperText */ helperText?: string
  /** data.errorText (obligatorio con state.invalid) */ errorText?: string
  /** bindings.checked */ checked?: boolean | 'indeterminate'
  /** Solo en web: valor inicial sin controlarlo */ defaultChecked?: boolean
  /** events.onCheckedChange */ onCheckedChange?: (checked: boolean) => void
  /** config.size */ size?: ${valores('size')}
  /** config.labelHidden */ labelHidden?: boolean
  /** config.required */ required?: boolean
  /** state.indeterminate */ indeterminate?: boolean
  /** state.invalid */ invalid?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** Solo en web */ name?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsCheckbox: ForwardRefExoticComponent<DsCheckboxProps & RefAttributes<HTMLLabelElement>>
`
