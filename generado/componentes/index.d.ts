// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».
import type { ReactNode, ReactElement, ChangeEvent, FocusEvent, MouseEventHandler, ButtonHTMLAttributes, HTMLAttributes, ForwardRefExoticComponent, RefAttributes, ElementType } from 'react'
import type { SystemContext } from '@chakra-ui/react'

export declare const dsddSystem: SystemContext
/** El proveedor del DSDD. El tema oscuro (Coppel Dark) se activa con la clase `dark` en un antepasado. */
export declare function DsProvider(props: { children?: ReactNode }): ReactElement

type Nativos = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'disabled'>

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
export interface DsCounterBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** config.variant */ variant?: "number" | "dot"
  /** config.placement */ placement?: "anchored" | "inline"
  /** config.max — cifra tope; por encima escribe «max+» */ max?: number
  /** data.count — cuántos elementos hay; con 0 no se pinta nada */ count?: number
  /** accessibility.label — texto que el lector anuncia en lugar del ancla */ accessibilityLabel?: string
  /** Solo en web — el elemento del ancla (anchored) o el texto previo (inline) */ children?: React.ReactNode

  /** componentId */ 'data-testid'?: string
}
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

export interface DsDisplayProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  /** config.color */ color?: "default" | "inverse"
  /** config.align */ align?: "start" | "center" | "end"
  /** data.text */ children?: ReactNode
  /** Solo en web: sobreescribe la etiqueta semántica (h1 por defecto, uno por pantalla) */ as?: ElementType
  /** componentId */ 'data-testid'?: string
}
export declare const DsDisplay: ForwardRefExoticComponent<DsDisplayProps & RefAttributes<HTMLHeadingElement>>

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