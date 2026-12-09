# LoginCard

## Definición

La invitación a iniciar sesión dentro de una pantalla de la app, cuando lo que hay detrás necesita cuenta. Es un pattern: una Card
elevada con un Heading, un Text y dos Buttons, y un IconButton para cerrar si se puede descartar. No tiene tokens propios. Borrador en
`beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- En una pantalla que se puede ver sin cuenta, pero cuyo contenido mejora con ella: pedidos, favoritos, crédito.

## Cuándo no usarlo

- En web: iniciar sesión es una página propia y el acceso está en el Header.
- Cuando la pantalla entera exige cuenta: se lleva a la persona a iniciar sesión, sin tarjeta.

## Anatomía

En el `header` de la Card, el título y, si se puede descartar, cerrar. En el `body`, una frase. En `actions`, iniciar sesión (primario)
y crear cuenta (secundario). La tabla de composición sale del JSON.

## Accesibilidad

- El título es un encabezado: quien navega por encabezados encuentra la invitación.
- Cerrar se llama «Cerrar» y devuelve el foco al contenido que sigue.
- Los dos botones dicen qué hacen, sin «Aquí» ni «Continuar».

## Decisiones

- 17/11/2026 · **Pattern y no componente** (responsable del DSDD, 15/11/2026; CDS-T29): es Card, texto y dos Buttons, sin variantes.
- 17/11/2026 · **Solo en las apps.** La web tiene página de acceso y el enlace en el Header.
