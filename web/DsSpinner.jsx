// DsSpinner — el Spinner del DSDD en web (fuente/componentes/spinner). Las props salen de spinner.web.md:
// data.label (obligatorio), config.size, config.appearance y config.labelHidden. aria-hidden y role="status" en el contenedor.
// «brand» fuerza labelHidden=false (el amarillo, 1,51:1, necesita la etiqueta como único nombre accesible).
import React, { forwardRef } from 'react'
import { chakra, useSlotRecipe } from '@chakra-ui/react'
import { Icono } from './iconos.jsx'

// Los cuatro puntos de la animación de marca, como fracciones del lado del cuadro.
// Formato: [left1, diam1, left2, diam2] donde left = centro − diámetro/2.
// Los centros y diámetros vienen de Pintores.html: [[c1,d1],[c2,d2]] por punto.
//   Punto 1: c1=0.307,d1=0.269 → left1=0.1725 ; c2=0.108,d2=0.003 → left2=0.1065
//   Punto 2: c1=0.564,d1=0.145 → left1=0.4915 ; c2=0.307,d2=0.269 → left2=0.1725
//   Punto 3: c1=0.759,d1=0.145 → left1=0.6865 ; c2=0.564,d2=0.145 → left2=0.4915
//   Punto 4: c1=0.884,d1=0.003 → left1=0.8825 ; c2=0.759,d2=0.145 → left2=0.6865
const PUNTOS = [
  [0.1725, 0.269,  0.1065, 0.003 ],
  [0.4915, 0.145,  0.1725, 0.269 ],
  [0.6865, 0.145,  0.4915, 0.145 ],
  [0.8825, 0.003,  0.6865, 0.145 ],
]

// Calcula el estilo inline de cada punto; left y top como calc() sobre --ds-spin-box.
function stiloPunto([x1, d1, x2, d2]) {
  const c = (n) => `calc(${n} * var(--ds-spin-box))`
  return {
    '--x1': c(x1), '--d1': c(d1),
    '--x2': c(x2), '--d2': c(d2),
    // posición y tamaño iniciales = step1 (el estado de reposo)
    left: c(x1), top: c((1 - d1) / 2),
    width: c(d1), height: c(d1),
  }
}

export const DsSpinner = forwardRef(function DsSpinner({
  label, size = 'md', appearance = 'default', labelHidden = false,
  'data-testid': testId, ...resto
}, ref) {
  // brand no puede usar labelHidden: el amarillo no cumple contraste por sí solo
  const lh = appearance === 'brand' ? 'false' : (labelHidden ? 'true' : 'false')
  const estilos = useSlotRecipe({ key: 'dsddSpinner' })({ size, appearance, labelHidden: lh })

  return (
    <chakra.div
      ref={ref}
      role="status"
      aria-label={label}
      css={estilos.container}
      data-dsdd-spinner=""
      data-testid={testId}
      {...resto}
    >
      {/* Indicador: icono giratorio (default) o cuatro puntos en ola (marca) */}
      <chakra.span css={estilos.indicador} aria-hidden="true">
        {(appearance === 'brand' || appearance === 'brand-navy')
          ? PUNTOS.map((p, i) => (
              <chakra.span key={i} data-punto="" style={stiloPunto(p)} />
            ))
          : <Icono nombre="cargando" />
        }
      </chakra.span>
      {/* Etiqueta: visible u oculta por sr-only; siempre visible bajo «reducir movimiento» */}
      <chakra.span css={estilos.label} data-parte="label">{label}</chakra.span>
    </chakra.div>
  )
})
