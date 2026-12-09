# Link

## Definición

> **Borrador (14/11/2026).** Propuesta de /dsdd, hecha con los semánticos actuales y el Figma de producción como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Link lleva a quien lo pulsa a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se
descarga. Es un texto azul y subrayado, solo o con un icono a cada lado, que va en su propia línea o al final de un bloque: «Descubre
todas las marcas», «Solicita tu crédito aquí», «Ver términos y condiciones».

Su vecino más parecido es el Button: el Button hace algo (guardar, enviar, añadir al carrito, enseñar más contenido en la misma
pantalla) y el Link lleva a otro sitio. Si al pulsarlo no cambia el lugar en el que se está, no es un Link. El otro vecino es el enlace
del Text, que va dentro de una frase: tiene los mismos colores y el mismo subrayado, pero es parte del párrafo y no un componente aparte.

```ejemplo
default endIcon: Descubre todas las marcas
```

## Casos de uso

Enlaces que viven fuera de una frase. Tres casos reales de Coppel.com: «Descubre todas las marcas», al pie del carrusel de marcas de la
portada; «Solicita tu crédito aquí», en la tarjeta de compra de un producto; y el enlace al final del texto de una tarjeta. En la app,
los enlaces a la política de devoluciones en el detalle de producto, a los términos y condiciones antes de confirmar un pedido, a la
política de privacidad en el perfil y a un artículo del centro de ayuda. Si hay varios seguidos, van uno por línea, o separados por
algo más que un espacio, para que no se lean como una sola cadena.

## Cuándo usarlo

```ejemplo
default endIcon: Descubre todas las marcas
default startIcon: Volver a Hombres
```

- Para llevar a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se descarga.
- Con un texto que diga adónde lleva, también leído fuera de su frase.
- Si abre fuera de donde se está (otra pestaña, el navegador o un archivo), el texto lo dice.
- `endIcon` chevron-right para seguir hacia más contenido, y `startIcon` chevron-left para volver.
- `config.size` igual al tamaño del texto que lo rodea.

## Cuándo no usarlo

```ejemplo
default: Haz clic aquí
```

- Para una acción que no lleva a otro sitio, como guardar, enviar o «Mostrar más»: eso es un Button, tertiary si tiene que verse discreto.
- Dentro de una frase de un Text: el enlace en línea es el del propio Text, con los mismos colores.
- Con un texto que no dice adónde lleva, como «Haz clic aquí» o «Más información» sueltos.
- `disabled` sin explicar al lado por qué no se puede ir.
- Sobre `surface.background.primary` en Coppel Light: el texto no llega a 4,5:1.

## Variantes y jerarquías

```ejemplo
default sm endIcon: Pequeño
default md endIcon: Mediano
default lg endIcon: Grande
```

No tiene variantes: un enlace es siempre azul y subrayado, para que se reconozca igual en todo el sistema. `config.size` elige el
tamaño, que es el del texto que lo rodea:

| Tamaño | Texto | Iconos | Cuándo |
|---|---|---|---|
| `sm` | `font-size.body.sm` | `size.icon.xs` | Junto a texto pequeño, como una nota legal. |
| `md` | `font-size.body.md` | `size.icon.sm` | Por defecto: junto al texto corrido. |
| `lg` | `font-size.body.lg` | `size.icon.md` | Junto a texto grande, o como enlace principal de un bloque. |

## Anatomía

```ejemplo
default startIcon endIcon: Ver términos y condiciones
```

1. **Contenedor** (`container`): lo que se pulsa, el texto y sus iconos, separados `link.gap`. Con el foco de teclado lleva el anillo `link.focus-ring`, de `link.focus-ring-width`, separado `link.focus-ring-offset` y con las esquinas de `link.radius`.
2. **Icono de inicio** (`leading-icon`): opcional, con `data.startIcon`. En el color del texto y del tamaño `link.size.<tamaño>.icon-size`.
3. **Etiqueta** (`label`): `data.label`, en `link.font-family`, `link.font-weight` y `link.size.<tamaño>.font-size`, con el color `link.text.*`. Va siempre subrayada, con `link.underline.width` y separada `link.underline.offset` de la línea base.
4. **Icono de fin** (`trailing-icon`): opcional, con `data.endIcon`. Como el de inicio.

Si el texto no cabe, pasa a la línea siguiente con `link.line-height`, y los iconos se quedan centrados con la primera línea.

## Estados

```ejemplo
default endIcon: Reposo
default hover endIcon: Cursor encima
default press endIcon: Pulsado
default focus endIcon: Foco de teclado
default disabled endIcon: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Texto, subrayado e iconos en `link.text.default`. |
| Cursor encima (`hover`) | Pasan a `link.text.hover`, un azul más oscuro. El subrayado se queda. |
| Pulsado (`press`) | `link.text.active`, y se emite `events.onPress` con el destino. |
| Foco de teclado (`keyboard-focus`) | El anillo `link.focus-ring` alrededor de todo el contenedor. |
| Deshabilitado (`state.disabled`) | Gris, `link.text.disabled`, y sigue subrayado para que se lea como un enlace. No responde: anula `interactions` y `events.onPress`. |

## Accesibilidad

- Rol `link`: se anuncia como enlace, con su texto. Se activa con Enter; en las apps, con el gesto de activar del lector de pantalla.
- **El subrayado va siempre.** El azul del enlace frente al texto `text.body.default` da 2,37:1 en Coppel Light y 1,65:1 en Coppel Dark: por debajo del 3:1 que pide WCAG 1.4.1 para distinguir un enlace solo por el color. Con el subrayado, el color deja de ser la única señal.
- El texto dice adónde lleva. Si no basta fuera de contexto («Ver más» en una lista de tarjetas), `accessibility.label` lo completa y empieza por el texto visible (WCAG 2.5.3).
- Los iconos son decorativos: el nombre del enlace es su texto. Una descarga o una pestaña nueva se dicen con palabras.
- Foco visible: el anillo `link.focus-ring` da 5,47:1 sobre `surface.background.default`, 7,01:1 sobre `surface.raised` y 4,24:1 sobre `surface.background.primary` en Coppel Light, y 5,52:1, 4,31:1 y 4,31:1 en Coppel Dark.
- Contraste del texto, medido sobre `surface.raised` y `surface.background.default`: en reposo, 7,01:1 y 5,47:1 en Coppel Light, y 6,40:1 y 8,20:1 en Coppel Dark; con el cursor y pulsado, 10,37:1 y 8,08:1 en Coppel Light, y 9,07:1 y 11,62:1 en Coppel Dark. Sobre `surface.background.primary` en Coppel Light, el reposo baja a 4,24:1 y el anillo a 2,91:1: por eso está prohibido ahí.
- El área que se pulsa crece en cada plataforma hasta su mínimo, sin que crezca el dibujo. El valor está en cada implementación de plataforma.
- Comprobado: el contraste con la fórmula de WCAG 2.2 sobre los semánticos de Coppel Light y Coppel Dark, y `validar.mjs`. No comprobado: el anuncio con NVDA, JAWS, TalkBack y VoiceOver, que tiene que hacer el equipo de desarrollo con el código real.

## Decisiones

- 14/11/2026 · **Subrayado siempre, sin opción para quitarlo.** Producción tenía `isUnderline` en Web, apagado por defecto, y las apps no lo subrayaban. Con los semánticos actuales el azul no llega a 3:1 frente al texto en ningún tema, así que sin subrayado el enlace dependería solo del color (WCAG 1.4.1). GOV.UK subraya todos sus enlaces por la misma razón. El hover cambia el color y deja el subrayado.
- 14/11/2026 · **Sin variantes.** Producción solo tiene un color. Un enlace neutro o uno sobre fondo de marca no salen en ningún caso del inventario: se añadirán cuando aparezca uno, como `config.variant`.
- 14/11/2026 · **Pulsado con el color del pulsado del Button tertiary** (`action.tertiary.text.active`): 13,82:1 sobre `surface.raised` y 10,77:1 sobre `surface.background.default` en Coppel Light, y 11,72:1 y 15,03:1 en Coppel Dark. `text.link.active` es `color.blue.400` en Light, más claro que el reposo, y da 3,75:1 sobre el fondo de página; el color de hover, que se usó al principio, no se distinguía del cursor en el prototipo (regla 27 de /dsdd). Si el equipo cambia el valor del rol `text.link.active` (informe del componente), `link.text.active` puede pasar a él.
- 14/11/2026 · **Tamaños `sm`, `md` y `lg`,** sobre `font-size.body.*`: los tres de producción (12, 14 y 16 en Web; Caption, Small y Body en las apps), con los nombres del Text. Por defecto `md`, el del texto corrido (`config.textStyle` del Text). Producción tenía 16 por defecto.
- 14/11/2026 · **Peso 600, `font-weight.label`,** como producción (Poppins SemiBold) y como el enlace del Alert. Lo distingue además de un texto en 400 que esté al lado.
- 14/11/2026 · **Iconos de `size.icon.md`, `sm` y `xs`** (20, 16 y 14 junto a texto de 16, 14 y 12). Producción tenía dos escalas: Web, del alto de la línea (24, 20 y 16), que hacía que el icono pesara más que el texto, y las apps, casi del tamaño del texto (16, 16 y 12). La del DSDD queda entre las dos y crece con el texto en los tres tamaños.
- 14/11/2026 · **Iconos en `data`, con los nombres del Button** (`startIcon` y `endIcon`). Los `Show icon-left` y `Show icon-right` de producción no pasan al contrato: la presencia del icono lo enciende.
- 14/11/2026 · **`data.href` obligatorio y `events.onPress` con el destino.** Lo comparten React Aria (`href` y `onPress`), SwiftUI (`Link(destination:)`) y Compose (`LinkAnnotation.Url`). El aviso lleva el destino, como `onLinkPress` del Text.
- 14/11/2026 · **«Mostrar más» y las acciones sin destino no son un Link.** Producción lo admitía en su documentación de iOS. Es la frontera de Spectrum, Material y GOV.UK: un enlace navega y un botón actúa. Para una acción discreta está el Button `tertiary`.
- 14/11/2026 · **Deshabilitado, sí, y con subrayado.** Las tres plataformas de producción lo tienen, y la documentación de iOS pedía que no se confundiera con texto: por eso sigue subrayado. React Aria también lo admite (`isDisabled`). Spectrum y GOV.UK no; por eso la regla pide explicar al lado por qué no se puede ir.
- 14/11/2026 · **Relación con el Alert:** su enlace es texto con tokens propios porque el DSDD no tenía Link (su guía, 05/11/2026). `alert.link.text.*` y `link.text.*` apuntan a los mismos semánticos, y el peso y el subrayado coinciden en `md`: el Alert puede pasar a usar una instancia del Link sin que cambie lo que se ve, y ganaría el anillo de foco que su enlace no tiene. No se cambia el Alert en esta propuesta: es una decisión del equipo.
- 14/11/2026 · **Relación con el Text:** el enlace en línea del Text sigue siendo suyo, porque un componente tipográfico no tiene tokens de componente; usa `text.link.*`, los mismos semánticos que el Link. Su pulsado usa `text.link.active`, el rol que no llega a 4,5:1.
- 14/11/2026 · **Categoría `navigation`,** como el Link de Spectrum.
- 17/11/2026 · **Una descarga dice qué, en qué formato y cuánto pesa.** En el texto del enlace: «Descargar estado de cuenta (PDF, 240 KB)». El icono `download` acompaña, pero no basta: el formato y el peso deciden si se descarga con datos móviles.
