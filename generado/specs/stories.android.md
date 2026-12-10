# Stories · Android

**Versión del contrato:** 0.2.0 · **Categoría:** containers · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** XML (Views), Jetpack Compose

## Propósito y alcance

Enseña en una fila las historias que Coppel publica en Storyly (promociones, novedades de producto, servicios) y las abre a pantalla completa al pulsar un grupo. Es el widget de Storyly: se configura en su panel, no se dibuja con los tokens del DSDD.

> **Borrador (09/12/2026, CDS-T118).** Propuesta de /dsdd, pendiente de revisar con Diseño y con el equipo de desarrollo. Sustituye a la
> versión del 08/12/2026, que rediseñó el componente con los tokens del DSDD: Stories es el widget de Storyly, y se documenta tal como Coppel
> lo tiene configurado, como el `StorySet` del archivo Android Beta Componentes Base (`262:18894`). Los nombres nativos que siguen
> «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

Enseña en una fila las historias que Coppel publica en **Storyly**, un servicio externo de historias, y las abre a pantalla completa al pulsar un grupo. Es un formato breve y temporal para lo que dura poco: la promoción de la semana, la novedad de un producto o un servicio Coppel. Sirve para que se vuelva a la app a ver qué hay de nuevo, no para explicar nada con calma.

**No es un componente que dibuje el DSDD: lo pinta Storyly** (`vendorRendered`, norma 1.6.0). La barra, los grupos y el visor salen del SDK de Storyly en cada plataforma, y su aspecto se configura en el panel de Storyly, no con los tokens del DSDD. Lo que documenta el DSDD es cómo lo tiene configurado Coppel (la sección «Configuración del proveedor» de cada plataforma), cuándo se usa y qué avisa a la app.

Cada grupo es un **StoryItem**, parte de Stories (`partOf`): su portada con el anillo, la estrella, el contador y el título. El **visor** a pantalla completa también es de Storyly, y no tiene contrato en el DSDD.

Dónde acaba y empieza su vecino: el **Carousel** enseña piezas del mismo tipo en el sitio de una y se recorre a mano o solo, dentro de la pantalla; Stories abre su contenido a pantalla completa y Storyly recuerda lo que ya se vio. Una **lista** o una **Card** son para lo que hay que leer o comparar.

Esta spec se genera desde `componentes/stories/stories.contrato.json`, `componentes/stories/stories.guia.md`, `componentes/stories/stories.android.md`, `componentes/story-item/story-item.contrato.json`, `componentes/story-item/story-item.guia.md`, `componentes/story-item/story-item.android.md`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

En la portada de las apps y de la web, debajo de la barra superior, con los grupos que publica el equipo de contenido en Storyly:

- **Promociones breves y actualizaciones** (Hot Sale, Buen Fin, ofertas de temporada): «Ofertas», «Exclusivos en línea». Caducan con la campaña.
- **Destacar productos o servicios**: «Tendencias», «Hogar de ensueño», «Lo nuevo», una marca como «LG».
- **Contenido narrativo en formato corto**, una experiencia visual inmersiva a pantalla completa.

En las apps, Storyly enseña los grupos como círculos (vista Mobile); en la web, como portadas cuadradas grandes de esquinas redondeadas, con el título debajo (vista Desktop). Es el mismo widget con otra vista del panel: el mismo componente en las tres plataformas.

### Lo que no se puede cambiar

Las preguntas frecuentes de la documentación del original, que siguen valiendo:

- **¿Se puede modificar el componente?** No: el uso, el contenido y la configuración están limitados a un proveedor externo, y los gestiona
  la Gerencia Comercial Ecommerce App con Storyly.
- **¿Se puede cambiar la duración de las historias?** No: depende de la configuración del proveedor.
- **¿Se puede ver la actividad de otras personas?** No: la visualización está relacionada únicamente con el contenido de la plataforma.
- **¿El contenido puede tener fechas?** Sí, pero dependen de los contenidos que el proveedor asigna. El contador (`config.showCountdown`
  del StoryItem) enseña el tiempo que le queda a un grupo con fecha de fin.

### Cuándo usarlo

- Con el contenido que el equipo de contenido publica en el panel de Storyly: promociones breves, novedades de producto y de categoría, y servicios Coppel.
- Una barra por pantalla, arriba, debajo de la barra superior.
- Con la configuración del widget que dice el documento de cada plataforma (Configuración del proveedor).
- La app atiende onActionClick y lleva a su pantalla; el visor lo pinta Storyly.

### Cuándo no usarlo

- Para rediseñar el widget con los tokens del DSDD: sus colores, medidas y tipografía se fijan en el panel de Storyly.
- Para contenido que hay que leer o comparar entero: lo que pasa solo no se puede releer con calma. Eso es una lista, una Card o un Carousel.
- Para un aviso que no puede perderse: eso es un Alert o un Toast.
- Para ver la actividad de otras personas: solo enseña el contenido de Coppel en Storyly.

## Anatomía

```ejemplo
mobile pin countdown title: Historias
```

1. **Barra** (`container`): la fila de Storyly (Bar view), que ocupa el ancho de la pantalla y se desplaza en horizontal, sin flechas. Su
   relleno y la separación entre grupos son los de Layout settings en el panel de Storyly.
2. **Grupos** (`items`): los StoryItem, en el orden que fija Storyly: los que quedan por ver primero. Cada uno es la portada con su anillo,
   la estrella si el grupo está fijado, el contador si tiene fecha de fin y el título.

Nada de la barra lleva tokens del DSDD: los valores de Coppel están en la tabla «Configuración del proveedor» del documento de cada plataforma. En Figma, el máster se dibuja con esos valores, sin variables.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | La barra de Storyly (Bar view): una fila que ocupa el ancho de la pantalla y se desplaza en horizontal, con el relleno y la separación que fija el panel de Storyly (Layout settings). |
| `items` | slot | Siempre | No | Los grupos de historias, cada uno un StoryItem. Los publica el equipo de contenido en el panel de Storyly, en el orden que fija Storyly: no los pone el código. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia del widget para los tests (por ejemplo, home-stories).

### data · lo que muestra o lleva

Sin propiedades en esta parte.

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

Sin propiedades en esta parte.

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `list` · teclado: `navigate` · `activate`.

Sin propiedades en esta parte.

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onStoryGroupOpen` | event · lleva `string` | — | — | No | — | — | Avisa de que se ha abierto un grupo, con su identificador en Storyly. Lo emite el SDK de Storyly: es para la analítica de la app, no para abrir nada, porque el visor lo abre Storyly. |
| `onActionClick` | event · lleva `string` | — | — | No | — | — | Avisa de que se ha pulsado la acción de una historia, con su dirección (un enlace profundo de la app o una página). Lo emite el SDK de Storyly, y la app lleva a la pantalla que corresponde. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Partes con contrato propio

### StoryItem · `story-item`

Abre un grupo de historias de Storyly desde la barra de Stories: su portada con el anillo en degradado, la estrella, el contador y el título. Nunca se usa suelto, y lo pinta Storyly con la configuración de su panel.

> **Borrador (09/12/2026, CDS-T118).** Propuesta de /dsdd sobre el `_Story` del archivo Android Beta Componentes Base (`262:18884`), tal como
> es: el grupo de Storyly configurado por Coppel. Sustituye a la versión del 08/12/2026, rediseñada con los tokens del DSDD. Los nombres
> nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El StoryItem es un grupo de historias de la barra de Stories: la portada con el anillo en degradado, la estrella si el grupo está fijado, el contador si tiene fecha de fin y el título. **Nunca se usa suelto**, y **lo pinta Storyly** (`vendorRendered`, norma 1.6.0): sus valores son los del panel de Storyly, en la tabla «Configuración del proveedor» del documento de cada plataforma, sin tokens del DSDD.

En Figma, su máster se llama `.StoryItem` y no aparece en el panel de recursos: se edita desde la instancia de Stories. Se dibuja con los valores de la tabla, sin variables.

Es **parte de Stories** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de Stories.

#### Anatomía

1. **Grupo** (`container`): la columna con la portada y el título, centrados, separados por el `Cover to title spacing` de Storyly. Se pulsa
   entero.
2. **Portada** (`cover`): el marco de la portada, con el anillo y la imagen dentro, y la estrella y el contador encima.
3. **Anillo** (`ring`): el borde de la portada (`Border`), separado de la imagen por `Border to cover spacing`. Sin ver, en el degradado de
   Coppel (`Border unseen color`); visto, en el gris de Storyly (`Border seen color`).
4. **Imagen** (`image`): `data.image`, recortada con la forma de la portada. Decorativa.
5. **Estrella** (`pin`): con `config.showPin`. Es el `Pin icon` de Storyly, un círculo magenta con una estrella blanca, abajo a la derecha
   de la portada. No es el Badge del DSDD.
6. **Contador** (`countdown`): con `config.showCountdown`. Es el `Cover badge` de Storyly, un rectángulo de esquinas redondeadas con el tiempo que queda («12:01:24»),
   abajo en el centro de la portada. No es el Countdown ni el Badge del DSDD.
7. **Título** (`title`): `data.title`, con `config.showTitle`. Centrado debajo de la portada, en dos líneas como mucho.

Los valores de cada parte (medidas, colores, tipografía) están en «Configuración del proveedor» del documento de cada plataforma.

#### Variantes y jerarquías

El StoryItem no tiene variantes ni tamaños. En las apps, la portada es un círculo (vista Mobile de Storyly); en la web, un cuadrado de esquinas redondeadas más grande, con el título debajo (vista Desktop). Lo que cambia lo dice el documento de cada plataforma.

#### API

##### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | El grupo entero: la columna con la portada y el título debajo, centrados. Al pulsarlo, Storyly abre el visor con las historias del grupo. |
| `cover` | container | Siempre | No | La portada del grupo (Cover en Storyly): el anillo con la imagen dentro. La estrella y el contador van encima de ella, en sus esquinas. |
| `ring` | indicator | Siempre | No | El borde de la portada (Border en Storyly), separado de la imagen por un hueco. Sin ver, en el degradado de Coppel; visto, en el gris de Storyly. |
| `image` | indicator | Siempre | No | La imagen de portada del grupo (data.image), recortada con la forma de la portada. Es decorativa: el grupo se llama por su título. |
| `pin` | icon | Con `config.showPin` | No | La estrella de Storyly (Pin icon): un círculo magenta con una estrella blanca, abajo a la derecha de la portada. No es el Badge del DSDD: la pinta Storyly. |
| `countdown` | text | Con `config.showCountdown` | No | El contador de Storyly (Cover badge): el tiempo que le queda al grupo, en un rectángulo de esquinas redondeadas abajo, en el centro de la portada («12:01:24»). No es el Countdown ni el Badge del DSDD: lo pinta Storyly. |
| `title` | text | Con `config.showTitle` | No | El título del grupo (Title en Storyly), centrado debajo de la portada y en dos líneas como mucho. |

##### componentId · lo da quien lo usa

Obligatorio. Identificador del grupo para los tests (por ejemplo, home-stories-ofertas), si el SDK de Storyly permite ponerlo: por confirmar en cada plataforma.

##### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `image` | string | — | — | Sí | `image` | — | La imagen de portada del grupo. La sube el equipo de contenido al panel de Storyly, no la pone el código. |
| `title` | string | — | — | Sí | `title` | — | El título del grupo, sin punto final («Ofertas», «Exclusivos en línea»). Lo escribe el equipo de contenido en el panel de Storyly. Como mucho, 3 palabras. |

##### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

##### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `showPin` | boolean | — | `true` | No | `pin` | — | Si se ve la estrella sobre la portada. En Storyly, la lleva el grupo fijado (Pin) en el panel; el original de Coppel la enseña en todos los grupos. |
| `showCountdown` | boolean | — | `false` | No | `countdown` | — | Si se ve el contador del tiempo que le queda al grupo. En Storyly sale cuando el grupo tiene fecha de fin y el contador activado en el panel; el original de Coppel no lo lleva. |
| `showTitle` | boolean | — | `true` | No | `title` | — | Si se ve el título debajo de la portada (Title en Storyly, encendido o apagado para todo el widget). |

##### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `viewed` | boolean | — | `false` | No | `ring` | — | Si ya se han visto todas las historias del grupo. Lo calcula y lo guarda el SDK de Storyly, no la app (norma 1.6.0): visto, el anillo pasa al gris de Storyly y el grupo se va detrás de los que quedan por ver. |

##### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `press` · `keyboard-focus` |

##### accessibility · lo que se anuncia

Rol `button` · teclado: `activate`.

Sin propiedades en esta parte.

##### events · qué avisa

Sin propiedades en esta parte.

##### validation · cómo se valida

No aplica: solo se validan los campos.

##### constraints · reglas que comprueba una máquina

Ninguna.

#### Estados

| Estado | Qué pasa |
|---|---|
| Sin ver | `state.viewed` en `false`: el anillo en el degradado de Coppel. Storyly lo pone delante de los vistos. |
| Visto | `state.viewed` en `true`: el anillo en el gris de Storyly. Lo calcula y lo guarda Storyly. |
| Pulsado | Storyly abre su visor con las historias del grupo. Si el widget enseña algún cambio al pulsar o con el cursor en la web, es de Storyly: por confirmar. |
| Foco de teclado | El grupo es un botón: recibe el foco con el teclado y se abre con `activate`. El indicador de foco lo pinta Storyly (o el sistema): por confirmar en cada SDK. |

#### Accesibilidad

- Lo que se espera: un botón por grupo, con el título como nombre, que se abre con `activate`. La imagen, la estrella y el contador no
  deberían leerse aparte. Qué anuncia de verdad cada SDK de Storyly está por comprobar en dispositivo (`openQuestions` de Stories).
- El título del original da 17,41:1 sobre blanco. El anillo sin ver no llega a 3:1 en su tramo claro (1,55:1) y el visto da 1,38:1: visto y
  sin ver se distinguen solo por el color. El detalle, en la guía de Stories.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

##### En Android

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** botón, si el SDK lo expone: por confirmar.
- El anillo sin ver no llega a 3:1 en su tramo claro y el visto da 1,38:1: visto y sin ver se distinguen solo por el color. Lo pinta
  Storyly, y el DSDD no lo puede corregir sin cambiar la configuración del panel.

#### Tokens autorizados

El componente no tiene tokens propios.

#### Implementación en Android

Estado en Android según el contrato: `beta`.

**Lo pinta el proveedor en Android:** Storyly, con su SDK de Android: cada grupo es una portada circular (vista Mobile). Su aspecto se configura en el panel de Storyly. Sin tokens del DSDD en esta plataforma: sus valores, en «Configuración del proveedor».

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.2.0 | 09/12/2026 | StorylyView, la vista del SDK de Storyly para Android, por confirmar con desarrollo |
| Jetpack Compose | beta | 0.2.0 | 09/12/2026 | StorylyView del SDK de Storyly dentro de un AndroidView, por confirmar con desarrollo |

##### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | No lo pone la app: por confirmar si el SDK lo admite | No lo pone la app: por confirmar si el SDK lo admite |
| `data.image` | Portada del grupo en el panel de Storyly (no es una propiedad del SDK) | Portada del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `data.title` | Título del grupo en el panel de Storyly (no es una propiedad del SDK) | Título del grupo en el panel de Storyly (no es una propiedad del SDK) |
| `config.showPin` | Grupo fijado (Pin) en el panel de Storyly | Grupo fijado (Pin) en el panel de Storyly |
| `config.showCountdown` | Fecha de fin y contador del grupo en el panel de Storyly | Fecha de fin y contador del grupo en el panel de Storyly |
| `config.showTitle` | `Title` del widget en el panel de Storyly | `Title` del widget en el panel de Storyly |
| `state.viewed` | Lo calcula y lo guarda el SDK de Storyly | Lo calcula y lo guarda el SDK de Storyly |

##### Solo en esta plataforma

- Cada grupo es un círculo (vista Mobile). Lo pinta Storyly: la app no crea los grupos, los recibe del panel de Storyly.

##### Configuración del proveedor

Cada grupo de Stories en Android, tal como está configurado en el panel de Storyly (Design › Bar view: Cover, Title y Pin icon). Los valores son los de Coppel cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar (`openQuestions`). Son valores del proveedor: no son tokens del DSDD. En Figma, el máster `.StoryItem` se dibuja con ellos, sin variables.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Cover › Cover ratio` | 1:1 | Original (`_Story`, Android Beta `262:18884`) |
| `Cover (tamaño resultante)` | 80 dp | Original (`_Story`, Android Beta `262:18884`): en Storyly no se escribe, sale de `Story groups per view` y del ancho de la pantalla |
| `Cover › Radius` | 40 dp | Original (`_Story`, Android Beta `262:18884`): un círculo |
| `Cover › Border` | 2 dp | Original (`_Story`, Android Beta `262:18884`) (`EllipseStroke`, trazo interior) |
| `Cover › Border to cover spacing` | 1,6 dp | Original (`_Story`, Android Beta `262:18884`): la imagen de 72,73 dentro de la portada de 80 |
| `Cover › Border unseen color` | Degradado lineal de izquierda a derecha: `#F6C971` 16 % · `#E35152` 47 % · `#7D3D91` 80 % | Original (`_Story`, Android Beta `262:18884`) |
| `Cover › Border seen color` | Degradado gris de Storyly: `#DBDBDB` | Storyly por defecto: pendiente de Coppel (color muestreado de su vista previa): el original no tiene grupos vistos |
| `Cover › Cover badge › Size` | 12 dp | Vista previa de Storyly (captura del responsable del DSDD, 09/12/2026): pendiente de confirmar en el panel de Coppel |
| `Cover › Cover badge › Position` | Bottom Center | Storyly por defecto: pendiente de Coppel |
| `Cover badge (colores)` | Fondo `#7A4BFF` y texto `#FFFFFF` | Storyly por defecto: pendiente de Coppel (colores muestreados de su vista previa) |
| `Title` | Encendido | Original (`_Story`, Android Beta `262:18884`) (`ShowText`) |
| `Title › Unseen color` | `#1B1A16` | Original (`_Story`, Android Beta `262:18884`): el color del texto; su documentación dice `#081754` |
| `Title › Seen color` | `#1B1A16` | El del original, pendiente de Coppel: Storyly trae `#020202` |
| `Title › Position` | Centro | Original (`_Story`, Android Beta `262:18884`) |
| `Title › Font` | Helvetica Neue Regular | Original (`_Story`, Android Beta `262:18884`) |
| `Title › Font size` | 12 sp | Original (`_Story`, Android Beta `262:18884`) |
| `Title (interlineado)` | 150 % | Original (`_Story`, Android Beta `262:18884`): Storyly no tiene ese ajuste, por confirmar cómo lo aplica |
| `Title › Line count` | 2 | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Icon` | Estrella (`Star_Rate_Filled`) | Original (`_Story`, Android Beta `262:18884`) (`ShowIcon`) |
| `Pin icon › Background color` | `#CE2E7A` | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Icon color` | `#FFFFFF` | Original (`_Story`, Android Beta `262:18884`) |
| `Pin icon › Size` | 24 dp | Original (`_Story`, Android Beta `262:18884`): el círculo; la estrella, de 16, dentro |
| `Pin icon › Radius` | 12 dp | Original (`_Story`, Android Beta `262:18884`): un círculo |
| `Pin icon › Position` | Bottom right | Original (`_Story`, Android Beta `262:18884`) |

##### Área táctil y texto

- **Área táctil:** el grupo entero, portada y título, que con los valores de la tabla mide 82 × 106 dp.

##### Reglas de la plataforma

- Solo dentro de la barra de Stories, y con los valores de la tabla: se cambian en el panel de Storyly, no en el código de la app.
- La estrella y el contador son de Storyly: no se sustituyen por el Badge ni por el Countdown del DSDD.

#### Ejemplos de uso

> **Sin código propio.** El grupo lo pinta el SDK de Storyly con la configuración de la tabla: la app no lo construye. Cómo se monta el
> widget, en el documento de Stories.

#### Traducción a Figma

En Android lo pinta el proveedor: Storyly, con su SDK de Android: cada grupo es una portada circular (vista Mobile). Su aspecto se configura en el panel de Storyly. Su máster (`.StoryItem`) se dibuja con los valores de la tabla «Configuración del proveedor» de esta plataforma, sin variables de componente: no tiene tokens del DSDD.

#### Reglas: siempre y nunca

##### Siempre

- Dentro de la barra de Stories, siempre: los grupos los pinta y los ordena Storyly.
- Portada y título juntos, y el título dice qué hay dentro, sin punto final.
- Los colores, las medidas y la tipografía, los del panel de Storyly que dice el documento de cada plataforma.

##### Nunca

- Un grupo suelto, fuera de la barra de Stories.
- Texto dentro de la imagen de portada que no esté también en el título.
- Un anillo, una estrella o un contador dibujados con los tokens del DSDD: son de Storyly.

#### Decisiones

- 09/12/2026 · **Como el original, no rediseñado** (responsable del DSDD, 09/12/2026, CDS-T118). Sustituye las decisiones del 08/12/2026 que cambiaban el
  `_Story`: el anillo vuelve al degradado de Coppel (`#F6C971`, `#E35152`, `#7D3D91`), la estrella vuelve en lugar del Badge `promotion`, la
  imagen vuelve a sus 72,73 dentro de la portada de 80 y el título, a Helvetica Neue Regular 12 con un interlineado del 150 %.
- 09/12/2026 · **Las propiedades del original, con nombre del contrato**: `ShowIcon` es `config.showPin`, `ShowText` es `config.showTitle` y
  `Text` es `data.title`. `ShowStroke` no se conserva: Storyly pinta el borde siempre, y lo que cambia es su color con `state.viewed`.
- 09/12/2026 · **El contador, apagado por defecto** (`config.showCountdown`, el responsable del DSDD, 09/12/2026): el original no lo lleva y Storyly lo enseña
  en los grupos con fecha de fin. Con los colores por defecto de Storyly hasta que Coppel diga otros (`openQuestions`).
- 09/12/2026 · **El contador, como en la vista previa de Storyly** (responsable del DSDD, 09/12/2026, con su captura): texto de 12 en un rectángulo de
  esquinas redondeadas, abajo en el centro de la portada; antes decía 8, que no era lo que enseña Storyly. En los ejemplos, el grupo con
  contador va sin estrella, como en esa vista previa.
- 09/12/2026 · **El grupo declara pulsado y foco de teclado** (`interactions`, el responsable del DSDD, 09/12/2026, selector): es un botón que abre el
  visor de Storyly, así que lo que pasa al tocarlo existe aunque lo pinte Storyly. Sin tokens: el aspecto de los dos es de Storyly.
- 09/12/2026 · **Los datos y el estado los pone Storyly** (norma 1.6.0): la imagen y el título los escribe el equipo de contenido en el panel
  de Storyly, y `state.viewed` lo calcula el SDK. El contrato los nombra para que el máster, la spec y las pruebas hablen de lo mismo.
- 09/12/2026 · **El título, en `#1B1A16`**: es el color que pinta el componente del original (su variable). La documentación del original
  dice `#081754`; la diferencia queda en `openQuestions`.
- 09/12/2026 · **Las partes se llaman como en Storyly, en inglés**: `cover`, `ring`, `pin`, `countdown` y `title` (regla 32 de /dsdd).
- 09/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

#### Preguntas abiertas

- ¿Coppel fija (Pin) todos los grupos o solo algunos? El original enseña la estrella en todos; en Storyly sale solo en los grupos fijados.
- ¿Qué colores tiene en Coppel el contador (Cover badge) y el anillo de un grupo visto? El original no los define, y la propuesta lleva los de Storyly por defecto.
- ¿El título va en #1B1A16 (el color del original) o en #081754 (el que dice su documentación)? La propuesta lleva el del componente.
- ¿Se puede poner un identificador de test en cada grupo con los SDK de Storyly?

#### Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, rediseñada con los tokens del DSDD |
| 0.2.0 | 09/12/2026 | Beta | El grupo de Storyly, como el original: anillo en degradado, estrella, contador y sin tokens |
| 0.2.1 | 09/12/2026 | Beta | El contador, con texto de 12 en un rectángulo de esquinas redondeadas, como en la vista previa de Storyly |
| 0.2.2 | 09/12/2026 | Beta | El grupo declara pulsado y foco de teclado (`interactions`), que pinta Storyly |

#### Contrato completo · JSON

Contenido íntegro de `componentes/story-item/story-item.contrato.json`, con SHA-1 `6f18c2fe6beba6addc87a8af382286bd1ce0325f`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.6.0",
  "id": "story-item",
  "name": "StoryItem",
  "version": "0.2.2",
  "category": "containers",
  "description": "Abre un grupo de historias de Storyly desde la barra de Stories: su portada con el anillo en degradado, la estrella, el contador y el título. Nunca se usa suelto, y lo pinta Storyly con la configuración de su panel.",
  "partOf": "stories",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "vendorRendered": {
    "web": "Storyly, con su SDK para la web: cada grupo es una portada cuadrada de esquinas redondeadas (vista Desktop). Su aspecto se configura en el panel de Storyly.",
    "android": "Storyly, con su SDK de Android: cada grupo es una portada circular (vista Mobile). Su aspecto se configura en el panel de Storyly.",
    "ios": "Storyly, con su SDK de iOS: cada grupo es una portada circular (vista Mobile). Su aspecto se configura en el panel de Storyly."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "El grupo entero: la columna con la portada y el título debajo, centrados. Al pulsarlo, Storyly abre el visor con las historias del grupo."
    },
    {
      "name": "cover",
      "kind": "container",
      "required": true,
      "description": "La portada del grupo (Cover en Storyly): el anillo con la imagen dentro. La estrella y el contador van encima de ella, en sus esquinas."
    },
    {
      "name": "ring",
      "kind": "indicator",
      "required": true,
      "description": "El borde de la portada (Border en Storyly), separado de la imagen por un hueco. Sin ver, en el degradado de Coppel; visto, en el gris de Storyly."
    },
    {
      "name": "image",
      "kind": "indicator",
      "required": true,
      "description": "La imagen de portada del grupo (data.image), recortada con la forma de la portada. Es decorativa: el grupo se llama por su título."
    },
    {
      "name": "pin",
      "kind": "icon",
      "presentWhen": "config.showPin",
      "description": "La estrella de Storyly (Pin icon): un círculo magenta con una estrella blanca, abajo a la derecha de la portada. No es el Badge del DSDD: la pinta Storyly."
    },
    {
      "name": "countdown",
      "kind": "text",
      "presentWhen": "config.showCountdown",
      "description": "El contador de Storyly (Cover badge): el tiempo que le queda al grupo, en un rectángulo de esquinas redondeadas abajo, en el centro de la portada («12:01:24»). No es el Countdown ni el Badge del DSDD: lo pinta Storyly."
    },
    {
      "name": "title",
      "kind": "text",
      "presentWhen": "config.showTitle",
      "description": "El título del grupo (Title en Storyly), centrado debajo de la portada y en dos líneas como mucho."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador del grupo para los tests (por ejemplo, home-stories-ofertas), si el SDK de Storyly permite ponerlo: por confirmar en cada plataforma."
  },
  "data": [
    {
      "name": "image",
      "type": "string",
      "required": true,
      "part": "image",
      "description": "La imagen de portada del grupo. La sube el equipo de contenido al panel de Storyly, no la pone el código."
    },
    {
      "name": "title",
      "type": "string",
      "required": true,
      "part": "title",
      "maxWords": 3,
      "description": "El título del grupo, sin punto final («Ofertas», «Exclusivos en línea»). Lo escribe el equipo de contenido en el panel de Storyly."
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "showPin",
      "type": "boolean",
      "default": true,
      "part": "pin",
      "description": "Si se ve la estrella sobre la portada. En Storyly, la lleva el grupo fijado (Pin) en el panel; el original de Coppel la enseña en todos los grupos."
    },
    {
      "name": "showCountdown",
      "type": "boolean",
      "default": false,
      "part": "countdown",
      "description": "Si se ve el contador del tiempo que le queda al grupo. En Storyly sale cuando el grupo tiene fecha de fin y el contador activado en el panel; el original de Coppel no lo lleva."
    },
    {
      "name": "showTitle",
      "type": "boolean",
      "default": true,
      "part": "title",
      "description": "Si se ve el título debajo de la portada (Title en Storyly, encendido o apagado para todo el widget)."
    }
  ],
  "state": [
    {
      "name": "viewed",
      "type": "boolean",
      "default": false,
      "part": "ring",
      "description": "Si ya se han visto todas las historias del grupo. Lo calcula y lo guarda el SDK de Storyly, no la app (norma 1.6.0): visto, el anillo pasa al gris de Storyly y el grupo se va detrás de los que quedan por ver."
    }
  ],
  "interactions": {
    "container": [
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "button",
    "keyboard": [
      "activate"
    ],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Dentro de la barra de Stories, siempre: los grupos los pinta y los ordena Storyly.",
      "Portada y título juntos, y el título dice qué hay dentro, sin punto final.",
      "Los colores, las medidas y la tipografía, los del panel de Storyly que dice el documento de cada plataforma."
    ],
    "never": [
      "Un grupo suelto, fuera de la barra de Stories.",
      "Texto dentro de la imagen de portada que no esté también en el título.",
      "Un anillo, una estrella o un contador dibujados con los tokens del DSDD: son de Storyly."
    ]
  },
  "openQuestions": [
    "¿Coppel fija (Pin) todos los grupos o solo algunos? El original enseña la estrella en todos; en Storyly sale solo en los grupos fijados.",
    "¿Qué colores tiene en Coppel el contador (Cover badge) y el anillo de un grupo visto? El original no los define, y la propuesta lleva los de Storyly por defecto.",
    "¿El título va en #1B1A16 (el color del original) o en #081754 (el que dice su documentación)? La propuesta lleva el del componente.",
    "¿Se puede poner un identificador de test en cada grupo con los SDK de Storyly?"
  ]
}
```

## Variantes y jerarquías

Stories no tiene variantes ni tamaños en el contrato. Storyly tiene dos plantillas, Classic view (la de Coppel) y Energized view, y dos vistas, Mobile y Desktop: las apps usan la Mobile y la web la Desktop. Qué plantilla y qué valores lleva cada plataforma lo dice su documento, en «Configuración del proveedor».

```ejemplo
mobile pin title: Apps (Mobile)
desktop pin title: Web (Desktop)
```

## Estados

Stories no tiene `state`. En cada grupo, Storyly guarda si ya se vio (`state.viewed` del StoryItem) y lo pinta.

```ejemplo
mobile pin title: Dos grupos vistos, detrás
mobile pin countdown title: Un grupo con fecha de fin
```

| Estado | Qué pasa |
|---|---|
| Barra | Se ven los grupos; los que quedan por ver, primero y con el anillo en degradado. |
| Grupo abierto | Storyly abre su visor a pantalla completa con las historias del grupo y avisa con `events.onStoryGroupOpen`. Al acabar, pasa al grupo siguiente. |
| Acción de una historia | Storyly avisa con `events.onActionClick`, con su dirección, y la app lleva a su pantalla. |
| Grupo visto | Storyly pasa su anillo al gris y lo lleva detrás de los que quedan por ver. |

## Tokens autorizados

El componente no tiene tokens propios.

## Contenido

El contrato no fija límites de texto.

## Accesibilidad

- **Lo que se espera.** La barra es una lista (`list`) y cada grupo, un botón con su título como nombre, al que se llega con el teclado o
  con el lector de pantalla y que se abre con `activate`; la lista se recorre con `navigate`.
- **Lo que no asegura el DSDD.** Lo pinta Storyly: qué anuncia cada SDK a TalkBack, a VoiceOver y al lector de pantalla de la web, y si se
  llega con teclado en la web, está por comprobar en dispositivo (`openQuestions`).
- **Contraste, medido sobre blanco** (sondas de esta propuesta): el título del original, `#1B1A16`, 17,41:1 (WCAG 1.4.3). El anillo sin ver
  es un degradado y **no llega a 3:1 en todo él** (WCAG 1.4.11): 1,55:1 en su tramo claro (`#F6C971`), 3,77:1 en el medio y 7,12:1 en el
  oscuro. El gris de un grupo visto da 1,38:1. Visto y sin ver se distinguen solo por el color del anillo y por el orden (WCAG 1.4.1). La
  estrella, blanca sobre `#CE2E7A`, 4,89:1.

Comprobado con `validar.mjs` (la forma del contrato) y con la sonda de contraste de la propuesta, con un control positivo (negro sobre blanco, 21:1). No se ha probado con lector de pantalla ni en dispositivo, y esta guía no certifica el widget de Storyly ni el contenido de las historias: el contraste de una imagen, su texto alternativo y su duración son del proveedor.

### En Android

- **Nivel WCAG:** AA esperado, sin certificar · **Rol:** lista de grupos, si el SDK lo expone: por confirmar.

**TalkBack**

- Qué anuncia el SDK de Storyly (el nombre de la barra, cada grupo con su título y si está visto) está por comprobar en dispositivo.

## Reglas: siempre y nunca

### Siempre

- Con el contenido que el equipo de contenido publica en el panel de Storyly: promociones breves, novedades de producto y de categoría, y servicios Coppel.
- Una barra por pantalla, arriba, debajo de la barra superior.
- Con la configuración del widget que dice el documento de cada plataforma (Configuración del proveedor).
- La app atiende onActionClick y lleva a su pantalla; el visor lo pinta Storyly.

### Nunca

- Para rediseñar el widget con los tokens del DSDD: sus colores, medidas y tipografía se fijan en el panel de Storyly.
- Para contenido que hay que leer o comparar entero: lo que pasa solo no se puede releer con calma. Eso es una lista, una Card o un Carousel.
- Para un aviso que no puede perderse: eso es un Alert o un Toast.
- Para ver la actividad de otras personas: solo enseña el contenido de Coppel en Storyly.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

**Lo pinta el proveedor en Android:** Storyly, con su SDK de Android: la vista Mobile del widget (Classic view), con portadas circulares. Su aspecto se configura en el panel de Storyly. Sin tokens del DSDD en esta plataforma: sus valores, en «Configuración del proveedor».

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| XML (Views) | beta | 0.2.0 | 09/12/2026 | StorylyView, la vista del SDK de Storyly para Android, por confirmar con desarrollo |
| Jetpack Compose | beta | 0.2.0 | 09/12/2026 | StorylyView del SDK de Storyly dentro de un AndroidView, por confirmar con desarrollo |

#### Cómo se llama cada parte del contrato

| Contrato | XML (Views) | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` del `StorylyView`, por confirmar | `Modifier.testTag` del `AndroidView`, por confirmar |
| `events.onStoryGroupOpen` | `storylyEvent` de `StorylyListener` con el evento de grupo abierto, por confirmar | `storylyEvent` de `StorylyListener` con el evento de grupo abierto, por confirmar |
| `events.onActionClick` | `storylyActionClicked` de `StorylyListener`, por confirmar | `storylyActionClicked` de `StorylyListener`, por confirmar |

#### Solo en esta plataforma

- **Lo pinta Storyly**, con su SDK de Android, en la vista Mobile: las portadas son círculos. El DSDD no tiene código del componente: la app monta el widget,
  le da el token de la instancia y atiende sus eventos.
- **El visor** a pantalla completa también es de Storyly: no tiene contrato ni se configura desde la app.

#### Configuración del proveedor

La barra de Stories en Android, tal como está configurada en el panel de Storyly (Design › Bar view). Los valores son los de Coppel cuando salen del original; los demás son los de Storyly por defecto y están pendientes de confirmar (`openQuestions`). Los de cada grupo (portada, título, estrella y contador), en el documento del StoryItem. Son valores del proveedor: no son tokens del DSDD.

| Ajuste de Storyly | Valor en Coppel | De dónde sale |
|---|---|---|
| `Template` | Classic view, vista Mobile | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story groups per view` | Tres y medio (con grupos de 82 en una pantalla de 390) | Original (`StorySet`, Android Beta `262:18894`): en Storyly, por confirmar el número exacto |
| `Layout settings › Bar background color` | Sin color propio: el de la pantalla | Original (`StorySet`, Android Beta `262:18894`): la barra no tiene relleno. Storyly trae `#FFFFFF` |
| `Layout settings › Padding › Top` | 16 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Bottom` | 16 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Left` | 12 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Padding › Right` | 12 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Story group spacing` | 24 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Layout settings › Cover to title spacing` | 8 dp | Original (`StorySet`, Android Beta `262:18894`) |
| `Animate` | Apagado | Storyly por defecto: pendiente de Coppel |

#### Área táctil y texto

- **Área táctil:** cada grupo entero, portada y título, que con los valores de la tabla mide 82 × 106 dp.
- **Texto:** si el título crece con el tamaño de fuente del sistema lo decide el SDK de Storyly: por confirmar.

#### Reglas de la plataforma

- Los valores de la tabla se cambian en el panel de Storyly, no en el código de la app ni en los tokens del DSDD.
- Una barra por pantalla, arriba, debajo de la barra superior.
- El token de la instancia sale de la configuración de cada entorno: nunca se escribe en la fuente ni en un repositorio.

## Ejemplos de uso

#### XML · Uso

> **Configuración de referencia, sin compilar.** Los nombres del SDK de Storyly (`StorylyView`, `StorylyInit`, `StorylyListener` y sus
> métodos) son por confirmar con la versión que use Coppel. El token de la instancia sale de la configuración de cada entorno: nunca se
> escribe en la fuente.

```
<com.appsamurai.storyly.StorylyView
    android:id="@+id/historias"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:tag="home-stories" />
```

```
historias.storylyInit = StorylyInit(BuildConfig.STORYLY_TOKEN)
historias.storylyListener = object : StorylyListener {
    override fun storylyActionClicked(storylyView: StorylyView, story: Story) { irA(story.media.actionUrl) }   // onActionClick
}
```

#### Jetpack Compose · Uso

> **Configuración de referencia, sin compilar.** El SDK de Storyly es una vista de Android: en Compose se monta en un `AndroidView`, por
> confirmar si la versión que use Coppel trae uno propio.

```
AndroidView(
    modifier = Modifier.testTag("home-stories"),
    factory = { contexto -> StorylyView(contexto).apply { storylyInit = StorylyInit(BuildConfig.STORYLY_TOKEN) } },
)
```

## Traducción a Figma

En Android lo pinta el proveedor: Storyly, con su SDK de Android: la vista Mobile del widget (Classic view), con portadas circulares. Su aspecto se configura en el panel de Storyly. Su máster (`Stories`) se dibuja con los valores de la tabla «Configuración del proveedor» de esta plataforma, sin variables de componente: no tiene tokens del DSDD.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 09/12/2026 · **Lo pinta Storyly, y el DSDD lo documenta como está** (responsable del DSDD, 09/12/2026, CDS-T118). Stories no es un componente que
  diseñe el DSDD: es la librería de Storyly, con su estrella y su contador. Por eso no se aplica la regla 2 de /dsdd (la mejor versión con
  los tokens actuales): la propuesta del 08/12/2026, con el anillo sólido azul y los tokens del DSDD, se retira, y los colores son los del
  original. Nace la norma 1.6.0, `vendorRendered`, modelada sobre `systemRendered`.
- 09/12/2026 · **Sin tokens** (responsable del DSDD, 09/12/2026). Se borran `stories.tokens.json`, `story-item.tokens.json` y `story-viewer.tokens.json`,
  y no se crea ningún semántico para el degradado: los valores de Storyly viven en la tabla «Configuración del proveedor» de cada
  plataforma. No había ningún semántico creado para Stories, así que en Foundations no hay nada que revertir.
- 09/12/2026 · **El visor se retira** (responsable del DSDD, 09/12/2026). Revoca la decisión del 08/12/2026 por la que el DSDD era dueño de la bandeja y
  del visor: el visor lo pinta Storyly y no tiene contrato. Stories documenta solo la barra y sus grupos (Classic view, Bar view).
- 09/12/2026 · **En las tres plataformas** (responsable del DSDD, 09/12/2026). Sustituye la decisión del 15/11/2026 (`_por-plataforma.md:148`), que lo
  dejaba solo en las apps: en la web, Storyly tiene la vista Desktop. Los valores de la web que no están en el original son los de Storyly
  por defecto, pendientes de la configuración real de Coppel (`openQuestions`).
- 09/12/2026 · **Lo que avisa a la app son dos eventos del SDK**: la apertura de un grupo (`onStoryGroupOpen`, para la analítica) y la
  acción de una historia (`onActionClick`, que la app atiende llevando a su pantalla). El grupo abierto ya no es un `bindings.value`:
  lo lleva Storyly, no la app.
- 09/12/2026 · **Las capas, bien construidas** (responsable del DSDD, 09/12/2026). El máster de Figma se rehace con las partes del contrato y auto layout,
  sin los defectos del original: un grupo («Avatar») en lugar de un marco, la elipse del anillo girada, la imagen descolocada, el texto con un
  nombre que no es su contenido, la estrella en coordenadas a mano y el relleno lateral de la barra enlazado a una variable de tamaño de
  letra. Los valores son los de la tabla, sin variables.
- 09/12/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.

## Preguntas abiertas

- ¿Cuál es la configuración real del widget de Storyly en la web de Coppel (Desktop)? El documento de Web lleva los valores por defecto de Storyly y los del original de las apps, pendientes de confirmar en el panel.
- ¿Qué valores tiene el widget en modo oscuro? Storyly admite colores para el modo oscuro y el original de Coppel no los define.
- ¿Qué anuncian los SDK de Storyly a TalkBack, a VoiceOver y al lector de pantalla de la web (rol de lista, nombre de cada grupo, si está visto), y se llega a los grupos con teclado en la web? Hay que comprobarlo en dispositivo: el DSDD no lo controla.
- ¿Se oculta la barra cuando Storyly no carga o no tiene grupos que enseñar, para que no quede un hueco en la pantalla?
- ¿Está activado «Animate» en el panel de Storyly, y respeta el movimiento reducido del sistema?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 08/12/2026 | Beta | Primera versión, con la bandeja y el visor rediseñados con los tokens del DSDD |
| 0.2.0 | 09/12/2026 | Beta | El widget de Storyly, como el original: sin tokens, con su configuración del proveedor; sin el visor |

## Contrato completo · JSON

Contenido íntegro de `componentes/stories/stories.contrato.json`, con SHA-1 `ed014930c23cd6e4a44ffd7a77de5fb0cc02d4bd`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.6.0",
  "id": "stories",
  "name": "Stories",
  "version": "0.2.0",
  "category": "containers",
  "description": "Enseña en una fila las historias que Coppel publica en Storyly (promociones, novedades de producto, servicios) y las abre a pantalla completa al pulsar un grupo. Es el widget de Storyly: se configura en su panel, no se dibuja con los tokens del DSDD.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "vendorRendered": {
    "web": "Storyly, con su SDK para la web: la vista Desktop del widget (Classic view), con portadas cuadradas de esquinas redondeadas. Su aspecto se configura en el panel de Storyly.",
    "android": "Storyly, con su SDK de Android: la vista Mobile del widget (Classic view), con portadas circulares. Su aspecto se configura en el panel de Storyly.",
    "ios": "Storyly, con su SDK de iOS: la vista Mobile del widget (Classic view), con portadas circulares. Su aspecto se configura en el panel de Storyly."
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "description": "La barra de Storyly (Bar view): una fila que ocupa el ancho de la pantalla y se desplaza en horizontal, con el relleno y la separación que fija el panel de Storyly (Layout settings)."
    },
    {
      "name": "items",
      "kind": "slot",
      "required": true,
      "description": "Los grupos de historias, cada uno un StoryItem. Los publica el equipo de contenido en el panel de Storyly, en el orden que fija Storyly: no los pone el código."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia del widget para los tests (por ejemplo, home-stories)."
  },
  "data": [],
  "bindings": [],
  "config": [],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "list",
    "keyboard": [
      "navigate",
      "activate"
    ],
    "properties": []
  },
  "events": [
    {
      "name": "onStoryGroupOpen",
      "type": "event",
      "payload": "string",
      "description": "Avisa de que se ha abierto un grupo, con su identificador en Storyly. Lo emite el SDK de Storyly: es para la analítica de la app, no para abrir nada, porque el visor lo abre Storyly."
    },
    {
      "name": "onActionClick",
      "type": "event",
      "payload": "string",
      "description": "Avisa de que se ha pulsado la acción de una historia, con su dirección (un enlace profundo de la app o una página). Lo emite el SDK de Storyly, y la app lleva a la pantalla que corresponde."
    }
  ],
  "constraints": [],
  "rules": {
    "always": [
      "Con el contenido que el equipo de contenido publica en el panel de Storyly: promociones breves, novedades de producto y de categoría, y servicios Coppel.",
      "Una barra por pantalla, arriba, debajo de la barra superior.",
      "Con la configuración del widget que dice el documento de cada plataforma (Configuración del proveedor).",
      "La app atiende onActionClick y lleva a su pantalla; el visor lo pinta Storyly."
    ],
    "never": [
      "Para rediseñar el widget con los tokens del DSDD: sus colores, medidas y tipografía se fijan en el panel de Storyly.",
      "Para contenido que hay que leer o comparar entero: lo que pasa solo no se puede releer con calma. Eso es una lista, una Card o un Carousel.",
      "Para un aviso que no puede perderse: eso es un Alert o un Toast.",
      "Para ver la actividad de otras personas: solo enseña el contenido de Coppel en Storyly."
    ]
  },
  "openQuestions": [
    "¿Cuál es la configuración real del widget de Storyly en la web de Coppel (Desktop)? El documento de Web lleva los valores por defecto de Storyly y los del original de las apps, pendientes de confirmar en el panel.",
    "¿Qué valores tiene el widget en modo oscuro? Storyly admite colores para el modo oscuro y el original de Coppel no los define.",
    "¿Qué anuncian los SDK de Storyly a TalkBack, a VoiceOver y al lector de pantalla de la web (rol de lista, nombre de cada grupo, si está visto), y se llega a los grupos con teclado en la web? Hay que comprobarlo en dispositivo: el DSDD no lo controla.",
    "¿Se oculta la barra cuando Storyly no carga o no tiene grupos que enseñar, para que no quede un hueco en la pantalla?",
    "¿Está activado «Animate» en el panel de Storyly, y respeta el movimiento reducido del sistema?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/stories/stories.contrato.json` | `ed014930c23cd6e4a44ffd7a77de5fb0cc02d4bd` |
| `componentes/stories/stories.guia.md` | `ea9a2416d49bd2f8c8831215572f923d5027e2e9` |
| `componentes/stories/stories.android.md` | `04b278ac5cbbb3480dbb76785a9dce427ee3840a` |
| `componentes/story-item/story-item.contrato.json` | `6f18c2fe6beba6addc87a8af382286bd1ce0325f` |
| `componentes/story-item/story-item.guia.md` | `f6477e25b80824ec4549ac06c922bfaa634b8036` |
| `componentes/story-item/story-item.android.md` | `0e5191cf7bf6b72e6294b7d00cf3729b968f1d78` |
