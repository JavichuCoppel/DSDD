// DsSelect — el Select del DSDD en web (fuente/componentes/select + select-option). Las props salen de select.web.md:
// Field.Root lleva required, invalid, readOnly y disabled; Select.Root gestiona el valor, la apertura y el teclado.
// DsSelect.Option representa la parte select-option (partOf: select): tiene value, label, disabled y accessibility.hint.
// bindings.value es un string; Chakra usa arrays internamente: se traduce a [value] o [] en la entrada y back en la salida.
// La lista va en un Portal con container dentro de Field.Root: así hereda la clase .dark del tema y queda dentro del lienzo.
// readOnly: Select.Root no tiene readOnly nativo; se bloquea con onOpenChange y sobre la clase data-dsdd-select.
import React, { createContext, useContext, forwardRef, useId, useState, useRef, useCallback, Children, isValidElement } from 'react'
import { Field, Select, Portal, chakra, useSlotRecipe } from '@chakra-ui/react'
import { createListCollection } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Contexto compartido entre el Select y sus opciones (tamaño y estilos de la lista)
const SelectCtx = createContext(null)

// ── DsSelect (el contenedor) ───────────────────────────────────────────────
export const DsSelect = forwardRef(function DsSelect(props, ref) {
  const {
    label, placeholder, helperText, errorText,
    size = 'md', required = false,
    value: valueProp, defaultValue = '', onValueChange,
    open: openProp, defaultOpen, onOpenChange,
    invalid, readOnly = false, disabled = false,
    hint, name, children,
    'data-testid': testId, id: idDado, ...resto
  } = props

  const idPropio = useId()
  const id = idDado || `dsdd-select-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddSelect' })({ size })

  // Valor interno para modo no controlado
  const [propio, setPropio] = useState(defaultValue)
  const controlado = valueProp !== undefined
  const valor = controlado ? valueProp : propio

  // Apertura interna para modo no controlado
  const [abiertoPropio, setAbiertoPropio] = useState(defaultOpen ?? false)
  const controladoOpen = openProp !== undefined
  const abierto = controladoOpen ? openProp : abiertoPropio

  // Recopilar las opciones de los hijos para createListCollection
  const opciones = []
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.props.value !== undefined) {
      opciones.push({ value: String(child.props.value), label: String(child.props.label ?? child.props.value), disabled: !!child.props.disabled })
    }
  })
  const coleccion = createListCollection({ items: opciones })

  // Validación: required al salir del campo (focusout fuera de la caja y de la lista)
  const [tocado, setTocado] = useState(false)
  const raizRef = useRef(null)
  // Ref del contenedor del Portal (dentro de Field.Root → hereda la clase .dark del storybook/producto)
  const contenedorPortal = useRef(null)
  const conError = !disabled && !readOnly && (invalid ?? (tocado && required && !valor))

  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, pista: `${id}-pista` }
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null]
    .filter(Boolean).join(' ') || undefined

  const cambiarValor = useCallback(({ value }) => {
    if (disabled || readOnly) return
    const nuevo = value[0] ?? ''
    if (!controlado) setPropio(nuevo)
    if (nuevo !== valor) onValueChange?.(nuevo)
  }, [disabled, readOnly, controlado, valor, onValueChange])

  const cambiarAbierto = useCallback(({ open: o }) => {
    if (disabled || readOnly) return
    if (!controladoOpen) setAbiertoPropio(o)
    onOpenChange?.(o)
  }, [disabled, readOnly, controladoOpen, onOpenChange])

  // Al perder el foco fuera de la caja y la lista: marcar como tocado
  const manejarFocusOut = useCallback((e) => {
    const raiz = raizRef.current
    if (raiz && !raiz.contains(e.relatedTarget)) {
      setTocado(true)
    }
  }, [])

  // ctx para el hijo (tamaño)
  const ctx = { size, estilos }

  return (
    <SelectCtx.Provider value={ctx}>
      <Field.Root
        ref={raizRef}
        id={id}
        required={required}
        invalid={conError}
        readOnly={readOnly}
        disabled={disabled}
        css={estilos.root}
        data-dsdd-select=""
        data-readonly={readOnly ? '' : undefined}
        onBlurCapture={manejarFocusOut}
        {...resto}
      >
        <Field.Label css={estilos.label}>
          {label}
          {required ? <Field.RequiredIndicator css={estilos.indicador} /> : null}
        </Field.Label>

        <Select.Root
          collection={coleccion}
          value={valor ? [valor] : []}
          open={readOnly ? false : abierto}
          onValueChange={cambiarValor}
          onOpenChange={cambiarAbierto}
          disabled={disabled}
          readOnly={readOnly}
          name={name}
          invalid={conError}
          size={size}
          positioning={{ sameWidth: true }}
          onInteractOutside={() => { if (!controladoOpen) setAbiertoPropio(false); onOpenChange?.(false) }}
        >
          <Select.Trigger
            ref={(n) => {
              if (typeof ref === 'function') ref(n)
              else if (ref) ref.current = n
            }}
            css={estilos.box}
            aria-describedby={describe}
            data-testid={testId}
            onClickCapture={readOnly ? (e) => { e.preventDefault(); e.nativeEvent.stopImmediatePropagation() } : undefined}
          >
            <Select.ValueText css={estilos.valor} placeholder={placeholder} />
            <chakra.span css={estilos.icono} aria-hidden="true">
              <Icono nombre="desplegar" />
            </chakra.span>
          </Select.Trigger>

          {/* Portal con container dentro de Field.Root: hereda la clase .dark y queda en [data-dsdd-vivo] */}
          <Portal container={contenedorPortal}>
            <Select.Positioner>
              <Select.Content css={estilos.lista} data-dsdd-select-lista="">
                {children}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>

        {conError && errorText ? (
          <Field.ErrorText id={ids.error} css={estilos.error}>
            <Icono nombre="error" />{errorText}
          </Field.ErrorText>
        ) : helperText ? (
          <Field.HelperText id={ids.ayuda} css={estilos.ayuda}>{helperText}</Field.HelperText>
        ) : null}
        {hint ? <chakra.span id={ids.pista} hidden>{hint}</chakra.span> : null}
        {/* Contenedor del Portal: dentro de Field.Root para heredar la clase .dark */}
        <div ref={contenedorPortal} style={{ display: 'contents' }} />
      </Field.Root>
    </SelectCtx.Provider>
  )
})

// ── DsSelect.Option (una opción; sin historia web propia) ──────────────────
const DsSelectOption = forwardRef(function DsSelectOption(props, ref) {
  const {
    value, label, disabled: itemDisabled = false,
    hint, 'data-testid': testId, ...resto
  } = props

  const ctx = useContext(SelectCtx)
  if (!ctx) return null
  const { estilos } = ctx

  const uid = useId()
  const hintId = hint ? `select-option-hint-${uid}` : undefined

  return (
    <Select.Item
      ref={ref}
      item={{ value: String(value), label: String(label ?? value), disabled: itemDisabled }}
      css={estilos.opcion}
      data-testid={testId}
      data-dsdd-select-option=""
      aria-describedby={hintId}
      {...resto}
    >
      <Select.ItemText css={estilos.opcionTexto}>{label ?? value}</Select.ItemText>
      <chakra.span css={estilos.opcionCheck} aria-hidden="true">
        <Icono nombre="marca" />
      </chakra.span>
      {hint ? <chakra.span id={hintId} hidden>{hint}</chakra.span> : null}
    </Select.Item>
  )
})

DsSelect.Option = DsSelectOption
