# ProductCard

## Definición

La tarjeta de un producto en una lista, una cuadrícula o un carrusel. Es un pattern: una Card con instancias de Image, Badge, Link, Price
y Button dentro de sus slots. No tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con
desarrollo de cada plataforma.

## Cuándo usarlo

- En los resultados de búsqueda, las categorías y los carruseles de productos.
- Cuando la persona compara productos y elige uno para ver su detalle o agregarlo al carrito.

## Cuándo no usarlo

- En el detalle de un producto: ahí cada dato tiene su sitio en la página.
- Para un producto dentro del carrito o de un pedido: es una fila de ListItem, con cantidad y subtotal.

## Anatomía

La Card (`container`) no se pulsa entera: dentro hay un enlace (el nombre) y un botón (agregar al carrito), y uno dentro de otro no se
puede usar con teclado. En el `body`, de arriba abajo: la imagen, la etiqueta si la hay, el nombre y el precio. En `actions`, el botón.
La tabla de composición, con la configuración de cada pieza, sale del JSON.

## Accesibilidad

- La imagen es decorativa: el nombre, justo después, dice qué es el producto. Con un texto alternativo, el lector lo diría dos veces.
- El nombre es el único enlace al detalle. Así cada tarjeta es una parada de tabulador más el botón, no tres enlaces al mismo sitio.
- El botón de agregar lleva en su nombre accesible el producto: «Agregar Pantalla 55" al carrito».
- El precio en oferta dice los dos precios con palabras, no solo tachado (lo resuelve el Price).

## Decisiones

- 17/11/2026 · **Pattern y no componente** (responsable del DSDD, 15/11/2026; CDS-T29). Card, Price, Badge y Button ya tienen contrato: la tarjeta de
  producto es cómo se combinan. Campañas y entrega son contenido del `body`, no piezas nuevas.
- 17/11/2026 · **La Card no se pulsa entera.** En producción toda la tarjeta lleva al detalle y además tiene botón: un control dentro de
  otro. Aquí el enlace es el nombre y la Card queda quieta, como pide su contrato.
- 17/11/2026 · **El precio, en `sm`.** En oferta, el Price `md` mide 161 px y el cuerpo de una tarjeta de app de 180 px deja 146:
  se salía. `sm` mide 142 y cabe; va igual en las tres plataformas para que la tarjeta sea la misma.
