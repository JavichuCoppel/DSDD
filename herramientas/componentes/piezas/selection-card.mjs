// ============================================================
// piezas/selection-card.mjs — El SelectionCard del DSDD: su receta de Chakra y sus tipos.
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra),
// `receta(c, ref)` (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// La parte `selection-card-option` (partOf: selection-card) no tiene pieza propia; su CSS vive aquí como slots adicionales,
// y sus tipos se declaran en DsSelectionCardOptionProps.
// ============================================================

import fs from 'node:fs'
import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddSelectionCard' }

export function receta(c, ref) {
  const id = 'selection-card', idO = 'selection-card-option'

  const size = leerCampo(c, 'size')
  const orientation = leerCampo(c, 'orientation')
  const layout = leerCampo(c, 'layout')

  // Contrato del hijo para leer sus valores de size
  const contratoOpt = JSON.parse(fs.readFileSync(
    new URL('../../../fuente/componentes/selection-card-option/selection-card-option.contrato.json', import.meta.url), 'utf8'))
  const sizeOpt = contratoOpt.config.find((x) => x.name === 'size')

  const trans = {
    transitionProperty: 'background-color, border-color, box-shadow',
    transitionDuration: ref(`${idO}.transition-duration`),
    transitionTimingFunction: ref(`${idO}.transition-easing`),
  }

  // ── Base ─────────────────────────────────────────────────────────────────
  const base = {
    root: {
      display: 'flex',
      flexDirection: 'column',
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
      position: 'relative',
      display: 'flex',
      cursor: 'pointer',
      userSelect: 'none',
      borderRadius: ref(`${idO}.radius`),
      borderStyle: 'solid',
      borderWidth: ref(`${idO}.border-width`),
      backgroundColor: ref(`${idO}.unselected.bg.default`),
      borderColor: ref(`${idO}.unselected.border.default`),
      color: ref(`${idO}.unselected.text.default`),
      ...trans,
      // Hover
      '&[data-hover]:not([data-disabled]):not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected.bg.hover`),
        borderColor: ref(`${idO}.unselected.border.hover`),
        color: ref(`${idO}.unselected.text.hover`),
      },
      // Active
      '&[data-active]:not([data-disabled]):not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected.bg.active`),
        borderColor: ref(`${idO}.unselected.border.active`),
        color: ref(`${idO}.unselected.text.active`),
      },
      // Selected
      '&[data-state=checked]': {
        backgroundColor: ref(`${idO}.selected.bg.default`),
        borderColor: ref(`${idO}.selected.border.default`),
        // Borde más grueso hacia dentro con box-shadow para no mover el contenido
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.default`)}`,
        color: ref(`${idO}.selected.text.default`),
      },
      '&[data-state=checked][data-hover]:not([data-disabled])': {
        backgroundColor: ref(`${idO}.selected.bg.hover`),
        borderColor: ref(`${idO}.selected.border.hover`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.hover`)}`,
        color: ref(`${idO}.selected.text.hover`),
      },
      '&[data-state=checked][data-active]:not([data-disabled])': {
        backgroundColor: ref(`${idO}.selected.bg.active`),
        borderColor: ref(`${idO}.selected.border.active`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.active`)}`,
        color: ref(`${idO}.selected.text.active`),
      },
      // Invalid (unselected)
      '&[data-invalid]:not([data-disabled]):not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.default`),
        borderColor: ref(`${idO}.unselected-invalid.border.default`),
        color: ref(`${idO}.unselected-invalid.text.default`),
      },
      '&[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.hover`),
        borderColor: ref(`${idO}.unselected-invalid.border.hover`),
        color: ref(`${idO}.unselected-invalid.text.hover`),
      },
      '&[data-invalid][data-active]:not([data-disabled]):not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.active`),
        borderColor: ref(`${idO}.unselected-invalid.border.active`),
        color: ref(`${idO}.unselected-invalid.text.active`),
      },
      // Invalid (selected)
      '&[data-state=checked][data-invalid]:not([data-disabled])': {
        backgroundColor: ref(`${idO}.selected-invalid.bg.default`),
        borderColor: ref(`${idO}.selected-invalid.border.default`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected-invalid.border.default`)}`,
        color: ref(`${idO}.selected-invalid.text.default`),
      },
      '&[data-state=checked][data-invalid][data-hover]:not([data-disabled])': {
        backgroundColor: ref(`${idO}.selected-invalid.bg.hover`),
        borderColor: ref(`${idO}.selected-invalid.border.hover`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected-invalid.border.hover`)}`,
        color: ref(`${idO}.selected-invalid.text.hover`),
      },
      '&[data-state=checked][data-invalid][data-active]:not([data-disabled])': {
        backgroundColor: ref(`${idO}.selected-invalid.bg.active`),
        borderColor: ref(`${idO}.selected-invalid.border.active`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected-invalid.border.active`)}`,
        color: ref(`${idO}.selected-invalid.text.active`),
      },
      // Disabled
      '&[data-disabled]:not([data-state=checked])': {
        backgroundColor: ref(`${idO}.unselected.bg.disabled`),
        borderColor: ref(`${idO}.unselected.border.disabled`),
        color: ref(`${idO}.unselected.text.disabled`),
        cursor: 'not-allowed',
      },
      '&[data-state=checked][data-disabled]': {
        backgroundColor: ref(`${idO}.selected.bg.disabled`),
        borderColor: ref(`${idO}.selected.border.disabled`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.disabled`)}`,
        color: ref(`${idO}.selected.text.disabled`),
        cursor: 'not-allowed',
      },
      // Focus ring (solo con teclado)
      '&:has(input:focus-visible):not([data-disabled]):not([data-state=checked])': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idO}.focus-ring-width`),
        outlineOffset: ref(`${idO}.focus-ring-offset`),
        outlineColor: ref(`${idO}.unselected.focus-ring`),
      },
      '&[data-state=checked]:has(input:focus-visible):not([data-disabled])': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idO}.focus-ring-width`),
        outlineOffset: ref(`${idO}.focus-ring-offset`),
        outlineColor: ref(`${idO}.selected.focus-ring`),
      },
    },
    content: {
      display: 'flex',
      flex: 1,
    },
    icon: {
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      color: 'currentColor',
    },
    texts: {
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      gap: ref(`${idO}.text-gap`),
    },
    title: {
      fontFamily: ref(`${idO}.font-family`),
      fontWeight: ref(`${idO}.font-weight`),
      lineHeight: ref(`${idO}.line-height`),
    },
    description: {
      fontWeight: ref(`${idO}.description-font-weight`),
      lineHeight: ref(`${idO}.line-height`),
      color: ref(`${idO}.description.text.default`),
      '[data-disabled] &': { color: ref(`${idO}.description.text.disabled`) },
    },
    indicator: {
      position: 'absolute',
      flexShrink: 0,
      borderRadius: '50%',
      borderStyle: 'solid',
      borderWidth: ref(`${idO}.indicator-border-width`),
      borderColor: ref(`${idO}.unselected.indicator.default`),
      backgroundColor: ref(`${idO}.indicator-bg.default`),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      '[data-hover]:not([data-disabled]):not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected.indicator.hover`),
      },
      '[data-active]:not([data-disabled]):not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected.indicator.active`),
      },
      '[data-state=checked] &': {
        borderColor: ref(`${idO}.selected.indicator.default`),
      },
      '[data-state=checked][data-hover]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.selected.indicator.hover`),
      },
      '[data-state=checked][data-active]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.selected.indicator.active`),
      },
      '[data-invalid]:not([data-disabled]):not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected-invalid.indicator.default`),
      },
      '[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected-invalid.indicator.hover`),
      },
      '[data-invalid][data-active]:not([data-disabled]):not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected-invalid.indicator.active`),
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.selected-invalid.indicator.default`),
      },
      '[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.selected-invalid.indicator.hover`),
      },
      '[data-state=checked][data-invalid][data-active]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.selected-invalid.indicator.active`),
      },
      '[data-disabled]:not([data-state=checked]) &': {
        borderColor: ref(`${idO}.unselected.indicator.disabled`),
        backgroundColor: ref(`${idO}.indicator-bg.disabled`),
      },
      '[data-state=checked][data-disabled] &': {
        borderColor: ref(`${idO}.selected.indicator.disabled`),
      },
    },
    dot: {
      borderRadius: '50%',
      flexShrink: 0,
      transitionProperty: 'transform',
      transitionDuration: ref(`${idO}.transition-duration`),
      transitionTimingFunction: ref(`${idO}.transition-easing`),
      transform: 'scale(0)',
      '@media (prefers-reduced-motion: reduce)': { transitionDuration: '0ms' },
      '[data-state=checked] &': {
        transform: 'scale(1)',
        backgroundColor: ref(`${idO}.selected.dot.default`),
      },
      '[data-state=checked][data-hover]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.dot.hover`),
      },
      '[data-state=checked][data-active]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.dot.active`),
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected-invalid.dot.default`),
      },
      '[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected-invalid.dot.hover`),
      },
      '[data-state=checked][data-invalid][data-active]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected-invalid.dot.active`),
      },
      '[data-state=checked][data-disabled] &': {
        backgroundColor: ref(`${idO}.selected.dot.disabled`),
      },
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
      // En horizontal, cada tarjeta ocupa el mismo ancho (flex: 1 1 0)
      item: o === 'horizontal' ? { flex: '1 1 0', minWidth: 0 } : { width: '100%' },
    }
  }

  // ── Variante layout (inline / stacked) ────────────────────────────────────
  const layoutVar = {}
  for (const l of layout.values) {
    layoutVar[l] = {
      content: {
        flexDirection: l === 'inline' ? 'row' : 'column',
        alignItems: l === 'inline' ? 'flex-start' : 'center',
        textAlign: l === 'inline' ? 'left' : 'center',
      },
    }
  }

  // ── Variante size (relleno, icono, indicador, tipografía) ─────────────────
  const sizeVar = {}
  for (const s of sizeOpt.values) {
    sizeVar[s] = {
      item: {
        padding: `${ref(`${idO}.size.${s}.padding-vertical`)} ${ref(`${idO}.size.${s}.padding-horizontal`)}`,
        gap: ref(`${idO}.size.${s}.gap`),
      },
      icon: {
        width: ref(`${idO}.size.${s}.icon-size`),
        height: ref(`${idO}.size.${s}.icon-size`),
        '& svg': { width: '100%', height: '100%' },
      },
      title: { fontSize: ref(`${idO}.size.${s}.font-size`) },
      description: { fontSize: ref(`${idO}.size.${s}.description-font-size`) },
      indicator: {
        width: ref(`${idO}.size.${s}.indicator`),
        height: ref(`${idO}.size.${s}.indicator`),
        top: ref(`${idO}.size.${s}.padding-vertical`),
        right: ref(`${idO}.size.${s}.padding-horizontal`),
      },
      dot: {
        width: ref(`${idO}.size.${s}.dot`),
        height: ref(`${idO}.size.${s}.dot`),
      },
    }
  }

  return {
    className: 'dsdd-selection-card',
    slots: ['root', 'legend', 'options', 'item', 'content', 'icon', 'texts', 'title', 'description', 'indicator', 'dot', 'helper', 'error'],
    base,
    variants: { orientation: orientationVar, layout: layoutVar, size: sizeVar },
    defaultVariants: { orientation: orientation.default, layout: layout.default, size: size.default },
  }
}

export function tipos(valores) {
  return `export interface DsSelectionCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo, encima de las tarjetas */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.size */ size?: ${valores('size')}
  /** config.orientation */ orientation?: ${valores('orientation')}
  /** config.layout */ layout?: ${valores('layout')}
  /** config.labelHidden: oculta la leyenda visualmente (sigue siendo el nombre accesible del grupo) */ labelHidden?: boolean
  /** config.required: exige que se elija una tarjeta antes de enviar */ required?: boolean
  /** state.invalid: fuerza el estado de error desde fuera */ invalid?: boolean
  /** state.disabled: desactiva todo el grupo */ disabled?: boolean
  /** bindings.value: valor seleccionado (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el value de la tarjeta elegida */ onValueChange?: (valor: string) => void
  /** accessibility.label: nombre accesible alternativo (si se omite, usa data.label) */ 'aria-label'?: string
  /** accessibility.hint: pista adicional enlazada con aria-describedby */ hint?: string
  /** Solo en web: nombre del grupo en el formulario nativo */ name?: string
  /** Solo en web: las tarjetas del grupo, como DsSelectionCard.Option */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsSelectionCardOptionProps {
  /** data.value: el valor que aporta al grupo al elegirse */ value: string
  /** data.label: título de la tarjeta */ label: string
  /** data.icon: icono de la librería del DS que ilustra la opción (como nodo de React) */ icon?: ReactNode
  /** data.description: lo que distingue esta opción de las demás */ description?: string
  /** state.disabled: desactiva solo esta tarjeta */ disabled?: boolean
  /** accessibility.label: nombre accesible alternativo para esta tarjeta */ 'aria-label'?: string
  /** accessibility.hint: pista para el lector de pantalla que no está en la pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSelectionCard: ForwardRefExoticComponent<DsSelectionCardProps & RefAttributes<HTMLElement>> & {
  /** Una tarjeta del grupo. Solo como hijo directo de DsSelectionCard. */
  Option: ForwardRefExoticComponent<DsSelectionCardOptionProps & RefAttributes<HTMLElement>>
}`
}
