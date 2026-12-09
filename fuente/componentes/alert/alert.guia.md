# Alert

## Definición

> **Borrador.** Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Alert informa a quien usa la pantalla de algo que le afecta en ese momento, sin sacarle de lo que está haciendo. Vive dentro del
contenido, junto a lo que explica, y su tipo se reconoce por el icono y el color del borde.

Si el mensaje aparece flotando y se va solo, es un toast. Si hay que detenerse a decidir, es un modal. PENDIENTE de validar esta frontera con Diseño.

```ejemplo
info icon title: La fecha de entrega puede variar
```

## Casos de uso

Avisos que acompañan a un contenido sin interrumpirlo. Dos ejemplos reales del carrito de Coppel.com: «La fecha de entrega puede variar», sobre la lista de productos, y
«Tu envío es gratis a partir de $499», en el resumen de la compra. También dentro de una tarjeta. PENDIENTE: qué pasa si hay más de uno en la misma pantalla.

## Cuándo usarlo

```ejemplo
info icon: Tu envío es gratis a partir de $499
```

- Para avisar de algo que afecta a lo que se está viendo.
- `success` y `error` para el resultado de una acción, junto a donde ocurrió.
- `linkLabel` cuando hay un paso siguiente claro.
- `dismissible` solo si el mensaje se puede ignorar sin consecuencias.

## Cuándo no usarlo

```ejemplo
error icon close: Error
```

- Para un mensaje que tiene que detener a quien lo lee: eso es un modal.
- Con un mensaje sin información útil, como «Error» a secas.
- El color como única señal: el icono y el texto dicen lo mismo.
- Para una tarea que hay que resolver, como aprobar, pagar o confirmar: va en el contenido, en una Card con sus acciones, donde se resuelve. El Alert, como mucho, avisa de ella y enlaza (`data.linkLabel`).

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

## Estados

| Estado | Qué pasa |
|---|---|
| Abierta | `bindings.open` en `true`: se ve en pantalla. |
| Cerrada | Al pulsar cerrar se emite `onClose`, `bindings.open` pasa a `false` y deja de verse. |
| Hover, pulsado y foco | Solo en el enlace y en cerrar, con los de su componente: el enlace es un Link (`link.text.*`) y cerrar, un IconButton tertiary-neutral (`icon-button.tertiary-neutral.*`), cada uno con su anillo de foco. |

## Accesibilidad

- El tipo no depende solo del color: lleva icono y el mensaje lo dice con palabras.
- El título es texto, no un encabezado: no entra en la jerarquía de encabezados de la página, y se lee justo antes del mensaje.
- El enlace va subrayado: su color frente al del mensaje da 2,37:1, por debajo del 3:1 de WCAG 1.4.1.
- El mensaje va en peso 600: en 400, Sharp Sans se queda en el 66 % de la tinta del original a 14 px.
- Cerrar solo lleva icono: su nombre accesible es `accessibility.closeLabel`.
- Cumple el contraste en Coppel Light y en Coppel Dark. El tema lo ponen los tokens: el componente no tiene propiedad de tema.
- PENDIENTE de validar: si `error` y `warning` se anuncian al aparecer y `info` y `success` de forma discreta.
- PENDIENTE: adónde va el foco al cerrar.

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
