# FloatingActionButton · Android

**Versión del contrato:** 0.1.0 · **Categoría:** actions · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML, Jetpack Compose

## Propósito y alcance

Lleva la acción principal de una pantalla de la app en un botón que flota abajo, por encima del contenido que se desplaza, para que siga a mano en cualquier punto de la lista: abrir la ayuda o el chat, o crear algo nuevo.

> **Borrador.** Propuesta de /dsdd del 12/12/2026 (CDS-T97), pendiente de revisar por Diseño y Desarrollo. Solo en Android. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de Android.

El FloatingActionButton, el botón de acción flotante, lleva la acción principal de una pantalla de la app en un botón que flota abajo, por encima del contenido que se desplaza: la persona lo tiene a mano en cualquier punto de la lista, sin volver arriba ni bajar hasta el final. Es un cuadrado de esquinas redondeadas con el relleno de marca, la sombra de lo que flota y un icono; el extendido lleva además una etiqueta.

No es un IconButton: el IconButton es una acción dentro del contenido, y el `elevated`, una acción secundaria sobre una imagen. Tampoco es un Button `primary`, que confirma un formulario o un paso al final del contenido, ni una StickyActionBar, que es una barra fija de todo el ancho para confirmar lo que se acaba de leer.

```ejemplo
standard: Agregar
extended: Agregar dirección
```

Esta spec se genera desde `componentes/floating-action-button/floating-action-button.contrato.json`, `componentes/floating-action-button/floating-action-button.guia.md`, `componentes/floating-action-button/floating-action-button.android.md`, `tokens/componentes/floating-action-button.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

Dos acciones de Coppel lo justifican: **abrir la ayuda o el chat con un asesor**, desde una pantalla en la que la persona puede atascarse (el seguimiento de un pedido, una compra a crédito), y **crear algo nuevo** en una pantalla que es una lista de eso mismo (una dirección en «Mis direcciones», una tarjeta en «Mis tarjetas», una lista en «Mis listas»). En las dos, la acción es la misma en cualquier punto de la lista y no confirma nada de lo que se ve. Hay uno por pantalla, como mucho, y no hay otra acción principal fija.

### Cuándo usarlo

```ejemplo
standard: Agregar
extended: Agregar dirección
extended: Chatear con un asesor
standard: Ayuda
```

- Para la acción principal de una pantalla de la app que la persona puede querer desde cualquier punto de la lista: abrir la ayuda o el chat con un asesor, o crear algo nuevo (una dirección, una tarjeta, una lista).
- `data.label` con lo que hace el botón, aunque no se vea: es su nombre accesible y, en el extendido, su etiqueta.
- Un icono de la librería del DSDD que diga la acción: `add` para crear, `chat` para el chat con un asesor y `help` para el centro de ayuda.
- Uno por pantalla, abajo a la derecha, a `floating-action-button.edge-offset` del borde de la pantalla y, si la pantalla tiene BottomNav, encima de él.
- `config.extended` cuando el icono solo no basta para entender la acción, como «Agregar dirección».
- `state.collapsed` para plegar el extendido a su icono mientras la persona baja por la lista, y desplegarlo al subir; el nombre no cambia.
- El contenido que se desplaza deja abajo un margen del alto del botón más dos veces `floating-action-button.edge-offset`, para que el botón no tape el último elemento ni lo que tiene el foco.

### Cuándo no usarlo

- En web ni en iOS: en web la acción principal va en el contenido y en iOS, en la barra superior o en la barra de herramientas.
- Dos en la misma pantalla, ni junto a una StickyActionBar: los dos son la acción principal fija de la pantalla.
- Para confirmar un formulario o un paso (pagar, solicitar un préstamo, guardar): eso es un Button `primary` al final del contenido o una StickyActionBar.
- Para una acción sobre una imagen o dentro de una tarjeta: eso es un IconButton `elevated`, dentro de su contenido.
- Para una acción de menos peso que la principal de la pantalla, ni para borrar o cerrar: esas van en el contenido o en el TopBar.
- El botón de ayuda en una pantalla con HelpCard: la ayuda ya se ve sin pedirla. Y el botón de ayuda no abre una hoja con la HelpCard: abre el chat o el centro de ayuda.
- Deshabilitado: si la acción no está disponible en esa pantalla, el botón no se pinta.
- Encima de un Toast: el Toast sale por encima del botón.

## Anatomía

```ejemplo
extended: Agregar dirección
```

1. **Contenedor** (`container`): el botón que se pulsa, de `floating-action-button.height` de alto, con las esquinas `floating-action-button.radius`, el relleno `floating-action-button.bg` y la sombra `floating-action-button.shadow`. Solo icono, es un cuadrado; extendido, mide lo que su contenido, con `floating-action-button.padding-start` delante del icono y `floating-action-button.padding-end` detrás de la etiqueta.
2. **Icono** (`icon`): `data.icon`, de `floating-action-button.icon-size`, en `floating-action-button.icon`. Centrado en el botón de solo icono; en el extendido, delante de la etiqueta.
3. **Etiqueta** (`label`): `data.label`, solo con `config.extended` y sin plegar, a `floating-action-button.gap` del icono, en `floating-action-button.text`, con la letra de las etiquetas de botón (`floating-action-button.font-size`, `floating-action-button.font-weight`). Una línea, sin cortar.

**Otros tokens del componente.** Medidas: `floating-action-button.edge-offset`, `floating-action-button.focus-ring-width`, `floating-action-button.focus-ring-offset`. Letra: `floating-action-button.font-family`, `floating-action-button.line-height`. Color: `floating-action-button.border`, `floating-action-button.focus-ring`. Movimiento: `floating-action-button.transition-duration`, `floating-action-button.transition-easing`. Qué pinta cada uno lo dice su descripción en `floating-action-button.tokens.json`.

### Posición y desplazamiento

- **Abajo a la derecha**, a `floating-action-button.edge-offset` del borde derecho y del de abajo. Con BottomNav, a esa misma distancia por encima de él; nunca encima de la barra ni tapándola.
- **Por encima del contenido que se desplaza**, y quieto mientras se desplaza. El contenido deja abajo un margen del alto del botón más dos veces `floating-action-button.edge-offset`: así el último elemento de la lista se puede leer y pulsar entero, y nada que reciba el foco queda debajo del botón (WCAG 2.4.11).
- **El extendido se pliega** a su icono (`state.collapsed`) cuando la persona baja por la lista y se despliega al subir o al volver arriba, con `floating-action-button.transition-duration`. Con la animación reducida del sistema, cambia sin animar. Plegado conserva su nombre.
- **Con el teclado abierto**, el botón se queda detrás del teclado, como la StickyActionBar: no sube con él.

### Convivencia con otros componentes

- **Uno por pantalla**, y nunca junto a una StickyActionBar: los dos son la acción principal fija, y dos fijas no dicen cuál es la principal.
- **Encima del BottomNav**, a `floating-action-button.edge-offset`.
- **El Toast sale encima del botón**, a `toast.edge-offset` de él (lo dice el documento de Android del Toast), y no lo tapa.
- **Con una HelpCard en la pantalla**, no hay botón de ayuda: la HelpCard ya se ve sin pedirla (`help-card.pattern.json`). El botón de ayuda abre el chat o el centro de ayuda, nunca una hoja con la HelpCard dentro.
- **Con un BottomSheet o un Modal abiertos**, el botón queda debajo de su velo, como el resto de la pantalla.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | El botón que se pulsa: un cuadrado de esquinas redondeadas con el relleno de marca y la sombra de lo que flota, que se ensancha en el extendido para llevar la etiqueta. Mide al menos el área táctil de la plataforma. |
| `icon` | icon | Siempre | No | El icono de la acción, centrado en el botón de solo icono y delante de la etiqueta en el extendido. |
| `label` | text | Con `config.extended` | No | La etiqueta del extendido, a la derecha del icono: es data.label. Se oculta con state.collapsed. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, addresses-add).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `icon` | icon | — | — | Sí | `icon` | — | Icono de la acción: el nombre de un icono de la librería del DSDD (add, chat o help). |
| `label` | string | — | — | Sí | `label` | — | Lo que hace el botón, en palabras («Agregar dirección», «Chatear con un asesor»). Es siempre su nombre accesible; solo se pinta con config.extended, y sin plegar. Como mucho, 4 palabras. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `extended` | boolean | — | `false` | No | `container` | — | Enseña data.label junto al icono, en un botón más ancho. Para una acción que el icono solo no deja clara. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `collapsed` | boolean | — | `false` | No | `container` | — | Pliega el extendido a su icono mientras la persona baja por la lista; quien usa el componente lo vuelve a desplegar al subir. El nombre accesible no cambia. Solo con config.extended. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `button` · teclado: `activate`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `hint` | string | — | — | No | — | — | Pista adicional sobre lo que pasa al pulsarlo, si data.label no basta («Abre el chat en otra pantalla»). |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onPress` | event · lleva `none` | — | — | No | — | — | Se emite al pulsar el botón: abre la pantalla o la hoja de la acción. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `config.extended` = `false` | que no esté `state.collapsed` | error | Solo se pliega el extendido: un botón de solo icono ya es su forma plegada. |

## Variantes y jerarquías

No tiene variantes de color ni de jerarquía: siempre es la acción principal de la pantalla, con el relleno de marca. Tiene dos formas, que elige `config.extended`:

```ejemplo
standard: Agregar
extended: Agregar dirección
```

| Forma | Qué lleva | Cuándo |
|---|---|---|
| Solo icono (`config.extended` en `false`) | El icono, centrado en un cuadrado de `floating-action-button.height` de lado | Cuando el icono basta: el más de crear en una lista que ya dice qué se crea, el globo del chat |
| Extendido (`config.extended` en `true`) | El icono y la etiqueta, en un botón del mismo alto y más ancho | Cuando hace falta la palabra: «Agregar dirección», «Chatear con un asesor». Se pliega a su icono con `state.collapsed` |

## Estados

```ejemplo
standard: Agregar
standard hover: Agregar
standard press: Agregar
standard focus: Agregar
```

| Estado | Qué pasa |
|---|---|
| Default | En reposo: `floating-action-button.bg.default`, con el icono y la etiqueta encima. |
| Hover | Con ratón o trackpad (tablets, Chromebook): `floating-action-button.bg.hover`. |
| Pulsado | Mientras se pulsa: `floating-action-button.bg.active`. El color de pulsado sustituye a la onda de Material. |
| Foco | Con teclado físico o D-pad: el anillo `floating-action-button.focus-ring`, de `floating-action-button.focus-ring-width` y separado `floating-action-button.focus-ring-offset`, por fuera del botón. |
| Plegado | Solo el extendido, con `state.collapsed`: se ve como el de solo icono y conserva su nombre. Responde igual al cursor, al pulsar y al foco. |

No hay deshabilitado ni cargando: si la acción no se puede hacer en esa pantalla, el botón no se pinta, y la acción abre otra pantalla o una hoja, que es la que espera lo que tarde.

### En Android

| Estado | Cómo se ve |
|---|---|
| Por defecto | Relleno `floating-action-button.bg.default`, con su sombra |
| Pulsado | `floating-action-button.bg.active`. El color de pulsado del DS sustituye a la onda de Material |
| Foco | Con teclado físico o D-pad: anillo `floating-action-button.focus-ring` por fuera del botón |
| Hover | Con ratón o trackpad (tablets, Chromebook): `floating-action-button.bg.hover` |
| Plegado | El extendido con `collapsed`: solo el icono, con la animación de Material de `floating-action-button.transition-duration`; sin animar si el sistema reduce las animaciones |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `floating-action-button.bg.default` | color | `action.secondary.border.default` | #1C42E8 | #758BEC | — |
| `floating-action-button.bg.hover` | color | `action.secondary.border.hover` | #1430A9 | #A1AFEF | — |
| `floating-action-button.bg.active` | color | `action.secondary.border.active` | #102375 | #CAD2F3 | — |
| `floating-action-button.icon.default` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `floating-action-button.icon.hover` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `floating-action-button.icon.active` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `floating-action-button.text.default` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `floating-action-button.text.hover` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `floating-action-button.text.active` | color | `text.body.inverse` | #E3E3E3 | #081754 | — |
| `floating-action-button.border.default` | color | `action.tertiary.border.default` | #000000 · 0 % | #000000 · 0 % | — |
| `floating-action-button.border.hover` | color | `action.tertiary.border.hover` | #000000 · 0 % | #000000 · 0 % | — |
| `floating-action-button.border.active` | color | `action.tertiary.border.active` | #000000 · 0 % | #000000 · 0 % | — |
| `floating-action-button.shadow` | shadow | `elevation.high` | 0px 8px 16px 0px #000000 · 30 % | 0px 8px 16px 0px #000000 · 30 % | Sombra de un elemento que flota sobre el contenido (Fundamentos › Elevación), la misma que el Toast. |
| `floating-action-button.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado, por fuera del botón. |
| `floating-action-button.height` | dimension | `spacing.56` | 56px | 56px | Alto del botón, y lado del botón de solo icono. |
| `floating-action-button.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Tamaño del icono. |
| `floating-action-button.radius` | dimension | `rounded.lg` | 16px | 16px | Radio de las esquinas: un cuadrado redondeado, como el FAB de Material 3. El extendido, con el mismo radio. |
| `floating-action-button.padding-start` | dimension | `spacing.16` | 16px | 16px | Del borde de inicio del extendido al icono. |
| `floating-action-button.gap` | dimension | `spacing.12` | 12px | 12px | Del icono a la etiqueta del extendido. |
| `floating-action-button.padding-end` | dimension | `spacing.20` | 20px | 20px | De la etiqueta del extendido al borde final. |
| `floating-action-button.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de la etiqueta del extendido. |
| `floating-action-button.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta del extendido: el de las etiquetas de los botones. |
| `floating-action-button.font-size` | dimension | `font-size.label.lg` | 14px | 14px | Tamaño de la etiqueta del extendido: el del Button lg. |
| `floating-action-button.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de la etiqueta. |
| `floating-action-button.edge-offset` | dimension | `spacing.16` | 16px | 16px | Separación entre el botón y el borde de la pantalla o la barra que tenga debajo (el BottomNav), la misma que el Toast. |
| `floating-action-button.focus-ring-width` | dimension | `focus.width` | 2px | 2px | Grosor del anillo de foco. |
| `floating-action-button.focus-ring-offset` | dimension | `focus.offset` | 2px | 2px | Separación entre el botón y su anillo de foco. |
| `floating-action-button.transition-duration` | duration | `motion.duration.base` | 200ms | 200ms | Lo que tardan el cambio de color al pulsar y el pliegue del extendido. |
| `floating-action-button.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | Curva de esos cambios. |

## Contenido

Guía de voz: contenido/escritura. Límites: `label`, como mucho 4 palabras.

## Accesibilidad

- **Rol y nombre:** es un botón, y su nombre es `data.label`, que es requerido. En el botón de solo icono no se pinta: cada plataforma lo pasa a su etiqueta accesible (WCAG 4.1.2). En el extendido es la etiqueta que se ve, así que lo que se lee es lo que se ve (WCAG 2.5.3).
- **Plegado conserva el nombre:** al plegarse desaparece la etiqueta, no el nombre accesible. TalkBack lo sigue anunciando como «Agregar dirección, botón».
- **Foco no tapado (WCAG 2.4.11):** el contenido termina encima del botón, con su margen inferior, así que nada que reciba el foco queda debajo de él, ni con el teclado físico ni con el lector de pantalla.
- **Área táctil:** su lado ya es mayor que la mínima de Android; su valor está en la implementación de Android.
- **Contraste**, medido con la fórmula de WCAG 2.2 desde los semánticos de la fuente, en reposo, con el cursor y pulsado:

| Pareja | Coppel Light | Coppel Dark |
|---|---|---|
| Relleno contra la superficie de debajo, la peor de las cuatro (WCAG 1.4.11, 3:1) | 4,24 · 6,26 · 8,35 | 4,31 · 6,40 · 9,07 |
| Icono (`icon.inverse`) sobre el relleno (3:1) | 7,01 · 10,37 · 13,82 | 5,28 · 7,85 · 11,12 |
| Etiqueta (`text.body.inverse`) sobre el relleno (4,5:1) | 5,47 · 8,08 · 10,77 | 5,28 · 7,85 · 11,12 |
| Anillo de foco contra la superficie, el peor (3:1) | 4,24 | 4,31 |

- **Sobre una foto**, lo que separa el botón de la imagen es su relleno y su sombra; el contraste con la imagen no se puede medir de antemano.
- Comprobado con `validar.mjs` (la etiqueta y el icono sobre el relleno, y el anillo) y con una sonda aparte para el relleno contra las superficies, con dos controles de cifras ya publicadas. No se ha probado con TalkBack: esta guía no certifica el componente.

### En Android

- **Nivel WCAG:** AA · **Lector de pantalla:** TalkBack

**Interacción**

- Con TalkBack: deslizar para llegar al botón y doble toque para activarlo.
- Con teclado físico: Tab hasta el botón y Enter o Espacio para activarlo.
- Accesible con Switch Access y con el mando de dirección (D-pad).
- Orden de lectura: después del contenido de la pantalla, que es lo que se lee primero, por confirmar con `Modifier.semantics { traversalIndex }` si el `Scaffold` lo recorre antes.

**Lector de pantalla**

- TalkBack anuncia `data.label` y «botón». En el de solo icono, sin `contentDescription` el botón se anuncia vacío: es obligatorio.
- Plegado, el extendido conserva su nombre: en Compose, `Modifier.semantics { contentDescription = label }` en el botón; en XML, `android:contentDescription` con el mismo texto que `android:text`.

**Propiedades de accesibilidad**

- Descripción de contenido (obligatoria).
- Pista de la acción, si `accessibility.hint` la da.

## Reglas: siempre y nunca

### Siempre

- Para la acción principal de una pantalla de la app que la persona puede querer desde cualquier punto de la lista: abrir la ayuda o el chat con un asesor, o crear algo nuevo (una dirección, una tarjeta, una lista).
- data.label con lo que hace el botón, aunque no se vea: es su nombre accesible y, en el extendido, su etiqueta.
- Un icono de la librería del DSDD que diga la acción: add para crear, chat para el chat con un asesor y help para el centro de ayuda.
- Uno por pantalla, abajo a la derecha, a floating-action-button.edge-offset del borde de la pantalla y, si la pantalla tiene BottomNav, encima de él.
- config.extended cuando el icono solo no basta para entender la acción, como «Agregar dirección».
- state.collapsed para plegar el extendido a su icono mientras la persona baja por la lista, y desplegarlo al subir; el nombre no cambia.
- El contenido que se desplaza deja abajo un margen del alto del botón más dos veces floating-action-button.edge-offset, para que el botón no tape el último elemento ni lo que tiene el foco.

### Nunca

- En web ni en iOS: en web la acción principal va en el contenido y en iOS, en la barra superior o en la barra de herramientas.
- Dos en la misma pantalla, ni junto a una StickyActionBar: los dos son la acción principal fija de la pantalla.
- Para confirmar un formulario o un paso (pagar, solicitar un préstamo, guardar): eso es un Button primary al final del contenido o una StickyActionBar.
- Para una acción sobre una imagen o dentro de una tarjeta: eso es un IconButton elevated, dentro de su contenido.
- Para una acción de menos peso que la principal de la pantalla, ni para borrar o cerrar: esas van en el contenido o en el TopBar.
- El botón de ayuda en una pantalla con HelpCard: la ayuda ya se ve sin pedirla. Y el botón de ayuda no abre una hoja con la HelpCard: abre el chat o el centro de ayuda.
- Deshabilitado: si la acción no está disponible en esa pantalla, el botón no se pinta.
- Encima de un Toast: el Toast sale por encima del botón.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML | beta | 0.1.0 | 12/12/2026 | FloatingActionButton y ExtendedFloatingActionButton de Material Components para Android |
| Jetpack Compose | beta | 0.1.0 | 12/12/2026 | FloatingActionButton y ExtendedFloatingActionButton de Material 3 para Compose, con los colores, la forma y la sombra del DS |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Material Components) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.icon` | `app:srcCompat` (solo icono) o `app:icon` (extendido) | Parámetro `icon` de `DsFloatingActionButton` |
| `data.label` | `android:contentDescription` (solo icono) o `android:text` (extendido) | Parámetro `label`: `contentDescription` del `Icon` o `text` del extendido |
| `config.extended` | `ExtendedFloatingActionButton` en vez de `FloatingActionButton` | Parámetro `extended`: `ExtendedFloatingActionButton` en vez de `FloatingActionButton` |
| `state.collapsed` | `shrink()` y `extend()` | Parámetro `collapsed`, que va al `expanded = !collapsed` |
| `accessibility.hint` | `AccessibilityNodeInfoCompat.setHintText` | Etiqueta de la acción: `Modifier.semantics { onClick(label = …, action = null) }` |
| `events.onPress` | `setOnClickListener` | Parámetro `onPress`, que va al `onClick` |

#### Solo en esta plataforma

- Es el único componente del DSDD solo de Android: iOS y Web están en `not-applicable` (el motivo, en el contrato).
- Va en el `floatingActionButton` del `Scaffold` de Compose, o en un `CoordinatorLayout` en XML, abajo a la derecha (`FabPosition.End`), a `floating-action-button.edge-offset` del borde y, con BottomNav, encima de él.
- **El margen de abajo del contenido lo pone quien usa el componente.** El `PaddingValues` del `Scaffold` descuenta el BottomNav, pero no el botón: la lista lleva en su `contentPadding` el alto del botón más dos veces `floating-action-button.edge-offset`. En XML, `clipToPadding="false"` y ese mismo `paddingBottom` en el `RecyclerView`.
- **El pliegue del extendido** lo decide quien lo usa a partir del desplazamiento de la lista: `collapsed` es `true` mientras baja y `false` al subir o al llegar arriba. En XML, `ExtendedFloatingActionButton.shrink()` y `extend()`.
- El Toast, que en el código nativo es el Snackbar, sale encima del botón: el `Scaffold` y el `CoordinatorLayout` ya lo apartan.

#### Variantes

| Forma | XML | Jetpack Compose |
|---|---|---|
| Solo icono | `FloatingActionButton` con el estilo `Widget.DSDD.FloatingActionButton` | `FloatingActionButton` con la forma, los colores y la sombra del DS |
| Extendido | `ExtendedFloatingActionButton` con el estilo `Widget.DSDD.FloatingActionButton.Extended` | `ExtendedFloatingActionButton(text, icon, expanded = !collapsed, …)` con los mismos colores |

#### Área táctil y texto

- **Área táctil:** 56 × 56 dp, la del propio botón, que ya pasa del mínimo de Android; el extendido, del mismo alto y más ancho.
- La etiqueta del extendido escala con el tamaño de letra del sistema y el botón crece con ella; nunca se corta ni pasa a dos líneas: si no cabe, se pliega a su icono.
- El icono no escala con el tamaño de letra del sistema.

#### Reglas de la plataforma

- Los colores salen de recursos con el nombre del token (XML) o de un objeto de tokens del DS (Compose). Nunca un hexadecimal en el layout.
- Forma: `floating-action-button.radius`; alto: `floating-action-button.height`; icono: `floating-action-button.icon-size`; sombra: `floating-action-button.shadow`, con la elevación del DS en vez de la de Material.
- Un solo botón por pantalla; si la pantalla no tiene la acción, el botón no se añade: no se deshabilita.
- Con el teclado abierto, el botón no sube con él: en Compose, sin `imePadding` en el botón.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`floating-action-button.bg.active` → `@color/floating_action_button_bg_active`). Cada ficha enseña solo los de su tecnología.

#### XML · Uso

```xml
<androidx.coordinatorlayout.widget.CoordinatorLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- El paddingBottom lo pone el código: el alto del botón más dos veces su edge-offset (WCAG 2.4.11) -->
    <androidx.recyclerview.widget.RecyclerView
        android:id="@+id/direcciones"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:clipToPadding="false" />

    <com.google.android.material.floatingactionbutton.ExtendedFloatingActionButton
        android:id="@+id/agregar_direccion"
        style="@style/Widget.DSDD.FloatingActionButton.Extended"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_gravity="bottom|end"
        android:layout_margin="@dimen/floating_action_button_edge_offset"
        android:text="@string/agregar_direccion"
        android:contentDescription="@string/agregar_direccion"
        app:icon="@drawable/ic_add" />
</androidx.coordinatorlayout.widget.CoordinatorLayout>
```

#### XML · Estilo

```xml
<style name="Widget.DSDD.FloatingActionButton.Extended" parent="Widget.Material3.ExtendedFloatingActionButton.Icon.Primary">
    <item name="backgroundTint">@color/floating_action_button_bg</item>
    <item name="iconTint">@color/floating_action_button_icon</item>
    <item name="android:textColor">@color/floating_action_button_text</item>
    <item name="iconSize">@dimen/floating_action_button_icon_size</item>
    <item name="iconPadding">@dimen/floating_action_button_gap</item>
    <item name="android:minHeight">@dimen/floating_action_button_height</item>
    <item name="android:paddingStart">@dimen/floating_action_button_padding_start</item>
    <item name="android:paddingEnd">@dimen/floating_action_button_padding_end</item>
    <item name="shapeAppearanceOverlay">@style/ShapeAppearance.DSDD.FloatingActionButton</item>
    <item name="android:textAppearance">@style/TextAppearance.DSDD.FloatingActionButton</item>
    <item name="rippleColor">@android:color/transparent</item>
</style>
```

#### Jetpack Compose · Uso

```kotlin
val lista = rememberLazyListState()
val bajando by remember { derivedStateOf { lista.firstVisibleItemIndex > 0 } }   // quien lo usa decide cuándo se pliega

Scaffold(
    bottomBar = { DsBottomNav(/* … */) },
    floatingActionButton = {
        DsFloatingActionButton(
            label = "Agregar dirección",
            icon = DsIcons.Add,
            extended = true,
            collapsed = bajando,
            onPress = { abrirNuevaDireccion() },
        )
    },
) { relleno ->
    LazyColumn(
        state = lista,
        // El Scaffold no descuenta el botón: el margen de abajo lo pone la lista (WCAG 2.4.11)
        contentPadding = PaddingValues(bottom = relleno.calculateBottomPadding() + DsFab.margenContenido),
    ) { /* … */ }
}
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsFloatingActionButton(
    label: String,
    icon: ImageVector,
    modifier: Modifier = Modifier,
    extended: Boolean = false,
    collapsed: Boolean = false,
    onPress: () -> Unit,
) {
    val interaccion = remember { MutableInteractionSource() }
    val estado = DsFab.estado(interaccion)                                  // default, hover o active
    val forma = RoundedCornerShape(DsFab.radius)
    val sombra = Modifier.dsElevation(DsFab.shadow, forma)                   // la sombra del DS, no la de Material
    val anillo = Modifier.anilloDeFoco(interaccion, DsFab.focusRing, forma)
    CompositionLocalProvider(LocalRippleConfiguration provides null) {
        if (extended) ExtendedFloatingActionButton(
            text = { Text(label, style = DsFab.etiqueta, maxLines = 1) },
            icon = { Icon(icon, contentDescription = null, modifier = Modifier.size(DsFab.iconSize)) },
            expanded = !collapsed,
            onClick = onPress,
            shape = forma,
            containerColor = DsFab.bg(estado),
            contentColor = DsFab.text(estado),
            elevation = FloatingActionButtonDefaults.elevation(0.dp, 0.dp, 0.dp, 0.dp),
            interactionSource = interaccion,
            // Plegado conserva su nombre: la etiqueta desaparece, el contentDescription no
            modifier = modifier.then(sombra).then(anillo).heightIn(min = DsFab.height).semantics { contentDescription = label },
        ) else FloatingActionButton(
            onClick = onPress,
            shape = forma,
            containerColor = DsFab.bg(estado),
            contentColor = DsFab.icon(estado),
            elevation = FloatingActionButtonDefaults.elevation(0.dp, 0.dp, 0.dp, 0.dp),
            interactionSource = interaccion,
            modifier = modifier.then(sombra).then(anillo).size(DsFab.height),
        ) { Icon(icon, contentDescription = label, modifier = Modifier.size(DsFab.iconSize)) }
    }
}
```

## Traducción a Figma

Component set `FloatingActionButton`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `extended` | variante | `false` · `true` | `config.extended` |
| `collapsed` | variante | `false` · `true` | `state.collapsed` |
| `state` | variante | los estados de la plataforma | interactions |
| `icon` | cambio de instancia | un recurso de [DSDD] Icons, Spots & Assets | `data.icon` |

**Sin propiedad propia en Figma:**

- `data.label`: lo enseña `config.extended`

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `floating-action-button`: 28 variables, una por token de «Tokens autorizados» salvo el que es sombra o tipografía compuesta, que en Figma es un estilo de Foundations. Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 12/12/2026 · **Solo en Android** (decisión del responsable del DSDD, CDS-T97). Es el caso 2 de la norma, un componente exclusivo: iOS en `not-applicable`, porque las Human Interface Guidelines no tienen botón flotante y la acción principal va en la barra superior o en la de herramientas; Web en `not-applicable`, porque la acción principal va en el contenido (`fuente/patterns/form/form.guia.md:33`) y una acción fija en el navegador tapa lo que tiene el foco (`fuente/patterns/sticky-action-bar/sticky-action-bar.guia.md:20`). Se construye sin pantalla de producción que lo use: el responsable del DSDD reabrió la regla «no se construye mientras ninguna pantalla lo use» («Construirlo ya»). El inventario sale de Material 3 y de esta decisión.
- 12/12/2026 · **Para la ayuda o el chat y para crear algo nuevo** (decisión del responsable del DSDD, CDS-T97). Son acciones que la persona quiere en cualquier punto de la lista y que no confirman lo que ve. Lo que confirma es un Button `primary` al final o una StickyActionBar.
- 12/12/2026 · **Componente propio, no una variante del IconButton** (decisión de diseño, regla 2 de /dsdd). El IconButton es una acción dentro del contenido: `primary` es la acción principal de una sección cuando cabe en un icono (`fuente/componentes/icon-button/icon-button.guia.md:65`) y `elevated`, una acción secundaria sobre una foto o un carrusel (`fuente/componentes/icon-button/icon-button.guia.md:70`). El FloatingActionButton no pertenece a ningún contenido: flota sobre la pantalla, tiene reglas de posición y de convivencia que el IconButton no tiene, una forma extendida con texto, que un IconButton nunca lleva, y un estado plegado. Material 3 y Compose los separan igual (`FloatingActionButton` frente a `IconButton`). Tampoco es un Button `primary`: también es la acción principal de la pantalla (`fuente/componentes/button/button.guia.md:30`), pero va en el contenido, al final del formulario (`fuente/patterns/form/form.guia.md:33`), y confirma lo que la persona acaba de rellenar o leer; el FloatingActionButton lleva una acción que no confirma nada de lo que se ve.
- 12/12/2026 · **El relleno es `action.secondary.border.*`, no `action.primary.bg.*`.** El botón flota sobre cualquier superficie y lo que lo separa es su relleno: tiene que llegar a 3:1 contra ella (WCAG 1.4.11). `action.primary.bg` da 2,82, 1,94 y 1,31 contra `surface.raised` en Coppel Dark (reposo, cursor y pulsado), porque en Dark oscurece contra un fondo oscuro; `action.secondary.border` es el mismo azul de acción en Coppel Light y en Dark aclara: 4,31 o más en los dos temas y los tres estados. Es la solución del destino elegido del BottomNavItem (`fuente/componentes/bottom-nav/bottom-nav.guia.md:132`) y de la página actual de la Pagination, sin un semántico nuevo. La sombra sola no basta: en Coppel Dark casi no separa una superficie del fondo.
- 12/12/2026 · **No compone el BottomNavItem.** `dsdd-composicion-fuente.mjs` señala que el relleno y el icono del botón coinciden con los del indicador del destino elegido (`bottom-nav-item.selected.indicator`), porque salen de la decisión anterior. Es el mismo rol, un relleno de marca que tiene que verse solo sobre la superficie con su icono encima, no la misma pieza: el botón no es un destino de navegación, no tiene estado elegido y lleva sombra, forma y etiqueta propias.
- 12/12/2026 · **Icono `icon.inverse` y etiqueta `text.body.inverse` sobre el relleno**, como el BottomNavItem: blanco y casi blanco en Coppel Light, azul marino en Dark. Las cifras, en Accesibilidad.
- 12/12/2026 · **Una sola talla, de 56 dp de alto** (`floating-action-button.height`, `spacing.56`). Es la del FAB de Material 3; su FAB pequeño (40) está retirado en Material 3 Expressive y el mediano (80) y el grande (96) son para pantallas grandes, que la app de Coppel no tiene. Ningún semántico `size.*` mide 56: se usa `spacing.56`, como el indicador del BottomNavItem (`bottom-nav-item.indicator-width`). Como el lado pasa del área mínima de Android, el área táctil es el propio botón.
- 12/12/2026 · **Un cuadrado de esquinas redondeadas** (`rounded.lg`), como el FAB de Material 3, y no un círculo. El círculo es el IconButton y la píldora, el Button: la forma propia dice que el botón no es parte del contenido.
- 12/12/2026 · **La sombra `elevation.high`**, la de los elementos que flotan sobre el contenido (`fuente/paginas/fundamentos/elevacion.md:46`), la misma que el Toast. Sin borde: lo separan el relleno y la sombra.
- 12/12/2026 · **El extendido es `config.extended`, y su etiqueta es `data.label`.** El nombre accesible y la etiqueta son el mismo texto, así que no hay un segundo campo que pueda decir otra cosa. Los rellenos (`padding-start`, `gap` y `padding-end`: 16, 12 y 20) son los del FAB extendido de Material 3, y la letra, la de la etiqueta del Button `lg`.
- 12/12/2026 · **Se pliega con `state.collapsed`**, como el FAB extendido de Material 3 al desplazarse, y lo declara quien lo usa, igual que el `expanded` del `ExtendedFloatingActionButton` de Compose: el componente no mira el desplazamiento. Plegado conserva su nombre accesible. Una restricción impide plegar el botón de solo icono.
- 12/12/2026 · **Sin deshabilitado ni cargando.** Material 3 no deshabilita el FAB: si la acción no está disponible, no se pinta. Un botón principal deshabilitado no dice qué falta (es la regla del pattern Form, `fuente/patterns/form/form.guia.md:50`). La acción abre otra pantalla o una hoja, y es ahí donde se espera.
- 12/12/2026 · **Abajo a la derecha y a `floating-action-button.edge-offset`** (16, el margen del FAB en Material 3 y el `toast.edge-offset` del Toast), encima del BottomNav. El Toast sale encima de él: lo dice ya `fuente/componentes/toast/toast.android.md:42`, y esta guía no lo cambia.
- 12/12/2026 · **El contenido deja abajo el margen del botón** (WCAG 2.4.11, foco no tapado). En Compose, el `PaddingValues` del `Scaffold` no descuenta el FAB: el margen lo pone quien usa el componente en la lista.
- 12/12/2026 · **Sin botón de ayuda donde hay HelpCard**, y el botón de ayuda no abre una hoja con ella: la HelpCard va en la pantalla y se ve sin pedirla (`fuente/patterns/help-card/help-card.pattern.json:86` y `:92`).
- 12/12/2026 · **Los iconos, de la librería**: `add`, `chat` y `help`, comprobados en `[DSDD] Icons, Spots & Assets`. La etiqueta admite como mucho 4 palabras, como la del IconButton.
- 12/12/2026 · **No es el «FloatingActionButton» de producción.** Android Retail llama así a una barra fija con una casilla y un botón (página `1299:10670`): es la StickyActionBar (CDS-T89), y su guía se corrige en esta misma propuesta para nombrar este componente.

## Preguntas abiertas

- ¿En qué pantallas de la app va el botón de ayuda, y abre el chat con un asesor o el centro de ayuda? Hoy ninguna pantalla de producción lo usa, y la propuesta no fija pantallas.
- ¿Qué se crea con él en cada pantalla (direcciones, tarjetas, listas) y con qué texto? Los ejemplos de la guía son inventados.
- ¿El chat con un asesor tiene horario? Fuera de él, ¿se oculta el botón o abre un aviso con el horario?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 12/12/2026 | Beta | Primera versión, desde el FAB y el FAB extendido de Material 3 (CDS-T97) |

## Contrato completo · JSON

Contenido íntegro de `componentes/floating-action-button/floating-action-button.contrato.json`, con SHA-1 `7c72b0808545b31e0cd7c2f2fda23c45486161bc`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.1.0",
  "id": "floating-action-button",
  "name": "FloatingActionButton",
  "version": "0.1.0",
  "category": "actions",
  "description": "Lleva la acción principal de una pantalla de la app en un botón que flota abajo, por encima del contenido que se desplaza, para que siga a mano en cualquier punto de la lista: abrir la ayuda o el chat, o crear algo nuevo.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "not-applicable",
    "android": "beta",
    "ios": "not-applicable"
  },
  "notApplicable": {
    "web": "En web la acción principal va en el contenido: al final del formulario o de la columna, a su ancho en una pantalla ancha (pattern Form), y un botón fijo en el navegador tapa lo que tiene el foco al recorrer la página con el teclado (WCAG 2.4.11).",
    "ios": "Las Human Interface Guidelines no tienen botón flotante: en iOS la acción principal de una pantalla va en la barra superior o en la barra de herramientas."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "El botón que se pulsa: un cuadrado de esquinas redondeadas con el relleno de marca y la sombra de lo que flota, que se ensancha en el extendido para llevar la etiqueta. Mide al menos el área táctil de la plataforma."
    },
    {
      "name": "icon",
      "kind": "icon",
      "required": true,
      "description": "El icono de la acción, centrado en el botón de solo icono y delante de la etiqueta en el extendido."
    },
    {
      "name": "label",
      "kind": "text",
      "presentWhen": "config.extended",
      "description": "La etiqueta del extendido, a la derecha del icono: es data.label. Se oculta con state.collapsed."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, addresses-add)."
  },
  "data": [
    {
      "name": "icon",
      "type": "icon",
      "required": true,
      "part": "icon",
      "description": "Icono de la acción: el nombre de un icono de la librería del DSDD (add, chat o help)."
    },
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "Lo que hace el botón, en palabras («Agregar dirección», «Chatear con un asesor»). Es siempre su nombre accesible; solo se pinta con config.extended, y sin plegar.",
      "maxWords": 4
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "extended",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Enseña data.label junto al icono, en un botón más ancho. Para una acción que el icono solo no deja clara."
    }
  ],
  "state": [
    {
      "name": "collapsed",
      "type": "boolean",
      "default": false,
      "part": "container",
      "description": "Pliega el extendido a su icono mientras la persona baja por la lista; quien usa el componente lo vuelve a desplegar al subir. El nombre accesible no cambia. Solo con config.extended."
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
    "role": "button",
    "keyboard": [
      "activate"
    ],
    "properties": [
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional sobre lo que pasa al pulsarlo, si data.label no basta («Abre el chat en otra pantalla»)."
      }
    ]
  },
  "events": [
    {
      "name": "onPress",
      "type": "event",
      "payload": "none",
      "description": "Se emite al pulsar el botón: abre la pantalla o la hoja de la acción."
    }
  ],
  "constraints": [
    {
      "when": {
        "config.extended": false
      },
      "require": {
        "absent": "state.collapsed"
      },
      "severity": "error",
      "message": "Solo se pliega el extendido: un botón de solo icono ya es su forma plegada."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para la acción principal de una pantalla de la app que la persona puede querer desde cualquier punto de la lista: abrir la ayuda o el chat con un asesor, o crear algo nuevo (una dirección, una tarjeta, una lista).",
      "data.label con lo que hace el botón, aunque no se vea: es su nombre accesible y, en el extendido, su etiqueta.",
      "Un icono de la librería del DSDD que diga la acción: add para crear, chat para el chat con un asesor y help para el centro de ayuda.",
      "Uno por pantalla, abajo a la derecha, a floating-action-button.edge-offset del borde de la pantalla y, si la pantalla tiene BottomNav, encima de él.",
      "config.extended cuando el icono solo no basta para entender la acción, como «Agregar dirección».",
      "state.collapsed para plegar el extendido a su icono mientras la persona baja por la lista, y desplegarlo al subir; el nombre no cambia.",
      "El contenido que se desplaza deja abajo un margen del alto del botón más dos veces floating-action-button.edge-offset, para que el botón no tape el último elemento ni lo que tiene el foco."
    ],
    "never": [
      "En web ni en iOS: en web la acción principal va en el contenido y en iOS, en la barra superior o en la barra de herramientas.",
      "Dos en la misma pantalla, ni junto a una StickyActionBar: los dos son la acción principal fija de la pantalla.",
      "Para confirmar un formulario o un paso (pagar, solicitar un préstamo, guardar): eso es un Button primary al final del contenido o una StickyActionBar.",
      "Para una acción sobre una imagen o dentro de una tarjeta: eso es un IconButton elevated, dentro de su contenido.",
      "Para una acción de menos peso que la principal de la pantalla, ni para borrar o cerrar: esas van en el contenido o en el TopBar.",
      "El botón de ayuda en una pantalla con HelpCard: la ayuda ya se ve sin pedirla. Y el botón de ayuda no abre una hoja con la HelpCard: abre el chat o el centro de ayuda.",
      "Deshabilitado: si la acción no está disponible en esa pantalla, el botón no se pinta.",
      "Encima de un Toast: el Toast sale por encima del botón."
    ]
  },
  "openQuestions": [
    "¿En qué pantallas de la app va el botón de ayuda, y abre el chat con un asesor o el centro de ayuda? Hoy ninguna pantalla de producción lo usa, y la propuesta no fija pantallas.",
    "¿Qué se crea con él en cada pantalla (direcciones, tarjetas, listas) y con qué texto? Los ejemplos de la guía son inventados.",
    "¿El chat con un asesor tiene horario? Fuera de él, ¿se oculta el botón o abre un aviso con el horario?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/floating-action-button/floating-action-button.contrato.json` | `7c72b0808545b31e0cd7c2f2fda23c45486161bc` |
| `componentes/floating-action-button/floating-action-button.guia.md` | `65aa79ac302b5331eefefbef5d053308ad751439` |
| `componentes/floating-action-button/floating-action-button.android.md` | `615714a31d055c27355db700e20cba8a9e764826` |
| `tokens/componentes/floating-action-button.tokens.json` | `1450ecec3950fe9fb136400fc1725f022f1891a7` |
