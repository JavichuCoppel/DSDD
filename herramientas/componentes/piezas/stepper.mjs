import fs from 'node:fs'
import { contrato as leerCampo } from '../recetas.mjs'

export const tema = { tipo: 'slotRecipes', clave: 'dsddStepper' }

export function receta(c, ref) {
  // El Stepper gestiona la orientación y el tamaño (del contrato de stepper).
  // El estado de cada paso (status, progress) viene del contrato de stepper-step —que es una parte, no un componente
  // vivo propio— y se aplica también aquí como variante, porque la receta del slot la compila el sistema del Stepper.
  const idStepper = 'stepper', idStep = 'stepper-step'
  const orientacion = leerCampo(c, 'orientation')
  const tamano = leerCampo(c, 'size')

  // Los valores de status y size vienen del contrato de stepper-step (leído una vez)
  const contratoStep = JSON.parse(fs.readFileSync(
    new URL('../../../fuente/componentes/stepper-step/stepper-step.contrato.json', import.meta.url), 'utf8'))
  const statusCampo = contratoStep.state.find((x) => x.name === 'status')
  const sizeCampo = contratoStep.config.find((x) => x.name === 'size')

  // ── Variante orientation ──────────────────────────────────────────────────
  const orientationVar = {}
  for (const o of orientacion.values) {
    if (o === 'horizontal') {
      orientationVar[o] = {
        container: { flexDirection: 'row', columnGap: ref(`${idStepper}.gap.horizontal`) },
        item: { flexDirection: 'column', alignItems: 'flex-start', flex: '1 1 0', minWidth: 0 },
        head: { flexDirection: 'row', width: '100%', alignItems: 'center' },
        // La línea llega al borde de su paso y el columnGap hace el hueco con el círculo siguiente: el mismo a los dos lados
        connector: { flex: '1 1 0', height: ref(`${idStep}.connector-width`), marginInlineStart: ref(`${idStepper}.gap.horizontal`), minWidth: 0 },
        progress: { height: '100%', top: 0, insetInlineStart: 0 },
        progressDot: { top: '50%', transform: 'translateY(-50%)' },
        text: { textAlign: 'start', maxWidth: '100%', overflowWrap: 'break-word' },
      }
    } else {
      // vertical
      orientationVar[o] = {
        container: { flexDirection: 'column' },
        item: { flexDirection: 'row', alignItems: 'flex-start' },
        // Estirada: la línea llega hasta el paso siguiente aunque el texto sea más alto
        head: { flexDirection: 'column', alignItems: 'center', alignSelf: 'stretch' },
        connector: { flex: '1 1 auto', width: ref(`${idStep}.connector-width`), minHeight: ref(`${idStepper}.gap.vertical`), marginBlock: ref(`${idStep}.connector-gap`) },
        progress: { width: '100%', top: 0, insetInlineStart: 0 },
        progressDot: { left: '50%', transform: 'translateX(-50%)' },
        text: { textAlign: 'start' },
      }
    }
  }

  // ── Variante size (del stepper-step) ─────────────────────────────────────
  const sizeVar = {}
  for (const s of sizeCampo.values) {
    sizeVar[s] = {
      indicator: {
        width: ref(`${idStep}.size.${s}.box`),
        height: ref(`${idStep}.size.${s}.box`),
        '& svg': { width: ref(`${idStep}.size.${s}.icon`), height: ref(`${idStep}.size.${s}.icon`) },
      },
      number: {
        fontSize: ref(`${idStep}.size.${s}.number-font-size`),
      },
      label: {
        fontSize: ref(`${idStep}.size.${s}.font-size`),
      },
      description: {
        fontSize: ref(`${idStep}.size.${s}.description-font-size`),
      },
      progressDot: {
        width: ref(`${idStep}.size.${s}.progress-dot`),
        height: ref(`${idStep}.size.${s}.progress-dot`),
      },
    }
  }

  // ── Variante status (del stepper-step) ───────────────────────────────────
  const statusVar = {}
  for (const st of statusCampo.values) {
    const bg = ref(`${idStep}.${st}.bg.default`)
    const border = ref(`${idStep}.${st}.border.default`)
    const connector = ref(`${idStep}.${st}.connector`)
    const labelColor = ref(`${idStep}.${st}.label.text.default`)
    statusVar[st] = {
      indicator: { bg, borderColor: border },
      connector: { bg: connector },
      label: { color: labelColor },
    }
    if (st === 'current') statusVar[st].label.fontWeight = ref(`${idStep}.current-font-weight`)
    if (st === 'complete') {
      statusVar[st].indicator['& svg'] = { color: ref(`${idStep}.complete.icon.default`) }
    }
    if (st === 'current') {
      statusVar[st].number = { color: ref(`${idStep}.current.text.default`) }
      statusVar[st].indicator['& svg'] = { color: ref(`${idStep}.current.text.default`) }
      statusVar[st].progress = { bg: ref(`${idStep}.current.progress`) }
      statusVar[st].progressDot = { bg: ref(`${idStep}.current.progress-dot`) }
    }
    if (st === 'pending') {
      statusVar[st].number = { color: ref(`${idStep}.pending.text.default`) }
      statusVar[st].indicator['& svg'] = { color: ref(`${idStep}.pending.text.default`) }
    }
  }

  // ── Compound variants: gap entre indicador y texto según orientación × size ─
  const compoundVariants = []
  for (const s of sizeCampo.values) {
    // horizontal: texto debajo del indicador (marginTop)
    compoundVariants.push({
      orientation: 'horizontal', size: s,
      css: {
        text: { marginTop: ref(`${idStep}.size.${s}.gap`) },
        // El punto, centrado en el final del avance
        progressDot: { insetInlineEnd: `calc(${ref(`${idStep}.size.${s}.progress-dot`)} / -2)` },
      },
    })
    // vertical: texto al lado del indicador, bajado content-offset para alinear su primera línea con él; paddingBottom lo gestiona el JSX
    // (no en el último paso)
    compoundVariants.push({
      orientation: 'vertical', size: s,
      css: {
        text: { marginInlineStart: ref(`${idStep}.size.${s}.gap`), paddingTop: ref(`${idStep}.size.${s}.content-offset`), paddingBottom: ref(`${idStepper}.gap.vertical`) },
        progressDot: { bottom: `calc(${ref(`${idStep}.size.${s}.progress-dot`)} / -2)` },
      },
    })
  }

  return {
    className: 'dsdd-stepper',
    slots: ['container', 'item', 'head', 'indicator', 'number', 'connector', 'progress', 'progressDot', 'text', 'label', 'description'],
    base: {
      container: {
        display: 'flex', listStyle: 'none', padding: 0, margin: 0,
        fontFamily: ref(`${idStep}.font-family`),
        lineHeight: ref(`${idStep}.line-height`),
      },
      item: { display: 'flex', position: 'relative' },
      head: { display: 'flex', flexShrink: 0 },
      indicator: {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        borderRadius: ref(`${idStep}.radius`),
        borderWidth: ref(`${idStep}.border-width`),
        borderStyle: 'solid',
        overflow: 'hidden',
      },
      number: {
        fontWeight: ref(`${idStep}.number-font-weight`),
        lineHeight: 1,
      },
      connector: {
        position: 'relative',
        flexShrink: 0,
      },
      progress: {
        position: 'absolute',
      },
      progressDot: {
        position: 'absolute',
        borderRadius: '50%',
      },
      text: {
        display: 'flex', flexDirection: 'column',
        fontWeight: ref(`${idStep}.font-weight`),
      },
      label: {},
      description: {
        color: ref(`${idStep}.description.text.default`),
        fontWeight: ref(`${idStep}.description-font-weight`),
      },
    },
    variants: {
      orientation: orientationVar,
      size: sizeVar,
      status: statusVar,
    },
    compoundVariants,
    defaultVariants: {
      orientation: orientacion.default,
      size: sizeCampo.default,
      status: statusCampo.default,
    },
  }
}

export function tipos(valores) {
  // Para que el validador compruebe DsStepperProps contra el contrato de stepper,
  // los campos de stepper-step van en DsStepperStepProps —la parte no tiene historia web propia,
  // pero su interfaz se declara aquí para que el paquete la exporte.
  return `export interface DsStepperProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** config.size */ size?: ${valores('size')}
  /** config.orientation */ orientation?: ${valores('orientation')}
  /** state.currentStep */ currentStep?: number
  /** state.stepProgress */ stepProgress?: number
  /** accessibility.label: etiqueta del proceso para los lectores de pantalla */ 'aria-label': string
  /** Solo en web: los pasos del proceso, entre 2 y 6 DsStepper.Step */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsStepperStepProps {
  /** data.label: el nombre del paso, de una a tres palabras */ label: string
  /** data.icon: el icono (un elemento, de la biblioteca del DSDD) que sustituye al número en el paso actual y los pendientes */ icon?: ReactNode
  /** data.description: texto de apoyo del paso */ description?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsStepper: ForwardRefExoticComponent<DsStepperProps & RefAttributes<HTMLOListElement>> & {
  /** El paso del Stepper. Solo como hijo directo de DsStepper. */
  Step: ForwardRefExoticComponent<DsStepperStepProps & RefAttributes<HTMLLIElement>>
}`
}
