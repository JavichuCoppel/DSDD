// ============================================================
// piezas/drawer.mjs — El Drawer del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T5)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
// Primitivo: Drawer de Chakra UI v3, que es el Dialog de Ark/zag: el foco que entra, queda atrapado y vuelve, Escape, el velo,
// `aria-modal` y el `aria-hidden` del resto de la página son suyos. Cerrar es un DsIconButton tertiary-neutral md y las acciones,
// los DsButton que pone quien lo usa (regla 31): esta receta no tiene tokens para ellos.
// Dos formas por el ancho de la ventana, con el punto de corte breakpoint.md y solo con media queries (el `md` de la receta, que el
// tema de Chakra saca de ese token): por debajo, hoja inferior; desde él, panel lateral pegado al borde del final. El asa solo se ve
// en la hoja inferior, y DsDrawer solo deja arrastrar si el asa se ve: el punto de corte no se repite en JavaScript.
// Partes: capa (el Portal, junto al componente), velo, posicion, panel (Drawer.Content), zona (asa y cabecera: donde empieza el
// arrastre), asa, cabecera, titulo, cuerpo (lo único que se desplaza) y acciones.
// Entrada y salida sin keyframes propios, como el Modal: transiciones con `display` (allow-discrete) que arrancan de @starting-style.
// El panel entra y sale desde su borde (--ds-drawer-desde); con «reducir movimiento», sin transición.
// ============================================================

export const tema = { tipo: 'slotRecipes', clave: 'dsddDrawer' }

export function receta(c, ref) {
  const id = 'drawer'
  const duracion = ref(`${id}.transition-duration`), entra = ref(`${id}.transition-easing-enter`), sale = ref(`${id}.transition-easing-exit`)
  const radio = ref(`${id}.radius`), margen = ref(`${id}.margin`)
  const mueve = (props) => ({
    transitionProperty: `${props}, display`, transitionBehavior: 'allow-discrete', transitionDuration: duracion, transitionTimingFunction: entra,
    '@media (prefers-reduced-motion: reduce)': { transitionProperty: 'none' },
  })
  return {
    className: 'dsdd-drawer',
    slots: ['capa', 'velo', 'posicion', 'panel', 'zona', 'asa', 'cabecera', 'titulo', 'cuerpo', 'acciones'],
    base: {
      capa: { display: 'contents' },
      velo: {
        position: 'fixed', inset: 0, zIndex: ref(`${id}.scrim.layer`), bg: ref(`${id}.scrim.bg.default`),
        opacity: 1, ...mueve('opacity'),
        '&[hidden]': { display: 'none' }, '&[hidden], &[data-state=closed]': { opacity: 0, transitionTimingFunction: sale },
        '@starting-style': { opacity: 0 },
      },
      // Hoja inferior: abajo y centrada. Panel lateral: a todo el alto y pegado al borde del final (el derecho de izquierda a derecha)
      posicion: {
        position: 'fixed', inset: 0, zIndex: ref(`${id}.layer`), display: 'flex',
        alignItems: { base: 'flex-end', md: 'stretch' }, justifyContent: { base: 'center', md: 'flex-end' },
      },
      panel: {
        position: 'relative', display: 'flex', flexDirection: 'column', gap: ref(`${id}.gap`), boxSizing: 'border-box', outline: 'none',
        bg: ref(`${id}.bg.default`), borderStyle: 'solid', borderWidth: ref(`${id}.border-width`), borderColor: ref(`${id}.border.default`),
        boxShadow: ref(`${id}.shadow`),
        width: { base: '100%', md: ref(`${id}.width`) },
        maxWidth: { base: ref(`${id}.width`), md: `calc(100vw - ${margen})` },
        height: { base: 'auto', md: '100dvh' },
        maxHeight: { base: `calc(100dvh - ${margen})`, md: 'none' },
        // El radio solo en las dos esquinas que no tocan el borde de la ventana
        borderStartStartRadius: radio, borderStartEndRadius: { base: radio, md: 0 },
        borderEndStartRadius: { base: 0, md: radio }, borderEndEndRadius: 0,
        // Sin asa (conAsa=false): padding-top-without-handle; con asa (conAsa=true): padding-top.
        // La variante «conAsa» del slot panel lo resuelve para los dos breakpoints sin conflictos de especificidad.
        paddingTop: { base: ref(`${id}.bottom.padding-top-without-handle`), md: ref(`${id}.side.padding`) },
        paddingInline: { base: ref(`${id}.bottom.padding-horizontal`), md: ref(`${id}.side.padding`) },
        paddingBottom: { base: `calc(${ref(`${id}.bottom.padding-bottom`)} + env(safe-area-inset-bottom, 0px))`, md: ref(`${id}.side.padding`) },
        // Entra y sale desde su borde: el de abajo en la hoja, el del final en el panel lateral
        '--ds-drawer-desde': { base: 'translateY(100%)', md: 'translateX(100%)' },
        '[dir=rtl] &': { '--ds-drawer-desde': { base: 'translateY(100%)', md: 'translateX(-100%)' } },
        transform: 'none', ...mueve('transform'),
        '&[hidden]': { display: 'none' },
        '&[hidden], &[data-state=closed]': { transform: 'var(--ds-drawer-desde)', transitionTimingFunction: sale },
        '@starting-style': { transform: 'var(--ds-drawer-desde)' },
        // Mientras se arrastra, la hoja sigue al dedo sin transición
        '&[data-arrastrando]': { transitionProperty: 'none' },
        '@media (forced-colors: active)': { boxShadow: 'none', borderColor: 'CanvasText' },
      },
      // Asa y cabecera: en la hoja inferior, toda esta zona empieza el arrastre (no solo la barra)
      zona: { display: 'flex', flexDirection: 'column', gap: ref(`${id}.handle-gap`), flexShrink: 0, touchAction: { base: 'none', md: 'auto' } },
      asa: {
        display: { base: 'block', md: 'none' }, alignSelf: 'center', flexShrink: 0,
        width: ref(`${id}.handle.width`), height: ref(`${id}.handle.height`), borderRadius: ref(`${id}.handle.radius`), bg: ref(`${id}.handle.bg.default`),
      },
      cabecera: { display: 'flex', alignItems: 'center', gap: ref(`${id}.header-gap`) },
      titulo: { flex: '1 1 auto', minWidth: 0, margin: 0, textStyle: ref.texto(`${id}.title.typography`), color: ref(`${id}.title.text.default`), overflowWrap: 'anywhere' },
      cuerpo: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, overflowY: 'auto' },
      // Las acciones: apiladas a todo el ancho y con la primera (la primary) arriba, en las dos formas; siempre a la vista
      acciones: { display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: ref(`${id}.actions-gap`), flexShrink: 0 },
    },
    // conAsa=true (dismissible): el panel usa drawer.bottom.padding-top en la hoja inferior (contrato 0.2.0).
    // Sin variante (conAsa=false): el base ya tiene padding-top-without-handle; a md+ ambos usan side.padding.
    variants: {
      conAsa: {
        true: { panel: { paddingTop: { base: ref(`${id}.bottom.padding-top`), md: ref(`${id}.side.padding`) } } },
      },
    },
    defaultVariants: { conAsa: false },
  }
}

export function tipos() {
  return `export interface DsDrawerProps {
  /** data.title: su nombre accesible, un encabezado de nivel 2 */ title?: ReactNode
  /** config.dismissible: pinta cerrar y el asa, y Escape, el velo y el arrastre lo cierran */ dismissible?: boolean
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onClose: la persona lo cierra sin una acción (cerrar, Escape, el velo o el arrastre) */ onClose?: () => void
  /** accessibility.label: el nombre accesible si no hay título */ 'aria-label'?: string
  /** accessibility.closeLabel: el nombre accesible de cerrar */ closeLabel?: string
  /** Solo en web: los DsButton de la decisión, al pie y siempre a la vista; el primary, el primero */ actions?: ReactNode
  /** Solo en web: el contenido, debajo de la cabecera; es lo único que se desplaza */ children?: ReactNode
  /** Solo en web: adónde va el foco al abrir; sin él, al título */ initialFocusEl?: () => HTMLElement | null
  /** Solo en web: adónde vuelve el foco al cerrar si el que lo abrió ya no existe */ finalFocusEl?: () => HTMLElement | null
  /** Solo en web: la página de detrás no se desplaza mientras está abierto */ preventScroll?: boolean
  /** componentId, en el panel (Drawer.Content) */ 'data-testid'?: string
}
export declare const DsDrawer: ForwardRefExoticComponent<DsDrawerProps & RefAttributes<HTMLDivElement>>
`
}
