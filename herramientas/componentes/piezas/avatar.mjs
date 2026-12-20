// ============================================================
// piezas/avatar.mjs — El Avatar del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T1)
//
// compilar.mjs la descubre por el directorio. Slots: container, initials, icon, statusIndicator.
// La imagen no tiene slot propio (chakra.img hereda el radio del container y tapará initials/icon).
// El estado (available/unavailable/inactive) se lee con [data-status] en el slot statusIndicator.
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddAvatar' }

export const PARTES_AVATAR = ['container', 'initials', 'icon', 'image', 'statusIndicator']

export function receta(c, ref) {
  const tallas = contrato(c, 'size').values
  // Variantes de talla: caja, font-size, icon-size, status-size
  const size = {}
  for (const s of tallas) {
    size[s] = {
      container: { width: ref(`avatar.size.${s}.box`), height: ref(`avatar.size.${s}.box`), fontSize: ref(`avatar.size.${s}.font-size`) },
      icon:      { width: ref(`avatar.size.${s}.icon-size`), height: ref(`avatar.size.${s}.icon-size`) },
      statusIndicator: { width: ref(`avatar.size.${s}.status-size`), height: ref(`avatar.size.${s}.status-size`) },
    }
  }

  return {
    className: 'dsdd-avatar',
    slots: PARTES_AVATAR,
    base: {
      container: {
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: ref('avatar.radius'),
        // Sin overflow:hidden: lo recortaría si el indicador de estado (Float) sobresale del borde.
        // La imagen lleva su propio border-radius para ser circular.
        bg: ref('avatar.bg.default'),
        color: ref('avatar.text.default'),
        fontFamily: ref('avatar.font-family'),
        fontWeight: ref('avatar.font-weight'),
        lineHeight: ref('avatar.line-height'),
        flexShrink: 0,
        userSelect: 'none',
      },
      initials: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        // hereda color (texto de las iniciales) del container
      },
      icon: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: ref('avatar.icon.default'),
        flexShrink: 0,
        '& svg': { width: '100%', height: '100%' },
      },
      image: {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        borderRadius: ref('avatar.radius'),  // recorta la imagen al círculo sin necesitar overflow:hidden en el container
      },
      statusIndicator: {
        // La imagen se coloca fuera del overflow:hidden del container, usando Float (bottom-end)
        position: 'relative',  // se sobreescribe por Float
        borderRadius: ref('avatar.radius'),
        // El aro: box-shadow exterior; inactive también lleva borde interior
        boxShadow: `0 0 0 2px ${ref('avatar.status.ring')}`,
        '&[data-status="available"]': {
          bg: ref('avatar.status.available.bg'),
        },
        '&[data-status="unavailable"]': {
          bg: ref('avatar.status.unavailable.bg'),
        },
        '&[data-status="inactive"]': {
          bg: ref('avatar.status.inactive.bg'),
          boxShadow: `0 0 0 2px ${ref('avatar.status.ring')}, inset 0 0 0 1px ${ref('avatar.status.inactive.border')}`,
        },
      },
    },
    variants: { size },
    defaultVariants: { size: 'md' },
  }
}

export const tipos = (valores) => `export interface DsAvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.size */ size?: ${valores('size')}
  /** data.src — URL de la foto; si falta o falla, cae a las iniciales o al icono */ src?: string
  /** data.name — nombre de la persona; da las iniciales y el nombre accesible */ name?: string
  /** state.status — disponibilidad; none no pinta el punto */ status?: 'none' | 'available' | 'unavailable' | 'inactive'
  /** accessibility.label — nombre accesible alternativo (si es distinto de data.name) */ label?: string
  /** accessibility.decorative — aria-hidden; el nombre ya está escrito al lado */ decorative?: boolean

  /** componentId */ 'data-testid'?: string
}
export declare const DsAvatar: ForwardRefExoticComponent<DsAvatarProps & RefAttributes<HTMLSpanElement>>`
