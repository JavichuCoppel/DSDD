# HelpCard

## Definición

Los caminos para pedir ayuda sobre un pedido, una compra en curso o una póliza. Es un pattern: una Card con borde que no se pulsa
entera, con un título, un texto que dice qué tener a la mano y una fila ListItem por camino, primero el centro de ayuda y después los
canales de atención, cada uno con su número o su dirección a la vista. No tiene tokens propios: cada pieza se pinta con los suyos.
Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Al final del detalle de un pedido, para las dudas sobre esa compra: «Ayuda con tu pedido».
- Al final de un paso de un proceso de compra, como la contratación de un seguro, donde alguien puede atascarse: «¿Necesitas
  ayuda?». En la web, también en un flujo cerrado como el pago, que no lleva el pie (`fuente/patterns/footer/footer.guia.md:15`).
- En el detalle de una póliza, para reportar un siniestro a la aseguradora: «Contacta a tu aseguradora». Es la misma tarjeta, con los
  canales de la aseguradora y su nombre en el texto.

## Cuándo no usarlo

- Para la ayuda general de Coppel.com: está en la columna «Ayuda» del pie, abajo de todas las páginas del sitio
  (`fuente/patterns/footer/footer.guia.md:10`, `fuente/patterns/footer/footer.pattern.json:29`). La tarjeta es para la ayuda de algo
  concreto (un pedido, una póliza) o para donde no está el pie.
- Como Modal o como hoja que se abre con un botón «Ayuda»: la tarjeta cabe en la pantalla, y el Modal es para una ayuda que no cabe
  (`fuente/componentes/modal/modal.guia.md:26`).
- Para explicar un campo: eso es su texto de ayuda, debajo del campo.
- Para avisar de un problema con el pedido, como un pago rechazado: eso es un Alert arriba de la pantalla; la tarjeta solo dice cómo
  pedir ayuda.
- Para el menú de ayuda de Mi cuenta, con sus secciones: es una lista de ListItem en la pantalla, sin Card.

## Anatomía

De arriba abajo, dentro de la Card:

1. **El título**, en la cabecera, en un Heading `subheader-2`: «Ayuda con tu pedido». Es el nombre accesible de la tarjeta.
2. **El texto de entrada**, en el cuerpo: qué tener a la mano para que atiendan más rápido y, si la pantalla lo conoce, el dato. «Ten
   a la mano tu número de pedido, 4521, para que podamos atenderte».
3. **El centro de ayuda**, la primera fila, solo si hay artículos que resuelven el caso: un ListItem con el icono `help`, «Consultar el
   centro de ayuda» y de qué trata, «Garantías, cambios y devoluciones».
4. **Los canales**, una fila por canal, todas iguales: un ListItem con el icono del canal, el verbo de lo que pasa en el título y el
   número o la dirección en la descripción, y la flecha al final.

El texto de entrada y las filas van en una columna, con la separación de la Card entre ellos (`card.gap.md`), y las filas, seguidas y
sin separador: el marco lo pone la Card (`fuente/componentes/list-item/list-item.guia.md:24`).

En Figma, el máster es un conjunto con dos variantes: `context=coppel`, la ayuda de Coppel con el centro de ayuda y tres canales; y
`context=insurer`, la aseguradora con dos canales. La tabla de composición, con la configuración de cada pieza, sale del JSON.

### Canales

| Canal | Título de la fila | Icono | Descripción | Qué abre |
|---|---|---|---|---|
| Centro de ayuda | Consultar el centro de ayuda | `help` | De qué trata: «Garantías, cambios y devoluciones» | El artículo, en la app o en el sitio |
| WhatsApp | Escribir por WhatsApp | `whatsapp` | El número: «800 000 0000» | WhatsApp, con el chat de Coppel |
| Correo | Enviar un correo | `mail` | La dirección: «atencion@ejemplo.com» | La app de correo, con el destinatario puesto |
| Teléfono | Llamar por teléfono | `call` | El número: «800 000 0000» | El marcador del teléfono, con el número puesto |
| Teléfono de la aseguradora | Llamar a la aseguradora | `call` | El número | El marcador |
| Sitio de la aseguradora | Visitar su sitio web | `network` | La dirección: «segurosejemplo.com.mx» | El navegador |

Los números, el correo y las direcciones de esta guía son de ejemplo. Qué canales atienden cada caso y con qué datos lo fija el negocio.

### Contenido

- El título dice de qué trata la ayuda: «Ayuda con tu pedido» si hay un pedido, «¿Necesitas ayuda?» en un paso de un proceso, y
  «Contacta a tu aseguradora» con la póliza.
- El título de cada fila, en infinitivo y con lo que pasa al pulsarla: «Escribir por WhatsApp», no «WhatsApp» ni «Escribe por
  WhatsApp al». Así se lee igual que un botón, y como mucho en cinco palabras.
- El número, el correo o la dirección van enteros en la descripción: quien prefiera marcar desde otro teléfono o copiarlo, lo tiene.
- Sin dos puntos ni puntos suspensivos, y con la última frase sin punto final.
- Los ejemplos llevan datos inventados: ni la línea de atención real ni el nombre de una aseguradora.

## Accesibilidad

- El título es un encabezado y el nombre de la tarjeta. Las filas forman una lista, y el lector la anuncia con su número de
  elementos.
- Cada fila es un enlace que se pulsa entera; su nombre accesible es el título y después la descripción: «Llamar por teléfono, 800 000
  0000». El icono es decorativo, porque el título ya dice el canal.
- Lo que sale de la app o del sitio lo dice el título antes de pulsarlo: escribir por WhatsApp, enviar un correo, llamar o visitar un sitio web
  (`fuente/componentes/link/link.guia.md:36`).
- La Card no se pulsa entera: dentro hay varias filas, y una tarjeta que se pulsa no lleva nada que se pulse dentro
  (`fuente/componentes/card/card.guia.md:45`).
- El número y la dirección se ven escritos: no dependen de pulsar la fila para saberlos, y se pueden marcar o copiar desde otro
  dispositivo.
- Cada fila mide al menos el área táctil de su plataforma, la del ListItem, y las filas no se pisan.

## Decisiones

- 08/12/2026 · **Una tarjeta para las tres piezas de producción.** HelpCard (Android Retail `457:13088`, iOS Retail `2216:341`),
  HelpCoppel (Android Retail `2833:6352`, iOS Retail `4516:5434`) e InsuranceCompanyContact (Android Retail `2831:5801`, iOS Retail
  `4515:5243`) resuelven lo mismo: un título, lo que hay que tener a la mano y los canales. Cambian los canales y quién atiende, que es
  contenido. Por eso son dos variantes, `context=coppel` y `context=insurer`, y no una por aseguradora como en producción.
- 08/12/2026 · **Cada canal es una fila ListItem, no un botón de icono.** Producción dibuja tres botones redondos con una palabra
  debajo en HelpCoppel y en la aseguradora, y fichas sueltas en HelpCard. Un botón de icono con su texto debajo no es un componente del
  DSDD, la palabra sola («Correo») no dice qué pasa y el número no se ve. La fila del ListItem lleva el icono, lo que pasa y el dato, se
  pulsa entera y cumple el área táctil; varias filas van dentro de una Card, que pone el marco
  (`fuente/componentes/list-item/list-item.guia.md:11`).
- 08/12/2026 · **La flecha en una fila que abre otra app.** El ListItem usa la flecha para la fila que lleva a otra pantalla
  (`fuente/componentes/list-item/list-item.guia.md:30`), y estas abren WhatsApp, el correo, el marcador o el navegador. Es lo que hace
  un enlace, que lleva «a otro sitio» (`fuente/componentes/link/link.guia.md:34`); y como abre fuera de la app, el texto lo dice
  (`fuente/componentes/link/link.guia.md:36`): el título lleva el verbo y el canal. Sin flecha, la fila del ListItem no se pulsa.
- 08/12/2026 · **El centro de ayuda, la primera fila.** Producción lo pone como un botón con borde a todo el ancho, encima de los
  canales. Va primero, porque resuelve sin esperar a nadie, pero como una fila más: un botón encima de una lista de filas serían dos
  maneras de pulsar en la misma tarjeta, y la Card no pide acciones aquí.
- 08/12/2026 · **Una Card con borde que no se pulsa entera.** Lo que se pulsa son sus filas, en el cuerpo, que admite
  «una lista» (`fuente/componentes/card/card.contrato.json:32`), y varias filas pueden ir dentro de una Card
  (`fuente/componentes/list-item/list-item.guia.md:11`). La Card pide botones en las acciones cuando no se pulsa entera
  (`fuente/componentes/card/card.guia.md:36`); aquí cada camino es una fila, y la Card queda sin acciones. `outline`, como la OrderCard;
  producción usaba una caja gris o ningún fondo.
- 08/12/2026 · **En la pantalla, no en un Modal.** Producción web abre los dos contenidos en un Modal desde el carrito (Web
  `3294:58892` y `3294:58402`), con un botón de relleno que dice «Button». La tarjeta cabe en la pantalla, y el Modal es para la ayuda
  que no cabe (`fuente/componentes/modal/modal.guia.md:26`). En las apps vive al final de un paso: su máster de HelpCoppel guarda
  ocultos el «Paso 3/4» y la flecha de volver.
- 08/12/2026 · **También en Web** (responsable del DSDD, 08/12/2026). La ayuda general de Coppel.com está en la columna «Ayuda» del pie
  (`fuente/patterns/footer/footer.guia.md:10`), pero un flujo cerrado como el pago no lleva el pie (`fuente/patterns/footer/footer.guia.md:15`)
  y se quedaba sin ayuda; y el detalle de un pedido o de una póliza necesita la ayuda de ese caso. Producción web la tenía en un Modal,
  en una página marcada como no componente: es la misma composición, en la pantalla.
- 08/12/2026 · **El número de pedido, en el texto de entrada.** Producción guarda oculto un bloque con el número de pedido y la fecha de
  compra, y pide «tu número de pedido a la mano». Si la pantalla lo conoce, el texto lo escribe; la fecha está en el detalle.
- 08/12/2026 · **Sin el texto legal de la aseguradora.** Producción pone a 10 px la razón social y «Aplican restricciones y
  exclusiones». El texto legal de la póliza va en su detalle (`fuente/patterns/order-card/order-card.pattern.json:152`), y 10 px queda
  por debajo del tamaño más pequeño del DSDD, `font.size.11` (`fuente/tokens/primitivos.tokens.json`). Si la ley pide ese texto junto al
  contacto, es una pregunta de negocio.
- 08/12/2026 · **Sin título con el nombre de la aseguradora.** «Contacta a tu aseguradora», y el nombre en el texto de entrada:
  así el título es el mismo con cualquier aseguradora, y el nombre no se corta en dos líneas.
