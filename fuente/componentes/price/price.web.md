---
# BORRADOR (15/11/2026). Lo propio de web; el contrato común está en price.contrato.json y la guía en price.guia.md.
component: price
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 10/12/2026
    base: DsPrice de @coppel/dsdd/componentes, un chakra.span con Intl.NumberFormat; receta slotRecipes dsddPrice
---

# Price · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsPrice` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` del contenedor |
| `data.value` | Prop `value` (número entero, en pesos) |
| `data.maxValue` | Prop `maxValue` |
| `data.previousValue` | Prop `previousValue` |
| `data.discountPercent` | Prop `discountPercent` |
| `config.variant` | Prop `variant` (`regular`, `sale`, `range`, `pending`) |
| `config.size` | Prop `size` (`sm`, `md`, `lg`) |
| `config.negative` | Prop `negative` (booleano): pone `−` (U+2212) delante de la cifra y «menos» en el nombre accesible |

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
- El signo negativo es `−` (U+2212, menos matemático), no el guion `-` (U+002D): lo pone `DsPrice` automáticamente con la prop `negative`; no se pasa el signo en `value`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** ninguno: es texto

**Lector de pantalla**

- Lo que se ve va con `aria-hidden="true"`, y un `VisuallyHidden` dentro del contenedor dice el precio con palabras: «Antes 10,000 pesos, ahora 5,000 pesos, 50% de descuento».
- En `range`, «Desde 1,299 hasta 2,499 pesos»; en `pending`, «Precio por confirmar»; en `regular` con `negative`, «menos 500 pesos».
- No lleva `aria-live`: si el precio cambia al elegir una talla, lo anuncia el selector de talla.

## Código

### Proveedor

```
// La app entera, dentro de DsProvider. El tema oscuro, con la clase `dark` en un antepasado.
import { DsProvider } from '@coppel/dsdd/componentes'
```

### Variantes

```
import { DsPrice } from '@coppel/dsdd/componentes'

// Precio en oferta
<DsPrice value={5000} variant="sale" previousValue={10000} discountPercent={50} data-testid="product-price" />

// Rango de precio
<DsPrice value={1299} variant="range" maxValue={2499} size="sm" />

// Precio por confirmar
<DsPrice variant="pending" />

// Precio que resta (ej. descuento aplicado en el resumen del carrito)
<DsPrice value={500} negative />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 15/11/2026 | Beta | Propuesta desde el Price de Web y el .Price de las apps de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 20/11/2026 | Beta | `config.negative`: importe que resta («-$500»), para la DescriptionList |
| 0.4.0 | 10/12/2026 | Beta | Componente React DsPrice (CDS-T116 F5): receta slotRecipes con ref.texto() para los 9 textStyles, Intl.NumberFormat MXN, forwardRef, historias Storybook y cobertura Chrome |
