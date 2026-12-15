// ============================================================
// piezas/empty-state.mjs — El EmptyState del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema` (cómo se registra la receta en el sistema de Chakra), `receta(c, ref)`
// (del contrato y los tokens) y `tipos(valores)` (su interfaz de index.d.ts; `valores(campo)` da la unión de un enum del contrato).
//
// Las acciones son DsButton (regla 31: la anatomía las declara Button primary y secondary) y no llevan tokens propios: la parte
// `actions` solo las coloca, con las separaciones de empty-state.size.<s>.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddEmptyState' }

export function receta(c, ref) {
  const id = 'empty-state', talla = contrato(c, 'size')
  const size = {}
  for (const s of talla.values) {
    const p = `${id}.size.${s}`, dibujo = ref(`${p}.illustration-size`)
    size[s] = {
      root: { maxWidth: ref(`${p}.max-width`), paddingBlock: ref(`${p}.padding-vertical`), paddingInline: ref(`${p}.padding-horizontal`) },
      indicator: { width: dibujo, height: dibujo, marginBottom: ref(`${p}.illustration-gap`), '& svg': { width: dibujo, height: dibujo } },
      title: { textStyle: ref.texto(`${p}.title-typography`) },
      description: { textStyle: ref.texto(`${p}.description-typography`), marginTop: ref(`${p}.text-gap`) },
      actions: { gap: ref(`${p}.action-gap`), marginTop: ref(`${p}.actions-gap`) },
    }
  }
  return {
    className: 'dsdd-empty-state',
    slots: ['root', 'content', 'indicator', 'title', 'description', 'actions'],
    base: {
      // Sin superficie propia: el bloque se centra en la del contenedor, que le da el ancho hasta el máximo de la talla
      root: { boxSizing: 'border-box', width: '100%', marginInline: 'auto', textAlign: 'center' },
      content: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
      // La línea del spot o del icono va con currentColor; el círculo de color del spot, con --spot-accent
      indicator: {
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        color: ref(`${id}.illustration.icon.default`), '--spot-accent': ref(`${id}.illustration.accent`), '& svg': { flexShrink: 0 },
      },
      // Sin el reset de Chakra, el h2…h6 y el p traen el margen del navegador: se quita
      title: { margin: 0, color: ref(`${id}.title.text.default`) },
      description: { marginBottom: 0, marginInline: 0, color: ref(`${id}.description.text.default`) },
      // Las acciones en fila mientras caben; si no caben, se apilan a todo el ancho del bloque, la principal arriba (empty-state.web.md,
      // «Solo en esta plataforma»). El grupo, centrado en la columna, mide lo que sus botones hasta el ancho del bloque; al partirse la
      // fila, cada botón se estira a la suya
      actions: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', '& > *': { flexGrow: 1 } },
    },
    variants: { size },
    defaultVariants: { size: talla.default },
  }
}

export const tipos = (valores) => `export interface DsEmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /** config.size: lg en una pantalla entera; sm dentro de una sección o una tarjeta, con acciones sm */ size?: ${valores('size')}
  /** data.illustration: el spot o el icono, como elemento; es decorativo y se oculta al lector de pantalla */ illustration?: ReactNode
  /** data.title: el encabezado; sin él no se pinta y se avisa en la consola */ title: string
  /** data.description */ description?: string
  /** data.primaryActionLabel: sin él no hay acciones */ primaryActionLabel?: string
  /** data.secondaryActionLabel: solo se pinta si hay data.primaryActionLabel */ secondaryActionLabel?: string
  /** events.onPrimaryActionPress */ onPrimaryActionPress?: () => void
  /** events.onSecondaryActionPress */ onSecondaryActionPress?: () => void
  /** accessibility.headingLevel: el nivel del título; fuera de 2 a 6 se queda en 2 y se avisa */ headingLevel?: 2 | 3 | 4 | 5 | 6
  /** componentId */ 'data-testid'?: string
}
export declare const DsEmptyState: ForwardRefExoticComponent<DsEmptyStateProps & RefAttributes<HTMLDivElement>>
`
