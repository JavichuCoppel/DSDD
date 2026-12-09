# Header

## Definición

La cabecera del sitio web de Coppel. Es un pattern: el logotipo, un SearchField, enlaces, IconButtons con su CounterBadge y un Divider.
No tiene tokens propios. Tiene dos versiones, escritorio y móvil, que cambian el orden y lo que se ve, no las piezas. Borrador en `beta`.

## Cuándo usarlo

- Arriba de todas las páginas del sitio web.

## Cuándo no usarlo

- En las apps: la cabecera es el TopBar y la navegación principal, el BottomNav.
- En un flujo cerrado, como el pago: ahí la cabecera se reduce al logotipo y la vuelta atrás.

## Anatomía

En escritorio, una fila con el logotipo, la búsqueda, la cuenta, favoritos y el carrito con su contador, y debajo las categorías. En
móvil, el logotipo y los iconos arriba, la búsqueda a todo el ancho debajo, y las categorías en el menú. La tabla de composición sale
del JSON.

## Accesibilidad

- Es la región `banner`, y su navegación de categorías es `navigation` con nombre («Categorías»).
- La búsqueda lleva etiqueta aunque no se vea, y el botón de buscar se llama «Buscar».
- El carrito dice cuántos productos tiene en su nombre accesible, no solo con el número del CounterBadge.
- El primer elemento que se tabula es el enlace «Saltar al contenido».

## Decisiones

- 17/11/2026 · **Pattern y no componente** (responsable del DSDD, 15/11/2026; CDS-T29): como el Footer, es composición del sitio.
- 17/11/2026 · **El logotipo es un recurso, no un componente**: viene de la página Logos de Icons, Spots & Assets.
