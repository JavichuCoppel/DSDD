// ============================================================
// piezas/description-list.mjs — La DescriptionList del DSDD y su fila, DescriptionListItem: su receta de Chakra y sus tipos
// (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// La fila (description-list-item, partOf: description-list) no tiene pieza propia: sus partes son slots de esta receta y sus tipos van
// en DsDescriptionListItemProps. La lista es el `dl` nativo del DataList de Chakra; cada fila, un `div` con su `dt` y sus `dd`.
// El separador, el Price, el Link y el IconButton son esos componentes del paquete (regla 31): aquí solo se coloca el separador.
// ============================================================

import fs from 'node:fs'
import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddDescriptionList' }
// El contrato de la fila: sus valores por defecto y los de sus enum
const FILA = JSON.parse(fs.readFileSync(new URL('../../../fuente/componentes/description-list-item/description-list-item.contrato.json', import.meta.url), 'utf8'))
const deFila = (n) => contrato(FILA, n).values.map((v) => JSON.stringify(v)).join(' | ')

export function receta(c, ref) {
  const id = 'description-list', idF = 'description-list-item'
  const size = contrato(c, 'size'), orientation = contrato(c, 'orientation'), valueAlign = contrato(c, 'valueAlign'), destacada = contrato(FILA, 'emphasized')
  const destacado = { fontWeight: ref(`${idF}.emphasized.font-weight`), color: ref(`${idF}.emphasized.text.default`) }
  return {
    className: 'dsdd-description-list',
    slots: ['root', 'title', 'list', 'item', 'term', 'value', 'action', 'separator'],
    base: {
      root: { display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), width: '100%', fontFamily: ref(`${id}.font-family`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`) },
      title: { margin: 0, fontSize: ref(`${id}.title.font-size`), fontWeight: ref(`${id}.title.font-weight`), color: ref(`${id}.title.text.default`) },
      list: { margin: 0, padding: 0 },
      item: {
        position: 'relative', display: 'grid', alignItems: 'center', columnGap: ref(`${idF}.column-gap`), rowGap: ref(`${idF}.row-gap`),
        fontFamily: ref(`${idF}.font-family`), fontSize: ref(`${idF}.font-size`), fontWeight: ref(`${idF}.font-weight`), lineHeight: ref(`${idF}.line-height`),
      },
      term: { margin: 0, minWidth: 0, color: ref(`${idF}.term.text.default`) },
      // El valor crece hacia abajo: no se corta (description-list.contrato.json, «never»)
      value: { margin: 0, minWidth: 0, overflowWrap: 'anywhere', color: ref(`${idF}.value.text.default`) },
      action: { margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' },
      // El Divider, pegado al borde inferior de la fila (va dentro de su último dd: un separador no puede ser hijo de un dl)
      separator: { position: 'absolute', insetInlineStart: 0, insetInlineEnd: 0, bottom: 0 },
    },
    variants: {
      size: Object.fromEntries(size.values.map((s) => [s, { item: { paddingBlock: ref(`${idF}.size.${s}.padding-vertical`) } }])),
      // horizontal: dos columnas iguales, y una tercera del ancho de la acción si la hay; vertical: el término encima del valor, con la
      // acción a la derecha de los dos
      orientation: {
        horizontal: { item: { gridTemplateColumns: '1fr 1fr', '&[data-con-accion]': { gridTemplateColumns: '1fr 1fr auto' } } },
        vertical: {
          item: { gridTemplateColumns: '1fr', '&[data-con-accion]': { gridTemplateColumns: '1fr auto' } },
          term: { gridColumn: '1' }, value: { gridColumn: '1' }, action: { gridColumn: '2', gridRow: '1 / span 2' },
        },
      },
      valueAlign: Object.fromEntries(valueAlign.values.map((v) => [v, {}])),
      emphasized: { true: { term: destacado, value: destacado }, false: {} },
    },
    // valueAlign solo en horizontal (restricción del contrato): en vertical el valor va al principio
    compoundVariants: [{ orientation: 'horizontal', valueAlign: 'end', css: { value: { textAlign: 'end', justifySelf: 'end' } } }],
    defaultVariants: { size: size.default, orientation: orientation.default, valueAlign: valueAlign.default, emphasized: destacada.default },
  }
}

export const tipos = (valores) => `export interface DsDescriptionListProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  /** data.title: el título visible, encima de las filas; nombra la lista (aria-labelledby) */ title?: string
  /** Solo en web: el elemento del título, el encabezado del nivel que toque en la página */ titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** config.size: el relleno de todas sus filas */ size?: ${valores('size')}
  /** config.orientation: término y valor en dos columnas o uno encima del otro, en todas sus filas */ orientation?: ${valores('orientation')}
  /** config.valueAlign: solo en horizontal, el valor al principio o al final de su columna */ valueAlign?: ${valores('valueAlign')}
  /** config.divider: un DsDivider subtle entre dos filas */ divider?: boolean
  /** Solo en web: las filas, como DsDescriptionList.Item */ children?: ReactNode
  /** componentId: en el dl */ 'data-testid'?: string
}
export interface DsDescriptionListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** data.term: el término, en el dt */ term: string
  /** data.value: el valor en texto; con valueType price, el texto que sigue al importe */ value?: string
  /** data.amount: con valueType price, el importe en pesos enteros, que escribe el DsPrice */ amount?: number
  /** data.linkLabel: con action link, el texto del DsLink, seguido del término solo para el lector */ linkLabel?: string
  /** data.actionIcon: con action icon-button, el icono del DsIconButton, como elemento */ actionIcon?: ReactNode
  /** config.valueType: un texto o un importe (DsPrice) */ valueType?: ${deFila('valueType')}
  /** config.action: nada, un DsLink md o un DsIconButton tertiary-neutral sm al final, en otro dd */ action?: ${deFila('action')}
  /** config.emphasized: la fila destacada, en negrita y con el DsPrice en md */ emphasized?: boolean
  /** config.negative: con valueType price, el DsPrice resta */ negative?: boolean
  /** accessibility.actionLabel: el nombre accesible del DsIconButton */ actionLabel?: string
  /** events.onActionPress: al pulsar el DsLink o el DsIconButton */ onActionPress?: () => void
  /** Solo en web: el destino del DsLink; sin él, no navega y solo emite onActionPress */ linkHref?: string
  /** componentId: en el div de la fila */ 'data-testid'?: string
}
/** config.size, config.orientation y config.valueAlign de la fila los pone su DsDescriptionList, igual en todas. */
export declare const DsDescriptionList: ForwardRefExoticComponent<DsDescriptionListProps & RefAttributes<HTMLElement>> & {
  /** Una fila de la lista. Solo como hijo directo de DsDescriptionList. */
  Item: ForwardRefExoticComponent<DsDescriptionListItemProps & RefAttributes<HTMLDivElement>>
}
`
