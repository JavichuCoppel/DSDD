// ============================================================
// piezas/alert.mjs — El Alert del DSDD: su receta de Chakra y sus tipos (CDS-T116 F5, tanda T4)
//
// compilar.mjs la descubre por el directorio. Exporta: `tema`, `receta(c, ref)` y `tipos(valores)`.
//
// Cerrar es un DsIconButton tertiary-neutral sm y el enlace, un DsLink md (regla 31 de /dsdd): esta receta no tiene tokens para
// ellos. Solo coloca cerrar: centra su icono con el icono de tipo (alert.web.md, «Área táctil y texto»).
// ============================================================

import { contrato } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddAlert' }

export function receta(c, ref) {
  const id = 'alert', variante = contrato(c, 'variant')
  const variant = {}
  for (const v of variante.values) {
    const g = variante.tokenGroups[v]
    variant[v] = {
      root: { bg: ref(`${g}.bg.default`), borderColor: ref(`${g}.border.default`), color: ref(`${g}.text.default`) },
      indicator: { color: ref(`${g}.icon.default`) },
    }
  }
  const icono = ref(`${id}.icon-size`)
  return {
    className: 'dsdd-alert',
    slots: ['root', 'indicator', 'content', 'title', 'description', 'close'],
    base: {
      root: {
        display: 'flex', alignItems: 'flex-start', gap: ref(`${id}.gap`), width: '100%',
        minWidth: ref(`${id}.min-width`), maxWidth: ref(`${id}.max-width`),
        paddingBlock: ref(`${id}.padding-vertical`), paddingInline: ref(`${id}.padding-horizontal`),
        borderRadius: ref(`${id}.radius`), borderWidth: ref(`${id}.border-width`), borderStyle: 'solid',
        fontFamily: ref(`${id}.font-family`), fontSize: ref(`${id}.font-size`), fontWeight: ref(`${id}.font-weight`), lineHeight: ref(`${id}.line-height`),
      },
      indicator: { display: 'inline-flex', flexShrink: 0, width: icono, height: icono, '& svg': { width: icono, height: icono } },
      // Título, mensaje y enlace: una columna que baja alert.content-offset para alinear su primera línea con el icono
      content: {
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: ref(`${id}.content-gap`), flex: '1 1 auto', minWidth: 0,
        paddingTop: ref(`${id}.content-offset`),
      },
      title: {
        fontFamily: ref(`${id}.title.font-family`), fontSize: ref(`${id}.title.font-size`), fontWeight: ref(`${id}.title.font-weight`),
        lineHeight: ref(`${id}.title.line-height`), color: ref(`${id}.title.text.default`),
      },
      description: { overflowWrap: 'anywhere' },
      // Cerrar (un DsIconButton sm) centra su icono en el alto del icono de tipo: sube y baja la mitad de lo que mide de más
      close: { display: 'inline-flex', flexShrink: 0, marginBlock: `calc((${icono} - ${ref('icon-button.size.sm.height')}) / 2)` },
    },
    variants: { variant },
    defaultVariants: { variant: variante.default },
  }
}

export const tipos = (valores) => `export interface DsAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** config.variant: el icono y los colores */ variant?: ${valores('variant')}
  /** data.title: encima del mensaje; es texto, no un encabezado */ title?: ReactNode
  /** data.message */ message: ReactNode
  /** data.linkLabel: el texto del enlace, un DsLink md */ linkLabel?: string
  /** Solo en web: el destino del enlace; sin él, el enlace no navega y solo emite onLinkPress */ linkHref?: string
  /** bindings.open: controlado; con false no se pinta */ open?: boolean
  /** bindings.open sin controlar: el valor inicial */ defaultOpen?: boolean
  /** events.onClose: al pulsar cerrar (el aviso de cambio de bindings.open, que pasa a false) */ onClose?: () => void
  /** events.onLinkPress: al pulsar el enlace */ onLinkPress?: () => void
  /** config.showIcon */ showIcon?: boolean
  /** config.dismissible: pinta cerrar, un DsIconButton tertiary-neutral sm */ dismissible?: boolean
  /** accessibility.closeLabel: el nombre accesible de cerrar */ closeLabel?: string
  /** Solo en web: el rol de la raíz, status por defecto, que no interrumpe. Pasa "alert" cuando el aviso aparece tras una acción de la persona (enviar un formulario con error): se anuncia en cuanto aparece */ role?: 'status' | 'alert'
  /** componentId */ 'data-testid'?: string
}
export declare const DsAlert: ForwardRefExoticComponent<DsAlertProps & RefAttributes<HTMLDivElement>>
`
