# Card · Web

**Versión del contrato:** 0.3.1 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Agrupa en una superficie el contenido que trata de una sola cosa, con cabecera, cuerpo y acciones que pone quien la usa, y puede llevar a esa cosa si se pulsa entera.

> **Borrador.** Propuesta de /dsdd sobre la «Card [Plantilla]» de Web (v1.0.0) y la Card de Android e iOS de producción, tomadas como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

La Card agrupa en una superficie el contenido que trata de una sola cosa: un pedido, un producto, una tarjeta de crédito, un domicilio. Es un contenedor sin contenido propio: tiene tres huecos, cabecera, cuerpo y acciones, que llena quien la usa con otros componentes. Separa ese grupo de lo que lo rodea, para que se lea, se compare y se recorra con otros iguales.

```ejemplo
outline header actions: Pedido 4521
```

Puede pulsarse entera, y entonces lleva a lo que describe; o no, y entonces lo que se pulsa son sus acciones. Nunca las dos cosas. Si el contenido es un solo texto, va suelto; si es un aviso, es un Alert; si son secciones que se abren y se cierran, es un Accordion.

Esta spec se genera desde `componentes/card/card.contrato.json`, `componentes/card/card.guia.md`, `componentes/card/card.web.md`, `tokens/componentes/card.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **Resumen de algo que tiene detalle**, como un pedido, un domicilio o una póliza: pulsable entera (`config.pressable`), lleva a su detalle.
- **Productos o servicios que se comparan** en una cuadrícula o un carrusel: todas con la misma variante, el mismo relleno y la misma estructura.
- **Bloques de un formulario o de una pantalla de resumen** que se agrupan, como «Método de pago» con su botón «Cambiar» en las acciones.
- **Sobre el fondo de la página** (`surface.background.default`), `elevated` agrupa sin dibujar un borde, si no se pulsa.
- **Una tarea pendiente que se resuelve en la tarjeta**, como aprobar una solicitud o confirmar un pago: sin `config.pressable`, con un título que diga qué se pide y sus botones en las acciones. Va en el contenido, donde se mira primero; no en un Alert, que avisa y como mucho enlaza.
- **Un detalle corto que se despliega en su sitio**, como las condiciones de una promoción: en una tarjeta que no se pulsa entera, un Accordion de una sola sección en el cuerpo. Nunca en una que se pulsa entera: serían dos cosas que se pulsan una dentro de otra.

### Cuándo usarlo

```ejemplo
outline header pressable: Domicilio principal
outline header actions: Método de pago
```

- Para agrupar contenido que trata de una sola cosa y que se compara o se recorre con otras iguales: un pedido, un producto, una tarjeta de crédito, un domicilio.
- Un título en la cabecera que diga de qué trata la tarjeta: es su nombre accesible.
- `config.pressable` cuando toda la tarjeta lleva a un sitio; si hay más de una cosa que hacer, sin `config.pressable` y con sus botones en las acciones.
- Las tarjetas de una misma lista, con la misma variante, el mismo relleno y la misma estructura.
- Una lista de filas ListItem en el cuerpo, a sangre y con el tamaño de fila igual al relleno de la tarjeta: `sm`, `md` o `lg`.

### Cuándo no usarlo

```ejemplo
elevated header: Sin título claro
```

- Botones, enlaces o controles dentro de una tarjeta que se pulsa entera: dos cosas que se pulsan una dentro de otra.
- Una tarjeta dentro de otra.
- `elevated` en una tarjeta que se pulsa: su sombra no llega a 3:1.
- Para un solo texto o un aviso: un texto va suelto y un aviso es un Alert.
- Más de una acción principal en las acciones.

## Anatomía

```ejemplo
outline header actions: Pedido 4521
```

1. **Contenedor** (`container`): la superficie, con el fondo `card.<variante>.bg.default`, el borde (`card.outline.border.default`, de grosor `card.border-width`) o la sombra (`card.elevated.shadow`), el radio `card.radius` y el relleno `card.padding.<relleno>`. Ocupa el ancho que le da su contenedor.
2. **Cabecera** (`header`): opcional. Lo que dice de qué trata la tarjeta: un título y, si hace falta, una imagen pequeña, un Avatar, un subtítulo o un Badge.
3. **Cuerpo** (`body`): el contenido, siempre: texto, una imagen, un precio, una lista. Una lista de filas ListItem va **a sangre**: se sale del relleno de la tarjeta por los dos lados hasta su borde, y cada fila pone el suyo, `list-item.size.<tamaño>.padding-horizontal`, con el tamaño igual al relleno de la tarjeta. Así el contenido de las filas empieza donde el resto, y el fondo de cursor y de pulsado de una fila que se pulsa llega al borde. Cómo se hace en cada plataforma lo dice su documento.
4. **Acciones** (`actions`): opcional. Botones o enlaces, abajo, con una acción principal como mucho. Nunca en una tarjeta que se pulsa.

Las partes se separan `card.gap.<relleno>`. Lo que va dentro de cada hueco lleva sus propios tokens: la Card no pinta texto.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La superficie, con el fondo, el borde o la sombra de la variante, el radio card.radius y el relleno card.padding.\<relleno>. Ocupa el ancho que le da su contenedor y crece hacia abajo con su contenido. Solo se pulsa con config.pressable. |
| `header` | slot | Opcional | No | Lo que dice de qué trata la tarjeta, arriba: un título, y si hace falta una imagen pequeña, un Avatar, un subtítulo o un Badge. Lo pone quien la usa. Opcional. |
| `body` | slot | Siempre | No | El contenido de la tarjeta: texto, una imagen, un precio, una lista. Lo pone quien la usa. Una lista de filas ListItem va a sangre: se sale del relleno de la tarjeta por los dos lados, cada fila pone el suyo con el config.size igual a config.padding, y su contenido empieza donde el del resto de la tarjeta. |
| `actions` | slot | Opcional | No | Los botones o enlaces de la tarjeta, abajo: como mucho uno principal. Lo pone quien la usa. Opcional, y nunca en una tarjeta que se pulsa entera. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, order-summary-card).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `outline` · `elevated` | `outline` | No | `container` | `card.outline.*` · `card.elevated.*` | Cómo se separa la tarjeta de lo que la rodea: outline, con un borde de 3:1 sobre las tres superficies, y elevated, con una sombra. Solo outline se pulsa. |
| `padding` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `card.padding.*` · `card.gap.*` | Relleno de la tarjeta y separación entre sus partes, de los tokens card.padding.\* y card.gap.\*: sm para listas densas, md por defecto y lg para una tarjeta destacada. |
| `pressable` | boolean | — | `false` | No | `container` | — | Toda la tarjeta se pulsa y lleva a lo que describe, con su foco y su área. Su nombre accesible empieza por el título de la cabecera. Sin acciones dentro. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | Una tarjeta que se pulsa deja de pulsarse y el foco la salta; se ve atenuada con card.disabled-opacity. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onPress`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `group` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible de la tarjeta cuando no tiene un título en la cabecera o tiene que ser otro. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar una tarjeta con config.pressable. No se emite con state.disabled ni al pulsar una tarjeta que no se pulsa. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.variant` = `elevated` | que no esté `config.pressable` | error | Una tarjeta que se pulsa necesita un borde de 3:1 que la delimite: config.variant outline. |
| `state.disabled` = `true` | que esté `config.pressable` | error | Solo se deshabilita una tarjeta que se pulsa. |

## Variantes y jerarquías

```ejemplo
outline header actions: Con borde
elevated header actions: Con sombra
```

Las dos variantes (`config.variant`) tienen la misma jerarquía: cambia cómo se separa la tarjeta de lo que la rodea.

| Variante | Cómo se separa | Cuándo |
|---|---|---|
| `outline` | Un borde `card.outline.border.default`, de 3:1 sobre las tres superficies. | Por defecto, y siempre que la tarjeta se pulse entera. |
| `elevated` | La sombra `card.elevated.shadow`, sin borde. | Para agrupar contenido que no se pulsa, sobre el fondo de la página. |

El relleno (`config.padding`) cambia la densidad: `sm` para listas densas, `md` por defecto y `lg` para una tarjeta destacada. Fija `card.padding.<relleno>` y la separación entre las partes, `card.gap.<relleno>`.

**Card o SelectionCard.** La Card agrupa contenido; si se pulsa, lleva a lo que describe. La [SelectionCard](#/componentes/selection-card) es la respuesta a una pregunta: se elige, se queda marcada y puede dar error. Por eso la Card no tiene estado elegido ni de error. Comparten el radio y el borde.

**Qué cabe dentro.** Cualquier componente: texto, una Image, un icono, un Avatar, un Price, una lista, un Accordion. El «Pedido 4521» de los ejemplos es un caso, no su contenido fijo.

## Estados

```ejemplo
outline header pressable: Reposo
outline header pressable hover: Cursor encima
outline header pressable press: Pulsada
outline header pressable focus: Foco
outline header pressable disabled: Deshabilitada
```

| Estado | Qué pasa |
|---|---|
| Reposo | Los colores `default` de la variante. Una tarjeta que no se pulsa solo tiene este. |
| Cursor encima | Con `config.pressable`, en web y en tabletas con ratón: el borde pasa a `card.outline.border.hover`. |
| Pulsada | Con `config.pressable`: el borde pasa a `card.outline.border.active`. El grosor no cambia. |
| Foco | Con `config.pressable` y teclado: el anillo `card.focus-ring`, de `card.focus-ring-width` y separado `card.focus-ring-offset`, por fuera. |
| Deshabilitada | `state.disabled`, solo en una tarjeta que se pulsa: el borde `card.outline.border.disabled` y toda la tarjeta atenuada con `card.disabled-opacity`; no responde. Expliquen en la pantalla por qué. Gana a los demás. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `card.outline.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `card.outline.bg.hover` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo con el cursor encima: no cambia, cambia el borde. |
| `card.outline.bg.active` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo al pulsar: no cambia, cambia el borde. |
| `card.outline.bg.disabled` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo de una tarjeta deshabilitada: la atenúa card.disabled-opacity. |
| `card.outline.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Borde: el contorno de algo que solo se reconoce por su borde, 3:1 sobre las tres superficies. |
| `card.outline.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | Borde con el cursor encima, en una tarjeta que se pulsa. |
| `card.outline.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | Borde al pulsar. |
| `card.outline.border.disabled` | color | `border.disabled` | #B5B5B5 | #4A4A4A | Borde de una tarjeta deshabilitada. |
| `card.elevated.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `card.elevated.shadow` | shadow | `elevation.low` | 0px 2px 4px 0px #000000 · 30 % | 0px 2px 4px 0px #000000 · 30 % | Sombra que la separa del fondo. No llega a 3:1: por eso no se pulsa. |
| `card.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de las esquinas. |
| `card.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde de outline, igual en todos los estados: al pulsar cambia el color, no el grosor. |
| `card.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de una tarjeta que se pulsa, por fuera. |
| `card.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `card.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el anillo y el borde. |
| `card.disabled-opacity` | number | `opacity.disabled` | 0.5 | 0.5 | Opacidad de una tarjeta deshabilitada: atenúa también su contenido, que no tiene colores propios de deshabilitado. |
| `card.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | Lo que tarda el borde en cambiar con el cursor y al pulsar. |
| `card.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de ese cambio. |
| `card.padding.sm` | dimension | `spacing.12` | 12px | 12px | Relleno en listas densas. |
| `card.padding.md` | dimension | `spacing.16` | 16px | 16px | Relleno por defecto. |
| `card.padding.lg` | dimension | `spacing.24` | 24px | 24px | Relleno de una tarjeta destacada. |
| `card.gap.sm` | dimension | `spacing.8` | 8px | 8px | Separación con relleno sm. |
| `card.gap.md` | dimension | `spacing.12` | 12px | 12px | Separación con relleno md. |
| `card.gap.lg` | dimension | `spacing.16` | 16px | 16px | Separación con relleno lg. |

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- Rol `group`, con el título de la cabecera como nombre (o `accessibility.label`): el lector anuncia el grupo y su nombre antes del contenido.
- **Con `config.pressable`**, la tarjeta es un enlace o un botón, y su nombre accesible empieza por el título. En web, lo que se pulsa es el título y su área se extiende a toda la tarjeta, así que el nombre es solo el título y el resto se lee después; en las apps, TalkBack y VoiceOver leen la tarjeta como un solo elemento, el título primero y después el contenido (lo dice cada documento de plataforma). Intención de teclado `activate`.
- **Sin `config.pressable`**, la tarjeta no se enfoca: el foco va a sus acciones, en el orden de lectura.
- Una tarjeta que se pulsa no lleva nada que se pulse dentro: dos controles anidados no se pueden enfocar ni anunciar bien.
- Contraste, medido con la fórmula de WCAG 2.2 desde los semánticos. Borde de `outline`: 5,33:1 sobre `surface.raised`, 4,15:1 sobre `surface.background.subtle` y 3,22:1 sobre `surface.background.primary` en Coppel Light; 4,04:1, 5,18:1 y 4,04:1 en Coppel Dark (mínimo 3:1, WCAG 1.4.11). Borde con el cursor encima, 10,37:1 sobre `surface.raised` en Light y 6,40:1 en Dark; al pulsar, 4,81:1 y 9,07:1. Anillo de foco, 7,01:1 sobre `surface.raised`, 5,47:1 sobre `surface.background.subtle` y 4,24:1 sobre `surface.background.primary` en Light, y 4,31:1, 5,52:1 y 4,31:1 en Dark.
- `elevated` no llega a 3:1: el fondo de la tarjeta frente a la página da 1,28:1 en los dos temas, y la sombra es borrosa. Por eso no se pulsa (`constraints`): agrupa contenido, y lo que informa es ese contenido.
- Está medido el contraste, con los semánticos de la fuente. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `group` en la raíz, con `aria-labelledby` hacia `DsCard.Title` (o `aria-label`); con `config.pressable`, `link` (o `button`) en el `LinkOverlay`.

**Interacción con teclado**

- Tab llega al título de una tarjeta que se pulsa; Enter la activa.
- En una tarjeta que no se pulsa, Tab va a sus acciones.

**Lector de pantalla**

- Anuncia el grupo con su título y después el contenido, en el orden de lectura.
- Una tarjeta que se pulsa se anuncia como un enlace con el título por nombre: el resto del texto no entra en el nombre.

## Reglas: siempre y nunca

### Siempre

- Para agrupar contenido que trata de una sola cosa y que se compara o se recorre con otras iguales: un pedido, un producto, una tarjeta de crédito, un domicilio.
- Un título en la cabecera que diga de qué trata la tarjeta: es su nombre accesible.
- config.pressable cuando toda la tarjeta lleva a un sitio; si hay más de una cosa que hacer, sin config.pressable y con sus botones en las acciones.
- Las tarjetas de una misma lista, con la misma variante, el mismo relleno y la misma estructura.
- Una lista de filas ListItem en el cuerpo, a sangre y con el tamaño de fila igual al relleno de la tarjeta: sm, md o lg.

### Nunca

- Botones, enlaces o controles dentro de una tarjeta que se pulsa entera: dos cosas que se pulsan una dentro de otra.
- Una tarjeta dentro de otra.
- elevated en una tarjeta que se pulsa: su sombra no llega a 3:1.
- Para un solo texto o un aviso: un texto va suelto y un aviso es un Alert.
- Más de una acción principal en las acciones.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.4.0 | 19/12/2026 | DsCard de @coppel/dsdd/componentes, sobre el Card de Chakra UI v3 (Card.Root, Card.Header, Card.Body, Card.Footer y Card.Title) con una receta propia del DS, y LinkOverlay en el título de la tarjeta que se pulsa |

#### Cómo se llama cada parte del contrato

| Contrato | `DsCard` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en la raíz (`Card.Root`) |
| `config.variant` | `variant` (receta del DS: `outline`, `elevated`); con `pressable`, siempre `outline` |
| `config.padding` | `padding` (receta del DS: `sm`, `md`, `lg`): el relleno `--card-padding` y la separación entre partes |
| `config.pressable` | `pressable`: un `LinkOverlay` en el título (un `button`, o un `a` con `href`) que cubre toda la tarjeta |
| `state.disabled` | `disabled`, solo con `pressable`: `data-disabled` en la raíz para atenuarla; el `button` deshabilitado, o el `a` sin `href`, con `role="link"` y `aria-disabled="true"` |
| `accessibility.label` | `aria-label`, en la raíz y, si se pulsa, en el enlace |
| `events.onPress` | `onPress(evento)`, el clic del enlace (en cualquier punto de la tarjeta) |
| La anatomía | `DsCard.Header` (con `DsCard.Title`), `DsCard.Body` y `DsCard.Footer`: la cabecera, el cuerpo y las acciones |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `href` | `string` | — | Con `pressable`, el destino: el enlace del título es un `a` (se puede abrir en otra pestaña) en vez de un `button`. |
| `DsCard.Title` · `as` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6' \| 'p'` | `'h3'` | El nivel del título depende de la página en que va la tarjeta. El título nombra el grupo (`aria-labelledby`) y lleva el enlace de la tarjeta que se pulsa. |

#### Área táctil y texto

- **Área de pulsación:** toda la tarjeta, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- La tarjeta crece hacia abajo si aumenta el tamaño de letra del navegador: no tiene alto fijo.

#### Reglas de la plataforma

- Los tres huecos son `DsCard.Header`, `DsCard.Body` y `DsCard.Footer` (sobre `Card.Header`, `Card.Body` y `Card.Footer`), en ese orden: la cabecera, el cuerpo y las acciones del contrato. El título de la cabecera es `DsCard.Title`.
- Los colores, el radio, el relleno y la sombra salen de los tokens `card.*` por la receta del DS; nunca un valor suelto en el componente.
- La tarjeta que se pulsa es un «enlace en bloque»: `LinkOverlay` en el título, que extiende su área a toda la tarjeta con un `::before`. Así el nombre accesible es el título y la tarjeta entera responde. **Sin `LinkBox`**: lo único que haría aquí es `position: relative` en la raíz, que ya pone la receta del DS (y elevar los enlaces de dentro, que una tarjeta que se pulsa no lleva). Sin `DsCard.Title`, el enlace va solo al final de la tarjeta, con `aria-label` por nombre.
- Hover y pulsado cambian `border-color`, con `card.transition-duration` y `card.transition-easing`; el grosor es `card.border-width` siempre.
- El anillo de foco es un `outline` de `card.focus-ring-width`, `card.focus-ring` y `card.focus-ring-offset` en la raíz, solo cuando el foco de teclado está en el enlace (`:has([data-dsdd-card-enlace]:focus-visible)`): el foco en las acciones de una tarjeta que no se pulsa no lo pinta.
- **Una lista de filas ListItem en el cuerpo va a sangre, sola:** la receta del DS le pone al `ul` (o al `ol`) hijo de `DsCard.Body` que contiene filas `DsListItem` `margin-inline: calc(var(--card-padding) * -1)`. `--card-padding` es la variable con la que la receta pone el relleno de la raíz, `card.padding.<relleno>`. Cada `DsListItem` conserva su relleno, con el `size` igual al `padding` de la tarjeta (eso lo pone quien la usa): su contenido empieza donde el resto del cuerpo, y su fondo de cursor y de pulsado llega al borde. Nada más del cuerpo va a sangre.
- **Las restricciones del contrato (las dos con `severity: error`) se cumplen y avisan en la consola:** `variant="elevated"` con `pressable` se pinta `outline`, y `disabled` sin `pressable` no hace nada. Unas acciones (`DsCard.Footer`) en una tarjeta que se pulsa, y una tarjeta que se pulsa sin `DsCard.Title` ni `aria-label`, también avisan.

## Ejemplos de uso

#### Uso

```
import { DsCard, DsButton } from '@coppel/dsdd/componentes'

<DsCard data-testid="payment-method-card">
  <DsCard.Header><DsCard.Title>Método de pago</DsCard.Title></DsCard.Header>
  <DsCard.Body>Tarjeta Coppel terminada en 4521</DsCard.Body>
  <DsCard.Footer><DsButton variant="secondary" size="sm">Cambiar</DsButton></DsCard.Footer>
</DsCard>
```

#### Que se pulsa entera

```
import { DsCard } from '@coppel/dsdd/componentes'

<DsCard pressable href="/pedidos/4521" data-testid="order-card">
  <DsCard.Header><DsCard.Title>Pedido 4521</DsCard.Title></DsCard.Header>
  <DsCard.Body>Llega el jueves 20 de agosto</DsCard.Body>
</DsCard>
```

#### Con una lista de filas

```
import { DsCard, DsListItem } from '@coppel/dsdd/componentes'

<DsCard padding="md" data-testid="help-card">
  <DsCard.Header><DsCard.Title>Ayuda con tu pedido</DsCard.Title></DsCard.Header>
  <DsCard.Body>
    Ten a la mano tu número de pedido
    <ul aria-label="Canales de ayuda">
      <DsListItem size="md" leading="icon" leadingIcon={<IconoWhatsApp />} label="Escribir por WhatsApp" description="800 000 0000"
        trailing="chevron" href="https://wa.me/528000000000" data-testid="help-card-whatsapp" />
    </ul>
  </DsCard.Body>
</DsCard>
```

## Traducción a Figma

Component set `Card`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `outline` · `elevated` | `config.variant` |
| `padding` | variante | `sm` · `md` · `lg` | `config.padding` |
| `pressable` | variante | `false` · `true` | `config.pressable` |
| `state` | variante | los estados de la plataforma | interactions |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- la ranura `header`: propiedad de slot `header`, con su interruptor `showHeader`, o hueco fijo del máster
- la ranura `body`: propiedad de slot `body` o hueco fijo del máster
- la ranura `actions`: propiedad de slot `actions`, con su interruptor `showActions`, o hueco fijo del máster
- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `card`: 23 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · Sale de la «Card [Plantilla - NO componente]» de Web (v1.0.0: el set `.Card` con default, with-custom-padding, with-border, with-shadow y complex-content, marcado «NO USAR EL COMPONENTE», y las tarjetas de muestra con Default, Hover, Press, With Border y With Shadow) y de la Card de Android e iOS (`Type` borderless, gray y outline; `orientation` vertical y horizontal; `State` default, focus, press y disabled; y los interruptores Head Divider, CardHeader, Image, Content, Slot, Actions y Bottom Divider), leídas como inventario de casos (regla 2 de /dsdd). El diseño se decide con los semánticos de la fuente y la práctica de Material (Card), Compose (Card y OutlinedCard), SwiftUI, Spectrum y React Aria, Chakra UI (Card.Root, Card.Header, Card.Body y Card.Footer), GOV.UK y WCAG 2.2.
- 14/11/2026 · Es un contenedor con tres huecos, cabecera, cuerpo y acciones, sin contenido fijo. Producción la trataba como plantilla en Web, y en las apps fijaba el contenido de una tarjeta de producto (cintas, título, precio, iconos, texto y una casilla «Comparar»). Ese contenido es de la tarjeta de producto, que se compone con esta Card.
- 14/11/2026 · Los huecos son partes de `anatomy` de clase `slot`, sin propiedad en `data`, como el panel del AccordionItem: la norma no tiene un tipo de dato para un hueco. Por eso ninguna `constraint` puede decir «sin acciones si se pulsa»: va en `rules.never` y en el informe, como hueco de la norma.
- 14/11/2026 · Dos variantes: `outline` y `elevated`. Las tres de las apps eran borderless (blanca y sin borde), gray (gris y sin borde) y outline; las de Web, sin borde, con borde y con sombra. Sin borde, una tarjeta blanca o gris solo se separa del fondo por 1,28:1 o 1,29:1: no se distingue. Queda el borde, que llega a 3:1, y la sombra, para agrupar sobre el fondo de la página sin dibujar una línea.
- 14/11/2026 · El borde de `outline` es `field.border.strong`, el rol del sistema para «algo que solo se reconoce por su borde, 3:1 sobre las tres superficies». `border.default` da 2,62:1 sobre `surface.background.subtle` en Light y `border.subtle` es decorativo. El informe propone un rol de borde de contenedor sin el prefijo `field`.
- 14/11/2026 · La tarjeta se pulsa entera solo con `config.pressable`, y entonces no lleva acciones: es el patrón de «enlace en bloque» de GOV.UK y de las Card de React Aria. Si solo se pulsan sus acciones, la tarjeta no es interactiva y no tiene hover, pulsado ni foco.
- 14/11/2026 · `elevated` se queda, solo para agrupar contenido que no se pulsa: se separa de la página por su sombra, que no llega a 3:1 (el fondo da 1,28:1), y WCAG 1.4.11 no le pide un contorno a lo que no se pulsa. En Coppel Dark la sombra apenas se ve, así que sobre el fondo de la página oscura se prefiere `outline`. Si el equipo exige 3:1 a toda tarjeta, `elevated` lleva también el borde de `outline`, como el Modal desde su 0.2.0.
- 14/11/2026 · Solo se pulsa `outline` (`constraints`): lo que se pulsa tiene que verse delimitado a 3:1 (WCAG 1.4.11), y la sombra de `elevated` no se puede medir así.
- 14/11/2026 · Hover y pulsado cambian el color del borde, no su grosor ni el fondo: producción pasaba el borde a 2 al pulsar, y eso mueve el contenido. Un sombreado de toda la tarjeta competiría con lo que lleva dentro.
- 14/11/2026 · Foco con el anillo del sistema, por fuera; producción lo dibujaba con un borde negro (Android) o con el del pulsado.
- 14/11/2026 · Deshabilitada solo si se pulsa, atenuada con `opacity.disabled`, como hacían las apps (opacidad 0,5): su contenido no tiene colores propios de deshabilitado.
- 14/11/2026 · Tres rellenos (`config.padding`: 12, 16 y 24 por sus semánticos), de la «with-custom-padding» de Web y del relleno de 12 de las apps. Se llama `padding` y no `size` porque la tarjeta no tiene un tamaño propio: lo da su contenedor.
- 14/11/2026 · Sin orientación horizontal ni divisores propios: una disposición horizontal es la del contenido dentro del cuerpo, y un Divider va dentro de un hueco si hace falta. Sin imagen a sangre (la «Image» 5:4 de las apps): va en el cuerpo, con el relleno de la tarjeta. Si la tarjeta de producto necesita la imagen de borde a borde, se añade entonces.
- 14/11/2026 · Esquinas `rounded.sm`, las de producción en las tres plataformas.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 18/11/2026 · **Un detalle corto se despliega dentro de la tarjeta que no se pulsa** (CDS-T46; contrastado con Carbon y GOV.UK). Con un Accordion de una sola sección en el cuerpo, porque el AccordionItem nunca va suelto; en una tarjeta que se pulsa entera, no: serían dos destinos.
- 28/11/2026 · **Una tarea pendiente se resuelve en una Card, no en un Alert** (UX Movement, 25/11/2026; contrastado con GOV.UK y Atlassian). Sin `config.pressable` y con una acción principal como mucho, como cualquier Card con acciones. Varios elementos con acciones en cada fila no se componen todavía: el ListItem no lleva botones al final (decisión del 16/11/2026); queda en el backlog, con el pattern de panel.
- 08/12/2026 · **Una lista de filas ListItem en el cuerpo va a sangre** (CDS-T111). Hasta ahora la fila sumaba su relleno al de la tarjeta: en los patterns de Web su contenido empezaba 16 más adentro que el resto (12 de 12 filas dentro de una Card: HelpCard, OrderCard, PaymentSummary y AddedToCart), y en las apps 24, con títulos de HelpCard partidos en dos líneas a 328 de ancho (3 de 6). Medido en solo lectura en los tres archivos de Patterns, el 08/12/2026: inicio del contenido de cada fila (el icono o la imagen de inicio, o el texto si no hay) menos el inicio del contenido de la tarjeta. Se queda el relleno de la tarjeta y la lista se sale de él por los dos lados, tanto como `card.padding.<relleno>`; cada fila conserva el suyo y toma el tamaño igual al relleno (`sm`, `md`, `lg`: 12, 16 y 24 por sus semánticos, los mismos en `list-item.size.<tamaño>.padding-horizontal`). Así el contenido de la fila queda alineado con el resto y el fondo de cursor y de pulsado de una fila que se pulsa (HelpCard) llega al borde de la tarjeta, con el relleno de la fila alrededor del texto.
  - Es lo que hacen las listas en un contenedor: en Atlassian, cada opción de un menú lleva su relleno y el contenedor ninguno (`@atlaskit/menu` 11.2.0, `menu-item-primitive.compiled.css` y `menu-section/section.compiled.css`, unpkg.com); en Material, la tarjeta no tiene relleno propio y lo lleva el bloque de texto (`docs/components/Card.md` de material-components-android), y el `ListItem` de Compose lleva 16 a cada lado (`ListItemStartPadding` y `ListItemEndPadding`, `ListItem.kt`); Polaris sacaba así a todo el ancho «Image, table, list, or divider» de una sección (shopify.dev, «Migrate Bleed from Polaris React»); Spectrum 2 saca la imagen de su Card con un margen negativo del relleno de la tarjeta (`CardPreview`, `Card.tsx` de react-spectrum), y shadcn/ui pide `-mx-(--card-spacing)` para el contenido de borde a borde «alineado con el relleno de la tarjeta» (ui.shadcn.com/docs/components/card).
  - Descartado: que la fila pierda su relleno dentro de una tarjeta (una propiedad nueva del ListItem). Alinea el texto igual, pero en una fila que se pulsa el fondo de cursor y de pulsado acabaría justo en el borde del icono y de la flecha, y el anillo de foco, que va por dentro de la fila, se pintaría encima de ellos. Es lo que hace GOV.UK, con filas que no se pulsan (`.govuk-summary-card__content`, `govuk-frontend`, `components/summary-list/_mixin.scss`). Además pedía un eje de variante nuevo en el ListItem de Figma, que ya tiene 288 en Web.
  - Descartado: quitar el relleno a la tarjeta y ponérselo a cada hermano de la lista, como hacen ahora los componentes web de Polaris («padding none» y un `s-box` alrededor de lo que no va a todo el ancho). Obliga a envolver cada texto, aviso o DescriptionList del cuerpo, y el que se olvida queda pegado al borde, peor que hoy. Con la lista a sangre, lo que se olvida es la lista, y vuelve el relleno doble de antes.
  - Solo las listas de filas ListItem van a sangre. La imagen sigue con el relleno de la tarjeta, como decidió el 14/11/2026: si una tarjeta de producto la necesita de borde a borde, usará el mismo mecanismo.
  - Si la fila no tiene el tamaño del relleno, su contenido queda desalineado la diferencia: una fila `lg` en una tarjeta `md` lo deja 8 más adentro, y una `sm`, 4 más afuera. Por eso la regla pide el mismo tamaño.
- 16/12/2026 · **El borde se queda en 3:1 y las dos variantes en el mismo fondo** (CDS-T76, evaluación de Iván, que pedía un borde más claro y un fondo por variante). Una tarjeta que se pulsa se reconoce por su borde, y más claro no llega a 3:1 (WCAG 1.4.11). Un fondo de color diría que una tarjeta importa más que otra, y las dos variantes tienen la misma jerarquía. Deshabilitada, se atenúa entera, también sus imágenes, y no solo los textos.

## Preguntas abiertas

- ¿Qué tarjetas de producción pasan a componer esta Card y cuáles siguen como componentes propios (ProductCard, MenuCard, InsurancePolicyCard, Data Card, Deposit Card, CardElectronicMoney)? Producción las tiene como componentes aparte.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 08/12/2026 | Beta | Una lista de filas ListItem en el cuerpo va a sangre, con el tamaño de fila igual al relleno (CDS-T111) |
| 0.4.0 | 19/12/2026 | Beta | El componente React del paquete, `DsCard` de `@coppel/dsdd/componentes` con `DsCard.Header`, `DsCard.Body`, `DsCard.Footer` y `DsCard.Title` (CDS-T116 F5): el `LinkOverlay` en el título sin `LinkBox`, la lista de filas a sangre sola, y las dos restricciones del contrato cumplidas y avisadas |

## Contrato completo · JSON

Contenido íntegro de `componentes/card/card.contrato.json`, con SHA-1 `0d1ca751d1ec95b1a5e1050b384730be1a7a698b`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "card",
  "name": "Card",
  "version": "0.3.1",
  "category": "containers",
  "description": "Agrupa en una superficie el contenido que trata de una sola cosa, con cabecera, cuerpo y acciones que pone quien la usa, y puede llevar a esa cosa si se pulsa entera.",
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
      "description": "La superficie, con el fondo, el borde o la sombra de la variante, el radio card.radius y el relleno card.padding.<relleno>. Ocupa el ancho que le da su contenedor y crece hacia abajo con su contenido. Solo se pulsa con config.pressable."
    },
    {
      "name": "header",
      "kind": "slot",
      "description": "Lo que dice de qué trata la tarjeta, arriba: un título, y si hace falta una imagen pequeña, un Avatar, un subtítulo o un Badge. Lo pone quien la usa. Opcional."
    },
    {
      "name": "body",
      "kind": "slot",
      "required": true,
      "description": "El contenido de la tarjeta: texto, una imagen, un precio, una lista. Lo pone quien la usa. Una lista de filas ListItem va a sangre: se sale del relleno de la tarjeta por los dos lados, cada fila pone el suyo con el config.size igual a config.padding, y su contenido empieza donde el del resto de la tarjeta."
    },
    {
      "name": "actions",
      "kind": "slot",
      "description": "Los botones o enlaces de la tarjeta, abajo: como mucho uno principal. Lo pone quien la usa. Opcional, y nunca en una tarjeta que se pulsa entera."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, order-summary-card)."
  },
  "data": [],
  "bindings": [],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "outline",
        "elevated"
      ],
      "default": "outline",
      "part": "container",
      "tokens": [
        "card.outline.*",
        "card.elevated.*"
      ],
      "tokenGroups": {
        "outline": "card.outline",
        "elevated": "card.elevated"
      },
      "description": "Cómo se separa la tarjeta de lo que la rodea: outline, con un borde de 3:1 sobre las tres superficies, y elevated, con una sombra. Solo outline se pulsa."
    },
    {
      "name": "padding",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "container",
      "tokens": [
        "card.padding.*",
        "card.gap.*"
      ],
      "description": "Relleno de la tarjeta y separación entre sus partes, de los tokens card.padding.* y card.gap.*: sm para listas densas, md por defecto y lg para una tarjeta destacada."
    },
    {
      "name": "pressable",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Toda la tarjeta se pulsa y lleva a lo que describe, con su foco y su área. Su nombre accesible empieza por el título de la cabecera. Sin acciones dentro."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "Una tarjeta que se pulsa deja de pulsarse y el foco la salta; se ve atenuada con card.disabled-opacity. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onPress"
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
    "role": "group",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible de la tarjeta cuando no tiene un título en la cabecera o tiene que ser otro."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar una tarjeta con config.pressable. No se emite con state.disabled ni al pulsar una tarjeta que no se pulsa."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.variant": "elevated"
      },
      "require": {
        "absent": "config.pressable"
      },
      "severity": "error",
      "message": "Una tarjeta que se pulsa necesita un borde de 3:1 que la delimite: config.variant outline."
    },
    {
      "when": {
        "state.disabled": true
      },
      "require": {
        "present": "config.pressable"
      },
      "severity": "error",
      "message": "Solo se deshabilita una tarjeta que se pulsa."
    }
  ],
  "rules": {
    "always": [
      "Para agrupar contenido que trata de una sola cosa y que se compara o se recorre con otras iguales: un pedido, un producto, una tarjeta de crédito, un domicilio.",
      "Un título en la cabecera que diga de qué trata la tarjeta: es su nombre accesible.",
      "config.pressable cuando toda la tarjeta lleva a un sitio; si hay más de una cosa que hacer, sin config.pressable y con sus botones en las acciones.",
      "Las tarjetas de una misma lista, con la misma variante, el mismo relleno y la misma estructura.",
      "Una lista de filas ListItem en el cuerpo, a sangre y con el tamaño de fila igual al relleno de la tarjeta: sm, md o lg."
    ],
    "never": [
      "Botones, enlaces o controles dentro de una tarjeta que se pulsa entera: dos cosas que se pulsan una dentro de otra.",
      "Una tarjeta dentro de otra.",
      "elevated en una tarjeta que se pulsa: su sombra no llega a 3:1.",
      "Para un solo texto o un aviso: un texto va suelto y un aviso es un Alert.",
      "Más de una acción principal en las acciones."
    ]
  },
  "openQuestions": [
    "¿Qué tarjetas de producción pasan a componer esta Card y cuáles siguen como componentes propios (ProductCard, MenuCard, InsurancePolicyCard, Data Card, Deposit Card, CardElectronicMoney)? Producción las tiene como componentes aparte."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/card/card.contrato.json` | `0d1ca751d1ec95b1a5e1050b384730be1a7a698b` |
| `componentes/card/card.guia.md` | `75b0b92eb1e1cda684e6e4f09fbbebb78de855c4` |
| `componentes/card/card.web.md` | `16e9a5d616f4224a7ee2c97e0189ff502d176386` |
| `tokens/componentes/card.tokens.json` | `df836b8a4a7cbc5ee5be0e042a8173105863a72a` |
