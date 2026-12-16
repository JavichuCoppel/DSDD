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
      // Agotada: el tachado pasa por detrás del nombre, que lo interrumpe con un contorno del color del fondo. Sin él, la línea tapa una talla corta
      '[data-sold-out] &': {
        position: 'relative',
        zIndex: 1,
        paintOrder: 'stroke fill',
        WebkitTextStroke: `calc(2 * ${ref(`${idO}.sold-out-line-width`)}) ${ref(`${idO}.unselected.bg.disabled`)}`,
      },
    },
    // Muestra de color o de imagen: solo con config.type=swatch. El anillo es un ::before separado del círculo: con dos sombras, la de
    // dentro es transparente y no hace hueco
    swatch: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: ref(`${idO}.swatch-target`),
      height: ref(`${idO}.swatch-target`),
      '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        boxSizing: 'border-box',
        width: `calc(${ref(`${idO}.swatch-size`)} + 2 * (${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}))`,
        height: `calc(${ref(`${idO}.swatch-size`)} + 2 * (${ref(`${idO}.swatch-ring-offset`)} + ${ref(`${idO}.swatch-ring-width`)}))`,
        borderRadius: '50%',
        borderStyle: 'solid',
        borderWidth: ref(`${idO}.swatch-ring-width`),
        borderColor: ref(`${idO}.swatch-unselected.ring.default`),
        pointerEvents: 'none',
      },
      '[data-hover]:not([data-disabled]):not([data-state=checked]) &::before': { borderColor: ref(`${idO}.swatch-unselected.ring.hover`) },
      '[data-active]:not([data-disabled]):not([data-state=checked]) &::before': { borderColor: ref(`${idO}.swatch-unselected.ring.active`) },
      '[data-state=checked] &::before': { borderColor: ref(`${idO}.swatch-selected.ring.default`) },
      '[data-state=checked][data-hover]:not([data-disabled]) &::before': { borderColor: ref(`${idO}.swatch-selected.ring.hover`) },
      '[data-state=checked][data-active]:not([data-disabled]) &::before': { borderColor: ref(`${idO}.swatch-selected.ring.active`) },
      '[data-invalid][data-state]:not([data-disabled]) &::before': { borderColor: ref(`${idO}.swatch-unselected-invalid.ring.default`) },
      '[data-invalid][data-state][data-hover]:not([data-disabled]) &::before': { borderColor: ref(`${idO}.swatch-unselected-invalid.ring.hover`) },
      '[data-invalid][data-state][data-active]:not([data-disabled]) &::before': { borderColor: ref(`${idO}.swatch-unselected-invalid.ring.active`) },
      '[data-state=checked][data-disabled] &::before': { borderColor: ref(`${idO}.swatch-selected.ring.disabled`) },
      '[data-disabled][data-sold-out][data-state] &::before': { borderColor: ref(`${idO}.swatch-unselected.ring.disabled`) },
      '[data-focus-visible]:not([data-disabled]) &::before': {
        outlineStyle: 'solid',
        outlineWidth: ref(`${idO}.focus-ring-width`),
        outlineOffset: ref(`${idO}.focus-ring-offset`),
        outlineColor: ref(`${idO}.swatch-unselected.focus-ring`),
      },
      '[data-state=checked][data-focus-visible]:not([data-disabled]) &::before': { outlineColor: ref(`${idO}.swatch-selected.focus-ring`) },
    },
    swatchCircle: {
      position: 'relative',
      boxSizing: 'border-box',
      borderRadius: '50%',
      width: ref(`${idO}.swatch-size`),
      height: ref(`${idO}.swatch-size`),
      border: `${ref(`${idO}.swatch-border-width`)} solid ${ref(`${idO}.swatch.border`)}`,
      overflow: 'hidden',
    },
    // El color o la imagen, en su propia capa: deshabilitada o agotada se atenúa ella, no su contorno ni el tachado
    swatchFill: {
      position: 'absolute',
      inset: 0,
      backgroundColor: ref(`${idO}.swatch.placeholder`),
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      '[data-disabled] &': { opacity: ref(`${idO}.disabled-opacity`) },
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
      '[data-invalid][data-active]:not([data-disabled]):not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected-invalid.bg.active`),
        borderColor: ref(`${idO}.unselected-invalid.border.active`),
        color: ref(`${idO}.unselected-invalid.text.active`),
      },
      '[data-state=checked][data-invalid]:not([data-disabled]) &': {
        backgroundColor: ref(`${idO}.selected.bg.default`),
        borderColor: ref(`${idO}.unselected-invalid.border.default`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.unselected-invalid.border.default`)}`,
        color: ref(`${idO}.selected.text.default`),
      },
      '[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.unselected-invalid.border.hover`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.unselected-invalid.border.hover`)}`,
      },
      '[data-state=checked][data-invalid][data-active]:not([data-disabled]) &': {
        borderColor: ref(`${idO}.unselected-invalid.border.active`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.unselected-invalid.border.active`)}`,
      },
      '[data-disabled]:not([data-state=checked]) &': {
        backgroundColor: ref(`${idO}.unselected.bg.disabled`),
        borderColor: ref(`${idO}.unselected.border.disabled`),
        color: ref(`${idO}.unselected.text.disabled`),
      },
      '[data-state=checked][data-disabled] &': {
        backgroundColor: ref(`${idO}.selected.bg.disabled`),
        borderColor: ref(`${idO}.selected.border.disabled`),
        boxShadow: `inset 0 0 0 calc(${ref(`${idO}.border-width-selected`)} - ${ref(`${idO}.border-width`)}) ${ref(`${idO}.selected.border.disabled`)}`,
        color: ref(`${idO}.selected.text.disabled`),
      },
      // Agotada: gana a la elegida. El nombre y «Agotada» se leen (sold-out.text); con el grupo o la opción deshabilitados
      // (data-sold-out=disabled) se apaga como las demás
      '[data-disabled][data-sold-out][data-state] &': {
        backgroundColor: ref(`${idO}.unselected.bg.disabled`),
        borderColor: ref(`${idO}.unselected.border.disabled`),
        boxShadow: 'none',
        color: ref(`${idO}.sold-out.text`),
      },
      '[data-disabled][data-sold-out=disabled][data-state] &': { color: ref(`${idO}.unselected.text.disabled`) },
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
      fontWeight: ref(`${idO}.font-weight`),
      color: 'inherit',
      marginTop: ref(`${idO}.text-gap`),
      display: 'block',
      position: 'relative',
      zIndex: 1,
      paintOrder: 'stroke fill',
      WebkitTextStroke: `calc(2 * ${ref(`${idO}.sold-out-line-width`)}) ${ref(`${idO}.unselected.bg.disabled`)}`,
    },
    // Tachado de «agotada»: de esquina a esquina, con su borde debajo (la primera línea), sin recibir eventos
    soldOutLine: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      borderRadius: ref(`${idO}.radius`),
      overflow: 'hidden',
      '& line:first-of-type': {
        stroke: ref(`${idO}.sold-out.halo`),
        strokeWidth: `calc(${ref(`${idO}.sold-out-line-width`)} + 2 * ${ref(`${idO}.sold-out-halo-width`)})`,
      },
      '& line:last-of-type': { stroke: ref(`${idO}.sold-out.text-line`), strokeWidth: ref(`${idO}.sold-out-line-width`) },
      '[data-dsdd-vs-swatch] & line:last-of-type': { stroke: ref(`${idO}.sold-out.line`) },
      '[data-sold-out=disabled][data-state] & line:last-of-type': { stroke: ref(`${idO}.unselected.text.disabled`) },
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
    slots: ['root', 'legendRow', 'legend', 'value', 'options', 'item', 'itemLabel', 'swatch', 'swatchCircle', 'swatchFill', 'textBox', 'priceWrapper', 'soldOutText', 'soldOutLine', 'helper', 'error'],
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
