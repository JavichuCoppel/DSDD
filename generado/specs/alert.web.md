# Alert · Web

**Versión del contrato:** 0.7.1 · **Categoría:** feedback · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Mensaje dentro de la pantalla que informa de algo con un tipo reconocible: información, éxito, error o advertencia.

> **Borrador.** Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Alert informa a quien usa la pantalla de algo que le afecta en ese momento, sin sacarle de lo que está haciendo. Vive dentro del contenido, junto a lo que explica, y su tipo se reconoce por el icono y el color del borde.

Si el mensaje aparece flotando y se va solo, es un toast. Si hay que detenerse a decidir, es un modal. PENDIENTE de validar esta frontera con Diseño.

```ejemplo
info icon title: La fecha de entrega puede variar
```

Esta spec se genera desde `componentes/alert/alert.contrato.json`, `componentes/alert/alert.guia.md`, `componentes/alert/alert.web.md`, `tokens/componentes/alert.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Avisos que acompañan a un contenido sin interrumpirlo. Dos ejemplos reales del carrito de Coppel.com: «La fecha de entrega puede variar», sobre la lista de productos, y «Tu envío es gratis a partir de $499», en el resumen de la compra. También dentro de una tarjeta. PENDIENTE: qué pasa si hay más de uno en la misma pantalla.

### Cuándo usarlo

```ejemplo
info icon: Tu envío es gratis a partir de $499
```

- Para avisar de algo que afecta a lo que se está viendo.
- `success` y `error` para el resultado de una acción, junto a donde ocurrió.
- `linkLabel` cuando hay un paso siguiente claro.
- `dismissible` solo si el mensaje se puede ignorar sin consecuencias.

### Cuándo no usarlo

```ejemplo
error icon close: Error
```

- Para un mensaje que tiene que detener a quien lo lee: eso es un modal.
- Con un mensaje sin información útil, como «Error» a secas.
- El color como única señal: el icono y el texto dicen lo mismo.
- Para una tarea que hay que resolver, como aprobar, pagar o confirmar: va en el contenido, en una Card con sus acciones, donde se resuelve. El Alert, como mucho, avisa de ella y enlaza (`data.linkLabel`).

## Anatomía

```ejemplo
info icon title close link: Mensaje de la alerta
```

1. **Contenedor** (`container`): la superficie, con el borde del tipo. Lleva `alert.<variante>.bg`, `alert.<variante>.border`, `alert.radius` y `alert.border-width`, y su ancho va de `alert.min-width` a `alert.max-width`.
2. **Icono** (`status-icon`): opcional (`config.showIcon`). Sale de la variante, no se elige.
3. **Título** (`title`): opcional, con `data.title`. Va encima del mensaje, con `alert.title.*`: Sharp Sans en 700 y a 16 px. Es texto, no un encabezado.
4. **Mensaje** (`message`): `data.message`. Crece hacia abajo con el texto.
5. **Enlace** (`link`): opcional, con `data.linkLabel`. Es un Link `md`, debajo del mensaje y subrayado.
6. **Cerrar** (`close`): opcional (`config.dismissible`). Es un IconButton tertiary-neutral `sm`, arriba a la derecha.

Título, mensaje y enlace se separan `alert.content-gap`.

**Otros tokens del componente.** Tipografía: `alert.font-size`, `alert.font-family`, `alert.font-weight`, `alert.line-height`. Medidas: `alert.padding-vertical`, `alert.padding-horizontal`, `alert.gap`, `alert.icon-size`. Qué pinta cada uno lo dice su descripción en `alert.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La superficie, con el fondo y el borde del tipo. |
| `status-icon` | icon | Con `config.showIcon` | No | El icono del tipo de mensaje. Sale de la variante, no se elige. |
| `title` | text | Con `data.title` | No | El título, encima del mensaje. Resume el aviso en pocas palabras; es texto, no un encabezado de la página. |
| `message` | text | Siempre | No | El texto del mensaje. Crece hacia abajo. |
| `link` | text | Con `data.linkLabel` | Sí | Es un Link md, el tamaño de letra del mensaje, debajo del mensaje y subrayado. |
| `close` | control | Con `config.dismissible` | Sí | Es un IconButton tertiary-neutral sm con el icono close, arriba a la derecha: cierra la alerta. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-delivery-notice).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `title` | string | — | — | No | `title` | — | Título del aviso, encima del mensaje. Sin él, el título no se pinta y la alerta empieza por el mensaje. Como mucho, 6 palabras. |
| `message` | string | — | — | Sí | `message` | — | Texto del mensaje. |
| `linkLabel` | string | — | — | No | `link` | — | Texto del enlace que sigue al mensaje. Sin él, el enlace no se pinta. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `open` | boolean | `true` | `onClose` | `close` | Si la alerta está en pantalla. La persona la cierra con el botón de cerrar: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `variant` | enum | `info` · `success` · `error` · `warning` | `info` | No | `container` | `alert.info.*` · `alert.success.*` · `alert.error.*` · `alert.warning.*` | Tipo de mensaje. Fija el icono y el color del borde. |
| `showIcon` | boolean | — | `true` | No | `status-icon` | — | Pinta el icono del tipo de mensaje. |
| `dismissible` | boolean | — | `true` | No | `close` | — | Pinta el botón de cerrar. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `close` | `hover` · `press` · `keyboard-focus` |
| `link` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `status` · teclado: `activate` · `dismiss`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `closeLabel` | string | — | `Cerrar` | No | `close` | — | Nombre accesible del botón de cerrar, que solo lleva icono. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onClose` | event · lleva `none` | — | — | No | — | — | Se emite cuando la persona pulsa cerrar. Es el aviso de cambio de bindings.open. |
| `onLinkPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el enlace. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

```ejemplo
info icon: Información
success icon: Éxito
error icon: Error
warning icon: Advertencia
```

| Variante | Icono | Cuándo |
|---|---|---|
| `info` | `info` | Información que conviene saber. |
| `success` | `check-mark` | Algo salió bien. |
| `error` | `alert-info` | Algo falló y hay que actuar. |
| `warning` | `alert-warning` | Algo puede salir mal si no se atiende. |

## Estados

| Estado | Qué pasa |
|---|---|
| Abierta | `bindings.open` en `true`: se ve en pantalla. |
| Cerrada | Al pulsar cerrar se emite `onClose`, `bindings.open` pasa a `false` y deja de verse. |
| Hover, pulsado y foco | Solo en el enlace y en cerrar, con los de su componente: el enlace es un Link (`link.text.*`) y cerrar, un IconButton tertiary-neutral (`icon-button.tertiary-neutral.*`), cada uno con su anillo de foco. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `alert.info.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `alert.info.border.default` | color | `border.states.information.default` | #0594E8 | #1CA8F7 | Borde. |
| `alert.info.icon.default` | color | `icon.states.information.strong` | #0778BB | #6AC2F6 | Icono del estado. |
| `alert.info.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Mensaje. |
| `alert.success.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `alert.success.border.default` | color | `border.states.success.default` | #0ABF4F | #25E970 | Borde. |
| `alert.success.icon.default` | color | `icon.states.success.strong` | #079E41 | #6DE99C | Icono del estado. |
| `alert.success.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Mensaje. |
| `alert.error.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `alert.error.border.default` | color | `border.states.error.default` | #FF594D | #FF7269 | Borde. |
| `alert.error.icon.default` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | Icono del estado. |
| `alert.error.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Mensaje. |
| `alert.warning.bg.default` | color | `surface.raised` | #FFFFFF | #2E2E2E | Fondo. |
| `alert.warning.border.default` | color | `border.states.warning.default` | #F3971B | #FFAE43 | Borde. |
| `alert.warning.icon.default` | color | `icon.states.warning.strong` | #CA7B12 | #FFC06B | Icono del estado. |
| `alert.warning.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Mensaje. |
| `alert.title.text.default` | color | `text.heading.default` | #081754 | #E3E3E3 | Título. |
| `alert.title.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño del título. |
| `alert.title.font-family` | fontFamily | `typeface.heading` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del título. |
| `alert.title.font-weight` | fontWeight | `font-weight.emphasis` | 700 | 700 | Peso del título. En Sharp Sans, el 700 pinta el 89 % de la tinta del título original (Poppins 700) a 16 px. |
| `alert.title.line-height` | number | `line-height.heading` | 1.3 | 1.3 | Interlineado del título. |
| `alert.padding-vertical` | dimension | `spacing.12` | 12px | 12px | Relleno arriba y abajo. |
| `alert.padding-horizontal` | dimension | `spacing.16` | 16px | 16px | Relleno a izquierda y derecha. |
| `alert.min-width` | dimension | `size.message.min-width` | 288px | 288px | Ancho mínimo: por debajo, el texto se parte demasiado. |
| `alert.max-width` | dimension | `size.message.max-width` | 640px | 640px | Ancho máximo: por encima, las líneas son demasiado largas para leerse bien. |
| `alert.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre icono, mensaje y cerrar. |
| `alert.content-gap` | dimension | `spacing.4` | 4px | 4px | Separación entre título, mensaje y enlace. |
| `alert.content-offset` | dimension | `spacing.2` | 2px | 2px | Lo que baja el mensaje para alinear su primera línea con el icono. |
| `alert.radius` | dimension | `rounded.sm` | 8px | 8px | Radio de las esquinas. |
| `alert.border-width` | dimension | `border-width.1` | 1px | 1px | Grosor del borde. |
| `alert.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Tamaño del icono del estado. |
| `alert.font-size` | dimension | `font-size.body.md` | 14px | 14px | Tamaño del mensaje y del enlace. |
| `alert.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia del mensaje y del enlace. |
| `alert.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso del mensaje y del enlace. |
| `alert.line-height` | number | `line-height.body` | 1.5 | 1.5 | Interlineado del mensaje y del enlace. |

## Contenido

Guía de voz: contenido/escritura. Límites: `title`, como mucho 6 palabras.

## Accesibilidad

- El tipo no depende solo del color: lleva icono y el mensaje lo dice con palabras.
- El título es texto, no un encabezado: no entra en la jerarquía de encabezados de la página, y se lee justo antes del mensaje.
- El enlace va subrayado: su color frente al del mensaje da 2,37:1, por debajo del 3:1 de WCAG 1.4.1.
- El mensaje va en peso 600: en 400, Sharp Sans se queda en el 66 % de la tinta del original a 14 px.
- Cerrar solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- Cumple el contraste en Coppel Light y en Coppel Dark. El tema lo ponen los tokens: el componente no tiene propiedad de tema.
- PENDIENTE de validar: si `error` y `warning` se anuncian al aparecer y `info` y `success` de forma discreta.
- PENDIENTE: adónde va el foco al cerrar.

### En Web

- **Nivel WCAG:** AA · **Rol:** `status` en todas las variantes, como el contrato: no interrumpe. Un aviso que aparece tras una acción de la persona (enviar un formulario con error) lleva `role="alert"`, que lo pasa quien lo usa, y se anuncia en cuanto aparece; uno que ya está en la página al cargarla se queda en `status` y se lee en su orden (guía, decisión del 17/11/2026).

**Interacción con teclado**

- Tab llega al enlace y a cerrar.
- Enter activa el enlace. Enter o Espacio activan cerrar.

**Lector de pantalla**

- El mensaje llega a 4,5:1 sobre su fondo, y el icono, a 3:1.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El título es texto: `Alert.Title` no lleva rol de encabezado, y no se le pone.
- PENDIENTE: adónde va el foco al cerrar. Hoy el componente no lo mueve: al desaparecer cerrar, el foco vuelve al documento.

**Atributos ARIA**

- `aria-label` en cerrar, con `closeLabel`.
- `role="status"` en la raíz por defecto; `role="alert"` cuando quien lo usa lo pasa, tras una acción de la persona.
- `aria-hidden="true"` en el icono de la variante: el tipo lo dice el mensaje.

## Reglas: siempre y nunca

### Siempre

- Para avisar de algo que afecta a lo que se está viendo.
- success y error para el resultado de una acción, junto a donde ocurrió.
- linkLabel cuando hay un paso siguiente claro.
- dismissible solo si el mensaje se puede ignorar sin consecuencias.

### Nunca

- Para un mensaje que tiene que detener a quien lo lee: eso es un modal.
- Con un mensaje sin información útil, como «Error» a secas.
- El color como única señal: el icono y el texto dicen lo mismo.
- Para una tarea que hay que resolver, como aprobar, pagar o confirmar: va en el contenido, en una Card con sus acciones, donde se resuelve. El Alert, como mucho, avisa de ella y enlaza (data.linkLabel).

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.6.0 | 15/12/2026 | DsAlert de @coppel/dsdd/componentes, sobre el Alert de Chakra UI v3 (Root, Indicator, Content, Title y Description) con una receta propia del DS, DsIconButton para cerrar y DsLink para el enlace |

#### Cómo se llama cada parte del contrato

| Contrato | `DsAlert` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.title` | `title`, en `Alert.Title`: texto, sin rol de encabezado |
| `data.message` | `message`, en `Alert.Description` |
| `data.linkLabel` | `linkLabel`: el texto de un `DsLink` `md` |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `true` por defecto). Con `false`, `DsAlert` no pinta nada |
| `config.variant` | `variant` (receta del DS): el icono y los colores. No cambia el rol |
| `config.showIcon` | `showIcon`, que pinta `Alert.Indicator` con el icono de la variante |
| `config.dismissible` | `dismissible`, que pinta cerrar: un `DsIconButton` `tertiary-neutral` `sm` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar» por defecto) |
| `events.onClose` | `onClose()`, al pulsar cerrar. Sin `open`, la alerta se cierra sola; con `open`, la cierra quien la usa |
| `events.onLinkPress` | `onLinkPress()`, al pulsar el enlace |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `linkHref` | `string` | — | El destino del enlace. El contrato no lo tiene, y en web un enlace sin `href` no es un enlace: sin `linkHref`, el `DsLink` lleva `#`, no navega y solo emite `onLinkPress`. |
| `defaultOpen` | `boolean` | `true` | `bindings.open` sin controlar. |
| `role` | `'status' \| 'alert'` | `'status'` | El rol del contrato es `status`, que no interrumpe. Que un aviso interrumpa depende de si aparece por algo que acaba de hacer la persona (guía, decisión del 17/11/2026), y eso el componente no lo sabe: quien lo usa pasa `role="alert"` cuando lo muestra tras una acción, como enviar un formulario con error. |

#### Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`): su área de pulsación, 32 × 32 px, es el propio botón.
- El mensaje crece hacia abajo si aumenta el tamaño de letra del navegador.
- El enlace es un Link `md`, subrayado.
- El título, si lo hay, va encima del mensaje, con `alert.title.*`. Título, mensaje y enlace se separan `alert.content-gap`.
- El bloque de textos baja `alert.content-offset` para alinear su primera línea con el icono: la del título si lo hay, y si no, la del mensaje.
- Cerrar centra su icono en el alto del icono de tipo.
- El sombreado de cerrar es el del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.*`.

#### Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `alert.*`; nunca un color suelto en el componente.
- El ancho es el del contenedor, `width: 100%`, entre `alert.min-width` y `alert.max-width`. La medida del máster de Figma no se traslada.
- El icono de cada variante sale de la biblioteca del DSDD, no de Chakra: los trazados que el paquete lleva por dentro (`info`, `check-mark`, `alert-info` y `alert-warning`), con `aria-hidden`.
- Cerrar y el enlace son `DsIconButton` y `DsLink` (regla 31): sin tokens propios, cambian con ellos. Cerrar lleva además el Tooltip del IconButton con su nombre.

## Ejemplos de uso

#### Uso

```
import { DsAlert } from '@coppel/dsdd/componentes'

<DsAlert variant="info" message="La fecha de entrega puede variar" dismissible={false} data-testid="cart-delivery-notice" />

// No controlado: se cierra solo al pulsar cerrar, y avisa con onClose
<DsAlert variant="success" message="Guardamos tu dirección" onClose={() => registrar('cerrada')} />
```

#### Controlado, con título y enlace, tras enviar un formulario

El error aparece porque la persona acaba de enviar el formulario: lleva `role="alert"` para que se anuncie en cuanto aparece.

```
const [abierta, setAbierta] = useState(true)

<DsAlert
  variant="error"
  role="alert"
  title="No se guardó tu dirección"
  message="Revisa el código postal y vuelve a intentarlo."
  linkLabel="Ver direcciones guardadas"
  linkHref="/mi-cuenta/direcciones"
  onLinkPress={registrarClic}
  open={abierta}
  onClose={() => setAbierta(false)}
/>
```

## Traducción a Figma

Component set `Alert`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `variant` | variante | `info` · `success` · `error` · `warning` | `config.variant` |
| `open` | variante | `false` · `true` | `bindings.open` |
| `showIcon` | booleano | — | `config.showIcon`: enseña `status-icon` |
| `showTitle` | booleano | — | `data.title`: enseña `title` |
| `title` | texto | — | `data.title` |
| `message` | texto | — | `data.message` |
| `showLink` | booleano | — | `data.linkLabel`: enseña `link` |
| `linkLabel` | texto | — | `data.linkLabel` |
| `dismissible` | booleano | — | `config.dismissible`: enseña `close` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `alert`: 35 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 13/11/2026 · El ancho tiene mínimo y máximo: `alert.min-width` (`size.message.min-width`, 288 px) y `alert.max-width` (`size.message.max-width`, el contenedor `sm` de la rejilla, 640 px). El mínimo cabe en una pantalla de 320 con el margen de la rejilla base, 12 por lado, y es el que usa Material para un aviso en línea. Con el máximo, la columna de texto queda en unos 550 px: unos 70 caracteres a 14 px, dentro de lo legible. Lo pidió el responsable del sistema de diseño, que dejó los valores a criterio de quien construye.
- 13/11/2026 · Título opcional, `data.title`, a partir del Alert con título que había en el archivo de Figma de Web. Va encima del mensaje, en `typeface.heading`, `font-size.body.lg` y `font-weight.emphasis`: Sharp Sans en 700 y a 16 px. Medido a 16 px, contra el original (Poppins en 700), el 700 de Sharp Sans pinta el 89 % de su tinta; el 600, el 70 %; y el 800, el 104 %, pero no tiene token. Frente al mensaje, el título lleva 1,44 veces su tinta. Lo decidió el responsable del sistema de diseño: 700, sin token nuevo.
- 13/11/2026 · El título lleva `line-height.heading`: con `alert.content-offset`, su primera línea queda centrada con el icono, igual que la del mensaje cuando no hay título.
- 13/11/2026 · El título usa `text.heading.default`, que es `color.navy.600`, como el mensaje. En el original era casi negro, `#1B1A16`; se lleva al rol de encabezado del sistema, que ya fija ese color desde el 05/11/2026.
- 13/11/2026 · Título, mensaje y enlace se separan `alert.content-gap`, `spacing.4`, como en el original. Hasta ahora, el enlace iba pegado al mensaje: ahora baja esa separación, tenga título o no. Lo decidió el responsable del sistema de diseño.
- 13/11/2026 · El título es texto, no un encabezado, como `Alert.Title` de Chakra: no rompe la jerarquía de encabezados de la página. Lo decidió el responsable del sistema de diseño.
- 06/11/2026 · Cerrar responde en todo su área: hover y pulsado llevan un sombreado redondo detrás de la X, con `surface.states.hover-subtle` y `active-subtle`, que se ven en los dos temas. Se pidió así; el color es propuesta.
- 05/11/2026 · Funciona en Coppel Light y Coppel Dark sin cambiar nada del contrato: sus tokens apuntan a semánticos, y el tema vive ahí.
- 05/11/2026 · Sale del Alert v2.0.0 de Figma, sin la v1.0.0. La documentación de usos no estaba en esa página: lo que no se ve en el componente queda PENDIENTE.
- 05/11/2026 · El mensaje vuelve al color del original, `#081754`. Se decidió que ese es el color del texto: `text.body.default` y `text.heading.default` pasan a `color.navy.600`, y el Alert lo hereda.
- 05/11/2026 · El icono va en el tono 600, `icon.states.*.strong`. En el original es igual que el borde, pero ese tono da 2,45:1 en éxito y 2,27:1 en aviso; el 600 es el más cercano que llega a 3:1 en los cuatro. Se decidió así.
- 05/11/2026 · El mensaje baja `alert.content-offset`, 2 px, y cerrar centra su icono en el alto del icono de tipo. En el original los tres arrancan arriba: el centro de la mayúscula quedaba 1,75 px sobre el del icono, y la X, 4 px. Ahora el desvío es de 0,25 px y 0. Se decidió así.
- 05/11/2026 · El enlace va subrayado, aunque el original no lo lleva: solo se distinguía del mensaje por el color, y con 2,37:1. Se decidió así.
- 05/11/2026 · El mensaje y el enlace van en `font-weight.label`, 600. El original es Poppins a 400, y el mismo número en Sharp Sans pinta mucho menos: 66 % de tinta en Book, 85 % en Medium y 114 % en SmBd, sobre el mismo texto a 14 px. Medium no tiene token. Lo pidió el responsable del sistema de diseño al revisar el componente.
- 05/11/2026 · Cerrar tiene área táctil en las tres plataformas. Su valor está en cada implementación de plataforma.
- 05/11/2026 · `state.open` es una propuesta: en Figma cerrar no tenía destino. Hace falta para construir la interacción de cerrar, según la regla 22 de `/dsdd`.
- 05/11/2026 · El enlace es texto con tokens propios porque el DSDD aún no tiene componente Link. Cuando exista, pasa a ser una instancia.
- 05/11/2026 · No se mide en un ancho fijo: en Figma el máster mide 400, y en pantalla ocupa el ancho de su contenedor.
- 05/11/2026 · PENDIENTE: si desaparece solo, y los nombres `message`, `linkLabel`, `showIcon`, `dismissible`, `onClose` y `onLinkPress`.
- 12/11/2026 · `open` va en `bindings`, con `onClose` como evento de cambio: la persona lo cambia al
  cerrar y su valor lo guarda quien usa el componente. Cierra la pregunta de si era estado o dato. `interactions` va por parte, en
  `close` y en `link`, con `hover`, `press` y `keyboard-focus`. El rol queda en `status`, con las intenciones `activate` y
  `dismiss`; si `error` y `warning` se anuncian como `alert`, sigue en las preguntas abiertas. Lo decidió el responsable del sistema
  de diseño.
- 16/11/2026 · **Cerrar y enlace componen el IconButton y el Link** (regla 31 de `/dsdd`, decisión del responsable del DSDD): cerrar es un IconButton tertiary-neutral `sm` y el enlace, un Link `md`. Las dos partes eran copias de esos componentes; ahora los usan, y cambian con ellos. El área de cerrar en Web pasa a ser la del IconButton `sm`, y el enlace pulsado toma el color del Link (`action.tertiary.text.active`). En Figma, las apps usan el IconButton `lg`, su único tamaño.
- 17/11/2026 · **Cómo se anuncia.** El Alert lleva `role status`, que no interrumpe. Un error o un aviso que aparece por algo que acaba de hacer la persona (enviar un formulario) se anuncia con `role alert`, que interrumpe; uno que ya está en la página al cargarla no se anuncia y se lee en su orden. Es el criterio de WAI-ARIA y de GOV.UK.
- 17/11/2026 · **El título, de seis palabras como mucho (`data.title`, `maxWords`).** Resume el aviso en una línea del teléfono; el detalle va en el mensaje.
- 17/11/2026 · **Sin tokens propios en el enlace y cerrar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `alert.link.*`, `alert.close.*` y `alert.close-size`.
- 28/11/2026 · **Una tarea que se resuelve no va en un Alert** (UX Movement, 25/11/2026; contrastado con GOV.UK, Atlassian y Carbon). GOV.UK y Atlassian piden usar los avisos con moderación, porque se pasan por alto, y llevan lo que pide actuar al contenido de la página; Carbon admite una acción en la notificación, pero lleva a otro flujo, el mismo papel que el enlace del Alert. Las acciones van en una Card.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 05/11/2026 | Beta | Primera versión, desde el Alert v2.0.0 de Figma |
| 0.1.1 | 05/11/2026 | Beta | Área de pulsación de cerrar |
| 0.1.2 | 05/11/2026 | Beta | Enlace subrayado |
| 0.1.3 | 05/11/2026 | Beta | Mensaje y cerrar alineados con el icono |
| 0.1.4 | 06/11/2026 | Beta | Sombreado de cerrar en hover y pulsado |
| 0.1.5 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 0.2.0 | 12/11/2026 | Beta | `open` en `bindings`, con `onClose` como evento de cambio |
| 0.3.0 | 13/11/2026 | Beta | Título opcional, `data.title`, y `alert.content-gap` entre título, mensaje y enlace |
| 0.3.1 | 13/11/2026 | Beta | Ancho mínimo y máximo, `alert.min-width` y `alert.max-width` |
| 0.4.0 | 16/11/2026 | Beta | Cerrar es un IconButton y el enlace un Link (regla 31) |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.6.0 | 15/12/2026 | Beta | El componente React del paquete, `DsAlert` de `@coppel/dsdd/componentes` (CDS-T116 F5): cerrar es un `DsIconButton` y el enlace un `DsLink`, `open` controlado y no controlado, `linkHref` solo en web y `role` status por defecto (alert lo pasa quien lo usa, tras una acción) |

## Contrato completo · JSON

Contenido íntegro de `componentes/alert/alert.contrato.json`, con SHA-1 `51e8da39154e99e8138a3694e3b91efba52fb01b`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "alert",
  "name": "Alert",
  "version": "0.7.1",
  "category": "feedback",
  "description": "Mensaje dentro de la pantalla que informa de algo con un tipo reconocible: información, éxito, error o advertencia.",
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
      "description": "La superficie, con el fondo y el borde del tipo."
    },
    {
      "name": "status-icon",
      "kind": "icon",
      "presentWhen": "config.showIcon",
      "description": "El icono del tipo de mensaje. Sale de la variante, no se elige."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "data.title",
      "description": "El título, encima del mensaje. Resume el aviso en pocas palabras; es texto, no un encabezado de la página."
    },
    {
      "name": "message",
      "kind": "text",
      "required": true,
      "description": "El texto del mensaje. Crece hacia abajo."
    },
    {
      "name": "link",
      "kind": "text",
      "interactive": true,
      "presentWhen": "data.linkLabel",
      "description": "Es un Link md, el tamaño de letra del mensaje, debajo del mensaje y subrayado."
    },
    {
      "name": "close",
      "kind": "control",
      "interactive": true,
      "presentWhen": "config.dismissible",
      "description": "Es un IconButton tertiary-neutral sm con el icono close, arriba a la derecha: cierra la alerta."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-delivery-notice)."
  },
  "data": [
    {
      "name": "title",
      "type": "string",
      "description": "Título del aviso, encima del mensaje. Sin él, el título no se pinta y la alerta empieza por el mensaje.",
      "part": "title",
      "maxWords": 6
    },
    {
      "name": "message",
      "type": "string",
      "required": true,
      "description": "Texto del mensaje.",
      "part": "message"
    },
    {
      "name": "linkLabel",
      "type": "string",
      "description": "Texto del enlace que sigue al mensaje. Sin él, el enlace no se pinta.",
      "part": "link"
    }
  ],
  "bindings": [
    {
      "name": "open",
      "type": "boolean",
      "default": true,
      "changeEvent": "onClose",
      "part": "close",
      "description": "Si la alerta está en pantalla. La persona la cierra con el botón de cerrar: pasa a false y se emite onClose. Su valor lo guarda quien usa el componente."
    }
  ],
  "config": [
    {
      "name": "variant",
      "type": "enum",
      "values": [
        "info",
        "success",
        "error",
        "warning"
      ],
      "default": "info",
      "description": "Tipo de mensaje. Fija el icono y el color del borde.",
      "tokens": [
        "alert.info.*",
        "alert.success.*",
        "alert.error.*",
        "alert.warning.*"
      ],
      "tokenGroups": {
        "info": "alert.info",
        "success": "alert.success",
        "error": "alert.error",
        "warning": "alert.warning"
      },
      "part": "container"
    },
    {
      "name": "showIcon",
      "type": "boolean",
      "default": true,
      "description": "Pinta el icono del tipo de mensaje.",
      "part": "status-icon"
    },
    {
      "name": "dismissible",
      "type": "boolean",
      "default": true,
      "description": "Pinta el botón de cerrar.",
      "part": "close"
    }
  ],
  "state": [],
  "interactions": {
    "close": [
      "hover",
      "press",
      "keyboard-focus"
    ],
    "link": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "status",
    "keyboard": [
      "activate",
      "dismiss"
    ],
    "properties": [
      {
        "name": "closeLabel",
        "type": "string",
        "default": "Cerrar",
        "description": "Nombre accesible del botón de cerrar, que solo lleva icono.",
        "part": "close"
      }
    ]
  },
  "events": [
    {
      "name": "onClose",
      "type": "event",
      "description": "Se emite cuando la persona pulsa cerrar. Es el aviso de cambio de bindings.open.",
      "payload": "none"
    },
    {
      "name": "onLinkPress",
      "type": "event",
      "description": "Se emite al pulsar el enlace.",
      "payload": "none"
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para avisar de algo que afecta a lo que se está viendo.",
      "success y error para el resultado de una acción, junto a donde ocurrió.",
      "linkLabel cuando hay un paso siguiente claro.",
      "dismissible solo si el mensaje se puede ignorar sin consecuencias."
    ],
    "never": [
      "Para un mensaje que tiene que detener a quien lo lee: eso es un modal.",
      "Con un mensaje sin información útil, como «Error» a secas.",
      "El color como única señal: el icono y el texto dicen lo mismo.",
      "Para una tarea que hay que resolver, como aprobar, pagar o confirmar: va en el contenido, en una Card con sus acciones, donde se resuelve. El Alert, como mucho, avisa de ella y enlaza (data.linkLabel)."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/alert/alert.contrato.json` | `51e8da39154e99e8138a3694e3b91efba52fb01b` |
| `componentes/alert/alert.guia.md` | `4a00634880cd9dcdc48751cde66a77c8907dabae` |
| `componentes/alert/alert.web.md` | `959a2f29b9dbbbc7aa4514c4b47ee31b3ba1d6fb` |
| `tokens/componentes/alert.tokens.json` | `baa8e66393ca334ee3da243e9ed3584a72f9b450` |
