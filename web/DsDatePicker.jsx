// DsDatePicker — el DatePicker del DSDD en web (fuente/componentes/date-picker). Las props salen de date-picker.web.md:
// Field.Root lleva required, invalid, readOnly y disabled; DatePicker.Root de Chakra/Ark (Zag.js) gestiona el calendario.
// El input es propio (chakra.input) con máscara DD/MM/AAAA; en el Portal se usa un contenedor dentro de Field.Root para
// que la clase .dark del storybook/producto llegue al contenido del calendario.
import React, { forwardRef, useId, useRef, useState } from 'react'
import { DatePicker, Field, Portal, chakra, parseDate, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'
import { usePista } from './pista.jsx'

// Un value, min o max que no es una fecha AAAA-MM-DD válida (p. ej. «2026-02-31») cuenta como vacío: parseDate lanza con él y el
// componente entero se caía por un dato malo de la pantalla
const isoValido = (iso) => { if (!iso || typeof iso !== 'string') return ''; try { parseDate(iso); return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : '' } catch { return '' } }

// ——————————————————————————————
// Helpers de fecha
// ——————————————————————————————

// ISO (AAAA-MM-DD) → 'DD/MM/AAAA' para la máscara del input
function isoAMascara(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

// Aplica la máscara: solo dígitos, con barra automática en pos 2 y pos 5 (hasta 10 chars)
function aplicarMascara(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
}

// 'DD/MM/AAAA' → ISO o null si la fecha no existe
function mascaraAIso(mascara) {
  const m = mascara.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!m) return null
  const [, dd, mm, aaaa] = m
  const d = Number(dd), mo = Number(mm), y = Number(aaaa)
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null
  const fecha = new Date(y, mo - 1, d)
  if (fecha.getFullYear() !== y || fecha.getMonth() !== mo - 1 || fecha.getDate() !== d) return null
  return `${aaaa}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`
}

// ISO → texto de pantalla según displayFormat
const FMT_LARGO = new Intl.DateTimeFormat('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })
function formatoLargo(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return FMT_LARGO.format(new Date(y, m - 1, d)) // «17 de agosto de 2026»
}
function formatoCorto(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  const fecha = new Date(y, m - 1, d)
  const pp = new Intl.DateTimeFormat('es-MX', { weekday: 'short', month: 'short', day: 'numeric' }).formatToParts(fecha)
  const diaSemana = (pp.find((p) => p.type === 'weekday')?.value || '').replace(/\./g, '')
  const dia = pp.find((p) => p.type === 'day')?.value || ''
  const mes = (pp.find((p) => p.type === 'month')?.value || '').replace(/\./g, '')
  return `${diaSemana}, ${dia} de ${mes}` // «lun, 17 de ago»
}
function formatoDisplay(iso, displayFormat) {
  if (!iso) return ''
  return displayFormat === 'short' ? formatoCorto(iso) : formatoLargo(iso)
}

// ——————————————————————————————
// Validación (validation del contrato: required, min, max; al salir del campo)
// ——————————————————————————————
function validarFecha(iso, { required, min, max, unavailableDates }) {
  if (!iso) return !required
  if (min && iso < min) return false
  if (max && iso > max) return false
  if (unavailableDates && unavailableDates.includes(iso)) return false
  return true
}

// ——————————————————————————————
// Componente
// ——————————————————————————————
export const DsDatePicker = forwardRef(function DsDatePicker(props, ref) {
  const {
    label,
    helperText,
    errorText,
    size = 'md',
    displayFormat = 'long',
    unavailableDates = [],
    required = false,
    min,
    max,
    value: valueProp,
    defaultValue = '',
    open: openProp,
    defaultOpen = false,
    onValueChange,
    onOpenChange,
    invalid: invalidProp,
    readOnly = false,
    disabled = false,
    hint,
    calendarButtonLabel = 'Elegir fecha',
    previousMonthLabel = 'Mes anterior',
    nextMonthLabel = 'Mes siguiente',
    name,
    id: idProp,
    'data-testid': testId,
    'aria-describedby': describedBy,
    onFocus,
    onBlur,
    ...resto
  } = props

  const idPropio = useId()
  const id = idProp ?? `dsdd-dp-${idPropio.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const estilos = useSlotRecipe({ key: 'dsddDatePicker' })({ size })

  // Valor interno (ISO) — controlado si valueProp !== undefined
  const controlado = valueProp !== undefined
  const [valorInterno, setValorInterno] = useState(defaultValue)
  const valorISO = isoValido(controlado ? (valueProp ?? '') : valorInterno)

  // Apertura del calendario — controlado si openProp !== undefined
  const controladoOpen = openProp !== undefined
  const [abiertoInterno, setAbiertoInterno] = useState(defaultOpen)
  const abierto = controladoOpen ? (openProp ?? false) : abiertoInterno

  // Estado del input en modo máscara
  const [inputMascara, setInputMascara] = useState(() => isoAMascara(valorISO))
  const [enFoco, setEnFoco] = useState(false)
  const [tocado, setTocado] = useState(false)

  // Ref del contenedor del Portal (dentro de Field.Root → hereda la clase .dark)
  const contenedorPortal = useRef(null)

  // Pista accesible (hint + aria-describedby externo)
  const [describe, pista] = usePista(hint, describedBy)

  // Validación: disabled y readOnly anulan invalid; tocado activa la validación interna
  const valida = validarFecha(valorISO, { required, min, max, unavailableDates })
  const conError = !disabled && !readOnly && (invalidProp ?? (tocado && !valida))

  // ——————————
  // Handlers del input (máscara DD/MM/AAAA)
  // ——————————
  const alEnfocar = (e) => {
    setEnFoco(true)
    // Si hay valor ISO, mostrar en DD/MM/AAAA para editar
    if (valorISO && !inputMascara) setInputMascara(isoAMascara(valorISO))
    onFocus?.(e)
  }

  const alCambiar = (e) => {
    // Máscara: solo dígitos + barras automáticas
    const valorPrevio = inputMascara.replace(/\D/g, '')
    const rawNuevo = e.target.value.replace(/\D/g, '')
    // Si hay menos dígitos (borrado), no forzar barra
    const aplicar = rawNuevo.length < valorPrevio.length
      ? (rawNuevo.length <= 2 ? rawNuevo : rawNuevo.length <= 4 ? `${rawNuevo.slice(0, 2)}/${rawNuevo.slice(2)}` : `${rawNuevo.slice(0, 2)}/${rawNuevo.slice(2, 4)}/${rawNuevo.slice(4)}`)
      : aplicarMascara(e.target.value)
    setInputMascara(aplicar)
  }

  const alSalir = (e) => {
    setEnFoco(false)
    setTocado(true)
    const isoNuevo = mascaraAIso(inputMascara)
    if (inputMascara === '') {
      // Campo vacío
      if (!controlado) setValorInterno('')
      setInputMascara('')
      onValueChange?.('')
    } else if (isoNuevo && validarFecha(isoNuevo, { required: false, min, max, unavailableDates })) {
      // Fecha válida y en rango
      if (!controlado) setValorInterno(isoNuevo)
      onValueChange?.(isoNuevo)
    }
    // Si la fecha es inválida o fuera de rango, el estado tocado activa conError; no se emite
    onBlur?.(e)
  }

  // ——————————
  // Handler del calendario (DatePicker.Root onValueChange)
  // ——————————
  const alElegirDelCalendario = ({ value }) => {
    const iso = value.length > 0 ? value[0].toString() : ''
    if (!controlado) setValorInterno(iso)
    setInputMascara(isoAMascara(iso))
    setTocado(true)
    onValueChange?.(iso)
  }

  const alCambiarApertura = ({ open: nuevoOpen }) => {
    if (!controladoOpen) setAbiertoInterno(nuevoOpen)
    onOpenChange?.(nuevoOpen)
  }

  // ——————————
  // Valor del DatePicker.Root (DateValue[]) y min/max
  // ——————————
  const valorDP = valorISO ? [parseDate(valorISO)] : []
  const minDP = isoValido(min) ? parseDate(min) : undefined
  const maxDP = isoValido(max) ? parseDate(max) : undefined

  // Lo que muestra el input según el estado
  const valorMostrado = enFoco ? inputMascara : (valorISO ? formatoDisplay(valorISO, displayFormat) : '')

  return (
    <Field.Root
      css={estilos.root}
      data-dsdd-dp=""
      data-readonly={readOnly ? '' : undefined}
      invalid={conError}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      {...resto}
    >
      <Field.Label css={estilos.label}>
        {label}
        {required ? <Field.RequiredIndicator css={estilos.indicador} /> : null}
      </Field.Label>

      <DatePicker.Root
        value={valorDP}
        open={abierto}
        onValueChange={alElegirDelCalendario}
        onOpenChange={alCambiarApertura}
        locale="es-MX"
        startOfWeek={1}
        selectionMode="single"
        closeOnSelect
        outsideDaySelectable={false}
        disabled={disabled}
        readOnly={readOnly}
        min={minDP}
        max={maxDP}
        isDateUnavailable={(date) => unavailableDates.includes(date.toString())}
        positioning={{ gutter: 0 }}
      >
        <DatePicker.Control css={estilos.caja}>
          <chakra.input
            ref={ref}
            css={estilos.input}
            type="text"
            inputMode="numeric"
            placeholder="DD/MM/AAAA"
            value={valorMostrado}
            name={name}
            id={id}
            disabled={disabled}
            readOnly={readOnly}
            aria-required={required || undefined}
            aria-invalid={conError || undefined}
            aria-describedby={describe || undefined}
            data-testid={testId}
            onChange={alCambiar}
            onFocus={alEnfocar}
            onBlur={alSalir}
          />
          {/* Input oculto para el formulario HTML: envía AAAA-MM-DD */}
          {name && valorISO ? <input type="hidden" name={`${name}-iso`} value={valorISO} /> : null}
          {/* El botón de calendario no aparece en readOnly */}
          {!readOnly ? (
            <DatePicker.Trigger
              css={estilos.accion}
              aria-label={calendarButtonLabel}
              tabIndex={disabled ? -1 : undefined}
            >
              <Icono nombre="calendario" />
            </DatePicker.Trigger>
          ) : null}
        </DatePicker.Control>

        {/* Portal con contenedor dentro de Field.Root para herencia de la clase .dark */}
        <Portal container={contenedorPortal}>
          <DatePicker.Positioner>
            <DatePicker.Content css={estilos.calendario}>
              <DatePicker.View view="day">
                <DatePicker.Context>
                  {(api) => (
                    <>
                      <DatePicker.ViewControl css={estilos.cabecera}>
                        <DatePicker.PrevTrigger css={estilos.nav} aria-label={previousMonthLabel}>
                          <Icono nombre="anterior" />
                        </DatePicker.PrevTrigger>
                        <DatePicker.RangeText css={estilos.mes} />
                        <DatePicker.NextTrigger css={estilos.nav} aria-label={nextMonthLabel}>
                          <Icono nombre="siguiente" />
                        </DatePicker.NextTrigger>
                      </DatePicker.ViewControl>
                      <DatePicker.Table>
                        <DatePicker.TableHead>
                          <DatePicker.TableRow>
                            {api.weekDays.map((dia, i) => (
                              <DatePicker.TableHeader key={i} css={estilos.semana}>
                                {dia.short}
                              </DatePicker.TableHeader>
                            ))}
                          </DatePicker.TableRow>
                        </DatePicker.TableHead>
                        <DatePicker.TableBody>
                          {api.weeks.map((semana, i) => (
                            <DatePicker.TableRow key={i}>
                              {semana.map((dia, j) => {
                                const { outsideRange } = api.getDayTableCellState({ value: dia })
                                return (
                                  <DatePicker.TableCell key={j} value={dia} css={estilos.celda}>
                                    {!outsideRange ? (
                                      <DatePicker.TableCellTrigger css={estilos.dia}>
                                        {dia.day}
                                      </DatePicker.TableCellTrigger>
                                    ) : null}
                                  </DatePicker.TableCell>
                                )
                              })}
                            </DatePicker.TableRow>
                          ))}
                        </DatePicker.TableBody>
                      </DatePicker.Table>
                    </>
                  )}
                </DatePicker.Context>
              </DatePicker.View>
            </DatePicker.Content>
          </DatePicker.Positioner>
        </Portal>
      </DatePicker.Root>

      {conError && errorText ? (
        <Field.ErrorText css={estilos.error}><Icono nombre="error" />{errorText}</Field.ErrorText>
      ) : helperText ? (
        <Field.HelperText css={estilos.ayuda}>{helperText}</Field.HelperText>
      ) : null}

      {pista}

      {/* Contenedor del Portal: dentro de Field.Root para heredar la clase .dark */}
      <div ref={contenedorPortal} style={{ display: 'contents' }} />
    </Field.Root>
  )
})
