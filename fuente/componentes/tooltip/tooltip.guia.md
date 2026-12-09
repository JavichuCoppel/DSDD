# Tooltip

## Definición

> **Borrador.** Propuesta del 15/11/2026, sin aprobar. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Tooltip nombra o explica en una frase corta el control sobre el que se pasa el cursor o que recibe el foco. Aparece junto al control, flota sobre la página y se va en cuanto el cursor y el foco salen de él. No se pulsa y no lleva nada que se pulse.

Si hace falta un enlace, un botón o un texto largo, ya no es un tooltip. Para guiar por una pantalla nueva, paso a paso y señalando cada parte, está el Coachmark, que se queda abierto y lleva sus botones. Si el mensaje informa del resultado de una acción, es un toast. Si lo que dice es imprescindible para seguir, va escrito en la pantalla: como texto de ayuda de un campo o como un Alert.

```ejemplo
top: Realiza tus búsquedas por voz
```

## Casos de uso

El caso real de Coppel.com: el botón del micrófono del buscador, que solo lleva icono, enseña «Realiza tus búsquedas por voz» al pasar el cursor. Sirve igual para los botones de solo icono de una barra de herramientas, de una tabla o de una tarjeta (favoritos, comparar, compartir) y para una abreviatura que conviene explicar. En una pantalla solo hay un tooltip abierto a la vez: al pasar a otro control, el anterior se cierra.

En un grupo de avatares, el nombre de cada persona sale en un tooltip solo si su Avatar va dentro de un Button, que es el que recibe el foco. Si los avatares no se pulsan, los nombres van escritos o en el nombre accesible del grupo.

## Cuándo usarlo

```ejemplo
bottom: Agregar a favoritos
```

- Para nombrar un botón de solo icono o dar una pista breve de un control que se puede enfocar.
- Con una frase corta. Si nombra un botón de solo icono, dice lo mismo que su nombre accesible; si no, completa lo que el control ya dice.
- Que se abra con el cursor y con el foco, que se pueda pasar el cursor por encima sin que se cierre y que se cierre con Escape.

## Cuándo no usarlo

```ejemplo
top: Consulta los términos y condiciones del crédito antes de continuar con la compra
```

- Con información imprescindible para seguir: si se pierde cuando no se abre, va en la pantalla.
- Con enlaces, botones o cualquier otro control dentro: para guiar por una pantalla, paso a paso, está el Coachmark.
- Sobre algo que no recibe el foco, como un texto suelto o un control deshabilitado.
- Como única forma de explicar algo en las apps: en una pantalla táctil solo sale con una pulsación larga, que nadie descubre.
- Para la ayuda de un campo de formulario: va en su texto de ayuda (`data.helperText` del campo), siempre visible.
- Para la ayuda de un campo que pasa de dos líneas: se abre con un Button `tertiary` bajo el campo («Cómo encontrarlo») que abre un Modal en web o un BottomSheet en las apps.

## Variantes y jerarquías
Una sola apariencia, la superficie invertida: azul marino en Coppel Light. `config.placement` elige en qué lado del control sale, y `config.align`, dónde va la flecha a lo largo de ese lado: al inicio, en el centro o al final. Con eso hay doce posiciones, y la flecha siempre apunta al control.

```ejemplo
top: Arriba
bottom: Abajo
start: Al inicio
end: Al final
```

```ejemplo
top align-start: Arriba, al inicio
top: Arriba, en el centro
top align-end: Arriba, al final
```

| `config.placement` | Sale | Cuándo |
|---|---|---|
| `top` | Encima del control | Por defecto. |
| `bottom` | Debajo | Cuando encima taparía algo que se está leyendo, como el texto de un buscador. |
| `start` | Al inicio de la línea, a la izquierda en español | Controles pegados al borde final de la pantalla. |
| `end` | Al final de la línea | Controles de una columna estrecha al inicio, como un menú lateral. |

| `config.align` | La flecha va | Cuándo |
|---|---|---|
| `center` | En el centro del lado | Por defecto. |
| `start` | Al inicio del lado: a la izquierda en `top` y `bottom`, arriba en `start` y `end` | El control está cerca del borde inicial de la pantalla y un tooltip centrado se saldría. |
| `end` | Al final del lado | El control está cerca del borde final. |

`config.showArrow` en `false` lo deja sin flecha, junto al control igual.

```ejemplo
top no-arrow: Sin flecha
```

Si no cabe en el lado elegido, la plataforma lo pasa al contrario y conserva la alineación. No hay variantes de color: una segunda superficie no diría nada distinto.

## Anatomía
```ejemplo
top: Realiza tus búsquedas por voz
```

1. **Contenedor** (`container`): la superficie invertida, con `tooltip.bg.default`, `tooltip.radius` y el relleno `tooltip.padding-vertical` y `tooltip.padding-horizontal`. Crece con el texto hasta `tooltip.max-width`.
2. **Texto** (`text`): `data.text`, con `tooltip.text.default`, `tooltip.font-size`, `tooltip.font-weight` y `tooltip.line-height`. Se parte en varias líneas al llegar al ancho máximo.
3. **Flecha** (`arrow`): apunta al control, mide `tooltip.arrow-size` de alto y lleva el color del contenedor. Entre su punta y el control quedan `tooltip.offset`. Con `config.align` en `start` o `end` se separa del borde el radio del contenedor, para no caer en la esquina. No está con `config.showArrow` en `false`.

El tooltip queda en la capa `tooltip.layer`, por encima de todo, y aparece y se va con un fundido de `tooltip.transition-duration`.

**Otros tokens del componente.** Tipografía: `tooltip.font-family`. Movimiento: `tooltip.transition-easing`. Qué pinta cada uno lo dice su descripción en `tooltip.tokens.json`.

## Estados

| Estado | Qué pasa |
|---|---|
| Cerrado | `bindings.open` en `false`: no se ve ni se anuncia. |
| Abierto | Al pasar el cursor por el control, con un retardo corto para que no parpadee al cruzar la pantalla, o al darle el foco con el teclado, sin retardo. `bindings.open` pasa a `true` y se emite `onOpenChange`. |
| Con el cursor encima del tooltip | Sigue abierto: se puede llevar el cursor hasta él para leerlo o ampliarlo. |
| Cerrado por la persona | Escape lo cierra sin mover el cursor ni el foco. También se cierra al salir el cursor del control y del tooltip, al perder el control el foco o al pulsar el control. |

No tiene hover, pulsado ni foco propios: no es interactivo, y por eso `interactions` va vacío.

## Accesibilidad

- Rol `tooltip`. El control lo enlaza con su descripción accesible, así que el lector de pantalla lo lee después del nombre del control.
- Si el tooltip nombra un botón de solo icono, su texto es el mismo que el nombre accesible del botón, y entonces no se enlaza como descripción, para que no se lea dos veces.
- WCAG 1.4.13, contenido al pasar el cursor o al enfocar: se puede descartar con Escape sin mover nada, se puede pasar el cursor por encima sin que se cierre, y se queda abierto mientras el cursor o el foco sigan ahí.
- WCAG 2.1.1 y 2.4.7: sale también con el foco del teclado, no solo con el cursor. Por eso no se pone sobre algo que no se puede enfocar.
- No lleva información imprescindible ni controles: quien no lo abre, por usar una pantalla táctil o por no pasar el cursor, no pierde nada.
- El texto llega a 12,98:1 sobre su fondo en Coppel Light y a 11,53:1 en Coppel Dark.
- Funciona en Coppel Light y Coppel Dark sin cambiar nada del contrato: el tema lo ponen los tokens.

Comprobado: el contraste del texto, con `validar.mjs` y con la fórmula de WCAG 2.2 sobre los semánticos, en los dos temas. No se ha probado con NVDA, JAWS, TalkBack ni VoiceOver, y esta guía no certifica el comportamiento de cada plataforma.

## Decisiones
- 15/11/2026 · **iOS, en `not-applicable`** (norma 1.1.0; decisión del responsable del DSDD: las apps de Coppel solo se usan en teléfono, y en iOS el tooltip solo existe con puntero). Su documento de iOS se retira (`_retirado-tooltip.ios.md`, que el site no lee).
- 14/11/2026 · Sale del Tooltip v2.0.0 de Figma de Web, que solo era inventario. Las apps no tienen tooltip en producción.
- 15/11/2026 · Fondo azul marino, `surface.inverse.default` (`color.navy.600`), el de producción, con `text.body.inverse` encima, como el plain tooltip de Material y el de Spectrum. En Coppel Dark se invierte a `color.navy.100`, como hacía ya el tooltip: oscuro sobre una página clara y claro sobre una oscura. Hasta ahora el fondo era `surface.background.secondary`, `grey/900` en Light, que no es el color de producción. El gris de producción (`grey.700`) se retira: el responsable del DSDD pidió primero los dos colores y, a la vista de la medida, «quita el gris si crees que no es útil» (15/11/2026). No diría nada distinto, y no ayuda ni donde podría: sobre la cabecera azul de Coppel.com (`blue.500`) se separa menos que el azul marino, 1,26:1 frente a 2,37:1.
- 15/11/2026 · Doce posiciones de la flecha: `config.placement` (lado) y `config.align` (inicio, centro o final de ese lado), por la petición del responsable del DSDD (15/11/2026: «asegúrate que pones todas las variantes de flechas […] como la imagen»), que deja sin efecto la flecha siempre centrada del 14/11. Son dos propiedades y no doce valores de una, como el `side` y el `align` de Radix: con `start` y `end` como lados, los valores de uno solo serían `start-start`. En Chakra se juntan en `positioning.placement` (`top-start`).
- 15/11/2026 · `config.showArrow`, la variante sin flecha de producción, como el `hasArrow` de Chakra. Por defecto, con flecha.
- 15/11/2026 · Las tres posiciones `auto` de producción no son una variante: se dibujan igual que una fija y la plataforma resuelve el lado al abrirse. Si no cabe, el tooltip pasa al lado contrario.
- 15/11/2026 · El tooltip «interactivo» de producción, con título, contador, botón y cerrar, es otro componente: el Coachmark. Tiene controles, y `role="tooltip"` no los admite.
- 14/11/2026 · Texto a 12 px, `font-size.body.sm`, como el original y como Material y Spectrum, en peso 600, `font-weight.label`. En el Alert se midió que Sharp Sans en 400 pinta el 66 % de la tinta del Poppins original y en 600, el 114 % (a 14 px). A 12 px falta medirlo al construir en Figma.
- 14/11/2026 · Esquinas de 4 px, `rounded.xs`, y relleno de 4 y 8: es una pieza pequeña, y con el radio de 8 del original el texto de una línea quedaba casi en una píldora.
- 14/11/2026 · Ancho máximo provisional, `size.message.min-width`: hace falta un rol para las pistas cortas, que se propone al equipo en el informe. El valor cabe en la pantalla más estrecha con su margen.
- 14/11/2026 · Sin sombra: la superficie invertida ya se separa de la página.
- 14/11/2026 · El retardo al abrir con el cursor es el de cada plataforma. El sistema no tiene un rol para retardos, y no se escribe un valor suelto: se propone en el informe.
- 14/11/2026 · Categoría `feedback`. Spectrum lo pone entre las capas superpuestas, que la norma no tiene; es lo más cercano.
- 14/11/2026 · iOS en `planned`: en iPhone no hay cursor y no hay tooltip nativo (`.help` solo sale con puntero, en iPad y Mac). En Android sí existe, con pulsación larga, y se usa sobre todo para nombrar botones de solo icono.
- 17/11/2026 · **El texto, de doce palabras como mucho (`data.text`, `maxWords`).** Es una pista breve que se lee en dos líneas; si hace falta más, no es un tooltip.
- 18/11/2026 · **La ayuda de un campo no va en un Tooltip** (CDS-T46; contrastado con GOV.UK, Carbon y Spectrum). La que cabe en dos líneas va en el texto de ayuda del campo, siempre visible (WCAG 3.3.2); la que pasa de dos líneas, tras un Button `tertiary` bajo el campo que abre un Modal en web o un BottomSheet en las apps (un Button y no un Link, porque no lleva a otro sitio). El Tooltip tiene doce palabras como mucho y se cierra al pulsar el control: no sirve para una ayuda larga.
- 18/11/2026 · **En un grupo de avatares, el nombre en un tooltip solo si cada Avatar se pulsa** (CDS-T46; contrastado con Atlassian y Fluent). El Avatar no recibe el foco y el Tooltip no va sobre lo que no lo recibe (WCAG 1.4.13 y 2.1.1): con el Avatar dentro de un Button, sí.
