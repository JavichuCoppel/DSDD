# EmptyPage

## Definición

La pantalla entera cuando no hay nada que enseñar: un carrito o unos favoritos vacíos, una búsqueda o unos filtros sin resultados, la
primera vez sin pedidos o lo que no se pudo cargar. Es una plantilla: el EmptyState, con lo que el componente deja fuera a propósito
(el título de la pantalla y un aviso encima), y debajo los productos recomendados, un ProductCarousel. No
tiene tokens propios: cada pieza se pinta con los suyos. Borrador en `beta` hasta revisarlo con desarrollo de cada plataforma.

## Cuándo usarlo

- Cuando el contenido de una pantalla entera no existe todavía o ya no existe: el carrito vacío, los favoritos sin nada, la primera vez
  en «Mis pedidos».
- Cuando una búsqueda o unos filtros no dan resultados. El campo de búsqueda conserva lo que se buscó: en web, en el Header; en las
  apps, en el TopBar.
- Cuando lo que tenía que verse no se pudo cargar, con «Reintentar» como acción principal y sin recomendados.
- Con aviso, cuando algo que hizo el sistema explica el vacío («Quitamos de tu carrito un producto que se agotó»).
- Con recomendados en el carrito vacío, en los favoritos vacíos y en la búsqueda sin resultados, para que la pantalla no sea un callejón
  sin salida.

## Cuándo no usarlo

- Mientras se carga: eso es un Skeleton, o un Spinner si no se sabe qué forma tendrá lo que llega.
- Para el vacío de una sección o de una tarjeta: es el EmptyState en `sm`, sin título de pantalla, ni aviso, ni recomendados.
- Dentro de una Table sin filas: la tabla ya tiene su `data.emptyMessage`.
- Para un error de una acción que se puede repetir sin perder lo que hay en pantalla: eso es un Toast.
- Con recomendados en un error de carga o sin conexión: si no cargó el contenido, tampoco cargan los productos.

## Anatomía

De arriba abajo:

1. **Título de la página** (`title`), solo en web: un Heading, el título de la página, de nivel 1. En las apps no va: el título de la
   pantalla está en su TopBar, que es de la pantalla y no de este pattern.
2. **Aviso** (`notice`), opcional: un Alert encima del mensaje y fuera de él, con lo que cambió.
3. **Mensaje** (`message`): el EmptyState `lg`, con su spot, su título, su texto y hasta dos acciones. Todo lo que dice cada caso (el
   spot, «Reintentar», los textos) es del componente.
4. **Recomendados** (`recommendations`), opcional: un ProductCarousel, con su título («Te puede interesar») y, si existe, «Ver todo».
   Sus reglas (sin avance automático, sin flechas en las apps) son las de ese pattern.

La tabla de composición, con la configuración de cada pieza, sale del JSON.

## Accesibilidad

- Los encabezados siguen la jerarquía de la pantalla: el título de la página es de nivel 1, el del EmptyState de nivel 2 (su
  `accessibility.headingLevel` por defecto) y el del Carousel le sigue.
- Se lee en el orden en que se ve: aviso, mensaje y recomendados. El aviso va primero porque dice por qué cambió lo que había.
- El Alert y el EmptyState tienen rol `status`. Cuando los dos aparecen a la vez tras una acción, se anuncia el aviso y el mensaje se lee
  después, en su orden: dos regiones `status` a la vez se pisan en algunos lectores de pantalla.
- Los recomendados son una región con el nombre de su título, así que se pueden saltar enteros (lo resuelve el ProductCarousel).

## Decisiones

- 29/11/2026 · **Lo que aporta el pattern es lo que el EmptyState deja fuera** (CDS-T67). Sus Decisiones del 20/11/2026 sacaron del
  componente el título de la pantalla y el aviso, porque son de la pantalla y no del vacío. Aquí vuelven, como piezas. Nada de lo que el
  componente ya resuelve (spots por caso, «Reintentar», textos) se repite.
- 29/11/2026 · **Con recomendados** (decisión del responsable del DSDD). Un carrito vacío o una búsqueda sin resultados sin una salida es donde más se
  abandona la compra (Baymard, «No Results Page»). Los productos van en un Carousel `multiple`, que ya es el carrusel de tarjetas que se
  comparan, con su título de selección.
- 29/11/2026 · **Un pattern dentro de otro** (decisión del responsable del DSDD; norma de patterns `1.1.0`). Cada recomendado es la ProductCard, no una
  Card que la imite. Se resuelve con una pieza `pattern`.
- 06/12/2026 · **Es una plantilla** (norma de patterns `1.2.0`, CDS-T99). Es la pantalla entera con su estructura, y por eso
  no puede ser pieza de otro pattern. Su máster se sigue publicando, para empezar desde él la pantalla de un caso.
- 29/11/2026 · **Solo la pantalla entera.** El vacío de una sección o de una tarjeta es el EmptyState `sm`, y su guía ya lo explica. Una
  composición fija la talla, así que mezclar las dos pediría dos patterns para lo mismo.
- 29/11/2026 · **El título, solo en web.** En las apps el título de la pantalla está en el TopBar, que no aplica en web y es de toda la
  pantalla. Repetirlo debajo con un Heading lo diría dos veces. El Heading es `header-1`, el título de la pantalla, uno por pantalla (guía del
  Heading, 17/11/2026), por encima del `header.3` del EmptyState.
- 29/11/2026 · **Nunca recomendados en un error.** Si lo que tenía que verse no cargó, los productos tampoco cargan, y una pantalla que
  falla a medias confunde más que una que dice qué pasó.
- 29/11/2026 · **Los recomendados son un ProductCarousel** (EmptyPage 0.2.0, CDS-T84). Eran un Carousel con ProductCard, que es justo
  ese pattern: ahora lo usan como pieza, y la decisión de quitar las flechas en las apps (`v6.30.1`) pasa a él.
- 29/11/2026 · **Aviso en `info`, sin cerrar.** Explica el vacío y desaparece con él. Si lo que pasó obliga a hacer algo, es `warning`; la
  composición fija el caso más frecuente.
- 29/11/2026 · Se llama EmptyPage porque `empty-state` es el componente. Carbon llama así al caso de página entera de su pattern «Empty
  states» (por confirmar en su documentación).
