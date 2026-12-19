// ============================================================
// piezas/accordion.mjs — El Accordion del DSDD y su sección (AccordionItem, partOf: accordion): su receta de Chakra y sus tipos
// (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// La sección (accordion-item) no tiene pieza propia: sus partes son slots de esta receta y sus props, DsAccordionItemProps. El tamaño
// lo fija el Accordion (config.size de los dos contratos): todas las secciones miden lo mismo.
// ============================================================

import fs from 'node:fs'
import { contrato as campo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddAccordion' }

const hijo = () => JSON.parse(fs.readFileSync(new URL('../../../fuente/componentes/accordion-item/accordion-item.contrato.json', import.meta.url), 'utf8'))

export function receta(c, ref) {
  const id = 'accordion', it = 'accordion-item', size = campo(c, 'size'), sizeHijo = campo(hijo(), 'size')
  if (size.values.join('|') !== sizeHijo.values.join('|')) throw new Error('accordion y accordion-item no tienen los mismos tamaños')
  // Los colores de la cabecera en un estado: fondo, texto, borde e icono (accordion-item.header.*)
  const cabecera = (estado) => ({
    bg: ref(`${it}.header.bg.${estado}`), color: ref(`${it}.header.text.${estado}`), borderColor: ref(`${it}.header.border.${estado}`),
    '& [data-part=item-indicator]': { color: ref(`${it}.header.icon.${estado}`) },
  })
  const transicion = { transitionDuration: ref(`${it}.transition-duration`), transitionTimingFunction: ref(`${it}.transition-easing`) }
  const VIVA = ':not(:disabled, [data-disabled])'
  return {
    className: 'dsdd-accordion',
    slots: ['root', 'item', 'heading', 'trigger', 'title', 'indicator', 'content', 'body'],
    base: {
      root: { display: 'block', width: '100%' },
      // El separador: el borde inferior de cada sección (accordion.border.default, de accordion.border-width)
      item: {
        display: 'block', borderBottomStyle: 'solid', borderBottomWidth: ref(`${id}.border-width`), borderBottomColor: ref(`${id}.border.default`),
      },
      // El encabezado que envuelve la cabecera (h2 a h6, accessibility.headingLevel): sin márgenes ni letra propios
      heading: { margin: 0, padding: 0, fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit' },
      // La cabecera: un botón que responde en todo el ancho de la fila
      trigger: {
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: ref(`${it}.gap`), width: '100%', margin: 0,
        fontFamily: ref(`${it}.font-family`), fontWeight: ref(`${it}.font-weight`), lineHeight: ref(`${it}.line-height`),
        borderStyle: 'solid', borderWidth: ref(`${it}.border-width`), borderRadius: ref(`${it}.radius`),
        textAlign: 'start', cursor: 'pointer', appearance: 'none', outline: 'none', userSelect: 'none',
        transitionProperty: 'background-color, color, border-color', ...transicion,
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        ...cabecera('default'),
        [`&:is(:hover, [data-hover])${VIVA}`]: cabecera('hover'),
        [`&:is(:active, [data-active])${VIVA}`]: cabecera('active'),
        '&:is(:disabled, [data-disabled])': { ...cabecera('disabled'), cursor: 'not-allowed' },
        // El anillo de foco, por dentro de la cabecera (outline-offset negativo), solo con el teclado
        _focusVisible: {
          outlineStyle: 'solid', outlineWidth: ref(`${it}.focus-ring-width`), outlineColor: ref(`${it}.header.focus-ring`),
          outlineOffset: `calc(0px - ${ref(`${it}.focus-ring-width`)})`,
        },
      },
      // El título crece hacia abajo si no cabe en una línea
      title: { flex: '1 1 auto', minWidth: 0, overflowWrap: 'anywhere' },
      // El chevron-down: gira media vuelta con la sección abierta, en accordion-item.transition-duration
      indicator: {
        display: 'inline-flex', flexShrink: 0, alignItems: 'center', justifyContent: 'center',
        transform: 'rotate(0deg)', transitionProperty: 'transform', ...transicion,
        '&[data-state=open]': { transform: 'rotate(180deg)' },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        '& svg': { width: '100%', height: '100%' },
      },
      // El panel: aparece con un fundido de accordion-item.transition-duration (desde @starting-style); con «reducir movimiento», sin él
      content: {
        overflow: 'hidden', opacity: 1, transitionProperty: 'opacity', ...transicion,
        '@starting-style': { opacity: 0 },
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
      },
      // El cuerpo del panel: color de texto propio (más suave que el título; gris cuando la sección está deshabilitada)
      body: {
        color: ref(`${it}.panel.text.default`),
        '&[data-disabled], [data-disabled] &': { color: ref(`${it}.panel.text.disabled`) },
      },
    },
    variants: {
      size: Object.fromEntries(size.values.map((s) => [s, {
        trigger: {
          minHeight: ref(`${it}.size.${s}.min-height`), fontSize: ref(`${it}.size.${s}.font-size`),
          paddingInline: ref(`${it}.size.${s}.padding-horizontal`), paddingBlock: ref(`${it}.size.${s}.padding-vertical`),
        },
        indicator: { width: ref(`${it}.size.${s}.icon-size`), height: ref(`${it}.size.${s}.icon-size`) },
        body: { paddingInline: ref(`${it}.size.${s}.padding-horizontal`), paddingBottom: ref(`${it}.size.${s}.panel-padding-bottom`) },
      }])),
    },
    defaultVariants: { size: size.default },
  }
}

export function tipos(valores) {
  return `export interface DsAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'> {
  /** bindings.value: los value de las secciones abiertas (modo controlado) */ value?: string[]
  /** Solo en web: las secciones abiertas al empezar, sin controlarlas; sin ella, todas cerradas */ defaultValue?: string[]
  /** events.onValueChange: se llama con la lista nueva al abrir o cerrar una sección; no con disabled */ onValueChange?: (valores: string[]) => void
  /** config.size: lo toman todas las secciones */ size?: ${valores('size')}
  /** config.multiple: deja abiertas varias secciones a la vez */ multiple?: boolean
  /** state.disabled: ninguna sección se abre ni se cierra, y el foco las salta */ disabled?: boolean
  /** accessibility.headingLevel: el nivel de encabezado de las cabeceras, de 2 a 6 */ headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Solo en web: las secciones, como DsAccordion.Item */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsAccordionItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** data.value: el valor que identifica la sección; es lo que recibe onValueChange del Accordion */ value: string
  /** data.title: el título de la sección, que es el nombre accesible de su cabecera */ title: string
  /** state.disabled: esta sección no se abre ni se cierra, y el foco la salta */ disabled?: boolean
  /** Solo en web: el contenido del panel */ children?: ReactNode
  /** componentId */ 'data-testid'?: string
}
export declare const DsAccordion: ForwardRefExoticComponent<DsAccordionProps & RefAttributes<HTMLDivElement>> & {
  /** Una sección (accordion-item, partOf: accordion). Solo como hijo de DsAccordion. Su tamaño (config.size) y si está abierta
   *  (state.open) los pone el Accordion. */
  Item: ForwardRefExoticComponent<DsAccordionItemProps & RefAttributes<HTMLDivElement>>
}`
}
