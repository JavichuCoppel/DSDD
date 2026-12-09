---
title: Guía de escritura
section: Contenido
order: 2
description: Cómo se escriben los textos de la interfaz: el registro, los verbos, la puntuación, el vocabulario y los formatos.
---

Esta guía dice cómo se escribe cada texto de la interfaz. Cuántas palabras admite cada uno lo fija el contrato de su componente,
en `content.maxWords`, y aquí no se repite. La voz que hay detrás está en [Voz y tono](#/contenido/voz-y-tono).

## Dos registros

| | Documentación del DSDD | Interfaz |
| --- | --- | --- |
| Para quién | El equipo que diseña y desarrolla | El cliente de Coppel |
| Variante | Español de España | Español de México |
| Trato | Impersonal; si se dirige al equipo, «ustedes» | De tú, en singular |
| Ejemplo | «El error se muestra al salir del campo» | «Escribe un correo con @» |

Un ejemplo de interfaz dentro de la documentación va en el registro de la interfaz y entre comillas angulares. En la
documentación nunca se usa `vosotros`.

## La forma de los verbos

| Texto | Forma | Ejemplo |
| --- | --- | --- |
| Botón, opción de menú o título de una acción | Infinitivo, con verbo y sustantivo | «Guardar dirección», «Iniciar sesión» |
| Error, ayuda, placeholder o enlace que invita a algo | Imperativo de tú | «Escribe los 6 dígitos», «Elige un estado» |
| Confirmación de algo que hizo el cliente | Pretérito de tú: qué pasó y con qué | «Agregaste el producto a tu carrito» |
| Confirmación de algo que hizo Coppel | Pretérito en primera del plural | «Enviamos tu factura a tu correo» |
| Confirmación con poco espacio | Participio | «Copiado» |
| Carga | Gerundio, sin punto final | «Cargando tus pedidos» |
| Estado de un evento, como un paso del envío | Gerundio mientras ocurre y pretérito al terminar | «Enviando tu pedido» y, al terminar, «Enviamos tu pedido» |
| Título de un paso de un formulario | Puede ser una pregunta de tú, con sus dos signos | «¿A dónde te lo enviamos?» |

Cada tipo de texto tiene su forma, así que en una pantalla conviven: el título invita («Inicia sesión para ver tus pedidos») y
el botón nombra la acción («Iniciar sesión»). Lo que no se mezcla es la forma dentro de un mismo tipo: los pasos de un Stepper, o
todos con verbo, o todos con nombre; los títulos de los pasos de un formulario, o todos en pregunta, o ninguno. Una
confirmación no va en pasiva («Se guardó tu dirección»): dice quién lo hizo.

El botón que confirma una selección puede sumar a su verbo lo que sale de ella, si se conoce («Ver 24 resultados», «Agregar 3
piezas»). El que carga más dice qué carga y, si se sabe, cuántos («Ver 20 productos más»). «Ver más» a secas queda
para cuando el contexto lo dice todo, y entonces su nombre accesible lo completa, como pide el [Link](#/componentes/link).

En un diálogo, cada botón nombra un resultado distinto, y nunca hay dos que se lean igual, como «Cancelar» junto a «Cancelar
pedido». El de descartar cambios dice en la descripción cuánto se pierde («Perderás los cambios de 3 productos») y nombra la
acción por su resultado («Descartar cambios»); si lo abrió un botón «Cancelar», la salida es «Seguir editando» y no otro
«Cancelar».

## Puntuación y mayúsculas

- **Una frase sola va sin punto final**: etiquetas, botones, títulos, errores y ayudas.
- **Si hace falta una segunda frase**, se separan con punto y la última tampoco lo lleva: «Te quedan 2 intentos. Después tendrás
  que pedir otro código».
- **Mayúscula solo en la inicial** y en los nombres propios: «Crédito Coppel», «Tipo de cobertura».
- **Sin exclamaciones, sin emojis y sin mayúsculas sostenidas** para destacar. Una pregunta lleva sus dos signos: «¿Eliminar
  este producto?». La única excepción es el texto promocional del [Cintillo](#/componentes/announcement-bar): puede terminar en un emoji, como mucho uno,
  que nunca sustituye a una palabra y que el lector de pantalla no lee. En el texto de interfaz, ninguno.
- **Los números, con cifras**: «2 intentos», «6 dígitos», «12 meses».

## Vocabulario

Un concepto tiene un solo nombre en todo el flujo: si una pantalla dice «carrito», la siguiente no dice «bolsa».

| Se escribe | Se evita | Por qué |
| --- | --- | --- |
| Celular | Móvil, teléfono móvil | Es la palabra del cliente en México |
| Agregar | Añadir | Ídem |
| Regresar | Volver atrás | Ídem |
| NIP | PIN | Ídem, para el número secreto de la tarjeta |
| Correo | Email, mail | Una palabra en español que todo el mundo entiende |
| Contraseña | Password, clave | Ídem |
| Código | OTP, token | Son nombres técnicos |
| Escribe, Elige | Ingresa, Introduce, Captura | «Ingresa» se confunde con entrar, y «Captura», con una foto de la pantalla |
| No coincide, Falta | Inválido, Incorrecto a secas | No dicen qué se espera; los errores, en [Mensajes de error](#/contenido/mensajes-de-error) |
| Más recientes, De la A a la Z, Precio: de menor a mayor | Ascendente, Descendente | Al ordenar, dicen qué queda primero |

**Los posesivos.** «Mi» y «Mis» solo nombran, en la navegación, lo que la persona crea, guarda o controla: «Mis pedidos», «Mi
cuenta». Dentro de esa sección las entradas no repiten el posesivo («Direcciones», «Métodos de pago»), y el texto corrido habla
de tú: «Revisa tus pedidos». Lo que Coppel elige o recomienda a partir de los datos de la persona se llama «Para ti», no «Tus
recomendaciones», porque «tus» ya nombra lo suyo. El reparto es el mismo en toda la interfaz.

## Formatos

Cada formato lo fija el componente que lo pinta, y aquí se recoge; el que no pinta ningún componente se fija aquí.

| Dato | Cómo se escribe | Dónde se fija |
| --- | --- | --- |
| Precio | «$1,299», con coma de miles y punto decimal; un importe que resta (un descuento, un abono aplicado), con un menos pegado delante y en el mismo color: «-$500» | [Price](#/componentes/price) |
| Porcentaje | «50%», sin espacio | [Price](#/componentes/price) |
| Variación de una tasa | La diferencia entre dos porcentajes, en puntos: de 20% a 22%, «subió 2 puntos porcentuales»; la variación relativa, con %: «subió 10%» | Esta guía |
| Fecha | «17 de agosto de 2026»; abreviada, «lun, 17 de ago» | [DatePicker](#/componentes/date-picker) |
| Marca de tiempo | Relativa para hoy y ayer: «Hoy, 10:30 a. m.», «Ayer, 6:05 p. m.»; antes, la fecha abreviada: «lun, 17 de ago». La hora sigue el formato del teléfono o del navegador (idioma y región, es-MX): 12 o 24 h según su ajuste; los ejemplos, en 12 h | Esta guía |
| Celular enmascarado | «81 •••• 4321» | [OTP](#/patterns/otp) |

## Estados vacíos, confirmaciones y esperas

Un estado vacío dice qué está vacío, por qué o qué se puede hacer, y ofrece la salida con un botón.

| Caso | Título | Texto | Botón |
| --- | --- | --- | --- |
| Primera vez | «Aún no tienes pedidos» | «Cuando compres algo, aquí verás dónde va» | «Ver productos» |
| Sin resultados | «No encontramos resultados para “tenis rojos”» | «Prueba con otras palabras o con algo más general» | «Ver categorías» |
| No se pudo cargar | «No pudimos cargar tus pedidos» | «Revisa tu conexión e inténtalo de nuevo» | «Reintentar» |

- **Una confirmación** dice qué pasó, con el objeto: «Agregaste el producto a tu carrito», no «Listo». Si se puede deshacer, el
  Toast ofrece «Deshacer». Cuándo va en Toast y cuándo en Modal lo dice la guía de [Toast](#/componentes/toast). Si la acción fue
  sobre varios registros, lleva la cifra y el verbo del botón que la lanzó: «Guardaste 12 productos» tras «Guardar cambios».
- **Una espera** dice qué está pasando, en gerundio: «Validando tu solicitud». Si tarda más de lo normal, se dice: «Está
  tardando más de lo normal».
- **Una notificación** de una lista dice qué pasó y con qué: «Enviamos tu pedido». La hora la pone la fila (`data.trailingText`
  u `data.overline` del [ListItem](#/componentes/list-item)) y adónde lleva lo dice pulsarla, así que la frase no los repite.

## Textos de ayuda

El texto de ayuda de un campo (`data.helperText`) va debajo y se lee antes de que haya error. Si el campo pide un dato personal,
o es opcional, la ayuda dice para qué se usa: «Lo usamos para avisarte del envío». No depende de una marca de «opcional»: que un
campo se pueda saltar no dice por qué se pide. Si el formato no es obvio, el ejemplo también va en la ayuda (ver
[Mensajes de error](#/contenido/mensajes-de-error)).

## Decisiones

- **Dos registros.** La documentación va en español de España porque así se escribe todo el DSDD; la interfaz, en el de México
  porque es el de sus clientes. Se decidió el 17/11/2026, sobre lo que ya hacían los ejemplos de los componentes, que hablan de
  tú y con vocabulario de México.
- **Infinitivo en los botones e imperativo en los errores y las ayudas.** Es lo que ya hacen el contrato del Button y los textos
  de error de la fuente; escrito aquí, la mezcla deja de depender de cada guía.
- **Confirmaciones en pretérito de tú.** Dicen quién hizo qué, que es lo que una pasiva calla, y en México el pretérito
  («Agregaste») es la forma natural para algo que acaba de pasar.
- **Un emoji solo en el texto promocional del [Cintillo](#/componentes/announcement-bar).** Un anuncio de la tienda no es un texto de interfaz: puede
  llevar uno al final, como las franjas de anuncio de las tiendas en línea. Se decidió el 08/12/2026, con el Cintillo. El límite (uno, al final, nunca en lugar de una palabra y fuera del nombre accesible) está en su guía.
- **Sin punto final, también con dos frases.** El ListItem ya lo fijaba para una frase, y el pattern OTP lo cumple con dos:
  así queda una sola regla para todos los textos cortos.
- **La pregunta como título de un paso, admitida y no obligatoria.** Encaja con la voz cercana y da a cada paso un solo tema,
  pero un formulario puede titular sus pasos con un nombre; lo que no hace es mezclar las dos formas (18/11/2026).
- **«Mis» para la navegación y «tus» para el texto.** El menú de cuenta del ListItem ya lo hacía así; escrito como regla, una
  sección recomendada («Para ti») no se confunde con lo que la persona guardó (18/11/2026).
