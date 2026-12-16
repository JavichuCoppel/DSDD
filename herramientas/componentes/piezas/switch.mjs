// ============================================================
// piezas/switch.mjs — El Switch del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T2)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSwitch' }

// Los slots del Switch: root es Switch.Root (<label>); textos agrupa label+helper; carril es Switch.Control; pulgar es Switch.Thumb.
export const PARTES_SWITCH = ['root', 'textos', 'label', 'helper', 'carril', 'pulgar']

export function receta(c, ref) {
  const id = 'switch'
  const talla = contrato(c, 'size')
  // Atajo para tokens del switch
  const r = (p) => ref(`${id}.${p}`)
  // Selector de ancestro: [data-dsdd-switch]{attr} &
  const enc = (attr) => `[data-dsdd-switch]${attr} &`
  // Guard de no-disabled para hover y active
  const noOff = ':not([data-disabled])'

  const base = {
    root: {
      display: 'inline-flex',
      alignItems: 'flex-start',
      cursor: 'pointer',
      boxSizing: 'border-box',
      [enc('[data-disabled]')]: { cursor: 'not-allowed' },
    },
    textos: {
      display: 'flex',
      flexDirection: 'column',
      gap: r('text-gap'),
    },
    label: {
      fontWeight: r('font-weight'),
      lineHeight: r('line-height'),
      color: r('label.text.default'),
      [enc('[data-disabled]')]: { color: r('label.text.disabled') },
    },
    helper: {
      lineHeight: r('line-height'),
      fontSize: r('helper-font-size'),
      fontWeight: r('helper-font-weight'),
      color: r('helper.text.default'),
      [enc('[data-disabled]')]: { color: r('helper.text.disabled') },
    },
    carril: {
      position: 'relative',
      flexShrink: 0,
      overflow: 'hidden',
      borderStyle: 'solid',
      borderWidth: r('border-width'),
      borderRadius: r('radius'),
      boxSizing: 'border-box',
      transitionProperty: 'background-color, border-color',
      transitionDuration: r('transition-duration'),
      transitionTimingFunction: r('transition-easing'),
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
      // Unchecked por defecto
      bg: r('unchecked.bg.default'),
      borderColor: r('unchecked.border.default'),
      // Hover no-disabled (unchecked)
      [enc(`${noOff}[data-hover]`)]: { bg: r('unchecked.bg.hover'), borderColor: r('unchecked.border.hover') },
      // Active no-disabled (unchecked)
      [enc(`${noOff}:active`)]: { bg: r('unchecked.bg.active'), borderColor: r('unchecked.border.active') },
      // Checked
      [enc('[data-state=checked]')]: { bg: r('checked.bg.default'), borderColor: r('checked.border.default') },
      // Hover no-disabled (checked)
      [enc(`[data-state=checked]${noOff}[data-hover]`)]: { bg: r('checked.bg.hover'), borderColor: r('checked.border.hover') },
      // Active no-disabled (checked)
      [enc(`[data-state=checked]${noOff}:active`)]: { bg: r('checked.bg.active'), borderColor: r('checked.border.active') },
      // Disabled unchecked — después de los hover para que gane por cascada (misma especificidad: 2 atributos)
      [enc('[data-disabled]')]: { bg: r('unchecked.bg.disabled'), borderColor: r('unchecked.border.disabled') },
      // Disabled checked
      [enc('[data-state=checked][data-disabled]')]: { bg: r('checked.bg.disabled'), borderColor: r('checked.border.disabled') },
      // Foco visible: contorno alrededor del carril
      [enc('[data-focus-visible]')]: {
        outlineStyle: 'solid',
        outlineWidth: r('focus-ring.width'),
        outlineOffset: r('focus-ring.offset'),
        outlineColor: r('unchecked.focus-ring'),
      },
      [enc('[data-state=checked][data-focus-visible]')]: { outlineColor: r('checked.focus-ring') },
    },
    pulgar: {
      position: 'absolute',
      top: '50%',
      // La incrustación se mide desde el borde exterior; con position:absolute el origen es el borde interior
      left: `calc(${r('thumb-inset')} - ${r('border-width')})`,
      borderRadius: r('radius'),
      // Posición de reposo (unchecked): translateX(0) + centrado vertical
      transform: 'translateX(0) translateY(-50%)',
      transitionProperty: 'transform',
      transitionDuration: r('transition-duration'),
      transitionTimingFunction: r('transition-easing'),
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
      // Colores del pulgar — unchecked por defecto
      bg: r('unchecked.thumb.default'),
      [enc(`${noOff}[data-hover]`)]: { bg: r('unchecked.thumb.hover') },
      [enc(`${noOff}:active`)]: { bg: r('unchecked.thumb.active') },
      [enc('[data-disabled]')]: { bg: r('unchecked.thumb.disabled') },
      // Checked (la posición horizontal se sobreescribe en el variant de tamaño)
      [enc('[data-state=checked]')]: { bg: r('checked.thumb.default') },
      [enc(`[data-state=checked]${noOff}[data-hover]`)]: { bg: r('checked.thumb.hover') },
      [enc(`[data-state=checked]${noOff}:active`)]: { bg: r('checked.thumb.active') },
      [enc('[data-state=checked][data-disabled]')]: { bg: r('checked.thumb.disabled') },
    },
  }

  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`
    const tw = ref(`${p}.width`), tt = ref(`${p}.thumb`), ti = r('thumb-inset')
    // translateX (checked) = ancho_carril − diámetro_pulgar − 2 × incrustación (desde borde exterior)
    const translateChecked = `translateX(calc(${tw} - ${tt} - 2 * ${ti})) translateY(-50%)`
    size[s] = {
      root: { gap: ref(`${p}.gap`) },
      // La primera línea de la etiqueta, a la altura del carril
      textos: { paddingTop: ref(`${p}.content-offset`) },
      label: { fontSize: ref(`${p}.font-size`) },
      // El carril sm mide menos que el área mínima de web (24 px, switch.web.md): se centra en ella, como en el máster de Figma
      carril: { width: tw, height: ref(`${p}.height`), marginBlock: `max(0px, calc((24px - ${ref(`${p}.height`)}) / 2))` },
      pulgar: {
        width: tt,
        height: tt,
        [enc('[data-state=checked]')]: { transform: translateChecked },
      },
    }
  }

  return {
    className: 'dsdd-switch',
    slots: PARTES_SWITCH,
    base,
    variants: {
      size,
      // labelHidden: solo la etiqueta queda SR-only; el texto de ayuda sigue visible
      labelHidden: {
        true: {
          label: {
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: 0,
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            borderWidth: 0,
          },
        },
      },
    },
    defaultVariants: { size: talla.default, labelHidden: false },
  }
}

export const tipos = (valores) => `export interface DsSwitchProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: ReactNode
  /** bindings.checked */ checked?: boolean
  /** Solo en web: valor inicial sin controlar */ defaultChecked?: boolean
  /** config.size */ size?: ${valores('size')}
  /** config.labelHidden */ labelHidden?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label: sobrescribe el nombre accesible sin cambiar la etiqueta visible */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** events.onCheckedChange */ onCheckedChange?: (checked: boolean) => void
  /** Solo en web */ name?: string
  /** Solo en web */ value?: string
  /** componentId, en el input oculto */ 'data-testid'?: string
}
export declare const DsSwitch: ForwardRefExoticComponent<DsSwitchProps & RefAttributes<HTMLElement>>
`
