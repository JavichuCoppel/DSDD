# Form

## Definición

Cómo se pide información a la persona con los campos del DSDD. Es una guía: no tiene piezas fijas ni máster, porque cada formulario
pide datos distintos. Dice cómo se colocan los campos, qué se marca como obligatorio, cuándo se valida, cómo se dice lo que falla y
cómo se reparte un proceso largo en pasos. Reúne reglas que ya fijan el TextField, el Button, el Stepper, el Alert y las páginas de
contenido, y enlaza a ellas. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Cualquier pantalla que pide datos para hacer algo: la dirección de entrega, el registro, los datos de una solicitud de crédito, el
  pago inicial de una compra a crédito.
- Un proceso de varias pantallas, como la compra o un alta: cada paso es un formulario, con el Stepper arriba.

## Cuándo no usarlo

- Para buscar en un catálogo o una lista: eso es el SearchField.
- Para filtrar una lista: eso es la guía Filters. Los filtros no se envían ni tienen errores.
- Para el código de un solo uso: eso es el pattern OTP.
- Para iniciar sesión: eso es el pattern LoginCard.

## Cómo se resuelve

### Disposición

- **Una columna**, en el orden en que la persona tiene los datos, con `spacing.24` entre un campo y el siguiente
  ([TextField](#/componentes/text-field), «Casos de uso»).
- **Lo que va junto, bajo un título**: «Datos de contacto», «Dirección de entrega». Con un Heading por grupo, y en web, un `fieldset`
  con su `legend` cuando el grupo es una sola pregunta.
- **En web, la columna no ocupa toda la pantalla**: mide lo que se lee de un vistazo, como la del texto. En las apps, el ancho de la
  pantalla menos su margen.
- **La acción principal al final**, alineada con los campos. La secundaria («Volver», «Cancelar»), `secondary`, a su lado. El botón de
  envío ocupa todo el ancho en una pantalla estrecha y el de su texto en una ancha ([Button](#/componentes/button), «Cuándo usarlo»).

### Obligatorios y opcionales

- **El asterisco del campo marca lo obligatorio**: `config.required`, que además lo anuncia ([TextField](#/componentes/text-field),
  «Anatomía» y «Accesibilidad»).
- **Una línea al principio dice qué significa**: «Los campos con * son obligatorios», con el Text `sm` secundario, debajo del título.
- **Si un campo es opcional o pide un dato personal, su ayuda dice para qué se usa**: «Lo usamos para avisarte del envío»
  ([Guía de escritura](#/contenido/escritura), «Textos de ayuda»).

### Cuándo se valida

- **Cada campo, al salir de él**, nunca mientras se escribe. El error desaparece al corregirlo
  ([Mensajes de error](#/contenido/mensajes-de-error), «Dónde va cada error»).
- **Todo el formulario, al enviarlo**: los campos que la persona no tocó también.
- **Lo que solo sabe el servidor** (un correo que ya tiene cuenta) se dice en su campo, al enviar.
- **El botón de enviar no se deshabilita** porque falte un dato: se pulsa y el formulario dice qué falta.
- **Mientras se envía**, el botón pasa a `state.loading`: no se puede pulsar otra vez y dice qué está pasando con `data.loadingText`.

### Al enviar con errores

1. **Un Alert `error` arriba**, debajo del título, que dice cuántos campos hay que revisar: «Revisa 2 campos». Su mensaje los nombra:
   «Escribe tu celular y elige un estado para continuar».
2. **Cada campo con error lo dice debajo**, con su `errorText`: qué falta y cómo se arregla («Escribe los 10 dígitos de tu celular»).
3. **El foco va al primer campo con error**, y el Alert se anuncia solo, con `role alert`.
4. **En web, el título de la página empieza por el aviso**: «Revisa 2 campos · Dirección de entrega».
5. **Lo escrito se queda**: el error nunca borra un valor, ni el del campo con error ni el de los demás.

Los textos, con las plantillas de [Mensajes de error](#/contenido/mensajes-de-error).

### Por pasos

- **Un tema por paso**, no una pregunta por página: los datos de envío van juntos.
- **El Stepper arriba**, debajo del título y encima del paso, igual en todas las páginas del proceso ([Stepper](#/componentes/stepper),
  «Casos de uso»).
- **El título de cada paso**, una pregunta de tú o un nombre, y todos los del proceso con la misma forma: «¿A dónde te lo enviamos?»
  ([Guía de escritura](#/contenido/escritura)).
- **«Continuar» en cada paso** y, en el último, la acción que termina: «Pagar», «Enviar solicitud».
- **Volver no borra nada**, y lo que se dio en un paso no se vuelve a pedir en otro (WCAG 3.3.7).
- **Antes de enviar, el resumen**: una página con lo que se va a enviar, por bloques, y «Cambiar» en cada uno. Cambiar lleva al paso y,
  al continuar, vuelve al resumen.

**Un caso: el pago inicial de una compra a crédito.** Es un paso de la compra: el título «Pago inicial», un TextField de tipo
`currency` con la cantidad, su ayuda («Puedes cambiarlo para bajar tus quincenas. No aplica al seguro») y «Continuar». Producción lo
pinta como una tarjeta con su número de paso (DownPaymentCard); aquí el número lo da el Stepper.

### Cada campo

- **Un dato por campo**, con su `config.type` y su `config.autocomplete`: el teclado y el autocompletado son los correctos
  ([TextField](#/componentes/text-field), «Cuándo usarlo»).
- **La etiqueta, corta y siempre visible**: con mayúscula inicial y sin punto final. El texto de ejemplo dentro de la caja no la
  sustituye; si el formato no es obvio, el ejemplo va en la ayuda: «Ejemplo: 81 1234 5678».
- **Los nombres, como son**: tildes, la ñ, nombres compuestos y un solo apellido. El sexo o el género, solo si el trámite lo necesita
  ([Lenguaje inclusivo](#/contenido/lenguaje-inclusivo)).

## Accesibilidad

- **3.3.1 y 3.3.3**: cada error se dice en texto, en su campo, con lo que hay que hacer, y el campo queda marcado como no válido.
- **3.3.2 Etiquetas o instrucciones**: toda etiqueta está a la vista, y la línea de arriba explica el asterisco.
- **3.3.7 No pedir dos veces**: un dato ya dado en el proceso no se vuelve a pedir, y volver a un paso conserva lo escrito.
- **1.3.5 Identificar el propósito**: `config.autocomplete` en los datos de la persona.
- **El orden del foco es el de la columna**, de arriba abajo, y termina en la acción principal.
- **Al enviar con errores**, el Alert se anuncia sin que la persona lo busque y el foco queda en el primer campo con error.
- **En web**, un grupo que es una sola pregunta (unas opciones, una fecha en tres campos) va en un `fieldset` con su `legend`.

## Decisiones

- 07/12/2026 · **Una guía y no una composición** (CDS-T99; CDS-T62). Cada formulario pide datos distintos: no hay un bloque fijo que
  copiar. En Figma lleva tres ejemplos hechos con instancias, sin máster ni prototipo (norma de patterns 1.2.0).
- 07/12/2026 · **Una columna siempre.** Carbon admite dos o tres campos relacionados en una fila; Primer y GOV.UK piden una columna, y en
  un teléfono no caben dos. Ya lo dice el TextField (`fuente/componentes/text-field/text-field.guia.md:31`).
- 07/12/2026 · **El obligatorio, con asterisco.** GOV.UK no usa asterisco y marca los opcionales con «(opcional)». El DSDD ya fija el
  asterisco en el campo (`fuente/componentes/text-field/text-field.guia.md:98`), como producción (Android e iOS Base: «se indica con un
  asterisco (*)»). La línea que lo explica es la de WCAG 3.3.2. El opcional dice para qué se pide
  (`fuente/paginas/contenido/escritura.md:116`).
- 07/12/2026 · **Al salir del campo y al enviar.** GOV.UK valida solo al enviar; Carbon y W3C, al salir del campo. El DSDD ya lo fija al
  salir (`fuente/paginas/contenido/mensajes-de-error.md:26`; `validation.showOn: blur`, `fuente/componentes/text-field/text-field.contrato.json:323`),
  y avisa antes de que la persona llegue al final.
- 07/12/2026 · **El botón de enviar, nunca deshabilitado por un dato.** Carbon lo deshabilita en los formularios cortos; Primer lo
  desaconseja y GOV.UK no lo hace. Un botón deshabilitado no dice qué falta, y el Button pide explicarlo
  (`fuente/componentes/button/button.guia.md:48`). Contra el doble envío, `state.loading` (`fuente/componentes/button/button.guia.md:102`).
- 07/12/2026 · **El foco, al primer campo con error.** GOV.UK lo lleva al resumen, y Primer también si hay tres errores o más; W3C, al
  primer campo. El DSDD ya lo fija así (`fuente/paginas/contenido/mensajes-de-error.md:27`), y el Alert del envío se anuncia con
  `role alert` (`fuente/componentes/alert/alert.guia.md:122`): la persona oye cuántos hay y está ya donde tiene que corregir.
- 07/12/2026 · **Un tema por paso, no una pregunta por página.** GOV.UK empieza por una pregunta por página. La compra de Coppel agrupa
  los datos de envío, y el Stepper aguanta entre 2 y 6 pasos (`fuente/componentes/stepper/stepper.guia.md:30`).
- 07/12/2026 · **El paso es la página, no una tarjeta numerada.** Producción pinta el pago inicial como una tarjeta con su número
  (DownPaymentCard, Android Retail `4202:3215`). El número ya lo da el Stepper, que va encima de cada paso
  (`fuente/componentes/stepper/stepper.guia.md:22`), y una tarjeta por paso repetiría la caja del contenido.
