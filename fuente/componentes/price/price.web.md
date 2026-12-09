---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en price.contrato.json y la guía en price.guia.md.
component: price
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 15/11/2026
    base: Componente propio DsPrice, con Flex y Text de Chakra UI v3 y el formato de Intl.NumberFormat
---

# Price · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` del contenedor |
| `data.value` | Prop `value` (número, en pesos) |
| `data.maxValue` | Prop `maxValue` |
| `data.previousValue` | Prop `previousValue` |
| `data.discountPercent` | Prop `discountPercent` |
| `config.variant` | Prop `variant` (`regular`, `sale`, `range`, `pending`) |
| `config.size` | Prop `size` (`sm`, `md`, `lg`) |
| `config.negative` | Prop `negative` (booleano): un `-` delante de la cifra y «menos» en el nombre accesible |

## Solo en esta plataforma

- **El formato** sale de `Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0, maximumFractionDigits: 0 })`, creado una vez y compartido. Escribe «$10,000». Sin `minimumFractionDigits: 0`, algunos navegadores dan error.
- **Las cifras llegan en pesos enteros.** Si llega un decimal, es un error de datos: el componente pasa `Math.trunc(n)` al formato, para no redondear (`Intl` lo haría al más cercano), y en desarrollo (`__DEV__`, la bandera del empaquetador; por confirmar el nombre en el repositorio) avisa con `console.error`.
- **El nombre accesible** usa `Intl.NumberFormat('es-MX')` sin moneda («10,000») seguido de «pesos».

## Área táctil y texto

- No se pulsa: no tiene área de pulsación.
- Cada cifra va en una línea (`white-space: nowrap`); el contenedor es `flex-wrap: wrap`, así que si no caben, el precio de antes y el porcentaje pasan a la línea siguiente. Si aumenta el tamaño de letra del navegador, crece con ella.

## Reglas de la plataforma

- Los colores y estilos salen de los tokens `price.*`; nunca un color suelto ni un `textStyle` de Chakra.
- El tachado es `text-decoration: line-through` en un `span`, no un `<del>`: el nombre accesible ya dice «antes», y `<del>` no se anuncia igual en todos los lectores.
- Las cifras van con `font-variant-numeric: tabular-nums`, para que dos precios en una lista se alineen.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto

**Lector de pantalla**

- Lo que se ve va con `aria-hidden="true"`, y un `VisuallyHidden` dentro del contenedor dice el precio con palabras: «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento».
- En `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar»; en `regular` con `negative`, «menos 500 pesos».
- No lleva `aria-live`: si el precio cambia al elegir una talla, lo anuncia el selector de talla.

## Código

> **Ejemplos de referencia, sin compilar.**

### Uso

```
<DsPrice value={5000} variant="sale" previousValue={10000} discountPercent={50} data-testid="product-price" />
<DsPrice value={1299} variant="range" maxValue={2499} size="sm" />
<DsPrice variant="pending" />
```

### Componente

```
import { Flex, Text, VisuallyHidden } from '@chakra-ui/react'

const MXN = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 0, maximumFractionDigits: 0 })
const CIFRA = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0 })
const entero = (n) => {
  if (__DEV__ && n != null && !Number.isInteger(n)) console.error(`DsPrice: ${n} no es un precio en pesos enteros`)
  return n == null ? n : Math.trunc(n)
}
const pesos = (n) => `${CIFRA.format(n)} pesos`

export function DsPrice({ value: v, variant = 'regular', size = 'md', negative = false, maxValue: m, previousValue: p, discountPercent, ...resto }) {
  const [value, maxValue, previousValue] = [v, m, p].map(entero)
  const dicho = variant === 'pending' ? 'Precio por confirmar'
    : variant === 'sale' ? `Antes ${pesos(previousValue)}, ahora ${pesos(value)}${discountPercent ? `, ${discountPercent}% de descuento` : ''}`
    : variant === 'range' ? `Desde ${CIFRA.format(value)} hasta ${pesos(maxValue)}`
    : (negative ? 'menos ' : '') + pesos(value)
  return (
    <Flex as="span" wrap="wrap" align="baseline" gap="price.gap" {...resto}>
      <Flex as="span" aria-hidden="true" wrap="wrap" align="baseline" gap={variant === 'range' ? 'price.range-gap' : 'price.gap'} layerStyle={`price.${variant}.${size}`}>
        {variant === 'pending' ? <Text as="span">Precio por confirmar</Text> : <Text as="span">{(negative && variant === 'regular' ? '-' : '') + MXN.format(value)}</Text>}
        {variant === 'range' && <Text as="span">– {MXN.format(maxValue)}</Text>}
        {variant === 'sale' && <Text as="span" textDecoration="line-through">{MXN.format(previousValue)}</Text>}
        {variant === 'sale' && discountPercent ? <Text as="span">-{discountPercent}%</Text> : null}
      </Flex>
      <VisuallyHidden>{dicho}</VisuallyHidden>
    </Flex>
  )
}
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el Price de Web y el .Price de las apps de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | `config.negative`: importe que resta («-$500»), para la DescriptionList |
