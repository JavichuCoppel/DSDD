// ============================================================
// piezas/radio-group.mjs — El RadioGroup del DSDD: su receta de Chakra y sus tipos.
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra),
// `receta(c, ref)` (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// La parte `radio` (partOf: radio-group) no tiene pieza propia; su CSS vive aquí como slots adicionales,
// y sus tipos se declaran en DsRadioGroupRadioProps.
// ============================================================

import fs from 'node:fs'
import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddRadioGroup' }

export function receta(c, ref) {
  const id = 'radio-group', idR = 'radio'

  // Variantes del grupo
  const orientation = leerCampo(c, 'orientation')
  const size = leerCampo(c, 'size')

  // El contrato de radio (hijo) se lee para confirmar valores de size (evita divergencia futura)
  const contratoRadio = JSON.parse(fs.readFileSync(
    new URL('../../../fuente/componentes/radio/radio.contrato.json', import.meta.url), 'utf8'))
  const sizeRadio = contratoRadio.config.find((x) => x.name === 'size')

  const trans = {
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: ref(`${idR}.transition-duration`),
    transitionTimingFunction: ref(`${idR}.transition-easing`),
  }

  // ── Base ─────────────────────────────────────────────────────────────────
  const base = {
    root: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      fontFamily: ref(`${id}.font-family`),
      lineHeight: ref(`${id}.line-height`),
    },
    legend: {
      display: 'block',
      fontSize: ref(`${id}.legend-font-size`),
      fontWeight: ref(`${id}.legend-font-weight`),
      color: ref(`${id}.legend.text.default`),
      marginBottom: ref(`${id}.legend-gap`),
      '[data-disabled] &': { color: ref(`${id}.legend.text.disabled`) },
    },
    options: {
      display: 'flex',
      flexWrap: 'wrap',
    },
    item: {
      display: 'flex',
      alignItems: 'flex-start',
      cursor: 'pointer',
      userSelect: 'none',
      '&[data-disabled]': { cursor: 'not-allowed' },
    },
    control: {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      borderRadius: ref(`${idR}.radius`),
      borderStyle: 'solid',
      borderWidth: ref(`${idR}.border-width`),
      bg: ref(`${idR}.unchecked.bg.default`),
      borderColor: ref(`${idR}.unchecked.border.default`),
      ...trans,
      // Unchecked states
      '&[data-hover]:not([data-disabled]):not([data-state=checked])': {
        bg: ref(`${idR}.unchecked.bg.hover`),
        borderColor: ref(`${idR}.unchecked.border.hover`),
      },
      '&[data-active]:not([data-disabled]):not([data-state=checked])': {
        bg: ref(`${idR}.unchecked.bg.active`),
        borderColor: ref(`${idR}.unchecked.border.active`),
      },
      // Checked states
      '&[data-state=checked]': {
        bg: ref(`${idR}.checked.bg.default`),
        borderColor: ref(`${idR}.checked.border.default`),
      },
      '&[data-state=checked][data-hover]:not([data-disabled])': {
        bg: ref(`${idR}.checked.bg.hover`),
        borderColor: ref(`${idR}.checked.border.hover`),
      },
      '&[data-state=checked][data-active]:not([data-disabled])': {
        bg: ref(`${idR}.checked.bg.active`),
        borderColor: ref(`${idR}.checked.border.active`),
      },
      // Invalid (sobresale sobre checked; disabled suprime ambos)
      '&[data-invalid]:not([data-disabled]):not([data-state=checked])': {
        bg: ref(`${idR}.unchecked-invalid.bg.default`),
        borderColor: ref(`${idR}.unchecked-invalid.border.default`),
      },
      '&[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked])': {
        bg: ref(`${idR}.unchecked-invalid.bg.hover`),
        borderColor: ref(`${idR}.unchecked-invalid.border.hover`),
      },
      '&[data-invalid][data-active]:not([data-disabled]):not([data-state=checked])': {
        bg: ref(`${idR}.unchecked-invalid.bg.active`),
        borderColor: ref(`${idR}.unchecked-invalid.border.active`),
      },
      '&[data-state=checked][data-invalid]:not([data-disabled])': {
        bg: ref(`${idR}.checked-invalid.bg.default`),
        borderColor: ref(`${idR}.checked-invalid.border.default`),
      },
      '&[data-state=checked][data-invalid][data-hover]:not([data-disabled])': {
        bg: ref(`${idR}.checked-invalid.bg.hover`),
        borderColor: ref(`${idR}.checked-invalid.border.hover`),
      },
      '&[data-state=checked][data-invalid][data-active]:not([data-disabled])': {
        bg: ref(`${idR}.checked-invalid.bg.active`),
        borderColor: ref(`${idR}.checked-invalid.border.active`),
      },
      // Disabled (última en cascada, suprime todo lo anterior)
      '&[data-disabled]:not([data-state=checked])': {
        bg: ref(`${idR}.unchecked.bg.disabled`),
        borderColor: ref(`${idR}.unchecked.border.disabled`),
        cursor: 'not-allowed',
      },
      '&[data-state=checked][data-disabled]': {
        bg: ref(`${idR}.checked.bg.disabled`),
        borderColor: ref(`${idR}.checked.border.disabled`),
        cursor: 'not-allowed',
      },
      // Focus ring (solo visible con teclado)
      '&[data-focus-visible]:not([data-disabled]):not([data-state=checked])': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idR}.focus-ring.width`),
        outlineOffset: ref(`${idR}.focus-ring.offset`),
        outlineColor: ref(`${idR}.unchecked.focus-ring`),
      },
      '&[data-state=checked][data-focus-visible]:not([data-disabled])': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idR}.focus-ring.width`),
        outlineOffset: ref(`${idR}.focus-ring.offset`),
        outlineColor: ref(`${idR}.checked.focus-ring`),
      },
    },
    dot: {
      borderRadius: '50%',
      flexShrink: 0,
      transitionProperty: 'transform',
      transitionDuration: ref(`${idR}.transition-duration`),
      transitionTimingFunction: ref(`${idR}.transition-easing`),
      transform: 'scale(0)',
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
      '[data-state=checked] &': {
        transform: 'scale(1)',
        bg: ref(`${idR}.checked.dot.default`),
      },
      '[data-state=checked][data-hover]:not([data-disabled]) &': {
        bg: ref(`${idR}.checked.dot.hover`),
      },
      '[data-state=checked][data-active]:not([data-disabled]) &': {
        bg: ref(`${idR}.checked.dot.active`),
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        bg: ref(`${idR}.checked-invalid.dot.default`),
      },
      '[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &': {
        bg: ref(`${idR}.checked-invalid.dot.hover`),
      },
      '[data-state=checked][data-disabled] &': {
        bg: ref(`${idR}.checked.dot.disabled`),
      },
    },
    text: {
      display: 'flex',
      flexDirection: 'column',
      gap: ref(`${idR}.text-gap`),
    },
    label: {
      fontWeight: ref(`${idR}.font-weight`),
      lineHeight: ref(`${idR}.line-height`),
      color: ref(`${idR}.label.text.default`),
      '[data-disabled] &': { color: ref(`${idR}.label.text.disabled`) },
    },
    itemHelper: {
      lineHeight: ref(`${idR}.line-height`),
      color: ref(`${idR}.helper.text.default`),
      '[data-disabled] &': { color: ref(`${idR}.helper.text.disabled`) },
    },
    helper: {
      marginTop: ref(`${id}.text-gap`),
      fontSize: ref(`${id}.helper-font-size`),
      fontWeight: ref(`${id}.helper-font-weight`),
      lineHeight: ref(`${id}.line-height`),
      color: ref(`${id}.helper.text.default`),
      '[data-disabled] &': { color: ref(`${id}.helper.text.disabled`) },
    },
    error: {
      marginTop: ref(`${id}.text-gap`),
      fontSize: ref(`${id}.helper-font-size`),
      fontWeight: ref(`${id}.helper-font-weight`),
      lineHeight: ref(`${id}.line-height`),
      color: ref(`${id}.error.text.default`),
    },
  }

  // ── Variante orientation ──────────────────────────────────────────────────
  const orientationVar = {}
  for (const o of orientation.values) {
    orientationVar[o] = {
      options: {
        flexDirection: o === 'vertical' ? 'column' : 'row',
        gap: ref(`${id}.gap.${o}`),
      },
    }
  }

  // ── Variante size (control, punto, etiqueta, separación, halo) ────────────
  // El halo se implementa con box-shadow: spread = (halo - box) / 2
  const sizeVar = {}
  for (const s of sizeRadio.values) {
    const haloSpread = `calc((${ref(`${idR}.size.${s}.halo`)} - ${ref(`${idR}.size.${s}.box`)}) / 2)`
    sizeVar[s] = {
      item: { gap: ref(`${idR}.size.${s}.gap`) },
      control: {
        width: ref(`${idR}.size.${s}.box`),
        height: ref(`${idR}.size.${s}.box`),
        '&[data-hover]:not([data-disabled])': {
          boxShadow: `0 0 0 ${haloSpread} ${ref(`${idR}.halo.bg.hover`)}`,
        },
        '&[data-active]:not([data-disabled])': {
          boxShadow: `0 0 0 ${haloSpread} ${ref(`${idR}.halo.bg.active`)}`,
        },
      },
      dot: {
        width: ref(`${idR}.size.${s}.dot`),
        height: ref(`${idR}.size.${s}.dot`),
      },
      label: { fontSize: ref(`${idR}.size.${s}.font-size`) },
      itemHelper: { fontSize: ref(`${idR}.helper-font-size`) },
    }
  }

  return {
    className: 'dsdd-radio-group',
    slots: ['root', 'legend', 'options', 'item', 'control', 'dot', 'text', 'label', 'itemHelper', 'helper', 'error'],
    base,
    variants: { orientation: orientationVar, size: sizeVar },
    defaultVariants: { orientation: orientation.default, size: size.default },
  }
}

export function tipos(valores) {
  return `export interface DsRadioGroupProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo, encima de las opciones */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.size */ size?: ${valores('size')}
  /** config.orientation */ orientation?: ${valores('orientation')}
  /** config.labelHidden: oculta la leyenda visualmente (sigue siendo el nombre accesible) */ labelHidden?: boolean
  /** config.required: exige que se elija una opción antes de enviar */ required?: boolean
  /** state.invalid: fuerza el estado de error desde fuera */ invalid?: boolean
  /** state.disabled: desactiva todo el grupo */ disabled?: boolean
  /** bindings.value: valor seleccionado (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el value del radio elegido */ onValueChange?: (valor: string) => void
  /** accessibility.label: nombre accesible alternativo (si se omite, usa data.label) */ 'aria-label'?: string
  /** accessibility.hint: pista adicional enlazada con aria-describedby */ hint?: string
  /** Solo en web: nombre del grupo en el formulario nativo */ name?: string
  /** Solo en web: los radios del grupo, como DsRadioGroup.Radio */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsRadioGroupRadioProps {
  /** data.value: el valor que aporta al grupo al seleccionarse */ value: string
  /** data.label: texto de la opción */ label: string
  /** data.helperText: aclaración extra bajo la etiqueta de la opción */ helperText?: string
  /** state.invalid: marca este radio como inválido (independiente del grupo) */ invalid?: boolean
  /** state.disabled: desactiva solo esta opción */ disabled?: boolean
  /** accessibility.label: nombre accesible alternativo para este radio */ 'aria-label'?: string
  /** accessibility.hint: pista para el lector de pantalla que no está en la pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsRadioGroup: ForwardRefExoticComponent<DsRadioGroupProps & RefAttributes<HTMLElement>> & {
  /** Una opción del grupo. Solo como hijo directo de DsRadioGroup. */
  Radio: ForwardRefExoticComponent<DsRadioGroupRadioProps & RefAttributes<HTMLElement>>
}`
}
