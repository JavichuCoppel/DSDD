// DsSlider — el Slider del DSDD en web (fuente/componentes/slider).
// Base: Slider de Chakra UI v3 con una receta propia del DS.
// config.variant single (un pulgar) y range (dos pulgares).
// config.format: number («12 meses», «1,500»), currency («$1,299»), percent («20%»).
// config.values: lista de valores irregulares; el Slider va sobre índices y formatea el valor.
// Entradas límite: min > max → invertir; step ≤ 0 → 1; value fuera de rango → clamp; NaN → sin onValueChange.
// La transición del pulgar se suprime con prefers-reduced-motion: reduce (lo hace la receta y el inline de thumb).
import React, { forwardRef, useState, useCallback, useMemo } from 'react'
import { chakra, useSlotRecipe, Slider } from '@chakra-ui/react'

// Formateadores para es-MX
const FMT_NUM = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 })
const FMT_CUR = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0, maximumFractionDigits: 0 })
const FMT_PCT = new Intl.NumberFormat('es-MX', { style: 'percent', minimumFractionDigits: 0, maximumFractionDigits: 0 })

// Normaliza un valor numérico (acepta number y string numérico de URL args de Storybook)
const toNum = (v) => { const n = Number(v); return Number.isFinite(n) ? n : NaN }

// Formatea un número según config.format y data.unit
function formatear(n, format, unit) {
  if (!Number.isFinite(n)) return ''
  if (format === 'currency') return FMT_CUR.format(n)
  if (format === 'percent') return FMT_PCT.format(n / 100)
  // number: con coma de miles + unit
  return unit ? `${FMT_NUM.format(n)} ${unit}` : FMT_NUM.format(n)
}

// Convierte el valor de la lista de values a su representación formateada
// (los valores de la lista pueden llegar como string desde URL args de Storybook)
function formatearDeValores(idx, valoresList, format, unit) {
  const v = valoresList[Math.round(idx)]
  return v === undefined ? '' : formatear(toNum(v), format, unit)
}

export const DsSlider = forwardRef(function DsSlider(props, ref) {
  const {
    // data
    label,
    unit,
    // config
    variant = 'single',
    size = 'md',
    format = 'number',
    values: valoresList = [],
    showValue = true,
    showMarks = false,
    showLimits = true,
    min = 0,
    max = 100,
    step = 1,
    // state
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    endValue: endValueProp,
    defaultEndValue,
    onEndValueChange,
    onChangeEnd,
    // accessibility
    'aria-label': ariaLabel,
    startLabel = 'Mínimo',
    endLabel = 'Máximo',
    // form
    name,
    'data-testid': testId,
    ...resto
  } = props

  // Entradas límite: normalización
  const minRaw = toNum(min), maxRaw = toNum(max), stepRaw = toNum(step)
  const usaLista = Array.isArray(valoresList) && valoresList.length >= 2

  // Con la lista de values, se trabaja con índices (0 a n-1); min/max/step del Slider son los índices
  const minEf = usaLista ? 0 : (!Number.isNaN(minRaw) && !Number.isNaN(maxRaw) ? Math.min(minRaw, maxRaw) : !Number.isNaN(minRaw) ? minRaw : 0)
  const maxEf = usaLista ? valoresList.length - 1 : (!Number.isNaN(maxRaw) && !Number.isNaN(minRaw) ? Math.max(minRaw, maxRaw) : !Number.isNaN(maxRaw) ? maxRaw : 100)
  const pasoEf = usaLista ? 1 : (!Number.isNaN(stepRaw) && stepRaw > 0 ? stepRaw : 1)

  // Valor para el Slider: en modo lista, el índice más cercano al valor pedido
  const valorAIndice = useCallback((v) => {
    if (!usaLista) return v
    let idx = 0, dist = Infinity
    valoresList.forEach((x, i) => { const d = Math.abs(x - v); if (d < dist) { dist = d; idx = i } })
    return idx
  }, [usaLista, valoresList])

  const indiceAValor = useCallback((idx) => {
    if (!usaLista) return idx
    return valoresList[Math.round(idx)] ?? valoresList[0]
  }, [usaLista, valoresList])

  // Modo controlado vs no controlado
  const valueNumRaw = toNum(valueProp)
  const controlado = valueProp !== undefined && !Number.isNaN(valueNumRaw)
  const defaultValNum = toNum(defaultValue)
  const [propio, setPropio] = useState(() => {
    if (controlado) return valorAIndice(valueNumRaw)
    if (!Number.isNaN(defaultValNum)) return valorAIndice(defaultValNum)
    return usaLista ? 0 : minEf
  })
  const idx0 = controlado ? valorAIndice(Math.max(minEf, Math.min(maxEf, valueNumRaw))) : propio

  // endValue (solo range)
  const endValueNumRaw = toNum(endValueProp)
  const controladoEnd = variant === 'range' && endValueProp !== undefined && !Number.isNaN(endValueNumRaw)
  const defaultEndNum = toNum(defaultEndValue)
  const [propioEnd, setPropioEnd] = useState(() => {
    if (controladoEnd) return valorAIndice(endValueNumRaw)
    if (!Number.isNaN(defaultEndNum)) return valorAIndice(defaultEndNum)
    return usaLista ? valoresList.length - 1 : maxEf
  })
  const idx1 = controladoEnd ? valorAIndice(Math.max(minEf, Math.min(maxEf, endValueNumRaw))) : propioEnd

  // El array de value que recibe Slider.Root
  const valueArr = variant === 'range' ? [idx0, idx1] : [idx0]

  const estilos = useSlotRecipe({ key: 'dsddSlider' })({ size })

  // getAriaValueText: formatea el valor para el lector de pantalla
  const getAriaValueText = useCallback(({ value }) => {
    if (usaLista) return formatearDeValores(value, valoresList, format, unit)
    return formatear(value, format, unit)
  }, [usaLista, valoresList, format, unit])

  // onValueChange de Chakra: recibe { value: [n] } o { value: [n, m] }
  const handleValueChange = useCallback(({ value }) => {
    if (!Array.isArray(value)) return
    const v0 = value[0], v1 = value[1]
    // Pulgar 0
    const valorReal0 = indiceAValor(v0)
    if (!controlado) setPropio(v0)
    if (Number.isFinite(valorReal0)) onValueChange?.(valorReal0)
    // Pulgar 1 (range)
    if (variant === 'range' && v1 !== undefined) {
      const valorReal1 = indiceAValor(v1)
      if (!controladoEnd) setPropioEnd(v1)
      if (Number.isFinite(valorReal1)) onEndValueChange?.(valorReal1)
    }
  }, [controlado, controladoEnd, variant, indiceAValor, onValueChange, onEndValueChange])

  const handleValueChangeEnd = useCallback(() => {
    onChangeEnd?.()
  }, [onChangeEnd])

  // Texto del valor visible (encima de la pista)
  const textoValor = useMemo(() => {
    const raw0 = usaLista ? (valoresList[Math.round(idx0)] ?? '') : idx0
    const v0 = usaLista ? toNum(raw0) : raw0
    if (variant === 'range') {
      const raw1 = usaLista ? (valoresList[Math.round(idx1)] ?? '') : idx1
      const v1 = usaLista ? toNum(raw1) : raw1
      return `${formatear(v0, format, unit)}–${formatear(v1, format, unit)}`
    }
    return formatear(v0, format, unit)
  }, [idx0, idx1, usaLista, valoresList, variant, format, unit])

  // Los marcadores de paso salen de la lista o de min/max/step
  const marcas = useMemo(() => {
    if (!showMarks) return []
    if (usaLista) return valoresList.map((_, i) => i)
    if (pasoEf <= 0) return []
    const pasos = []
    for (let v = minEf; v <= maxEf + pasoEf * 0.001; v += pasoEf) {
      pasos.push(Math.min(v, maxEf))
    }
    return pasos
  }, [showMarks, usaLista, valoresList, minEf, maxEf, pasoEf])

  return (
    <Slider.Root
      ref={ref}
      value={valueArr}
      min={minEf}
      max={maxEf}
      step={pasoEf}
      minStepsBetweenThumbs={0}
      disabled={disabled}
      aria-label={ariaLabel}
      // aria-labelledby de Ark apunta a la etiqueta visible (Slider.Label), que es suficiente cuando hay label.
      // Con aria-label explícito, lo suprimimos para que no lo tape (como en DsRadioGroup, tanda T3).
      aria-labelledby={ariaLabel ? null : undefined}
      getAriaValueText={getAriaValueText}
      onValueChange={handleValueChange}
      onValueChangeEnd={handleValueChangeEnd}
      css={estilos.root}
      data-testid={testId}
      data-dsdd-slider=""
      {...resto}
    >
      {/* Fila etiqueta + valor */}
      {(label || showValue) && (
        <chakra.div css={estilos.header}>
          {label && (
            <Slider.Label css={estilos.label}>{label}</Slider.Label>
          )}
          {showValue && (
            <chakra.span css={estilos.valueText} aria-hidden="true" data-dsdd-slider-value="">{textoValor}</chakra.span>
          )}
        </chakra.div>
      )}

      {/* Pista + pulgares */}
      <Slider.Control css={estilos.control}>
        <Slider.Track css={estilos.track} data-dsdd-slider-track="">
          <Slider.Range css={estilos.range} data-dsdd-slider-range="" />
          {/* Puntos de fin de escala: no cubren el relleno */}
          <chakra.span css={estilos.stopStart} aria-hidden="true" data-dsdd-slider-stop-start="" />
          <chakra.span css={estilos.stopEnd} aria-hidden="true" data-dsdd-slider-stop-end="" />
        </Slider.Track>
        {/* Marcadores de paso: fuera de Track para que no queden recortados */}
        {showMarks && marcas.length > 0 && (
          <Slider.MarkerGroup css={estilos.markerGroup}>
            {marcas.map((v) => (
              <Slider.Marker key={v} value={v} css={estilos.marker} data-dsdd-slider-mark="" />
            ))}
          </Slider.MarkerGroup>
        )}
        {/* Pulgar inferior (o único)
            En modo range: aria-label = «label, startLabel» (nombre + rol propio).
            En single con aria-label explícito: usa el aria-label del componente.
            En single con label visible: Ark asigna aria-labelledby → Slider.Label.
            aria-labelledby={null} suprime el aria-labelledby de Ark cuando tenemos un label propio. */}
        <Slider.Thumb
          index={0}
          css={estilos.thumb}
          aria-label={variant === 'range' ? (label ? `${label}, ${startLabel}` : startLabel) : (ariaLabel || undefined)}
          aria-labelledby={variant === 'range' || ariaLabel ? null : undefined}
          data-dsdd-slider-thumb="">
          <Slider.HiddenInput name={name} />
        </Slider.Thumb>
        {/* Pulgar superior (solo range): aria-label = «label, endLabel»; aria-labelledby=null suprime el de Ark */}
        {variant === 'range' && (
          <Slider.Thumb index={1} css={estilos.thumb} aria-label={label ? `${label}, ${endLabel}` : endLabel} aria-labelledby={null} data-dsdd-slider-thumb-end="">
            <Slider.HiddenInput name={name ? name + '-end' : undefined} />
          </Slider.Thumb>
        )}
      </Slider.Control>

      {/* Límites debajo de la pista */}
      {showLimits && (
        <chakra.div css={estilos.limits} aria-hidden="true" data-dsdd-slider-limits="">
          <chakra.span data-dsdd-slider-min="">{usaLista ? formatear(toNum(valoresList[0]), format, unit) : formatear(minEf, format, unit)}</chakra.span>
          <chakra.span data-dsdd-slider-max="">{usaLista ? formatear(toNum(valoresList[valoresList.length - 1]), format, unit) : formatear(maxEf, format, unit)}</chakra.span>
        </chakra.div>
      )}
    </Slider.Root>
  )
})
