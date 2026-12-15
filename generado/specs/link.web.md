# Link · Web

**Versión del contrato:** 0.2.1 · **Categoría:** navigation · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Lleva a otra página, a otra pantalla de la app, a otra parte de la misma página o a un archivo, con un texto subrayado.

> **Borrador (14/11/2026).** Propuesta de /dsdd, hecha con los semánticos actuales y el Figma de producción como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Link lleva a quien lo pulsa a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se descarga. Es un texto azul y subrayado, solo o con un icono a cada lado, que va en su propia línea o al final de un bloque: «Descubre todas las marcas», «Solicita tu crédito aquí», «Ver términos y condiciones».

Su vecino más parecido es el Button: el Button hace algo (guardar, enviar, añadir al carrito, enseñar más contenido en la misma pantalla) y el Link lleva a otro sitio. Si al pulsarlo no cambia el lugar en el que se está, no es un Link. El otro vecino es el enlace del Text, que va dentro de una frase: tiene los mismos colores y el mismo subrayado, pero es parte del párrafo y no un componente aparte.

```ejemplo
default endIcon: Descubre todas las marcas
```

Esta spec se genera desde `componentes/link/link.contrato.json`, `componentes/link/link.guia.md`, `componentes/link/link.web.md`, `tokens/componentes/link.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Enlaces que viven fuera de una frase. Tres casos reales de Coppel.com: «Descubre todas las marcas», al pie del carrusel de marcas de la portada; «Solicita tu crédito aquí», en la tarjeta de compra de un producto; y el enlace al final del texto de una tarjeta. En la app, los enlaces a la política de devoluciones en el detalle de producto, a los términos y condiciones antes de confirmar un pedido, a la política de privacidad en el perfil y a un artículo del centro de ayuda. Si hay varios seguidos, van uno por línea, o separados por algo más que un espacio, para que no se lean como una sola cadena.

### Cuándo usarlo

```ejemplo
default endIcon: Descubre todas las marcas
default startIcon: Volver a Hombres
```

- Para llevar a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se descarga.
- Con un texto que diga adónde lleva, también leído fuera de su frase.
- Si abre fuera de donde se está (otra pestaña, el navegador o un archivo), el texto lo dice.
- `endIcon` chevron-right para seguir hacia más contenido, y `startIcon` chevron-left para volver.
- `config.size` igual al tamaño del texto que lo rodea.

### Cuándo no usarlo

```ejemplo
default: Haz clic aquí
```

- Para una acción que no lleva a otro sitio, como guardar, enviar o «Mostrar más»: eso es un Button, tertiary si tiene que verse discreto.
- Dentro de una frase de un Text: el enlace en línea es el del propio Text, con los mismos colores.
- Con un texto que no dice adónde lleva, como «Haz clic aquí» o «Más información» sueltos.
- `disabled` sin explicar al lado por qué no se puede ir.
- Sobre `surface.background.primary` en Coppel Light: el texto no llega a 4,5:1.

## Anatomía

```ejemplo
default startIcon endIcon: Ver términos y condiciones
```

1. **Contenedor** (`container`): lo que se pulsa, el texto y sus iconos, separados `link.gap`. Con el foco de teclado lleva el anillo `link.focus-ring`, de `link.focus-ring-width`, separado `link.focus-ring-offset` y con las esquinas de `link.radius`.
2. **Icono de inicio** (`leading-icon`): opcional, con `data.startIcon`. En el color del texto y del tamaño `link.size.<tamaño>.icon-size`.
3. **Etiqueta** (`label`): `data.label`, en `link.font-family`, `link.font-weight` y `link.size.<tamaño>.font-size`, con el color `link.text.*`. Va siempre subrayada, con `link.underline.width` y separada `link.underline.offset` de la línea base.
4. **Icono de fin** (`trailing-icon`): opcional, con `data.endIcon`. Como el de inicio.

Si el texto no cabe, pasa a la línea siguiente con `link.line-height`, y los iconos se quedan centrados con la primera línea.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | Lo que se pulsa: el texto y sus iconos. Su área accesible crece en cada plataforma sin que crezca el dibujo. |
| `leading-icon` | icon | Con `data.startIcon` | No | Icono antes del texto, en el color del texto. Para volver, chevron-left. |
| `label` | text | Siempre | No | El texto del enlace, siempre subrayado. Dice adónde lleva. |
| `trailing-icon` | icon | Con `data.endIcon` | No | Icono después del texto, en el color del texto. Para seguir, chevron-right; para descargar, download. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, home-brands-see-all).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `href` | string | — | — | Sí | — | — | Destino: una dirección web, una ruta de la app, un ancla de la misma página o un archivo. No se pinta. |
| `startIcon` | icon | — | — | No | `leading-icon` | — | Icono de la librería del DSDD antes del texto. Sin él, la parte no se pinta. |
| `label` | string | — | — | Sí | `label` | — | Texto del enlace. Dice adónde lleva, también leído fuera de su frase. |
| `endIcon` | icon | — | — | No | `trailing-icon` | — | Icono de la librería del DSDD después del texto. Sin él, la parte no se pinta. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `link.size.*` | Tamaño del texto y de los iconos: el mismo que el del texto que lo rodea. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | `link.text.disabled` | El destino no está disponible ahora. Se ve en gris, sigue subrayado y no responde. Anula: `interactions`, `events.onPress`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `link` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | `container` | — | Nombre accesible cuando el texto visible no basta fuera de contexto, como «Ver más» en una lista de tarjetas. Empieza por el texto visible. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `string` | — | — | No | — | — | Se emite al pulsar el enlace, con su destino (data.href), para que quien lo usa navegue. Es el mismo aviso que onLinkPress del Text. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

```ejemplo
default sm endIcon: Pequeño
default md endIcon: Mediano
default lg endIcon: Grande
```

No tiene variantes: un enlace es siempre azul y subrayado, para que se reconozca igual en todo el sistema. `config.size` elige el tamaño, que es el del texto que lo rodea:

| Tamaño | Texto | Iconos | Cuándo |
|---|---|---|---|
| `sm` | `font-size.body.sm` | `size.icon.xs` | Junto a texto pequeño, como una nota legal. |
| `md` | `font-size.body.md` | `size.icon.sm` | Por defecto: junto al texto corrido. |
| `lg` | `font-size.body.lg` | `size.icon.md` | Junto a texto grande, o como enlace principal de un bloque. |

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `link.text.default` | color | `text.link.default` | #1C42E8 | #A1AFEF | Texto, subrayado e iconos en reposo. |
| `link.text.hover` | color | `text.link.hover` | #1430A9 | #CAD2F3 | Texto, subrayado e iconos con el cursor encima. |
| `link.text.active` | color | `action.tertiary.text.active` | #102375 | #EBEEF9 | Texto, subrayado e iconos pulsados: el pulsado del Button tertiary, que da 10,77:1 sobre el fondo de página en Coppel Light y 15,03:1 en Coppel Dark. text.link.active no llega a 4,5:1 en Light, y el de hover no se distinguiría del cursor (regla 27). |
| `link.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | Texto, subrayado e iconos deshabilitados. |
| `link.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Color del anillo de foco. |
| `link.size.sm.font-size` | dimension | `font-size.body.sm` | 12px | 12px | Tamaño del texto. |
| `link.size.sm.icon-size` | dimension | `size.icon.xs` | 14px | 14px | Tamaño de los iconos. |
| `link.size.md.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del texto. |
| `link.size.md.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Tamaño de los iconos. |
| `link.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del texto. |
| `link.size.lg.icon-size` | dimension | `size.icon.md` | 20px | 20px | Tamaño de los iconos. |
| `link.gap` | dimension | `spacing.4` | 4px | 4px | Separación entre los iconos y el texto. |
| `link.underline.width` | dimension | `border-width.1` | 1px | 1px | Grosor del subrayado. |
| `link.underline.offset` | dimension | `spacing.2` | 2px | 2px | Separación entre la línea base del texto y el subrayado. |
| `link.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `link.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el enlace y su anillo. |
| `link.radius` | dimension | `rounded.xs` | 4px | 4px | Radio del anillo de foco. |
| `link.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del texto. |
| `link.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del texto: 600, como el enlace del Alert. |
| `link.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado: el del texto corrido, por si el enlace ocupa dos líneas. |
| `link.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Duración del cambio de color. |
| `link.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva del cambio de color. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `link`: se anuncia como enlace, con su texto. Se activa con Enter; en las apps, con el gesto de activar del lector de pantalla.
- **El subrayado va siempre.** El azul del enlace frente al texto `text.body.default` da 2,37:1 en Coppel Light y 1,65:1 en Coppel Dark: por debajo del 3:1 que pide WCAG 1.4.1 para distinguir un enlace solo por el color. Con el subrayado, el color deja de ser la única señal.
- El texto dice adónde lleva. Si no basta fuera de contexto («Ver más» en una lista de tarjetas), `accessibility.label` lo completa y empieza por el texto visible (WCAG 2.5.3).
- Los iconos son decorativos: el nombre del enlace es su texto. Una descarga o una pestaña nueva se dicen con palabras.
- Foco visible: el anillo `link.focus-ring` da 5,47:1 sobre `surface.background.subtle`, 7,01:1 sobre `surface.raised` y 4,24:1 sobre `surface.background.primary` en Coppel Light, y 5,52:1, 4,31:1 y 4,31:1 en Coppel Dark.
- Contraste del texto, medido sobre `surface.raised` y `surface.background.subtle`: en reposo, 7,01:1 y 5,47:1 en Coppel Light, y 6,40:1 y 8,20:1 en Coppel Dark; con el cursor y pulsado, 10,37:1 y 8,08:1 en Coppel Light, y 9,07:1 y 11,62:1 en Coppel Dark. Sobre `surface.background.primary` en Coppel Light, el reposo baja a 4,24:1 y el anillo a 2,91:1: por eso está prohibido ahí.
- El área que se pulsa crece en cada plataforma hasta su mínimo, sin que crezca el dibujo. El valor está en cada implementación de plataforma.
- Comprobado: el contraste con la fórmula de WCAG 2.2 sobre los semánticos de Coppel Light y Coppel Dark, y `validar.mjs`. No comprobado: el anuncio con NVDA, JAWS, TalkBack y VoiceOver, que tiene que hacer el equipo de desarrollo con el código real.

### En Web

- **Nivel WCAG:** AA · **Rol:** `link`, el nativo de `<a href>`.

**Interacción con teclado**

- Tab llega al enlace; Shift+Tab, al anterior.
- Enter lo activa. Espacio no: es la tecla de un botón.

**Lector de pantalla**

- Se anuncia «enlace» y su texto, o `aria-label` si lo hay.
- Los iconos van con `aria-hidden="true"`.
- Una pestaña nueva o una descarga se dicen en el texto: un icono solo no lo anuncia.
- Deshabilitado: `role="link"` y `aria-disabled="true"` lo anuncian como enlace no disponible y lo dejan en el orden de lectura. Sin `href` no entra en el orden de tabulación: Tab lo salta.

**Atributos ARIA**

- `aria-label` (si el texto no basta fuera de contexto).
- `aria-disabled` (deshabilitado).
- `aria-current="page"` solo si el enlace lleva a la página en la que se está, como en un menú.

## Reglas: siempre y nunca

### Siempre

- Para llevar a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se descarga.
- Con un texto que diga adónde lleva, también leído fuera de su frase.
- Si abre fuera de donde se está (otra pestaña, el navegador o un archivo), el texto lo dice.
- endIcon chevron-right para seguir hacia más contenido, y startIcon chevron-left para volver.
- config.size igual al tamaño del texto que lo rodea.

### Nunca

- Para una acción que no lleva a otro sitio, como guardar, enviar o «Mostrar más»: eso es un Button, tertiary si tiene que verse discreto.
- Dentro de una frase de un Text: el enlace en línea es el del propio Text, con los mismos colores.
- Con un texto que no dice adónde lleva, como «Haz clic aquí» o «Más información» sueltos.
- disabled sin explicar al lado por qué no se puede ir.
- Sobre surface.background.primary en Coppel Light: el texto no llega a 4,5:1.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 15/12/2026 | DsLink de @coppel/dsdd/componentes, sobre el Link de Chakra UI v3 con una receta propia del DS |

#### Cómo se llama cada parte del contrato

| Contrato | `DsLink` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.href` | `href` (con un enrutador, `asChild` y el `href` en su enlace) |
| `data.startIcon` · `data.endIcon` | `startIcon` · `endIcon`: el icono como elemento, antes y después del texto, oculto al lector |
| `data.label` | `children` |
| `config.size` | `size` (receta del DS) |
| `state.disabled` | `disabled`: el componente quita el `href` y pone `role="link"` y `aria-disabled="true"`. Sin `pointer-events: none`: el cursor dice que no está disponible, y la guarda del clic está en el componente, que no emite `onPress` ni `onClick` |
| `accessibility.label` | `aria-label` |
| `events.onPress` | `onPress(href, evento)`: recibe el destino y el evento del clic. Con `evento.preventDefault()`, la navegación la hace quien lo usa. `onClick` sigue siendo el clic nativo |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `target` | `'_self' \| '_blank'` | `'_self'` | Abrir en otra pestaña. Si se usa, el texto lo dice; el componente añade `rel="noopener noreferrer"`. |
| `download` | `boolean \| string` | — | Descarga el archivo en vez de abrirlo. El icono `download` y el texto lo anuncian. |
| `asChild` | `boolean` | `false` | Aplica la receta al enlace de un enrutador (Next.js, React Router) en vez de pintar un `<a>`. |

#### Área táctil y texto

- Su área de pulsación, 24 × 24 px como mínimo, el de WCAG 2.5.8.
- El `sm` y el `md` se ven más bajos que ese mínimo: la receta añade un `::after` invisible, centrado y de al menos `spacing.24` de alto y de ancho, sin mover el texto. No hay token de área de pulsación: `spacing.24` es el primitivo de ese valor.
- Si el enlace va en una línea con otros, se separan para que sus áreas no se pisen; si eso no es posible, cumplen la excepción de espaciado de WCAG 2.5.8.
- El texto crece si aumenta el tamaño de letra del navegador; si no cabe, pasa a la línea siguiente.

#### Reglas de la plataforma

- Es siempre un `<a>` con `href`: así funcionan abrir en otra pestaña, copiar el enlace y el menú contextual. Una acción que no navega es un `<button>` (el Button del DSDD). Deshabilitado es la única excepción: un `<a>` sin `href`, con `role="link"`.
- Los colores salen de la receta del DS, que lee los tokens `link.*`; nunca un color suelto en el componente.
- El subrayado es `text-decoration: underline`, con `text-decoration-thickness` de `link.underline.width` y `text-underline-offset` de `link.underline.offset`. Toma el color del texto (`currentColor`).
- El foco visible es un contorno `:focus-visible` de `link.focus-ring-width`, separado `link.focus-ring-offset`, en el color `link.focus-ring` y con las esquinas de `link.radius`.
- El cambio de color usa `link.transition-duration` y `link.transition-easing`; con `prefers-reduced-motion`, sin transición.

## Ejemplos de uso

#### Uso

```
import { DsLink } from '@coppel/dsdd/componentes'
// Iconos chevron-right, chevron-left y download de la biblioteca del DSDD. Cómo llegan al código: PENDIENTE (CDS-T16)
import { IconChevronRight, IconChevronLeft, IconDownload } from './iconos'

<DsLink href="/marcas" endIcon={<IconChevronRight />} data-testid="home-brands-see-all">Descubre todas las marcas</DsLink>

<DsLink href="/hombres" size="sm" startIcon={<IconChevronLeft />}>Volver a Hombres</DsLink>

<DsLink href="/terminos.pdf" download endIcon={<IconDownload />}>Términos y condiciones (PDF, 240 KB)</DsLink>

<DsLink href="/credito" disabled>Solicita tu crédito aquí</DsLink>
```

#### Con un enrutador

```
import NextLink from 'next/link'
import { DsLink } from '@coppel/dsdd/componentes'

// asChild: el enlace es el del enrutador, con su href; DsLink le pone la receta, los iconos y onPress
<DsLink asChild><NextLink href="/credito">Solicita tu crédito aquí</NextLink></DsLink>

// O con onPress, que recibe el destino: preventDefault() y navega el enrutador
<DsLink href="/credito" onPress={(href, e) => { e.preventDefault(); router.push(href) }}>Solicita tu crédito aquí</DsLink>
```

## Traducción a Figma

Component set `Link`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `state` | variante | los estados de la plataforma | interactions |
| `startIcon` | booleano | — | `data.startIcon`: enseña `leading-icon` |
| `startIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.startIcon` |
| `label` | texto | — | `data.label` |
| `endIcon` | booleano | — | `data.endIcon`: enseña `trailing-icon` |
| `endIconName` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.endIcon` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`
- `data.href`: no tiene parte, no se pinta

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `link`: 22 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · **Subrayado siempre, sin opción para quitarlo.** Producción tenía `isUnderline` en Web, apagado por defecto, y las apps no lo subrayaban. Con los semánticos actuales el azul no llega a 3:1 frente al texto en ningún tema, así que sin subrayado el enlace dependería solo del color (WCAG 1.4.1). GOV.UK subraya todos sus enlaces por la misma razón. El hover cambia el color y deja el subrayado.
- 14/11/2026 · **Sin variantes.** Producción solo tiene un color. Un enlace neutro o uno sobre fondo de marca no salen en ningún caso del inventario: se añadirán cuando aparezca uno, como `config.variant`.
- 14/11/2026 · **Pulsado con el color del pulsado del Button tertiary** (`action.tertiary.text.active`): 13,82:1 sobre `surface.raised` y 10,77:1 sobre `surface.background.subtle` en Coppel Light, y 11,72:1 y 15,03:1 en Coppel Dark. `text.link.active` es `color.blue.400` en Light, más claro que el reposo, y da 3,75:1 sobre el fondo de página; el color de hover, que se usó al principio, no se distinguía del cursor en el prototipo (regla 27 de /dsdd). Si el equipo cambia el valor del rol `text.link.active` (informe del componente), `link.text.active` puede pasar a él.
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

## Preguntas abiertas

- ¿Un enlace a un sitio que no es de Coppel lleva un aviso obligatorio por política de la empresa (un texto o un icono)?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el TextLink de producción como inventario de casos: siempre subrayado, sin variantes y con `data.href` |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 15/12/2026 | Beta | El componente React del paquete, `DsLink` de `@coppel/dsdd/componentes` (CDS-T116 F5): `startIcon` y `endIcon` como elemento, `onPress` con el destino y deshabilitado con `role="link"`, sin `href` y sin `pointer-events: none` |

## Contrato completo · JSON

Contenido íntegro de `componentes/link/link.contrato.json`, con SHA-1 `3b62270689c2372cd670934c918e6c698e2b569d`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "link",
  "name": "Link",
  "version": "0.2.1",
  "category": "navigation",
  "description": "Lleva a otra página, a otra pantalla de la app, a otra parte de la misma página o a un archivo, con un texto subrayado.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "Lo que se pulsa: el texto y sus iconos. Su área accesible crece en cada plataforma sin que crezca el dibujo."
    },
    {
      "name": "leading-icon",
      "kind": "icon",
      "presentWhen": "data.startIcon",
      "description": "Icono antes del texto, en el color del texto. Para volver, chevron-left."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El texto del enlace, siempre subrayado. Dice adónde lleva."
    },
    {
      "name": "trailing-icon",
      "kind": "icon",
      "presentWhen": "data.endIcon",
      "description": "Icono después del texto, en el color del texto. Para seguir, chevron-right; para descargar, download."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, home-brands-see-all)."
  },
  "data": [
    {
      "name": "href",
      "type": "string",
      "required": true,
      "description": "Destino: una dirección web, una ruta de la app, un ancla de la misma página o un archivo. No se pinta."
    },
    {
      "name": "startIcon",
      "type": "icon",
      "description": "Icono de la librería del DSDD antes del texto. Sin él, la parte no se pinta.",
      "part": "leading-icon"
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "description": "Texto del enlace. Dice adónde lleva, también leído fuera de su frase.",
      "part": "label"
    },
    {
      "name": "endIcon",
      "type": "icon",
      "description": "Icono de la librería del DSDD después del texto. Sin él, la parte no se pinta.",
      "part": "trailing-icon"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "description": "Tamaño del texto y de los iconos: el mismo que el del texto que lo rodea.",
      "tokens": [
        "link.size.*"
      ],
      "part": "container"
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "El destino no está disponible ahora. Se ve en gris, sigue subrayado y no responde.",
      "overrides": [
        "interactions",
        "events.onPress"
      ],
      "tokens": [
        "link.text.disabled"
      ]
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "link",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando el texto visible no basta fuera de contexto, como «Ver más» en una lista de tarjetas. Empieza por el texto visible.",
        "part": "container"
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "description": "Se emite al pulsar el enlace, con su destino (data.href), para que quien lo usa navegue. Es el mismo aviso que onLinkPress del Text.",
      "payload": "string"
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para llevar a otro sitio: otra página, otra pantalla de la app, otra parte de la misma página o un archivo que se descarga.",
      "Con un texto que diga adónde lleva, también leído fuera de su frase.",
      "Si abre fuera de donde se está (otra pestaña, el navegador o un archivo), el texto lo dice.",
      "endIcon chevron-right para seguir hacia más contenido, y startIcon chevron-left para volver.",
      "config.size igual al tamaño del texto que lo rodea."
    ],
    "never": [
      "Para una acción que no lleva a otro sitio, como guardar, enviar o «Mostrar más»: eso es un Button, tertiary si tiene que verse discreto.",
      "Dentro de una frase de un Text: el enlace en línea es el del propio Text, con los mismos colores.",
      "Con un texto que no dice adónde lleva, como «Haz clic aquí» o «Más información» sueltos.",
      "disabled sin explicar al lado por qué no se puede ir.",
      "Sobre surface.background.primary en Coppel Light: el texto no llega a 4,5:1."
    ]
  },
  "openQuestions": [
    "¿Un enlace a un sitio que no es de Coppel lleva un aviso obligatorio por política de la empresa (un texto o un icono)?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/link/link.contrato.json` | `3b62270689c2372cd670934c918e6c698e2b569d` |
| `componentes/link/link.guia.md` | `425e944a6572b765dee3560202493956ef4a572e` |
| `componentes/link/link.web.md` | `c0af5a9cf033fda63d29534e4725facd61b68976` |
| `tokens/componentes/link.tokens.json` | `7a6152e8d1b93dc1d99400987df50dce6827c5c2` |
