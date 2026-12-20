// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».
import type { ReactNode, ReactElement, ChangeEvent, FocusEvent, MouseEventHandler, ButtonHTMLAttributes, HTMLAttributes, ForwardRefExoticComponent, RefAttributes, ElementType } from 'react'
import type { SystemContext } from '@chakra-ui/react'

export declare const dsddSystem: SystemContext
/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase `dark` en un antepasado. */
export declare function DsProvider(props: { children?: ReactNode }): ReactElement

type Nativos = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'disabled'>

export interface DsAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'> {
  /** bindings.value: los value de las secciones abiertas (modo controlado) */ value?: string[]
  /** Solo en web: las secciones abiertas al empezar, sin controlarlas; sin ella, todas cerradas */ defaultValue?: string[]
  /** events.onValueChange: se llama con la lista nueva al abrir o cerrar una sección; no con disabled */ onValueChange?: (valores: string[]) => void
  /** config.size: lo toman todas las secciones */ size?: "sm" | "md" | "lg"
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
}
export interface DsAlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** config.variant: el icono y los colores */ variant?: "info" | "success" | "error" | "warning"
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

export interface DsAnnouncementBarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** config.variant */ variant?: "brand" | "promotion"
  /** data.message: el anuncio; un emoji al final no entra en el nombre accesible */ message: string
  /** data.linkLabel: lo que pasa al pulsar; con ella, la franja entera se pulsa */ linkLabel?: string
  /** data.href: adónde lleva la franja; sin él, solo emite onPress */ href?: string
  /** events.onPress: al pulsar la franja, solo con linkLabel */ onPress?: (evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** accessibility.label: el nombre de la región */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsAnnouncementBar: ForwardRefExoticComponent<DsAnnouncementBarProps & RefAttributes<HTMLElement>>

export interface DsAvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.size */ size?: "sm" | "md" | "lg"
  /** data.src — URL de la foto; si falta o falla, cae a las iniciales o al icono */ src?: string
  /** data.name — nombre de la persona; da las iniciales y el nombre accesible */ name?: string
  /** state.status — disponibilidad; none no pinta el punto */ status?: 'none' | 'available' | 'unavailable' | 'inactive'
  /** accessibility.label — nombre accesible alternativo (si es distinto de data.name) */ label?: string
  /** accessibility.decorative — aria-hidden; el nombre ya está escrito al lado */ decorative?: boolean

  /** componentId */ 'data-testid'?: string
}
export declare const DsAvatar: ForwardRefExoticComponent<DsAvatarProps & RefAttributes<HTMLSpanElement>>
export interface DsBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: "neutral" | "info" | "success" | "warning" | "error" | "promotion"
  /** config.appearance: con promotion se queda en subtle (restricción del contrato) */ appearance?: "subtle" | "plain"
  /** data.label y, antes, data.icon: el texto y el icono como hijos */ children?: ReactNode
  /** accessibility.label: el nombre para el lector de pantalla cuando la etiqueta sola no se entiende */ accessibilityLabel?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsBadge: ForwardRefExoticComponent<DsBadgeProps & RefAttributes<HTMLSpanElement>>

export interface DsBreadcrumbLevel {
  /** El nombre del nivel: el mismo que el título de la página a la que lleva */ label: string
  /** Su destino */ href: string
}
export interface DsBreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Solo en web: los niveles superiores (la parte links), de la portada a la página madre; cada uno se pinta con DsLink */ items: DsBreadcrumbLevel[]
  /** data.currentLabel: la página actual, al final, sin enlace y con aria-current */ currentLabel: string
  /** config.size: también el de cada DsLink */ size?: "sm" | "md" | "lg"
  /** accessibility.label: el nombre de la región de navegación */ 'aria-label'?: string
  /** Solo en web: al pulsar un nivel, con su destino y el evento, para navegar con un enrutador */ onLinkPress?: (href: string, evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsBreadcrumb: ForwardRefExoticComponent<DsBreadcrumbProps & RefAttributes<HTMLElement>>

export interface DsButtonProps extends Nativos {
  /** config.variant */ variant?: "primary" | "secondary" | "secondary-neutral" | "secondary-inverse" | "tertiary" | "danger"
  /** config.size */ size?: "sm" | "md" | "lg"
  /** data.label y, antes y después, data.startIcon y data.endIcon */ children?: ReactNode
  /** state.loading */ loading?: boolean
  /** data.loadingText */ loadingText?: ReactNode
  /** state.disabled */ disabled?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** accessibility.label: el nombre accesible cuando tiene que ser distinto de data.label */ 'aria-label'?: string
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** Solo en web: lado del indicador de carga */ spinnerPlacement?: 'start' | 'end'
  /** Solo en web: aplica el estilo a un hijo (un enlace) */ asChild?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsButton: ForwardRefExoticComponent<DsButtonProps & RefAttributes<HTMLButtonElement>>

export interface DsCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  /** config.variant: borde (outline) o sombra (elevated); la que se pulsa, siempre outline */ variant?: "outline" | "elevated"
  /** config.padding: relleno y separación entre partes */ padding?: "sm" | "md" | "lg"
  /** config.pressable: toda la tarjeta se pulsa, con el enlace en su título */ pressable?: boolean
  /** Solo en web: con pressable, el destino; el enlace del título es un a en vez de un button */ href?: string
  /** state.disabled: una tarjeta que se pulsa deja de pulsarse y se atenúa */ disabled?: boolean
  /** events.onPress: al pulsar una tarjeta con pressable */ onPress?: MouseEventHandler<HTMLElement>
  /** accessibility.label: el nombre accesible cuando no hay título o tiene que ser otro */ 'aria-label'?: string
  /** componentId: en la raíz */ 'data-testid'?: string
  /** Solo en web: las partes, DsCard.Header, DsCard.Body y DsCard.Footer, en ese orden */ children?: ReactNode
}
/** Solo en web: las partes de la anatomía (header, body y actions) y el título de la cabecera, que nombra la tarjeta */
export interface DsCardParteProps extends HTMLAttributes<HTMLDivElement> {
  /** Solo en web: lo que pone quien la usa */ children?: ReactNode
}
export interface DsCardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Solo en web: el nivel del título según la página; h3 por defecto */ as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Solo en web: el texto del título, el nombre de la tarjeta */ children?: ReactNode
}
export declare const DsCard: ForwardRefExoticComponent<DsCardProps & RefAttributes<HTMLDivElement>> & {
  Header: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Body: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Footer: ForwardRefExoticComponent<DsCardParteProps & RefAttributes<HTMLDivElement>>
  Title: ForwardRefExoticComponent<DsCardTitleProps & RefAttributes<HTMLHeadingElement>>
}

export interface DsCarouselProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  /** data.title: el título de la selección; es el nombre accesible del carrusel */ title?: string
  /** data.seeAllLabel: el texto del enlace al listado completo; sin él, no hay enlace */ seeAllLabel?: string
  /** Solo en web: la dirección del listado completo, el href de «Ver todo» */ seeAllHref?: string
  /** config.variant: una cada vez (single) o varias que se desplazan por páginas (multiple) */ variant?: "single" | "multiple"
  /** config.autoplay: solo en single, la página avanza sola y se pinta la pausa */ autoplay?: boolean
  /** config.interval: milisegundos de cada diapositiva con autoplay, desde el mínimo del contrato */ interval?: number
  /** config.showArrows: las flechas anterior y siguiente; en single van siempre */ showArrows?: boolean
  /** bindings.page: la página que se ve, de 1 en adelante (modo controlado) */ page?: number
  /** Solo en web: la página al empezar, sin controlarla */ defaultPage?: number
  /** bindings.paused: el avance automático detenido por la persona (modo controlado) */ paused?: boolean
  /** Solo en web: detenido al empezar, sin controlarlo */ defaultPaused?: boolean
  /** events.onPageChange: se llama con la página nueva */ onPageChange?: (pagina: number) => void
  /** events.onPausedChange: se llama con true al detener y false al reanudar */ onPausedChange?: (detenido: boolean) => void
  /** events.onSeeAll: se llama al pulsar «Ver todo» */ onSeeAll?: () => void
  /** accessibility.label: el nombre accesible sin título */ 'aria-label'?: string
  /** accessibility.previousLabel: el nombre de la flecha anterior */ previousLabel?: string
  /** accessibility.nextLabel: el nombre de la flecha siguiente */ nextLabel?: string
  /** accessibility.pauseLabel: el nombre de la pausa mientras avanza */ pauseLabel?: string
  /** accessibility.resumeLabel: el nombre de la pausa cuando está detenido */ resumeLabel?: string
  /** Solo en web: las diapositivas, una por hijo */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export declare const DsCarousel: ForwardRefExoticComponent<DsCarouselProps & RefAttributes<HTMLElement>>
export interface DsCheckboxGroupProps extends Omit<HTMLAttributes<HTMLFieldSetElement>, 'children'> {
  /** data.label (leyenda del grupo, obligatoria) */ label: string
  /** data.selectAllLabel (etiqueta de la casilla madre, obligatoria con config.selectAll) */ selectAllLabel?: string
  /** data.helperText */ helperText?: string
  /** data.errorText (obligatorio con state.invalid) */ errorText?: string
  /** bindings.value */ value?: string[]
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string[]
  /** events.onValueChange */ onValueChange?: (value: string[]) => void
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.orientation */ orientation?: "vertical" | "horizontal"
  /** config.labelHidden */ labelHidden?: boolean
  /** config.selectAll */ selectAll?: boolean
  /** config.required */ required?: boolean
  /** state.invalid */ invalid?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** componentId */ 'data-testid'?: string
  /** Solo en web */ children: ReactNode
}
export declare const DsCheckboxGroup: ForwardRefExoticComponent<DsCheckboxGroupProps & RefAttributes<HTMLFieldSetElement>>

export interface DsCheckboxProps extends Omit<HTMLAttributes<HTMLLabelElement>, 'children'> {
  /** data.label (texto de la opción, obligatorio) */ label: string
  /** data.value (identificador dentro de un CheckboxGroup) */ value?: string
  /** data.helperText */ helperText?: string
  /** data.errorText (obligatorio con state.invalid) */ errorText?: string
  /** bindings.checked */ checked?: boolean | 'indeterminate'
  /** Solo en web: valor inicial sin controlarlo */ defaultChecked?: boolean
  /** events.onCheckedChange */ onCheckedChange?: (checked: boolean) => void
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.labelHidden */ labelHidden?: boolean
  /** config.required */ required?: boolean
  /** state.indeterminate */ indeterminate?: boolean
  /** state.invalid */ invalid?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** Solo en web */ name?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsCheckbox: ForwardRefExoticComponent<DsCheckboxProps & RefAttributes<HTMLLabelElement>>

export interface DsCoachmarkProps {
  /** data.totalSteps: el número de pasos del recorrido */ totalSteps: number
  /** data.title: el nombre accesible */ title?: ReactNode
  /** data.description */ description?: ReactNode
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange: el valor nuevo (false al cerrar, con Escape, cerrar o «Entendido») */ onOpenChange?: (abierto: boolean) => void
  /** bindings.currentStep (modo controlado), desde 1 */ currentStep?: number
  /** Solo en web: el paso inicial sin controlarlo */ defaultCurrentStep?: number
  /** events.onStepChange: el paso nuevo */ onStepChange?: (paso: number) => void
  /** config.placement */ placement?: "top" | "bottom" | "start" | "end"
  /** config.align */ align?: "start" | "center" | "end"
  /** accessibility.label: el nombre accesible si no hay título */ 'aria-label'?: string
  /** accessibility.stepLabel: lo que anuncia el lector al cambiar de paso; sin ella, «Paso 2 de 5» */ stepLabel?: string
  /** accessibility.closeLabel: el nombre accesible de cerrar */ closeLabel?: string
  /** Solo en web: la etiqueta de anterior */ previousLabel?: string
  /** Solo en web: la etiqueta de siguiente */ nextLabel?: string
  /** Solo en web: la etiqueta de siguiente en el último paso */ finishLabel?: string
  /** Solo en web: el elemento señalado, un único elemento que acepta una ref (Popover.Anchor asChild) */ children: ReactElement
  /** componentId, en la tarjeta (Popover.Content) */ 'data-testid'?: string
}
export declare const DsCoachmark: ForwardRefExoticComponent<DsCoachmarkProps & RefAttributes<HTMLDivElement>>

export interface DsCountdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** data.endsAt: fecha/hora ISO 8601 de fin del plazo (obligatorio) */ endsAt: string
  /** data.label: texto visible del componente, como "Termina en" (obligatorio) */ label: string
  /** data.endedText: texto que se muestra al llegar a cero, en un role="status" */ endedText?: string
  /** config.variant */ variant?: "boxed" | "inline"
  /** config.size */ size?: "md" | "lg"
  /** config.seconds: cuándo mostrar segundos: last-hour=solo en la última hora, always=siempre, never=nunca */ seconds?: "last-hour" | "always" | "never"
  /** config.pausable: si se muestra el botón de pausa */ pausable?: boolean
  /** bindings.paused: pausa el tic de la pantalla (el plazo real sigue corriendo) */ paused?: boolean
  /** events.onPausedChange: se llama al pulsar el botón de pausa/reanudar */ onPausedChange?: (pausado: boolean) => void
  /** events.onEnd: se llama al llegar a cero */ onEnd?: () => void
  /** accessibility.pauseLabel: aria-label del botón de pausa */ pauseLabel?: string
  /** accessibility.resumeLabel: aria-label del botón de reanudar */ resumeLabel?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsCountdown: ForwardRefExoticComponent<DsCountdownProps & RefAttributes<HTMLDivElement>>
export interface DsCounterBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** config.variant */ variant?: "number" | "dot"
  /** config.placement */ placement?: "anchored" | "inline"
  /** config.max — cifra tope; por encima escribe «max+» */ max?: number
  /** data.count — cuántos elementos hay; con 0 no se pinta nada */ count?: number
  /** accessibility.label — texto que el lector anuncia en lugar del ancla */ accessibilityLabel?: string
  /** Solo en web — el elemento del ancla (anchored) o el texto previo (inline) */ children?: React.ReactNode

  /** componentId */ 'data-testid'?: string
}
export declare const DsCounterBadge: ForwardRefExoticComponent<DsCounterBadgeProps & RefAttributes<HTMLSpanElement>>
export interface DsDatePickerProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: string
  /** data.errorText */ errorText?: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.displayFormat */ displayFormat?: "long" | "short"
  /** config.unavailableDates (AAAA-MM-DD) */ unavailableDates?: string[]
  /** config.required */ required?: boolean
  /** config.min (AAAA-MM-DD) */ min?: string
  /** config.max (AAAA-MM-DD) */ max?: string
  /** bindings.value (AAAA-MM-DD o '') */ value?: string
  /** Solo en web: valor inicial sin controlarlo (AAAA-MM-DD o '') */ defaultValue?: string
  /** bindings.open */ open?: boolean
  /** Solo en web: estado inicial del calendario sin controlarlo */ defaultOpen?: boolean
  /** events.onValueChange (AAAA-MM-DD o '') */ onValueChange?: (valor: string) => void
  /** events.onOpenChange */ onOpenChange?: (abierto: boolean) => void
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.calendarButtonLabel */ calendarButtonLabel?: string
  /** accessibility.previousMonthLabel */ previousMonthLabel?: string
  /** accessibility.nextMonthLabel */ nextMonthLabel?: string
  /** Solo en web: nombre para el formulario HTML (AAAA-MM-DD) */ name?: string
  /** Solo en web: id del input (si no, uno propio) */ id?: string
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsDatePicker: ForwardRefExoticComponent<DsDatePickerProps & RefAttributes<HTMLInputElement>>

export interface DsDescriptionListProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  /** data.title: el título visible, encima de las filas; nombra la lista (aria-labelledby) */ title?: string
  /** Solo en web: el elemento del título, el encabezado del nivel que toque en la página */ titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** config.size: el relleno de todas sus filas */ size?: "sm" | "md"
  /** config.orientation: término y valor en dos columnas o uno encima del otro, en todas sus filas */ orientation?: "horizontal" | "vertical"
  /** config.valueAlign: solo en horizontal, el valor al principio o al final de su columna */ valueAlign?: "start" | "end"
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
  /** config.valueType: un texto o un importe (DsPrice) */ valueType?: "text" | "price"
  /** config.action: nada, un DsLink md o un DsIconButton tertiary-neutral sm al final, en otro dd */ action?: "none" | "link" | "icon-button"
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

export interface DsDisplayProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** config.color */ color?: "default" | "inverse"
  /** config.align */ align?: "start" | "center" | "end"
  /** data.text */ children?: ReactNode
  /** Solo en web: sobreescribe la etiqueta semántica (h1 por defecto, uno por pantalla) */ as?: ElementType
  /** componentId */ 'data-testid'?: string
}
export declare const DsDisplay: ForwardRefExoticComponent<DsDisplayProps & RefAttributes<HTMLHeadingElement>>

export interface DsDividerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: "subtle" | "strong"
  /** config.orientation: en vertical lleva aria-orientation="vertical" y toma el alto de su fila */ orientation?: "horizontal" | "vertical"
  /** config.inset: el margen de la línea, con divider.inset */ inset?: "none" | "start" | "both"
  /** componentId */ 'data-testid'?: string
}
export declare const DsDivider: ForwardRefExoticComponent<DsDividerProps & RefAttributes<HTMLSpanElement>>

export interface DsDrawerProps {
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

export interface DsEmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /** config.size: lg en una pantalla entera; sm dentro de una sección o una tarjeta, con acciones sm */ size?: "sm" | "lg"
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

export interface DsHeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** config.level · el estilo tipográfico y la etiqueta semántica por defecto */ level?: "header-1" | "header-2" | "header-3" | "subheader-1" | "subheader-2"
  /** config.color */ color?: "default" | "inverse"
  /** config.align */ align?: "start" | "center" | "end"
  /** data.text */ children?: ReactNode
  /** Solo en web: sobreescribe la etiqueta semántica (h1-h6) manteniendo el estilo visual del nivel */ as?: ElementType
  /** componentId */ 'data-testid'?: string
}
export declare const DsHeading: ForwardRefExoticComponent<DsHeadingProps & RefAttributes<HTMLHeadingElement>>

export interface DsIconButtonProps extends Omit<Nativos, 'aria-label'> {
  /** data.label: el nombre accesible y el texto del Tooltip. Obligatorio. */ 'aria-label': string
  /** data.icon */ children: ReactNode
  /** data.selectedIcon: el icono mientras está activado */ selectedIcon?: ReactNode
  /** config.variant */ variant?: "primary" | "secondary" | "secondary-neutral" | "tertiary-neutral" | "tertiary-inverse" | "danger" | "elevated"
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.toggleable: solo en tertiary-neutral y elevated */ toggleable?: boolean
  /** bindings.selected */ selected?: boolean
  /** events.onPress */ onClick?: MouseEventHandler<HTMLButtonElement>
  /** events.onSelectedChange */ onSelectedChange?: (seleccionado: boolean) => void
  /** accessibility.hint: una pista que no está en pantalla, enlazada con aria-describedby */ hint?: string
  /** state.loading */ loading?: boolean
  /** state.disabled */ disabled?: boolean
  /** Solo en web: el Tooltip con data.label al pasar el cursor y con el teclado */ tooltip?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsIconButton: ForwardRefExoticComponent<DsIconButtonProps & RefAttributes<HTMLButtonElement>>

export interface DsImageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onLoad' | 'onError'> {
  /** data.src: la dirección; vacía o si falla, el marco enseña el icono de respaldo */ src?: string
  /** data.alt: el texto alternativo; obligatorio salvo con config.decorative */ alt?: string
  /** config.aspectRatio: la proporción del marco, ancho y alto */ aspectRatio?: "1-1" | "3-2" | "2-1"
  /** config.fit: cover la recorta para llenar el marco; contain la enseña entera */ fit?: "cover" | "contain"
  /** config.decorative: alt="" y, sin imagen, el marco con aria-hidden; no admite alt */ decorative?: boolean
  /** Solo en web: carga diferida o inmediata del img nativo (lazy fuera de la primera pantalla) */ loading?: 'lazy' | 'eager'
  /** Solo en web: la prioridad de descarga del img nativo (high en la foto principal de una página de producto) */ fetchPriority?: 'high' | 'low' | 'auto'
  /** Solo en web: las fuentes alternativas del img nativo, por ancho o densidad */ srcSet?: string
  /** Solo en web: el ancho que ocupará la imagen, para elegir de srcSet */ sizes?: string
  /** Solo en web: el load nativo del img, además del fundido */ onLoad?: (evento: Event) => void
  /** Solo en web: el error nativo del img, además del respaldo */ onError?: (evento: Event) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsImage: ForwardRefExoticComponent<DsImageProps & RefAttributes<HTMLDivElement>>

export interface DsLinkProps extends Omit<HTMLAttributes<HTMLAnchorElement>, 'children' | 'onClick'> {
  /** data.href: el destino. Obligatorio, salvo con asChild (lo lleva el enlace hijo); con disabled no se pinta */ href?: string
  /** data.label: el texto del enlace, como hijo */ children?: ReactNode
  /** data.startIcon: un icono de la biblioteca del DSDD, como elemento, antes del texto */ startIcon?: ReactNode
  /** data.endIcon: un icono de la biblioteca del DSDD, como elemento, después del texto */ endIcon?: ReactNode
  /** config.size */ size?: "sm" | "md" | "lg"
  /** state.disabled: sin href, con aria-disabled, fuera del orden de tabulación y sin onPress */ disabled?: boolean
  /** events.onPress: recibe el destino (data.href) y el evento del clic; preventDefault() deja la navegación a quien lo usa */ onPress?: (href: string, evento: Parameters<MouseEventHandler<HTMLAnchorElement>>[0]) => void
  /** Solo en web: el clic nativo, antes de onPress; con disabled no se llama */ onClick?: MouseEventHandler<HTMLAnchorElement>
  /** accessibility.label: el nombre accesible cuando el texto no basta fuera de contexto; empieza por el texto visible */ 'aria-label'?: string
  /** Solo en web: abrir en otra pestaña; con _blank, rel lleva noopener y noreferrer */ target?: '_self' | '_blank'
  /** Solo en web: la relación con el destino */ rel?: string
  /** Solo en web: descarga el archivo en vez de abrirlo */ download?: boolean | string
  /** Solo en web: aplica el enlace al hijo, el enlace de un enrutador (Next.js, React Router) */ asChild?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsLink: ForwardRefExoticComponent<DsLinkProps & RefAttributes<HTMLAnchorElement>>

export interface DsListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'children' | 'onClick'> {
  /** config.size: alto, relleno y textos de la fila; el DsAvatar, el DsCheckbox y el DsSwitch toman el mismo */ size?: "sm" | "md" | "lg"
  /** config.leading: qué va al inicio */ leading?: "none" | "icon" | "avatar" | "image"
  /** data.leadingIcon: con leading icon, un icono de la librería del DSDD, como elemento; decorativo */ leadingIcon?: ReactNode
  /** Solo en web: con leading avatar o image, el DsAvatar o la DsImage, con su propia API; la fila les pone el tamaño */ leadingContent?: ReactElement
  /** data.overline: la línea de contexto encima del título */ overline?: string
  /** data.label: el título de la fila y su nombre accesible */ label: string
  /** data.description: el texto de apoyo, debajo del título */ description?: string
  /** data.trailingText: el dato corto al final; solo con trailing none o chevron */ trailingText?: string
  /** config.trailing: qué va al final y qué hace la fila */ trailing?: "none" | "chevron" | "checkbox" | "switch"
  /** bindings.checked: con trailing checkbox o switch, marcado o encendido (controlado) */ checked?: boolean
  /** Solo en web: el valor inicial de checked sin controlarlo */ defaultChecked?: boolean
  /** events.onCheckedChange: al pulsar la fila con casilla o interruptor, con el valor nuevo */ onCheckedChange?: (checked: boolean) => void
  /** events.onPress: al pulsar la fila con trailing chevron */ onPress?: MouseEventHandler<HTMLElement>
  /** Solo en web: con trailing chevron, el destino; la fila es un enlace (a) en vez de un botón */ href?: string
  /** config.divider: un DsDivider subtle al pie de la fila */ divider?: boolean
  /** state.disabled: no se pulsa ni cambia, y el foco la salta */ disabled?: boolean
  /** accessibility.label: el nombre accesible cuando tiene que ser distinto del título */ 'aria-label'?: string
  /** componentId: en el li */ 'data-testid'?: string
}
export declare const DsListItem: ForwardRefExoticComponent<DsListItemProps & RefAttributes<HTMLLIElement>>

export interface DsModalProps {
  /** data.title: su nombre accesible */ title?: ReactNode
  /** data.description */ description?: ReactNode
  /** config.variant: el icono del tipo delante del título */ variant?: "default" | "info" | "success" | "warning" | "error"
  /** config.size: el ancho máximo de la caja */ size?: "sm" | "md" | "lg"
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

export interface DsNumberFieldProps {
  /** data.label */ label: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.buttons */ buttons?: "sides" | "end"
  /** config.removable */ removable?: boolean
  /** config.min */ min?: number
  /** config.max */ max?: number
  /** config.step */ step?: number
  /** bindings.value */ value?: number
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: number
  /** events.onValueChange */ onValueChange?: (valor: number) => void
  /** events.onRemove (solo con config.removable en el mínimo) */ onRemove?: () => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** data.helperText */ helperText?: ReactNode
  /** data.warningText */ warningText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** state.warning */ warning?: boolean
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.decrementLabel */ decrementLabel?: string
  /** accessibility.incrementLabel */ incrementLabel?: string
  /** accessibility.removeLabel */ removeLabel?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
  /** Solo en web: si es campo requerido en el formulario */ required?: boolean
}
export declare const DsNumberField: ForwardRefExoticComponent<DsNumberFieldProps & RefAttributes<HTMLInputElement>>

export interface DsPaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> {
  /** data.totalPages: cuántas páginas hay, un entero; con 1 o menos no se pinta nada */ totalPages: number
  /** bindings.page: la página que se ve (modo controlado), de 1 a la última; fuera de ese rango se lleva al más cercano */ page?: number
  /** Solo en web: la página del principio sin controlarla; sin ella, la 1 */ defaultPage?: number
  /** events.onPageChange: se llama con la página nueva; no al pulsar la actual ni una flecha deshabilitada */ onPageChange?: (pagina: number) => void
  /** config.variant */ variant?: "numbered" | "compact"
  /** config.size: el alto de los números y de las flechas */ size?: "sm" | "md"
  /** config.siblingCount: páginas a cada lado de la actual en numbered; un entero de 0 en adelante */ siblingCount?: number
  /** config.fullWidth: ocupa el ancho de su contenedor */ fullWidth?: boolean
  /** accessibility.label: nombre accesible de la región de navegación; por defecto «Paginación» */ 'aria-label'?: string
  /** Solo en web: la dirección de cada página; con ella, cada número y cada flecha es un enlace */ getHref?: (pagina: number) => string
  /** Solo en web: lo que quien lo usa pone en el número de una página (su componentId, su nombre accesible, deshabilitarlo) */ getItemProps?: (pagina: number) => DsPaginationItemProps | undefined
  /** componentId */ 'data-testid'?: string
}
export interface DsPaginationItemProps {
  /** componentId */ 'data-testid'?: string
  /** accessibility.label: nombre accesible del número; por defecto «Página» y el número */ 'aria-label'?: string
  /** state.disabled: no se puede pulsar, por ejemplo mientras carga la página pedida */ disabled?: boolean
}
export declare const DsPagination: ForwardRefExoticComponent<DsPaginationProps & RefAttributes<HTMLElement>> & {
  /** Un número de página (pagination-item, partOf: pagination). Lo pinta el Pagination, con su data.page, su config.size y su
   * state.selected; quien lo usa le pasa sus props con getItemProps. */
  Item: ForwardRefExoticComponent<DsPaginationItemProps & { page: number } & RefAttributes<HTMLElement>>
}
export interface DsPinFieldProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.type */ type?: "numeric" | "alphanumeric"
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.length: de 4 a 8 */ length?: number
  /** config.mask */ mask?: boolean
  /** config.autocomplete */ autoComplete?: string
  /** bindings.value (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** events.onComplete */ onComplete?: (valor: string) => void
  /** state.invalid */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.positionLabel: plantilla con {posición} y {total} */ positionLabel?: string
  /** Solo en web: nombre en el formulario HTML */ name?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsPinField: ForwardRefExoticComponent<DsPinFieldProps & RefAttributes<HTMLInputElement>>

export interface DsPriceProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** config.variant */ variant?: "regular" | "sale" | "range" | "pending"
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.negative — solo en regular: el importe resta */ negative?: boolean
  /** data.value — el precio principal */ value?: number
  /** data.maxValue — precio máximo (range) */ maxValue?: number
  /** data.previousValue — precio anterior (sale) */ previousValue?: number
  /** data.discountPercent — porcentaje de descuento (sale) */ discountPercent?: number

  /** componentId */ 'data-testid'?: string
}
export declare const DsPrice: ForwardRefExoticComponent<DsPriceProps & RefAttributes<HTMLSpanElement>>
export interface DsProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** data.label: qué se está completando; es también el nombre accesible de la barra */ label?: string
  /** data.valueText: el valor en palabras («Paso 2 de 4») */ valueText?: string
  /** data.value: cuánto se ha completado, de 0 a config.max */ value?: number
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.showValue: pinta el valor a la derecha de la etiqueta */ showValue?: boolean
  /** config.max: el valor que completa la barra */ max?: number
  /** state.indeterminate */ indeterminate?: boolean
  /** accessibility.label: nombre accesible cuando no hay etiqueta visible */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsProgressBar: ForwardRefExoticComponent<DsProgressBarProps & RefAttributes<HTMLDivElement>>

export interface DsRadioGroupProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo, encima de las opciones */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.orientation */ orientation?: "vertical" | "horizontal"
  /** config.labelHidden: oculta la leyenda visualmente (sigue siendo el nombre accesible) */ labelHidden?: boolean
  /** config.required: exige que se elija una opción antes de enviar */ required?: boolean
  /** state.invalid: fuerza el estado de error desde fuera */ invalid?: boolean
  /** state.disabled: desactiva todo el grupo */ disabled?: boolean
  /** bindings.value: valor seleccionado (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el value del radio elegido */ onValueChange?: (valor: string) => void
  /** accessibility.label: nombre accesible alternativo (si se omite, usa data.label) */ 'aria-label'?: string
  /** accessibility.hint: pista adicional enlazada con aria-describedby */ hint?: string
  /** Solo en web: nombre del grupo en el formulario nativo */ name?: string
  /** Solo en web: los radios del grupo, como DsRadioGroup.Radio */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsRadioGroupRadioProps {
  /** data.value: el valor que aporta al grupo al seleccionarse */ value: string
  /** data.label: texto de la opción */ label: string
  /** data.helperText: aclaración extra bajo la etiqueta de la opción */ helperText?: string
  /** state.invalid: marca este radio como inválido (independiente del grupo) */ invalid?: boolean
  /** state.disabled: desactiva solo esta opción */ disabled?: boolean
  /** accessibility.label: nombre accesible alternativo para este radio */ 'aria-label'?: string
  /** accessibility.hint: pista para el lector de pantalla que no está en la pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsRadioGroup: ForwardRefExoticComponent<DsRadioGroupProps & RefAttributes<HTMLElement>> & {
  /** Una opción del grupo. Solo como hijo directo de DsRadioGroup. */
  Radio: ForwardRefExoticComponent<DsRadioGroupRadioProps & RefAttributes<HTMLElement>>
}
export interface DsSearchFieldProps {
  /** data.label */ label: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** bindings.value */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.submitText */ submitText?: string
  /** config.labelHidden */ labelHidden?: boolean
  /** config.showSubmitButton */ showSubmitButton?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.clearLabel */ clearLabel?: string
  /** events.onSubmit: recibe el texto recortado; no se emite si está vacío tras recortar */ onSubmit?: (texto: string) => void
  /** Solo en web: el nombre del parámetro de búsqueda en el formulario */ name?: string
  /** Solo en web: la URL de resultados (si la búsqueda navega sin JavaScript) */ action?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsSearchField: ForwardRefExoticComponent<DsSearchFieldProps & RefAttributes<HTMLInputElement>>

export interface DsSegmentedButtonItemProps extends HTMLAttributes<HTMLElement> {
  /** data.value: el valor que identifica la opción (required) */ value: string
  /** data.icon: icono de la librería, como elemento. Con config.type icon, solo; con text o detail, delante de la etiqueta */ icon?: ReactNode
  /** data.image: la imagen sola de la opción (logotipo de la librería u otra), como elemento; solo con config.type image, sin icon ni detail */ image?: ReactNode
  /** data.imageOnDark: la versión de image para fondo oscuro (en Coppel Dark, en todos los segmentos); obligatoria con un logotipo */ imageOnDark?: ReactNode
  /** data.label: nombre de la opción (required) */ label: string
  /** data.detail: texto de detalle debajo de la etiqueta (solo con config.type detail en el padre) */ detail?: string
  /** state.selected: si esta opción es la elegida (lo gestiona el padre) */ selected?: boolean
  /** state.disabled: esta opción no se puede elegir */ disabled?: boolean
  /** accessibility.hint: pista adicional para el lector de pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export interface DsSegmentedButtonProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** bindings.value: el valor del segmento elegido (string) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el valor del segmento elegido */ onValueChange?: (valor: string) => void
  /** config.type: qué muestran los segmentos */ type?: "text" | "detail" | "icon" | "image"
  /** config.fullWidth: ocupa todo el ancho de su contenedor */ fullWidth?: boolean
  /** config.emphasized: el segmento elegido va relleno del color de marca. No con type image: se ignora y se avisa en la consola */ emphasized?: boolean
  /** accessibility.label: nombre accesible del grupo (required si no hay título visible) */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
  /** Solo en web: los DsSegmentedButton.Item que forman las opciones */ children?: React.ReactNode
}
export declare const DsSegmentedButton: ForwardRefExoticComponent<DsSegmentedButtonProps & RefAttributes<HTMLElement>> & {
  Item: ForwardRefExoticComponent<DsSegmentedButtonItemProps & RefAttributes<HTMLElement>>
}
export interface DsSelectProps {
  /** data.label */ label: string
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.required */ required?: boolean
  /** bindings.value (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange */ onOpenChange?: (abierto: boolean) => void
  /** state.invalid */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** Solo en web: nombre en el formulario HTML */ name?: string
  /** Solo en web: los hijos son DsSelect.Option */ children?: ReactNode
  /** componentId, en Select.Trigger */ 'data-testid'?: string
}
export interface DsSelectOptionProps {
  /** data.value */ value: string
  /** data.label */ label: string
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSelect: ForwardRefExoticComponent<DsSelectProps & RefAttributes<HTMLButtonElement>> & {
  /** Una opción de la lista. Solo como hijo directo de DsSelect. */
  Option: ForwardRefExoticComponent<DsSelectOptionProps & RefAttributes<HTMLDivElement>>
}

export interface DsSelectionCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo, encima de las tarjetas */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.size */ size?: "sm" | "md"
  /** config.orientation */ orientation?: "vertical" | "horizontal"
  /** config.layout */ layout?: "inline" | "stacked"
  /** config.labelHidden: oculta la leyenda visualmente (sigue siendo el nombre accesible del grupo) */ labelHidden?: boolean
  /** config.required: exige que se elija una tarjeta antes de enviar */ required?: boolean
  /** state.invalid: fuerza el estado de error desde fuera */ invalid?: boolean
  /** state.disabled: desactiva todo el grupo */ disabled?: boolean
  /** bindings.value: valor seleccionado (modo controlado) */ value?: string
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange: se llama con el value de la tarjeta elegida */ onValueChange?: (valor: string) => void
  /** accessibility.label: nombre accesible alternativo (si se omite, usa data.label) */ 'aria-label'?: string
  /** accessibility.hint: pista adicional enlazada con aria-describedby */ hint?: string
  /** Solo en web: nombre del grupo en el formulario nativo */ name?: string
  /** Solo en web: las tarjetas del grupo, como DsSelectionCard.Option */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsSelectionCardOptionProps {
  /** data.value: el valor que aporta al grupo al elegirse */ value: string
  /** data.label: título de la tarjeta */ label: string
  /** data.icon: icono de la librería del DS que ilustra la opción (como nodo de React) */ icon?: ReactNode
  /** data.description: lo que distingue esta opción de las demás */ description?: string
  /** state.disabled: desactiva solo esta tarjeta */ disabled?: boolean
  /** accessibility.label: nombre accesible alternativo para esta tarjeta */ 'aria-label'?: string
  /** accessibility.hint: pista para el lector de pantalla que no está en la pantalla */ hint?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSelectionCard: ForwardRefExoticComponent<DsSelectionCardProps & RefAttributes<HTMLElement>> & {
  /** Una tarjeta del grupo. Solo como hijo directo de DsSelectionCard. */
  Option: ForwardRefExoticComponent<DsSelectionCardOptionProps & RefAttributes<HTMLElement>>
}
export interface DsSkeletonProps extends HTMLAttributes<HTMLElement> {
  /** config.variant */ variant?: "text" | "circle" | "rectangle"
  /** config.lines: solo en text, el número de líneas */ lines?: number
  /** Solo en web: dimensiones (boxSize o width / height) para circle y rectangle */ boxSize?: string | number
  /** componentId */ 'data-testid'?: string
}
export declare const DsSkeleton: ForwardRefExoticComponent<DsSkeletonProps & RefAttributes<HTMLElement>>

export interface DsSliderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: qué se elige, a la izquierda de la fila de arriba; nombre accesible si no hay accessibility.label */ label?: string
  /** data.unit: unidad que sigue a la cifra cuando el formato es numérico («meses», «quincenas») */ unit?: string
  /** config.variant */ variant?: "single" | "range"
  /** config.size */ size?: "md" | "lg"
  /** config.format */ format?: "number" | "currency" | "percent"
  /** config.values: lista de los únicos valores posibles, de menor a mayor; sustituye a min/max/step */ values?: number[]
  /** config.showValue: pinta el valor elegido a la derecha de la etiqueta */ showValue?: boolean
  /** config.showMarks: pinta un punto por cada paso */ showMarks?: boolean
  /** config.showLimits: pinta min y max debajo de la pista */ showLimits?: boolean
  /** config.min */ min?: number
  /** config.max */ max?: number
  /** config.step */ step?: number
  /** state.disabled: no se puede cambiar ni enfocar */ disabled?: boolean
  /** bindings.value: valor elegido (modo controlado) o extremo inferior del rango */ value?: number
  /** Solo en web: valor inicial sin controlarlo */ defaultValue?: number
  /** events.onValueChange: se llama con el nuevo value */ onValueChange?: (valor: number) => void
  /** bindings.endValue: extremo superior del rango en modo range */ endValue?: number
  /** Solo en web: valor inicial del extremo superior sin controlarlo */ defaultEndValue?: number
  /** events.onEndValueChange: se llama con el nuevo endValue; solo en range */ onEndValueChange?: (valor: number) => void
  /** events.onChangeEnd: se llama al terminar un cambio (soltar el pulgar, tocar la pista o tras una tecla) */ onChangeEnd?: () => void
  /** accessibility.label: nombre accesible cuando no hay etiqueta visible */ 'aria-label'?: string
  /** accessibility.startLabel: nombre del pulgar inferior en el rango */ startLabel?: string
  /** accessibility.endLabel: nombre del pulgar superior en el rango */ endLabel?: string
  /** Solo en web: name del input oculto para formularios; uno por pulgar */ name?: string
  /** componentId */ 'data-testid'?: string
}
export declare const DsSlider: ForwardRefExoticComponent<DsSliderProps & RefAttributes<HTMLElement>>
export interface DsSpinnerProps extends HTMLAttributes<HTMLDivElement> {
  /** data.label: qué se está cargando; siempre requerido y anunciado */ label: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.appearance */ appearance?: "default" | "brand" | "brand-navy"
  /** config.labelHidden: oculta la etiqueta visualmente (siempre visible con «reducir movimiento»); brand no puede usarlo */ labelHidden?: boolean
  /** componentId */ 'data-testid'?: string
}
export declare const DsSpinner: ForwardRefExoticComponent<DsSpinnerProps & RefAttributes<HTMLDivElement>>

export interface DsStepperProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** config.size */ size?: "sm" | "md"
  /** config.orientation */ orientation?: "horizontal" | "vertical"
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
}
export interface DsSwitchProps {
  /** data.label */ label: string
  /** data.helperText */ helperText?: ReactNode
  /** bindings.checked */ checked?: boolean
  /** Solo en web: valor inicial sin controlar */ defaultChecked?: boolean
  /** config.size */ size?: "sm" | "md" | "lg"
  /** config.labelHidden */ labelHidden?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label: sobrescribe el nombre accesible sin cambiar la etiqueta visible */ 'aria-label'?: string
  /** accessibility.hint */ hint?: string
  /** events.onCheckedChange */ onCheckedChange?: (checked: boolean) => void
  /** Solo en web */ name?: string
  /** Solo en web */ value?: string
  /** componentId, en el input oculto */ 'data-testid'?: string
}
export declare const DsSwitch: ForwardRefExoticComponent<DsSwitchProps & RefAttributes<HTMLElement>>

export interface DsTableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** data.title: el título de la tabla (su caption), que es su nombre accesible */ title: string
  /** data.description: una frase bajo el título */ description?: string
  /** data.emptyMessage: el mensaje de la tabla sin filas */ emptyMessage?: string
  /** data.totalRows: cuántos registros hay en total; con config.pageSize da el rango y el total de páginas */ totalRows?: number
  /** config.size: lo toman las cabeceras, las filas, las casillas, las acciones y el Pagination */ size?: "sm" | "md"
  /** config.selectionMode: con multiple, una casilla por fila y la de seleccionar todo */ selectionMode?: "none" | "multiple"
  /** config.mobileLayout: cómo se ve por debajo del breakpoint sm */ mobileLayout?: "stacked" | "scroll"
  /** config.pageSize: filas por página, con config.showPagination */ pageSize?: number
  /** config.stickyHeader: la cabecera se queda fija arriba al desplazar */ stickyHeader?: boolean
  /** config.rowHeader: la primera celda de cada fila es su cabecera (th scope="row") */ rowHeader?: boolean
  /** config.striped: bandas, una fila de cada dos */ striped?: boolean
  /** config.showPagination: el pie con el rango y el Pagination */ showPagination?: boolean
  /** state.loading: filas de Skeleton, la tabla ocupada y nada responde */ loading?: boolean
  /** bindings.sortColumn: la columna por la que se ordena (su column); vacío, sin ordenar (modo controlado) */ sortColumn?: string
  /** Solo en web: la columna ordenada al empezar, sin controlarla */ defaultSortColumn?: string
  /** bindings.sortDirection: el sentido del orden (modo controlado) */ sortDirection?: 'ascending' | 'descending'
  /** Solo en web: el sentido al empezar, sin controlarlo */ defaultSortDirection?: 'ascending' | 'descending'
  /** bindings.selectedRows: los value de las filas marcadas (modo controlado) */ selectedRows?: string[]
  /** Solo en web: las filas marcadas al empezar, sin controlarlas */ defaultSelectedRows?: string[]
  /** bindings.page: la página que se ve, de 1 al total (modo controlado) */ page?: number
  /** Solo en web: la página al empezar, sin controlarla */ defaultPage?: number
  /** events.onSortColumnChange: se llama con la column nueva al ordenar por otra */ onSortColumnChange?: (columna: string) => void
  /** events.onSortDirectionChange: se llama con el sentido nuevo cuando cambia */ onSortDirectionChange?: (sentido: 'ascending' | 'descending') => void
  /** events.onSelectionChange: se llama con la lista nueva de value marcados */ onSelectionChange?: (valores: string[]) => void
  /** events.onPageChange: se llama con la página nueva al cambiarla en el Pagination del pie */ onPageChange?: (pagina: number) => void
  /** Solo en web: el nombre accesible de la casilla de seleccionar todo */ selectAllLabel?: string
  /** Solo en web: las columnas (DsTable.HeaderCell) y, detrás, las filas (DsTable.Row) */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsTableHeaderCellProps extends Omit<HTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** Solo en web: el identificador de la columna, el que guarda bindings.sortColumn de la Table */ column: string
  /** data.label: el título de la columna */ label: string
  /** config.align: alineación de la columna entera, cabecera y celdas */ align?: "start" | "end"
  /** config.sortable: la celda es un botón que ordena */ sortable?: boolean
  /** config.compact: relleno lateral reducido y sin partir el dato */ compact?: boolean
  /** state.disabled: no se puede ordenar */ disabled?: boolean
  /** accessibility.label: el nombre completo de la columna cuando label va abreviado */ 'aria-label'?: string
  /** componentId */ 'data-testid'?: string
}
export interface DsTableRowProps extends Omit<HTMLAttributes<HTMLTableRowElement>, 'children'> {
  /** data.value: el identificador del registro; es lo que guarda bindings.selectedRows de la Table */ value: string
  /** accessibility.selectionLabel: el nombre accesible de su casilla («Seleccionar pedido 1042») */ selectionLabel?: string
  /** Solo en web: sus celdas, como DsTable.Cell, en el orden de las columnas */ children: ReactNode
  /** componentId */ 'data-testid'?: string
}
export interface DsTableAction {
  /** Solo en web: el nombre accesible de la acción */ label: string
  /** Solo en web: su icono */ icon: ReactNode
  /** Solo en web: al pulsarla */ onPress?: () => void
}
export interface DsTableCellProps extends Omit<HTMLAttributes<HTMLTableCellElement>, 'children'> {
  /** Solo en web: el dato de la celda (cell) */ children?: ReactNode
  /** Solo en web: el dato secundario de una celda combinada, debajo del principal (description) */ description?: ReactNode
  /** Solo en web: una celda de sí o no, con ✓ o ✗ y su texto oculto (icon) */ included?: boolean
  /** Solo en web: el texto oculto del ✓ («Incluido») */ includedLabel?: string
  /** Solo en web: el texto oculto del ✗ («No incluido») */ excludedLabel?: string
  /** Solo en web: el dato es un DsLink md hacia esta dirección (link) */ href?: string
  /** Solo en web: al pulsar el DsLink, con su dirección */ onLinkPress?: (href: string) => void
  /** Solo en web: hasta tres acciones, cada una un DsIconButton tertiary-neutral del tamaño de la tabla (actions) */ actions?: DsTableAction[]
}
export declare const DsTable: ForwardRefExoticComponent<DsTableProps & RefAttributes<HTMLDivElement>> & {
  /** Una cabecera de columna (table-header-cell, partOf: table). Hijo directo de DsTable, antes de las filas. Su tamaño (config.size) y
   *  su orden (state.sort) los pone la Table. */
  HeaderCell: ForwardRefExoticComponent<DsTableHeaderCellProps & RefAttributes<HTMLTableCellElement>>
  /** Una fila (table-row, partOf: table). Hijo directo de DsTable. Su tamaño, sus bandas (config.striped), su casilla
   *  (config.selectable), su cabecera de fila (config.rowHeader) y si está seleccionada (state.selected) los pone la Table. */
  Row: ForwardRefExoticComponent<DsTableRowProps & RefAttributes<HTMLTableRowElement>>
  /** Solo en web: una celda de una fila. */
  Cell: ForwardRefExoticComponent<DsTableCellProps & RefAttributes<HTMLTableCellElement>>
}
export interface DsTabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'> {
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
}
export interface DsTagProps {
  /** data.label */ label: string
  /** data.icon */ icon?: ReactNode
  /** data.swatch */ swatch?: string
  /** data.swatchImage */ swatchImage?: string
  /** data.count */ count?: number
  /** bindings.selected */ selected?: boolean
  /** Solo en web: valor inicial sin controlar */ defaultSelected?: boolean
  /** config.size */ size?: "sm" | "md"
  /** config.removable */ removable?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.label: sobrescribe el aria-label automático */ 'aria-label'?: string
  /** accessibility.removeLabel: se antepone al nombre accesible de un Tag eliminable */ removeLabel?: string
  /** events.onSelectedChange */ onSelectedChange?: (selected: boolean) => void
  /** events.onRemove */ onRemove?: () => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsTag: ForwardRefExoticComponent<DsTagProps & Nativos & RefAttributes<HTMLButtonElement>>

export interface DsTextAreaProps {
  /** data.label */ label: string
  /** config.size */ size?: "sm" | "md" | "lg"
  /** bindings.value */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLTextAreaElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLTextAreaElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** config.rows */ rows?: number
  /** config.maxRows */ maxRows?: number
  /** config.showCounter (con maxLength) */ showCounter?: boolean
  /** config.required */ required?: boolean
  /** config.minLength */ minLength?: number
  /** config.maxLength */ maxLength?: number
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del textarea (si no, uno propio) */ id?: string
  /** componentId, en el textarea */ 'data-testid'?: string
}
export declare const DsTextArea: ForwardRefExoticComponent<DsTextAreaProps & RefAttributes<HTMLTextAreaElement>>

export interface DsTextFieldProps {
  /** data.label */ label: string
  /** config.type */ type?: "text" | "email" | "tel" | "url" | "password" | "currency"
  /** config.size */ size?: "sm" | "md" | "lg"
  /** bindings.value (con currency, el importe sin formato) */ value?: string
  /** Solo en web: el valor inicial sin controlarlo */ defaultValue?: string
  /** events.onValueChange */ onValueChange?: (valor: string) => void
  /** Solo en web: el evento nativo, además de onValueChange */ onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  /** Solo en web */ onFocus?: (e: FocusEvent<HTMLInputElement>) => void
  /** Solo en web */ onBlur?: (e: FocusEvent<HTMLInputElement>) => void
  /** data.placeholder */ placeholder?: string
  /** data.helperText */ helperText?: ReactNode
  /** data.errorText */ errorText?: ReactNode
  /** data.leadingIcon */ leadingIcon?: ReactNode
  /** data.trailingIcon */ trailingIcon?: ReactNode
  /** data.prefix */ prefix?: string
  /** data.suffix */ suffix?: string
  /** config.clearable */ clearable?: boolean
  /** config.showCounter (con maxLength) */ showCounter?: boolean
  /** config.required */ required?: boolean
  /** config.minLength */ minLength?: number
  /** config.maxLength */ maxLength?: number
  /** config.pattern */ pattern?: string
  /** config.autocomplete */ autoComplete?: string
  /** state.invalid (sin él, lo decide validation al salir del campo) */ invalid?: boolean
  /** state.readOnly */ readOnly?: boolean
  /** state.disabled */ disabled?: boolean
  /** accessibility.hint */ hint?: string
  /** accessibility.clearLabel */ clearLabel?: string
  /** accessibility.showPasswordLabel */ showPasswordLabel?: string
  /** Solo en web */ name?: string
  /** Solo en web: el id del input (si no, uno propio) */ id?: string
  /** componentId, en el input */ 'data-testid'?: string
}
export declare const DsTextField: ForwardRefExoticComponent<DsTextFieldProps & RefAttributes<HTMLInputElement>>

export interface DsTextProps extends Omit<HTMLAttributes<HTMLParagraphElement>, 'children' | 'onClick'> {
  /** config.textStyle */ textStyle?: "lg" | "md" | "sm"
  /** config.color */ color?: "default" | "secondary" | "inverse" | "disabled" | "success" | "error" | "warning" | "information"
  /** config.align */ align?: "start" | "center" | "end"
  /** config.maxLines · número máximo de líneas; sin valor, el texto se ve entero */ maxLines?: number
  /** data.text · el texto, que puede incluir elementos <a> como hijos para los enlaces */ children?: ReactNode
  /** events.onLinkPress · se llama al pulsar un enlace hijo, con su href */ onLinkPress?: (href: string) => void
  /** componentId */ 'data-testid'?: string
}
export declare const DsText: ForwardRefExoticComponent<DsTextProps & RefAttributes<HTMLParagraphElement>>

export interface DsToastProps {
  /** data.message */ message: ReactNode
  /** data.title */ title?: ReactNode
  /** data.actionLabel: con ella, el toast es persistente */ actionLabel?: string
  /** config.variant */ variant?: "info" | "success" | "error" | "warning"
  /** config.persistent */ persistent?: boolean
  /** config.showIcon */ showIcon?: boolean
  /** config.dismissible */ dismissible?: boolean
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla (por defecto, abierto) */ defaultOpen?: boolean
  /** events.onClose */ onClose?: () => void
  /** events.onActionPress */ onActionPress?: () => void
  /** accessibility.closeLabel */ closeLabel?: string
  /** Solo en web: milisegundos en pantalla sin persistent; sin ella, la duración por defecto del toaster de Ark */ duration?: number
  /** componentId, en Toast.Root */ 'data-testid'?: string
}
export declare const DsToast: ForwardRefExoticComponent<DsToastProps & RefAttributes<HTMLDivElement>>
export interface DsToastRegionProps {
  /** Solo en web: nombre accesible de la región de avisos */ label?: string
}
/** La región de avisos: una por página, dentro del elemento que lleva el tema. Los DsToast se pintan aquí, uno a la vez. */
export declare function DsToastRegion(props: DsToastRegionProps): ReactElement

export interface DsTooltipProps {
  /** data.text */ text: ReactNode
  /** bindings.open (modo controlado) */ open?: boolean
  /** Solo en web: apertura inicial sin controlarla */ defaultOpen?: boolean
  /** events.onOpenChange: el valor nuevo */ onOpenChange?: (abierto: boolean) => void
  /** config.placement */ placement?: "top" | "bottom" | "start" | "end"
  /** config.align */ align?: "start" | "center" | "end"
  /** config.showArrow */ showArrow?: boolean
  /** Solo en web: el control que lo abre, un único elemento que recibe el foco (DsButton, DsIconButton con tooltip={false}, DsLink) */ children: ReactElement
  /** componentId, en Tooltip.Content */ 'data-testid'?: string
}
export declare const DsTooltip: ForwardRefExoticComponent<DsTooltipProps & RefAttributes<HTMLDivElement>>

export interface DsVariantSelectorProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** data.label: leyenda del grupo («Talla», «Color»), sin dos puntos */ label?: string
  /** data.helperText: texto de apoyo cuando no hay error */ helperText?: string
  /** data.errorText: descripción del error */ errorText?: string
  /** config.type */ type?: "text" | "swatch"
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
}