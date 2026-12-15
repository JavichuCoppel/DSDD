// ============================================================
// piezas/tabs.mjs — El Tabs del DSDD y su pestaña (Tab, partOf: tabs): su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts).
//
// La pestaña (tab) no tiene pieza propia: sus partes son slots de esta receta y sus props, DsTabsTabProps. Su contador es el
// DsCounterBadge en línea (regla 31): no lleva tokens aquí, los pone su propia receta.
// ============================================================

import { contrato as campo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddTabs' }

export function receta(c, ref) {
  const id = 'tabs', t = 'tab', ancho = campo(c, 'fullWidth')
  // Los colores de la pestaña en una situación (selected o unselected) y un estado (default, hover o active)
  const pinta = (sit, estado) => ({ bg: ref(`${t}.${sit}.bg.${estado}`), color: ref(`${t}.${sit}.text.${estado}`) })
  const HOVER = '&:is(:hover, [data-hover])', PULSADO = '&:is(:active, [data-active])', ELEGIDA = '&[aria-selected=true]'
  // El indicador es un hermano de las pestañas (Tabs.Indicator, que se desliza): su color en hover y pulsado sale de la pestaña elegida
  const INDICADOR = '& > [data-scope=tabs][data-part=indicator]'
  return {
    className: 'dsdd-tabs',
    slots: ['root', 'list', 'trigger', 'label', 'indicator', 'panel'],
    base: {
      root: { display: 'block', minWidth: 0, maxWidth: '100%' },
      // La fila: se desplaza en horizontal si no caben (sin barra visible), y la línea divisoria de todo su ancho es una sombra
      // interior, para que el indicador se pinte encima de ella. `position: relative`: el indicador se coloca respecto a la fila y se
      // desplaza con ella
      list: {
        display: 'flex', position: 'relative', gap: ref(`${id}.gap`), overflowX: 'auto', overflowY: 'hidden',
        scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
        boxShadow: `inset 0 calc(0px - ${ref(`${id}.border-width`)}) 0 0 ${ref(`${id}.border`)}`,
        // Con qué se desplaza la fila al elegir una pestaña que estaba fuera: el componente lee estas dos variables
        '--dsdd-tabs-scroll-duration': ref(`${id}.scroll-duration`), '--dsdd-tabs-scroll-easing': ref(`${id}.scroll-easing`),
        [`&:has([role=tab][aria-selected=true]:hover) ${INDICADOR.slice(2)}`]: { bg: ref(`${t}.selected.indicator.hover`) },
        [`&:has([role=tab][aria-selected=true]:active) ${INDICADOR.slice(2)}`]: { bg: ref(`${t}.selected.indicator.active`) },
      },
      trigger: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: ref(`${t}.gap`), flexShrink: 0,
        minHeight: ref(`${t}.height`), paddingInline: ref(`${t}.padding-horizontal`), paddingBlock: 0, margin: 0, borderWidth: 0,
        fontFamily: ref(`${t}.font-family`), fontSize: ref(`${t}.font-size`), fontWeight: ref(`${t}.font-weight`),
        lineHeight: ref(`${t}.line-height`), whiteSpace: 'nowrap', cursor: 'pointer', appearance: 'none', userSelect: 'none',
        position: 'relative', outline: 'none', textDecoration: 'none',
        transitionProperty: 'background-color, color', transitionDuration: ref(`${t}.transition-duration`),
        transitionTimingFunction: ref(`${t}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
        ...pinta('unselected', 'default'),
        [HOVER]: pinta('unselected', 'hover'),
        [PULSADO]: pinta('unselected', 'active'),
        [ELEGIDA]: pinta('selected', 'default'),
        [`${ELEGIDA}${HOVER.slice(1)}`]: pinta('selected', 'hover'),
        [`${ELEGIDA}${PULSADO.slice(1)}`]: pinta('selected', 'active'),
        // El anillo de foco, por dentro de la pestaña: la fila desplazable recortaría uno por fuera (tab.web.md)
        _focusVisible: {
          outlineStyle: 'solid', outlineWidth: ref(`${t}.focus-ring.width`), outlineOffset: `calc(0px - ${ref(`${t}.focus-ring.offset`)})`,
          outlineColor: ref(`${t}.unselected.focus-ring`),
        },
        [`${ELEGIDA}:focus-visible`]: { outlineColor: ref(`${t}.selected.focus-ring`) },
      },
      label: { display: 'inline-block' },
      // La línea de la elegida: zag pone `left` y las variables --left, --width y --height; el ancho, el alto y el sitio son de aquí.
      // Se desliza con la duración del Tab; con «reducir movimiento», salta (duración 0)
      indicator: {
        bottom: 0, width: 'var(--width)', height: ref(`${t}.indicator-height`), bg: ref(`${t}.selected.indicator.default`),
        pointerEvents: 'none', '--transition-duration': ref(`${t}.transition-duration`), '--transition-timing-function': ref(`${t}.transition-easing`),
        '@media (prefers-reduced-motion: reduce)': { '--transition-duration': '0ms' },
      },
      // La vista: sin estilo propio, solo el anillo de foco cuando la recibe ella (zag le da tabindex 0 si no tiene nada enfocable)
      panel: {
        outline: 'none',
        _focusVisible: { outlineStyle: 'solid', outlineWidth: ref(`${t}.focus-ring.width`), outlineOffset: ref(`${t}.focus-ring.offset`), outlineColor: ref(`${t}.unselected.focus-ring`) },
      },
    },
    variants: {
      // config.fullWidth: las pestañas se reparten el ancho a partes iguales, sin encoger nunca por debajo de su texto; si no caben,
      // la fila se desplaza igual que sin él
      // El componente marca la fila con data-dsdd-sin-reparto si la más ancha, por el número de pestañas, no cabe; y con
      // data-dsdd-midiendo mientras mide el ancho natural de cada una
      fullWidth: {
        true: { trigger: { flex: '1 1 0', minWidth: 'max-content', '[data-dsdd-midiendo] > &, [data-dsdd-sin-reparto] > &': { flex: '0 0 auto' } } },
        false: { trigger: { flex: '0 0 auto' } },
      },
    },
    defaultVariants: { fullWidth: ancho.default },
  }
}

export function tipos() {
  return `export interface DsTabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'> {
  /** bindings.value: el value de la pestaña elegida (modo controlado); si no es de ninguna, se elige la primera */ value?: string
  /** Solo en web: la pestaña elegida al empezar, sin controlarla; sin ella, la primera */ defaultValue?: string
  /** events.onValueChange: se llama con el value de la pestaña nueva; no al pulsar la que ya está elegida */ onValueChange?: (valor: string) => void
  /** config.fullWidth: las pestañas se reparten el ancho a partes iguales */ fullWidth?: boolean
  /** accessibility.label: nombre accesible de la fila de pestañas */ 'aria-label'?: string
  /** Solo en web: el id de un título visible que nombra la fila, en lugar del aria-label */ 'aria-labelledby'?: string
  /** Solo en web: automatic (las flechas eligen) o manual (las flechas mueven el foco; eligen Intro y Espacio) */ activationMode?: 'automatic' | 'manual'
  /** Solo en web: las pestañas (DsTabs.Tab) y, detrás, sus vistas (DsTabs.Panel) */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsTabsTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'value'> {
  /** data.value: el valor de la vista; es lo que recibe onValueChange del Tabs */ value: string
  /** data.label: el nombre de la vista, entero y en una línea */ label: string
  /** data.count: cuántos elementos hay en la vista; con 0 o sin valor no se enseña */ count?: number
  /** accessibility.label: nombre accesible cuando tiene que ser distinto de la etiqueta */ 'aria-label'?: string
  /** accessibility.countLabel: lo que cuenta el contador, con su plural («128 opiniones») */ countLabel?: string
  /** componentId */ 'data-testid'?: string
}
export interface DsTabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Solo en web: el value de la pestaña cuya vista es */ value: string
  /** Solo en web: la vista */ children?: ReactNode
}
export declare const DsTabs: ForwardRefExoticComponent<DsTabsProps & RefAttributes<HTMLDivElement>> & {
  /** Una pestaña (tab, partOf: tabs). Solo como hijo directo de DsTabs. Lo elegido (state.selected) lo pone el Tabs. */
  Tab: ForwardRefExoticComponent<DsTabsTabProps & RefAttributes<HTMLButtonElement>>
  /** Solo en web: la vista de una pestaña, con role tabpanel. Hijo directo de DsTabs, detrás de las pestañas. */
  Panel: ForwardRefExoticComponent<DsTabsPanelProps & RefAttributes<HTMLDivElement>>
}`
}
