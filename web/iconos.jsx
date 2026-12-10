// Los iconos que los componentes llevan por dentro (cargando, borrar, contraseña y error), de la biblioteca [DSDD] Icons, Spots &
// Assets. Los trazados los escribe compilar.mjs desde los del site (apps-script/Pagina.html), para que los dos no se separen. Los iconos
// que elige quien usa el componente llegan como hijos: cómo llega la biblioteca entera al código es CDS-T16.
import React from 'react'
import { chakra } from '@chakra-ui/react'
import { TRAZOS } from '../generado/componentes/iconos.mjs'

export function Icono({ nombre, ...resto }) {
  const t = TRAZOS[nombre]
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...resto}>
      <path d={t.d} fillRule="evenodd" transform={t.desplazamiento ? `translate(${t.desplazamiento[0]} ${t.desplazamiento[1]})` : undefined} />
    </svg>
  )
}

// El indicador de carga: el icono que gira, del tamaño del icono del componente. Sin animación con «reducir movimiento».
const Gira = chakra('span', {
  base: {
    display: 'inline-flex', '& svg': { width: '1.2em', height: '1.2em' },
    animation: 'dsddGiro 1s linear infinite', '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  },
})
export function Cargando() {
  return <Gira><Icono nombre="cargando" /></Gira>
}
