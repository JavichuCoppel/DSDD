// ============================================================
// piezas/variant-selector.mjs — El VariantSelector del DSDD: su receta de Chakra y sus tipos.
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra),
// `receta(c, ref)` (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// La parte `variant-selector-option` (partOf: variant-selector) no tiene pieza propia; su CSS vive aquí como slots adicionales,
// y sus tipos se declaran en DsVariantSelectorOptionProps.
// ============================================================

import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddVariantSelector' }

export function receta(c, ref) {
  const id = 'variant-selector', idO = 'variant-selector-option'

  const type = leerCampo(c, 'type')

  // ── Base ─────────────────────────────────────────────────────────────────
  const base = {
    root: {
      display: 'flex',
      flexDirection: 'column',
      fontFamily: ref(`${id}.font-family`),
      lineHeight: ref(`${id}.line-height`),
    },
    legendRow: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'baseline',
      marginBottom: ref(`${id}.legend-gap`),
    },
    legend: {
      display: 'block',
      fontSize: ref(`${id}.legend-font-size`),
      fontWeight: ref(`${id}.legend-font-weight`),
      color: ref(`${id}.legend.text.default`),
      '[data-disabled] &': { color: ref(`${id}.legend.text.disabled`) },
    },
    value: {
      fontSize: ref(`${id}.legend-font-size`),
      fontWeight: ref(`${id}.value-font-weight`),
      color: ref(`${id}.value.text.default`),
      marginLeft: ref(`${id}.value-gap`),
      '[data-disabled] &': { color: ref(`${id}.value.text.disabled`) },
    },
    options: {
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    item: {
      position: 'relative',
      display: 'flex',
      cursor: 'pointer',
      userSelect: 'none',
      alignItems: 'center',
      justifyContent: 'center',
      '&[data-disabled]': { cursor: 'not-allowed' },
    },
    itemLabel: {
      fontFamily: ref(`${idO}.font-family`),
      fontSize: ref(`${idO}.font-size`),
      fontWeight: ref(`${idO}.font-weight`),
      lineHeight: ref(`${idO}.line-height`),
    },
    // Muestra de color: solo con config.type=swatch
    swatch: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: ref(`${idO}.swatch-target`),
      height: ref(`${idO}.swatch-target`),
    },
    swatchCircle: {
      borderRadius: '50%',
      width: ref(`${idO}.swatch-size`),
      height: ref(`${idO}.swatch-size`),
      border: `${ref(`${idO}.swatch-border-width`)} solid ${ref(`${idO}.swatch.border`)}`,
      backgroundColor: ref(`${idO}.swatch.placeholder`),
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden',
      // Anillo de selección (box-shadow doble: offset de superficie + anillo)
      '[data-state=checked] &': {
        boxShadow: `0 0 0 ${ref(`${idO}.swatch-ring-offset`)} ${ref(`${idO}.swatch-unselected.ring.default`)}, 0 0 0 calc(${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}) ${ref(`${idO}.swatch-selected.ring.default`)}`,
      },
      '[data-state=checked][data-hover]:not([data-disabled]) &': {
        boxShadow: `0 0 0 ${ref(`${idO}.swatch-ring-offset`)} ${ref(`${idO}.swatch-unselected.ring.hover`)}, 0 0 0 calc(${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}) ${ref(`${idO}.swatch-selected.ring.hover`)}`,
      },
      '[data-invalid]:not([data-disabled]):not([data-state=checked]) &': {
        boxShadow: `0 0 0 ${ref(`${idO}.swatch-ring-offset`)} ${ref(`${idO}.swatch-unselected.ring.default`)}, 0 0 0 calc(${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}) ${ref(`${idO}.swatch-unselected-invalid.ring.default`)}`,
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        boxShadow: `0 0 0 ${ref(`${idO}.swatch-ring-offset`)} ${ref(`${idO}.swatch-unselected.ring.default`)}, 0 0 0 calc(${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}) ${ref(`${idO}.swatch-unselected-invalid.ring.default`)}`,
      },
    },
    // Texto: caja para las opciones de tipo text
    textBox: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: ref(`${idO}.min-width`),
      minHeight: ref(`${idO}.min-height`),
      paddingInline: ref(`${idO}.padding-horizontal`),
      paddingBlock: ref(`${idO}.padding-vertical`),
      borderRadius: ref(`${idO}.radius`),
      borderStyle: 'solid',
      borderWidth: ref(`${idO}.border-width`),
      backgroundColor: ref(`${idO}.unselected.bg.default`),
      borderColor: ref(`${idO}.unselected.border.default`),
      color: ref(`${idO}.unselected.text.default`),
      transitionProperty: 'background-color, border-color',
      transitionDuration: '150ms',
      transitionTimingFunction: 'ease',
      '[data-hover]:not([data-disabled]):not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected.bg.hover`),
        borderColor: ref(`${idO}.unselected.border.hover`),
        color: ref(`${idO}.unselected.text.hover`),
      },
      '[data-active]:not([data-disabled]):not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected.bg.active`),
        borderColor: ref(`${idO}.unselected.border.active`),
        color: ref(`${idO}.unselected.text.active`),
      },
      '[data-state=checked] &': {
        backgroundColor: ref(`${idO}.selected.bg.default`),
        borderColor: ref(`${idO}.selected.border.default`),
        // Borde más grueso hacia dentro
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.default`)}`,
        color: ref(`${idO}.selected.text.default`),
      },
      '[data-state=checked][data-hover]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.bg.hover`),
        borderColor: ref(`${idO}.selected.border.hover`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.hover`)}`,
        color: ref(`${idO}.selected.text.hover`),
      },
      '[data-state=checked][data-active]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.bg.active`),
        borderColor: ref(`${idO}.selected.border.active`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.active`)}`,
        color: ref(`${idO}.selected.text.active`),
      },
      '[data-invalid]:not([data-disabled]):not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.default`),
        borderColor: ref(`${idO}.unselected-invalid.border.default`),
        color: ref(`${idO}.unselected-invalid.text.default`),
      },
      '[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.hover`),
        borderColor: ref(`${idO}.unselected-invalid.border.hover`),
        color: ref(`${idO}.unselected-invalid.text.hover`),
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.bg.default`),
        borderColor: ref(`${idO}.unselected-invalid.border.default`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.unselected-invalid.border.default`)}`,
        color: ref(`${idO}.selected.text.default`),
      },
      '[data-disabled]:not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected.bg.disabled`),
        borderColor: ref(`${idO}.unselected.border.disabled`),
        color: ref(`${idO}.unselected.text.disabled`),
        opacity: ref(`${idO}.disabled-opacity`),
      },
      '[data-state=checked][data-disabled] &': {
        backgroundColor: ref(`${idO}.selected.bg.disabled`),
        borderColor: ref(`${idO}.selected.border.disabled`),
        color: ref(`${idO}.selected.text.disabled`),
        opacity: ref(`${idO}.disabled-opacity`),
      },
      // Focus ring
      '[data-focus-visible]:not([data-disabled]):not([data-state=checked]) &': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idO}.focus-ring-width`),
        outlineOffset: ref(`${idO}.focus-ring-offset`),
        outlineColor: ref(`${idO}.unselected.focus-ring`),
      },
      '[data-state=checked][data-focus-visible]:not([data-disabled]) &': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idO}.focus-ring-width`),
        outlineOffset: ref(`${idO}.focus-ring-offset`),
        outlineColor: ref(`${idO}.selected.focus-ring`),
      },
    },
    priceWrapper: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: ref(`${idO}.text-gap`),
      '[data-disabled] &': { opacity: ref(`${idO}.disabled-opacity`) },
    },
    soldOutText: {
      fontSize: ref(`${idO}.sold-out-font-size`),
      color: ref(`${idO}.sold-out.text`),
      marginTop: ref(`${idO}.text-gap`),
      display: 'block',
    },
    // Línea diagonal de «agotada»: encima de la caja, sin recibir eventos
    soldOutLine: {
      position: 'absolute',
      inset: '-1px',
      pointerEvents: 'none',
      borderRadius: ref(`${idO}.radius`),
      overflow: 'hidden',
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

  // ── Variante type (text / swatch) ─────────────────────────────────────────
  const typeVar = {}
  for (const t of type.values) {
    typeVar[t] = {
      options: {
        gap: ref(`${id}.gap.${t}`),
      },
    }
  }

  return {
    className: 'dsdd-variant-selector',
    slots: ['root', 'legendRow', 'legend', 'value', 'options', 'item', 'itemLabel', 'swatch', 'swatchCircle', 'textBox', 'priceWrapper', 'soldOutText', 'soldOutLine', 'helper', 'error'],
    base,
    variants: { type: typeVar },
    defaultVariants: { type: type.default },
  }
}

export function tipos(valores) {
  return `export interface DsVariantSelectorProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo («Talla», «Color»), sin dos puntos */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.type */ type?: ${valores('type')}
  /** config.required: exige que se elija una opción antes de enviar */ required?: boolean
  /** state.invalid: fuerza el estado de error desde fuera */ invalid?: boolean
  /** state.disabled: desactiva todo el grupo */ disabled?: boolean
  /** bindings.value: valor seleccionado (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el value de la opción elegida */ onValueChange?: (valor: string) => void
  /** accessibility.label: nombre accesible alternativo (si se omite, usa data.label) */ 'aria-label'?: string
  /** accessibility.hint: pista adicional enlazada con aria-describedby */ hint?: string
  /** Solo en web: nombre del grupo en el formulario nativo */ name?: string
  /** Solo en web: las opciones del grupo, como DsVariantSelector.Option */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsVariantSelectorOptionProps {
  /** data.value: el valor que aporta al grupo al elegirse */ value: string
  /** data.label: nombre de la variante, sin punto final */ label: string
  /** data.swatch: color de la muestra en hexadecimal (solo con type=swatch) */ swatch?: string
  /** data.swatchImage: imagen del estampado o acabado (solo con type=swatch, sin swatch) */ swatchImage?: string
  /** data.price: precio de la variante en pesos enteros (solo con type=text) */ price?: number
  /** data.previousPrice: precio anterior (solo con price, si está en oferta) */ previousPrice?: number
  /** state.soldOut: variante agotada o que no existe en la combinación elegida */ soldOut?: boolean
  /** state.disabled: opción no disponible por un motivo distinto al agotado */ disabled?: boolean
  /** accessibility.label: nombre accesible alternativo para esta opción */ 'aria-label'?: string
  /** accessibility.hint: pista para el lector de pantalla que no está en la pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsVariantSelector: ForwardRefExoticComponent<DsVariantSelectorProps & RefAttributes<HTMLElement>> & {
  Option: ForwardRefExoticComponent<DsVariantSelectorOptionProps & RefAttributes<HTMLElement>>
}`
}
