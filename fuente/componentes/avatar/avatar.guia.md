# Avatar

## Definición

> **Borrador.** Propuesta de /dsdd sobre el Avatar de Web (v1.0.0) y el de Android e iOS de producción, tomados como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Avatar representa a una persona o a una cuenta: su foto o, si no la hay, sus iniciales, y si tampoco hay nombre, un icono. Ayuda
a reconocer de un vistazo de quién es lo que se ve al lado: un comentario, un mensaje, la fila de una lista o la cabecera de una
cuenta. Puede decir además si la persona está disponible.

```ejemplo
initials status: Laura Pérez
```

No se pulsa. Si al pulsarlo se abre la cuenta o un menú, el Avatar va dentro de un Button, que es el que se pulsa y lleva el nombre.
Un logotipo o la foto de un producto no son un Avatar: son imágenes.

## Casos de uso

- **La cuenta de quien usa la app**, en la barra superior o en el menú: con su foto o sus iniciales; sin sesión iniciada, el icono.
- **Mensajes y comentarios**, como el chat con un asesor o las opiniones de un producto: el Avatar va antes del nombre.
- **Filas de una lista de personas**, como los beneficiarios o los contactos: en `md`, con el nombre al lado y `accessibility.decorative`.
- **La cabecera de una cuenta**, en `lg`, encima o al lado del nombre.

## Cuándo usarlo

```ejemplo
image: Laura Pérez
initials: Jorge Martínez
```

- Para representar a una persona o a una cuenta junto a lo que es suyo: un comentario, un mensaje, una fila de una lista, la cabecera de su cuenta.
- `data.name` siempre que se conozca: da las iniciales cuando la foto no carga y es lo que se anuncia.
- `accessibility.decorative` cuando el nombre ya está escrito al lado, para que no se lea dos veces.
- La disponibilidad también en texto, junto al Avatar o en su nombre accesible: el punto no puede ser la única señal.

## Cuándo no usarlo

```ejemplo
icon: Sin nombre
```

- Como botón: si al pulsarlo pasa algo, va dentro de un Button o de la parte que se pulsa de otro componente, que lleva el nombre.
- Para un logotipo, un producto o una imagen de contenido: eso es una imagen, no un Avatar.
- Con un icono distinto de `user-profile` o con un color por persona: todos los Avatar sin foto son iguales.
- `state.status` como adorno: si la pantalla no necesita saber si la persona está disponible, `none`.

## Variantes y jerarquías

El Avatar no tiene variantes: ninguno pesa más que otro. Lo que enseña sale de los datos, por este orden, y cambia su tamaño
(`config.size`).

```ejemplo
image: Foto
initials: Laura Pérez
icon: Sin nombre
```

En los ejemplos pintados de esta guía, la primera palabra es lo que enseña el Avatar (`image`, `initials` o `icon`), no una variante.

| Enseña | Cuándo |
|---|---|
| La foto (`image`) | Hay `data.src` y la foto ha cargado. |
| Las iniciales (`initials`) | No hay foto, todavía no ha cargado o ha fallado, y hay `data.name`. Hasta dos letras: la primera del nombre y la del primer apellido («Laura Pérez García» → LP). |
| El icono (`icon`) | No hay foto ni nombre, como una cuenta sin sesión iniciada. |

```ejemplo
initials sm: Laura Pérez
initials md: Laura Pérez
initials lg: Laura Pérez
```

| Tamaño | Lado | Iniciales | Cuándo |
|---|---|---|---|
| `sm` | `avatar.size.sm.box` | `avatar.size.sm.font-size` | En una línea de texto o en un comentario. |
| `md` | `avatar.size.md.box` | `avatar.size.md.font-size` | En una fila de lista. Por defecto. |
| `lg` | `avatar.size.lg.box` | `avatar.size.lg.font-size` | En la cabecera de una cuenta. |

## Anatomía

```ejemplo
initials lg status: Laura Pérez
```

1. **Contenedor** (`container`): el círculo, de lado `avatar.size.<tamaño>.box` y radio `avatar.radius`, con el fondo `avatar.bg.default`. Recorta la foto.
2. **Imagen** (`image`): la foto de `data.src`, que llena el círculo sin deformarse.
3. **Iniciales** (`initials`): hasta dos letras de `data.name`, en `avatar.text.default`, `avatar.font-weight` y `avatar.size.<tamaño>.font-size`.
4. **Icono** (`icon`): `user-profile`, de la librería, en `avatar.icon.default` y de lado `avatar.size.<tamaño>.icon-size`.
5. **Indicador de estado** (`status-indicator`): el punto de `state.status`, abajo a la derecha, de lado `avatar.size.<tamaño>.status-size` y con un aro `avatar.status.ring` de grosor `avatar.status.ring-width` que lo separa del círculo.

Solo se ve una de las partes 2, 3 y 4 a la vez: el dibujo enseña las iniciales, y las tres formas están en «Variantes y jerarquías».

**Otros tokens del componente.** Tipografía: `avatar.font-family`, `avatar.line-height`. Qué pinta cada uno lo dice su descripción en `avatar.tokens.json`.

## Estados

```ejemplo
initials status: Laura Pérez
```

| Estado | Qué pasa |
|---|---|
| Sin indicador | `state.status` en `none`, por defecto: no se pinta el punto. |
| Disponible | `available`: punto lleno en `avatar.status.available.bg`. Se anuncia «disponible». |
| No disponible | `unavailable`: punto lleno en `avatar.status.unavailable.bg`. Se anuncia «no disponible». |
| Sin actividad | `inactive`: punto vacío, con el contorno `avatar.status.inactive.border`. Se anuncia «sin actividad». |
| Cargando la foto | Se ven las iniciales, o el icono, hasta que la foto carga. Si falla, se quedan. |

El Avatar no se pulsa ni se enfoca: no tiene hover, pulsado ni foco.

## Accesibilidad

- Rol `img`, con nombre accesible: `data.name`, o `accessibility.label` si no hay nombre o tiene que ser otro. Con `state.status`, el nombre lleva detrás la disponibilidad: «Laura Pérez, disponible».
- Con `accessibility.decorative` no se anuncia: es para cuando el nombre ya está escrito al lado. Sin nombre y sin `accessibility.label`, tiene que ser decorativo (`constraints`).
- La foto no lleva un texto alternativo propio: el nombre accesible ya es el del Avatar. Las iniciales y el icono no se anuncian por separado.
- La disponibilidad no depende solo del color: se anuncia con el nombre, la pantalla la dice en texto, y el punto de «sin actividad» va vacío.
- Contraste, medido con la fórmula de WCAG 2.2 desde los semánticos: las iniciales sobre `avatar.bg.default`, 10,06:1 en Coppel Light y 10,58:1 en Coppel Dark (mínimo 4,5:1); el icono, lo mismo (mínimo 3:1). El punto contra su aro (`surface.raised`): disponible, 3,51:1 y 8,91:1; no disponible, 4,88:1 y 6,12:1; el contorno del punto vacío, 5,33:1 y 4,04:1 (mínimo 3:1, WCAG 1.4.11).
- El círculo frente a la superficie de alrededor no llega a 3:1 (1,66:1 sobre `surface.raised` en Coppel Light y 1,00:1 en Coppel Dark): no hace falta, porque el Avatar no es un control y lo que informa es su contenido.
- Está medido el contraste, con los semánticos de la fuente y `validar.mjs`. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

## Decisiones

- 14/11/2026 · Sale del Avatar de producción de Web (v1.0.0: `Type` Initials, Icon e Image, en 32, 48 y 80, con `ShowIndicator`) y del de Android e iOS (`Type` Initials, Icon e Image, en 24, 40 y 80, con `Show status indicator` y los estados Available, Not available e Inactive), leídos como inventario de casos (regla 2 de /dsdd). El diseño se decide con los semánticos de la fuente y la práctica de Chakra UI (Avatar), Material y Compose, SwiftUI, React Aria y Spectrum (Avatar), y WCAG 2.2.
- 14/11/2026 · Lo que enseña no es una propiedad: sale de los datos, por la cadena foto → iniciales → icono, como el Avatar de Chakra UI. Producción lo elegía con `Type`, y una foto que no carga se quedaba en blanco. La cadena hace que siempre haya algo que ver.
- 14/11/2026 · Un solo fondo neutro, `surface.background.primary`, con las iniciales en `text.body.default` y en 600. Producción usaba el azul de acción (`colors/interactive/default`), que dice «esto se pulsa» y el Avatar no se pulsa. Sin color por persona: el color no identifica a nadie y no lo lee el lector de pantalla. Si Diseño quiere un fondo de marca, el informe propone el rol.
- 14/11/2026 · Tres tamaños, `sm`, `md` y `lg`, sobre los lados de control del sistema (`size.control.*`), por contexto y no por plataforma: los mismos en web y en las apps, y `md` por defecto. El 80 de producción no tiene semántico de tamaño, y queda en las preguntas abiertas.
- 14/11/2026 · El icono es `user-profile`, el de la librería que ya usaba Web. Android usaba `user`; se unifican.
- 14/11/2026 · La disponibilidad es `state.status` (`none`, `available`, `unavailable` e `inactive`): es en qué situación está la persona, y la declara quien lo usa. Los tres valores son los de producción. Un aro del color de la superficie separa el punto de la foto, y el punto vacío de «sin actividad» lo distingue sin el color. Dónde lo necesita Coppel, en las preguntas abiertas.
- 14/11/2026 · Rol `img` con el nombre de la persona, o decorativo cuando el nombre ya está escrito al lado, como el Avatar de React Spectrum (`alt` vacío) y la `contentDescription` nula de Compose. Producción no decía nada del texto alternativo.
- 14/11/2026 · No se pulsa ni tiene estados de interacción. Producción no los tenía. Un Avatar que abre algo es un Button con un Avatar dentro.
- 14/11/2026 · El «AvatarItem» de Web (una fila con avatar, título, descripción y chevron) no es este componente: es una fila de lista que lleva un Avatar.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
