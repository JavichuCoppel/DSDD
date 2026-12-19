// ============================================================
// piezas/modal.mjs — El Modal del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Dialog de Chakra UI v3 (Ark/zag): el foco que entra, queda atrapado y vuelve, Escape, el velo, `aria-modal` y el
// `aria-hidden` del resto de la página son suyos. Cerrar es un DsIconButton tertiary-neutral md y las acciones, los DsButton que pone
// quien lo usa (regla 31): esta receta no tiene tokens para ellos.
// Partes: capa (el Portal, junto al componente), velo (Dialog.Backdrop), posicion (Dialog.Positioner), caja (Dialog.Content),
// cabecera, icono, titulo, cuerpo (descripción y contenido, lo único que se desplaza), descripcion y acciones.
// Entrada y salida sin keyframes propios, como el Tooltip: transiciones que también llevan `display` (allow-discrete) y arrancan de
// @starting-style, sobre la capa que Ark deja montada y oculta (`hidden`) al cerrarse. Con «reducir movimiento», sin transición.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddModal' }

export function receta(c, ref) {
  const id = 'modal', variante = contrato(c, 'variant'), talla = contrato(c, 'size')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      caja: { bg: ref(`${g}.bg.default`), borderColor: ref(`${g}.border.default`) },
      // La descripción usa modal.description.text.default (fijo, no de variante): color más claro que el título (0.6.0)
      // El texto escrito directamente en el contenido hereda modal.<variante>.text.default del cuerpo
      cuerpo: { color: ref(`${g}.text.default`) },
      ...(ref.existe(`${g}.icon.default`) ? { icono: { color: ref(`${g}.icon.default`) } } : {}),
    }
  }
  const size = Object.fromEntries(talla.values.map((s) => [s, { caja: { maxWidth: ref(`${id}.size.${s}.max-width`) } }]))
  const duracion = ref(`${id}.transition-duration`), entra = ref(`${id}.transition-easing-enter`), sale = ref(`${id}.transition-easing-exit`)
  const margen = ref(`${id}.margin`), icono = ref(`${id}.icon-size`)
  // Lo común de la entrada y la salida: la transición lleva `display` para que la capa oculta (`hidden`) siga pintada mientras sale
  const mueve = (props) => ({
    transitionProperty: `${props}, display`, transitionBehavior: 'allow-discrete', transitionDuration: duracion, transitionTimingFunction: entra,
    '&[hidden], &[data-state=closed]': { transitionTimingFunction: sale },
    '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
  })
  return {
    className: 'dsdd-modal',
    slots: ['capa', 'velo', 'posicion', 'caja', 'cabecera', 'icono', 'titulo', 'cuerpo', 'descripcion', 'acciones'],
    base: {
      capa: { display: 'contents' },
      velo: {
        position: 'fixed', inset: 0, zIndex: ref(`${id}.scrim.layer`), bg: ref(`${id}.scrim.bg.default`),
        opacity: 1, ...mueve('opacity'),
        '&[hidden]': { display: 'none' }, '&[hidden], &[data-state=closed]': { opacity: 0, transitionTimingFunction: sale },
        '@starting-style': { opacity: 0 },
      },
      // La caja, centrada, con modal.margin hasta los bordes de la ventana. El Positioner no lleva `hidden`: se va con la caja
      posicion: {
        position: 'fixed', inset: 0, zIndex: ref(`${id}.layer`), display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: margen, boxSizing: 'border-box',
      },
      caja: {
        position: 'relative', display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), boxSizing: 'border-box',
        width: '100%', minWidth: `min(${ref(`${id}.min-width`)}, 100%)`, maxHeight: '100%',
        padding: ref(`${id}.padding`), borderStyle: 'solid', borderWidth: ref(`${id}.border-width`), borderRadius: ref(`${id}.radius`),
        boxShadow: ref(`${id}.shadow`), outline: 'none',
        // Entra desde abajo modal.margin y con un fundido; sale igual. Con «reducir movimiento», ni se desplaza ni funde
        opacity: 1, transform: 'none', ...mueve('opacity, transform'),
        '&[hidden]': { display: 'none' },
        '&[hidden], &[data-state=closed]': { opacity: 0, transform: `translateY(${margen})`, transitionTimingFunction: sale },
        '@starting-style': { opacity: 0, transform: `translateY(${margen})` },
        '@media (forced-colors: active)': { boxShadow: 'none', borderColor: 'CanvasText' },
      },
      cabecera: { display: 'flex', alignItems: 'flex-start', gap: ref(`${id}.header-gap`), flexShrink: 0 },
      icono: { display: 'inline-flex', flexShrink: 0, width: icono, height: icono, '& svg': { width: icono, height: icono } },
      titulo: { flex: '1 1 auto', minWidth: 0, margin: 0, textStyle: ref.texto(`${id}.title.typography`), color: ref(`${id}.title.text.default`), overflowWrap: 'anywhere', alignSelf: 'center' },
      // Descripción y contenido: lo único que se desplaza si la caja no cabe en la ventana
      cuerpo: { display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), minHeight: 0, overflowY: 'auto' },
      // modal.description.text.default apunta a text.body.secondary: más claro que el título (contrato 0.6.0)
      descripcion: { margin: 0, textStyle: ref.texto(`${id}.description.typography`), color: ref(`${id}.description.text.default`), overflowWrap: 'anywhere' },
      // Las acciones: apiladas a todo el ancho y con la última (la primary) arriba; desde breakpoint.sm, en fila y a la derecha
      acciones: {
        display: 'flex', flexDirection: { base: 'column-reverse', sm: 'row' }, alignItems: { base: 'stretch', sm: 'center' },
        justifyContent: 'flex-end', gap: ref(`${id}.actions-gap`), flexShrink: 0,
      },
    },
    variants: { variant, size },
    defaultVariants: { variant: variante.default, size: talla.default },
  }
}

export function tipos(valores) {
  return `export interface DsModalProps {
  /** data.title: su nombre accesible */ title?: ReactNode
  /** data.description */ description?: ReactNode
  /** config.variant: el icono del tipo delante del título */ variant?: ${valores('variant')}
  /** config.size: el ancho máximo de la caja */ size?: ${valores('size')}
  /** config.dismissible: pinta cerrar, y Escape y el velo lo cierran */ dismissible?: boolean
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onClose: la persona lo cierra sin una acción (cerrar, Escape o el velo) */ onClose?: () => void
  /** accessibility.label: el nombre accesible si no hay título */ 'aria-label'?: string
  /** accessibility.urgent: se anuncia como alertdialog */ urgent?: boolean
  /** accessibility.closeLabel: el nombre accesible de cerrar */ closeLabel?: string
  /** Solo en web: los DsButton de la decisión, al pie */ actions?: ReactNode
  /** Solo en web: el contenido, debajo de la descripción; es lo único que se desplaza */ children?: ReactNode
  /** Solo en web: adónde va el foco al abrir; sin él, al primer control del contenido o de las acciones */ initialFocusEl?: () => HTMLElement | null
  /** Solo en web: adónde vuelve el foco al cerrar si el que lo abrió ya no existe */ finalFocusEl?: () => HTMLElement | null
  /** Solo en web: la página de detrás no se desplaza mientras está abierto */ preventScroll?: boolean
  /** componentId, en la caja (Dialog.Content) */ 'data-testid'?: string
}
export declare const DsModal: ForwardRefExoticComponent<DsModalProps & RefAttributes<HTMLDivElement>>
`
}
