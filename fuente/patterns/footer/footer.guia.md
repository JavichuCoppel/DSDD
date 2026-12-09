# Footer

## Definición

El pie del sitio web: columnas de enlaces, descarga de la app, certificados y el texto legal. Es un pattern: Headings y Links por
columna, un Accordion en móvil, un Divider y un Text. No tiene tokens propios. Borrador en `beta`.

## Cuándo usarlo

- Abajo de todas las páginas del sitio web.

## Cuándo no usarlo

- En las apps: lo legal y la ayuda viven en Mi cuenta.
- En un flujo cerrado, como el pago: basta con el texto legal.

## Anatomía

En escritorio, las columnas en fila, cada una con su título y sus enlaces; debajo, los distintivos de las tiendas de apps, el Divider y
el texto legal. En móvil, cada columna es una sección plegada del Accordion. La tabla de composición sale del JSON.

## Accesibilidad

- Es la región `contentinfo`.
- Los títulos de columna son encabezados, y en móvil son los botones del Accordion, con su estado abierto o cerrado.
- Los distintivos de las tiendas llevan el nombre de la tienda como texto alternativo.

## Decisiones

- 17/11/2026 · **Pattern y no componente** (responsable del DSDD, 15/11/2026; CDS-T29): se monta con Link, Accordion y Divider.
- 17/11/2026 · **En móvil, Accordion con varias secciones abiertas a la vez** (`multiple`): la persona compara columnas.
