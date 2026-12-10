# StoryItem

## Definición

> **Borrador (09/12/2026, CDS-T118).** Propuesta de /dsdd sobre el `_Story` del archivo Android Beta Componentes Base (`262:18884`), tal como
> es: el grupo de Storyly configurado por Coppel. Sustituye a la versión del 08/12/2026, rediseñada con los tokens del DSDD. Los nombres
> nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El StoryItem es un grupo de historias de la barra de Stories: la portada con el anillo en degradado, la estrella si el grupo está fijado,
el contador si tiene fecha de fin y el título. **Nunca se usa suelto**, y **lo pinta Storyly** (`vendorRendered`, norma 1.6.0): sus valores
son los del panel de Storyly, en la tabla «Configuración del proveedor» del documento de cada plataforma, sin tokens del DSDD.

En Figma, su máster se llama `.StoryItem` y no aparece en el panel de recursos: se edita desde la instancia de Stories. Se dibuja con los
valores de la tabla, sin variables.

Es **parte de Stories** (`partOf`): no tiene página ni spec propias, y cuándo se usa lo dice la guía de Stories.

## Variantes y jerarquías

El StoryItem no tiene variantes ni tamaños. En las apps, la portada es un círculo (vista Mobile de Storyly); en la web, un cuadrado de
esquinas redondeadas más grande, con el título debajo (vista Desktop). Lo que cambia lo dice el documento de cada plataforma.

## Anatomía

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

## Estados

| Estado | Qué pasa |
|---|---|
| Sin ver | `state.viewed` en `false`: el anillo en el degradado de Coppel. Storyly lo pone delante de los vistos. |
| Visto | `state.viewed` en `true`: el anillo en el gris de Storyly. Lo calcula y lo guarda Storyly. |
| Pulsado | Storyly abre su visor con las historias del grupo. Si el widget enseña algún cambio al pulsar o con el cursor en la web, es de Storyly: por confirmar. |
| Foco de teclado | El grupo es un botón: recibe el foco con el teclado y se abre con `activate`. El indicador de foco lo pinta Storyly (o el sistema): por confirmar en cada SDK. |

## Accesibilidad

- Lo que se espera: un botón por grupo, con el título como nombre, que se abre con `activate`. La imagen, la estrella y el contador no
  deberían leerse aparte. Qué anuncia de verdad cada SDK de Storyly está por comprobar en dispositivo (`openQuestions` de Stories).
- El título del original da 17,41:1 sobre blanco. El anillo sin ver no llega a 3:1 en su tramo claro (1,55:1) y el visto da 1,38:1: visto y
  sin ver se distinguen solo por el color. El detalle, en la guía de Stories.
- No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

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
