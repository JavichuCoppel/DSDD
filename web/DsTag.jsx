// DsTag — etiqueta/chip del DSDD sobre Tag de Chakra UI v3 con asChild (<button>), receta dsddTag. CDS-T116 F5.
// Tag.Root de Chakra es un <div> puramente presentacional (sin zag). Se usa asChild para convertirlo en <button>
// y obtener teclado, foco y aria-pressed nativos, tal como pide el contrato.
'use client'
import { forwardRef, useState } from 'react'
import { Tag, chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

export const DsTag = forwardRef(function DsTag(
  {
    label,
    icon,
    swatch,
    swatchImage,
    count,
    selected: selectedProp,
    defaultSelected = false,
    onSelectedChange,
    onRemove,
    size = 'md',
    removable = false,
    disabled = false,
    'aria-label': ariaLabel,
    removeLabel = 'Quitar',
    'data-testid': testId,
    ...resto
  },
  ref
) {
  // Modo controlado / no controlado para selected
  const [internalSelected, setInternalSelected] = useState(defaultSelected)
  const isControlled = selectedProp !== undefined
  const isSelected = isControlled ? selectedProp : internalSelected

  // No tiene sentido seleccionado + eliminable; ignoramos selected en modo removable
  const dataSel = !removable && isSelected ? '' : undefined

  // aria-label: en eliminables, removeLabel + label (p.ej. «Quitar Plateado»); en seleccionables, el override explícito
  const nombre = removable ? `${removeLabel} ${label}` : (ariaLabel || undefined)

  const handleClick = () => {
    if (disabled) return
    if (removable) {
      onRemove?.()
    } else {
      const next = !isSelected
      if (!isControlled) setInternalSelected(next)
      onSelectedChange?.(next)
    }
  }

  const handleKeyDown = (e) => {
    if (disabled) return
    if (removable && (e.key === 'Delete' || e.key === 'Backspace')) {
      e.preventDefault()
      onRemove?.()
    }
  }

  const receta = useSlotRecipe({ key: 'dsddTag' })
  const estilos = receta({ size })

  const showCheckmark = isSelected && !removable
  const showIcon = !isSelected && !swatch && !swatchImage && icon
  const showSwatch = !!swatch
  const showSwatchImage = !swatch && !!swatchImage

  return (
    <Tag.Root
      ref={ref}
      asChild
      data-dsdd-tag=""
      data-selected={dataSel}
      data-testid={testId}
      css={estilos.root}
      {...resto}
    >
      <button
        type="button"
        disabled={disabled}
        aria-pressed={removable ? undefined : isSelected}
        aria-label={nombre}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        {/* Elemento inicial: marca, icono o muestra de color */}
        {/* data-part explícito: Chakra Tag (sin zag) no lo añade; lo necesita la cobertura */}
        {showCheckmark && (
          <Tag.StartElement data-part="startElement" css={estilos.start} aria-hidden={true}>
            <Icono nombre="checkmark" />
          </Tag.StartElement>
        )}
        {showIcon && (
          <Tag.StartElement data-part="startElement" css={estilos.start} aria-hidden={true}>
            {icon}
          </Tag.StartElement>
        )}
        {showSwatch && (
          <Tag.StartElement data-part="startElement" css={estilos.start} aria-hidden={true}>
            <chakra.span css={estilos.swatch} style={{ background: swatch }} />
          </Tag.StartElement>
        )}
        {showSwatchImage && (
          <Tag.StartElement data-part="startElement" css={estilos.start} aria-hidden={true}>
            <chakra.span
              css={estilos.swatch}
              style={{ backgroundImage: `url(${JSON.stringify(swatchImage)})` }}
            />
          </Tag.StartElement>
        )}

        {/* Etiqueta con contador opcional */}
        <Tag.Label data-part="label" css={estilos.label}>
          {label}
          {count !== undefined ? ` (${count})` : null}
        </Tag.Label>

        {/* X de eliminación */}
        {removable && (
          <Tag.EndElement data-part="endElement" css={estilos.end} aria-hidden={true}>
            <Icono nombre="borrar" />
          </Tag.EndElement>
        )}
      </button>
    </Tag.Root>
  )
})
