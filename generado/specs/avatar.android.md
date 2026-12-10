# Avatar · Android

**Versión del contrato:** 0.2.1 · **Categoría:** status · **Responsable:** Equipo DSDD · **Estado en Android:** beta · **Tecnologías:** Jetpack Compose

## Propósito y alcance

Representa a una persona o a una cuenta con su foto, sus iniciales o un icono, y puede decir si está disponible.

> **Borrador.** Propuesta de /dsdd sobre el Avatar de Web (v1.0.0) y el de Android e iOS de producción, tomados como inventario de casos. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Avatar representa a una persona o a una cuenta: su foto o, si no la hay, sus iniciales, y si tampoco hay nombre, un icono. Ayuda a reconocer de un vistazo de quién es lo que se ve al lado: un comentario, un mensaje, la fila de una lista o la cabecera de una cuenta. Puede decir además si la persona está disponible.

```ejemplo
initials status: Laura Pérez
```

No se pulsa. Si al pulsarlo se abre la cuenta o un menú, el Avatar va dentro de un Button, que es el que se pulsa y lleva el nombre. Un logotipo o la foto de un producto no son un Avatar: son imágenes.

Esta spec se genera desde `componentes/avatar/avatar.contrato.json`, `componentes/avatar/avatar.guia.md`, `componentes/avatar/avatar.android.md`, `tokens/componentes/avatar.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- **La cuenta de quien usa la app**, en la barra superior o en el menú: con su foto o sus iniciales; sin sesión iniciada, el icono.
- **Mensajes y comentarios**, como el chat con un asesor o las opiniones de un producto: el Avatar va antes del nombre.
- **Filas de una lista de personas**, como los beneficiarios o los contactos: en `md`, con el nombre al lado y `accessibility.decorative`.
- **La cabecera de una cuenta**, en `lg`, encima o al lado del nombre.

### Cuándo usarlo

```ejemplo
image: Laura Pérez
initials: Jorge Martínez
```

- Para representar a una persona o a una cuenta junto a lo que es suyo: un comentario, un mensaje, una fila de una lista, la cabecera de su cuenta.
- `data.name` siempre que se conozca: da las iniciales cuando la foto no carga y es lo que se anuncia.
- `accessibility.decorative` cuando el nombre ya está escrito al lado, para que no se lea dos veces.
- La disponibilidad también en texto, junto al Avatar o en su nombre accesible: el punto no puede ser la única señal.

### Cuándo no usarlo

```ejemplo
icon: Sin nombre
```

- Como botón: si al pulsarlo pasa algo, va dentro de un Button o de la parte que se pulsa de otro componente, que lleva el nombre.
- Para un logotipo, un producto o una imagen de contenido: eso es una imagen, no un Avatar.
- Con un icono distinto de `user-profile` o con un color por persona: todos los Avatar sin foto son iguales.
- `state.status` como adorno: si la pantalla no necesita saber si la persona está disponible, `none`.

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

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | No | El círculo, del lado avatar.size.\<tamaño>.box, con el fondo avatar.bg.default. Recorta la imagen y no se pulsa. |
| `image` | indicator | Con `data.src` | No | La foto de data.src, que llena el círculo. Si no carga, se pinta lo siguiente de la cadena: las iniciales o el icono. |
| `initials` | text | Con `data.name` | No | Hasta dos letras sacadas de data.name, en mayúsculas y centradas: sin imagen, o mientras no carga. |
| `icon` | icon | Opcional | No | El icono user-profile de la librería, centrado: sin imagen y sin nombre. Lo pone el componente: no se elige. |
| `status-indicator` | indicator | Con `state.status` | No | El punto de disponibilidad, abajo a la derecha y separado del círculo por un aro del color de la superficie. Solo si state.status no es none. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, account-avatar).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `src` | string | — | — | No | `image` | — | La dirección de la foto. Si falta o no carga, el Avatar enseña las iniciales o, sin nombre, el icono. |
| `name` | string | — | — | No | `initials` | — | El nombre de la persona o de la cuenta («Laura Pérez»). Da las iniciales y es el nombre accesible. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `container` | `avatar.size.*` | Lado del círculo y tamaño de las iniciales, del icono y del indicador, de los tokens avatar.size.\*: sm en una línea de texto o un comentario, md en una fila de lista y lg en la cabecera de una cuenta. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `status` | enum | `none` · `available` · `unavailable` · `inactive` | `none` | No | `status-indicator` | `avatar.status.*` | La disponibilidad de la persona, si la pantalla la necesita: available, unavailable o inactive pintan el indicador; none lo quita. Se anuncia con el nombre («Laura Pérez, disponible»). |

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `img` · teclado: —.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando no hay data.name o tiene que ser otro («Mi cuenta»). |
| `decorative` | boolean | — | `false` | No | — | — | No se anuncia, porque el nombre ya está escrito al lado, como en una fila de lista o en un comentario. |

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

| **Cuando** | **Exige** | **Gravedad** | **Mensaje** |
|---|---|---|---|
| `accessibility.decorative` = `false` | al menos una de `data.name`, `accessibility.label` | error | Un Avatar que se anuncia necesita un nombre: data.name o accessibility.label. |

## Variantes y jerarquías

El Avatar no tiene variantes: ninguno pesa más que otro. Lo que enseña sale de los datos, por este orden, y cambia su tamaño (`config.size`).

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

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `avatar.bg.default` | color | `surface.background.primary` | #C9C9C9 | #2E2E2E | Fondo neutro: el mismo para todas las personas. Sin color por persona. |
| `avatar.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | Color de las iniciales: 4,5:1 sobre avatar.bg.default en los dos temas. |
| `avatar.icon.default` | color | `icon.default` | #081754 | #E3E3E3 | Color del icono: 3:1 sobre avatar.bg.default en los dos temas. |
| `avatar.font-family` | fontFamily | `typeface.label` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Familia de las iniciales. |
| `avatar.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de las iniciales: 600, para que dos letras pequeñas se lean. |
| `avatar.line-height` | number | `line-height.label` | 1.3 | 1.3 | Interlineado de las iniciales: una sola línea. |
| `avatar.radius` | dimension | `rounded.full` | 999px | 999px | El Avatar es un círculo. |
| `avatar.status.available.bg` | color | `icon.states.success.strong` | #079E41 | #6DE99C | Disponible: 3:1 sobre el aro en los dos temas. |
| `avatar.status.unavailable.bg` | color | `icon.states.error.strong` | #D43328 | #FF8E85 | No disponible: 3:1 sobre el aro en los dos temas. |
| `avatar.status.inactive.bg` | color | `surface.raised` | #FFFFFF | #2E2E2E | Sin actividad: el punto va vacío, para que no dependa solo del color. |
| `avatar.status.inactive.border` | color | `field.border.strong` | #6B6B6B | #8C8C8C | Contorno del punto vacío: 3:1 sobre su relleno y sobre el aro. |
| `avatar.status.ring` | color | `surface.raised` | #FFFFFF | #2E2E2E | Aro que separa el punto del círculo y de la foto: el color de la superficie de una tarjeta o una lista. |
| `avatar.status.ring-width` | dimension | `border-width.2` | 2px | 2px | Grosor del aro. |
| `avatar.status.border-width` | dimension | `border-width.2` | 2px | 2px | Grosor del contorno del punto vacío. |
| `avatar.size.sm.box` | dimension | `size.control.sm` | 32px | 32px | Lado del círculo en una línea de texto o en un comentario. |
| `avatar.size.sm.font-size` | dimension | `font-size.label.sm` | 12px | 12px | Tamaño de las iniciales. |
| `avatar.size.sm.icon-size` | dimension | `size.icon.sm` | 16px | 16px | Lado del icono. |
| `avatar.size.sm.status-size` | dimension | `spacing.8` | 8px | 8px | Lado del punto de disponibilidad, sin el aro. |
| `avatar.size.md.box` | dimension | `size.control.md` | 40px | 40px | Lado del círculo en una fila de lista. Por defecto. |
| `avatar.size.md.font-size` | dimension | `font-size.label.md` | 14px | 14px | Tamaño de las iniciales. |
| `avatar.size.md.icon-size` | dimension | `size.icon.md` | 20px | 20px | Lado del icono. |
| `avatar.size.md.status-size` | dimension | `spacing.10` | 10px | 10px | Lado del punto de disponibilidad, sin el aro. |
| `avatar.size.lg.box` | dimension | `size.control.lg` | 48px | 48px | Lado del círculo en la cabecera de una cuenta. |
| `avatar.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | Tamaño de las iniciales. |
| `avatar.size.lg.icon-size` | dimension | `size.icon.lg` | 24px | 24px | Lado del icono. |
| `avatar.size.lg.status-size` | dimension | `spacing.12` | 12px | 12px | Lado del punto de disponibilidad, sin el aro. |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `img`, con nombre accesible: `data.name`, o `accessibility.label` si no hay nombre o tiene que ser otro. Con `state.status`, el nombre lleva detrás la disponibilidad: «Laura Pérez, disponible».
- Con `accessibility.decorative` no se anuncia: es para cuando el nombre ya está escrito al lado. Sin nombre y sin `accessibility.label`, tiene que ser decorativo (`constraints`).
- La foto no lleva un texto alternativo propio: el nombre accesible ya es el del Avatar. Las iniciales y el icono no se anuncian por separado.
- La disponibilidad no depende solo del color: se anuncia con el nombre, la pantalla la dice en texto, y el punto de «sin actividad» va vacío.
- Contraste, medido con la fórmula de WCAG 2.2 desde los semánticos: las iniciales sobre `avatar.bg.default`, 10,06:1 en Coppel Light y 10,58:1 en Coppel Dark (mínimo 4,5:1); el icono, lo mismo (mínimo 3:1). El punto contra su aro (`surface.raised`): disponible, 3,51:1 y 8,91:1; no disponible, 4,88:1 y 6,12:1; el contorno del punto vacío, 5,33:1 y 4,04:1 (mínimo 3:1, WCAG 1.4.11).
- El círculo frente a la superficie de alrededor no llega a 3:1 (1,66:1 sobre `surface.raised` en Coppel Light y 1,00:1 en Coppel Dark): no hace falta, porque el Avatar no es un control y lo que informa es su contenido.
- Está medido el contraste, con los semánticos de la fuente y `validar.mjs`. No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Android

- **Nivel WCAG:** AA · **Rol:** `Role.Image`

**TalkBack**

- Lee el nombre y la disponibilidad como una sola descripción: «Laura Pérez, disponible» (`Modifier.semantics(mergeDescendants = true) { contentDescription = …; role = Role.Image }`).
- La foto, las iniciales y el icono van con `contentDescription = null`.
- Con `decorative`, `clearAndSetSemantics {}`: TalkBack lo salta.
- No es enfocable ni tiene `clickable`.

## Reglas: siempre y nunca

### Siempre

- Para representar a una persona o a una cuenta junto a lo que es suyo: un comentario, un mensaje, una fila de una lista, la cabecera de su cuenta.
- data.name siempre que se conozca: da las iniciales cuando la foto no carga y es lo que se anuncia.
- accessibility.decorative cuando el nombre ya está escrito al lado, para que no se lea dos veces.
- La disponibilidad también en texto, junto al Avatar o en su nombre accesible: el punto no puede ser la única señal.

### Nunca

- Como botón: si al pulsarlo pasa algo, va dentro de un Button o de la parte que se pulsa de otro componente, que lleva el nombre.
- Para un logotipo, un producto o una imagen de contenido: eso es una imagen, no un Avatar.
- Con un icono distinto de user-profile o con un color por persona: todos los Avatar sin foto son iguales.
- state.status como adorno: si la pantalla no necesita saber si la persona está disponible, none.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Jetpack Compose | beta | 0.1.0 | 14/11/2026 | Box recortado en círculo, propio del DS, con AsyncImage de Coil para la foto (por confirmar) y un Box para el punto |

#### Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.src` | Parámetro `src: String?` |
| `data.name` | Parámetro `name: String?` |
| `config.size` | Parámetro `size: AvatarSize` |
| `state.status` | Parámetro `status: AvatarStatus` |
| `accessibility.label` | Parámetro `accessibilityLabel`, a `contentDescription` |
| `accessibility.decorative` | Parámetro `decorative`: `Modifier.clearAndSetSemantics {}` |

#### Reglas de la plataforma

- Los colores y medidas salen de los tokens `avatar.*`; nunca un color suelto en el componente.
- La foto se pinta con `ContentScale.Crop` dentro de `CircleShape`. Mientras carga o si falla, se ven las iniciales o el icono `user-profile` (el `placeholder` y el `error` de la imagen).
- Las iniciales se sacan de `name`: la primera letra del nombre y la del primer apellido, en mayúsculas.
- El punto de disponibilidad va alineado abajo a la derecha (`Alignment.BottomEnd`), con un borde de `avatar.status.ring-width` en `avatar.status.ring` que hace de aro.
- No hay `Avatar` en Material 3: el componente es propio del DS.

## Ejemplos de uso

> **Ejemplos de referencia, sin compilar.** Los nombres de recurso salen de los tokens
> (`avatar.bg.default` → `DsTokens.AvatarBgDefault`).

#### Jetpack Compose · Uso

```kotlin
DsAvatar(name = "Laura Pérez", src = foto, status = AvatarStatus.Available, modifier = Modifier.testTag("advisor-avatar"))

Row { DsAvatar(name = "Jorge Martínez", decorative = true); Text("Jorge Martínez") }
```

#### Jetpack Compose · Componente

```kotlin
@Composable
fun DsAvatar(
    modifier: Modifier = Modifier,
    src: String? = null,
    name: String? = null,
    size: AvatarSize = AvatarSize.Md,
    status: AvatarStatus = AvatarStatus.None,
    accessibilityLabel: String? = null,
    decorative: Boolean = false,
) {
    val nombre = listOfNotNull(accessibilityLabel ?: name, status.texto).joinToString(", ")
    val semantica = if (decorative) Modifier.clearAndSetSemantics {} else Modifier.semantics(mergeDescendants = true) { contentDescription = nombre; role = Role.Image }
    Box(modifier.then(semantica).size(size.box)) {
        Box(Modifier.matchParentSize().clip(CircleShape).background(DsTokens.AvatarBgDefault), contentAlignment = Alignment.Center) {
            val respaldo: @Composable () -> Unit = {
                if (name != null) Text(iniciales(name), color = DsTokens.AvatarTextDefault, style = size.estiloIniciales)
                else Icon(DsIcons.UserProfile, contentDescription = null, tint = DsTokens.AvatarIconDefault, modifier = Modifier.size(size.icono))
            }
            if (src == null) respaldo()
            else SubcomposeAsyncImage(model = src, contentDescription = null, contentScale = ContentScale.Crop, loading = { respaldo() }, error = { respaldo() })
        }
        if (status != AvatarStatus.None) Box(
            Modifier.align(Alignment.BottomEnd).size(size.punto)
                .border(DsTokens.AvatarStatusRingWidth, DsTokens.AvatarStatusRing, CircleShape)
                .background(status.relleno, CircleShape)
        )
    }
}
```

## Traducción a Figma

Component set `Avatar`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `status` | variante | `none` · `available` · `unavailable` · `inactive` | `state.status` |
| `showSrc` | booleano | — | `data.src`: enseña `image` |
| `showName` | booleano | — | `data.name`: enseña `initials` |
| `name` | texto | — | `data.name` |

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `avatar`: 26 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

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

## Preguntas abiertas

- ¿Dónde necesita Coppel la disponibilidad (state.status)? Producción la dibuja en las tres plataformas, pero ninguna pantalla documentada la usa. Si es la del chat con un asesor, ¿qué textos se anuncian: «Disponible», «No disponible» y «Sin actividad»?
- ¿Se necesita un Avatar más grande que lg para la cabecera de perfil (producción usa 80)? Haría falta un rol de tamaño nuevo: ver el informe.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/avatar/avatar.contrato.json`, con SHA-1 `2ad5f15afe29c0de3ec93a458da200255c1b2ee5`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "avatar",
  "name": "Avatar",
  "version": "0.2.1",
  "category": "status",
  "description": "Representa a una persona o a una cuenta con su foto, sus iniciales o un icono, y puede decir si está disponible.",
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
      "description": "El círculo, del lado avatar.size.<tamaño>.box, con el fondo avatar.bg.default. Recorta la imagen y no se pulsa."
    },
    {
      "name": "image",
      "kind": "indicator",
      "presentWhen": "data.src",
      "description": "La foto de data.src, que llena el círculo. Si no carga, se pinta lo siguiente de la cadena: las iniciales o el icono."
    },
    {
      "name": "initials",
      "kind": "text",
      "presentWhen": "data.name",
      "description": "Hasta dos letras sacadas de data.name, en mayúsculas y centradas: sin imagen, o mientras no carga."
    },
    {
      "name": "icon",
      "kind": "icon",
      "description": "El icono user-profile de la librería, centrado: sin imagen y sin nombre. Lo pone el componente: no se elige."
    },
    {
      "name": "status-indicator",
      "kind": "indicator",
      "presentWhen": "state.status",
      "description": "El punto de disponibilidad, abajo a la derecha y separado del círculo por un aro del color de la superficie. Solo si state.status no es none."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, account-avatar)."
  },
  "data": [
    {
      "name": "src",
      "type": "string",
      "part": "image",
      "description": "La dirección de la foto. Si falta o no carga, el Avatar enseña las iniciales o, sin nombre, el icono."
    },
    {
      "name": "name",
      "type": "string",
      "part": "initials",
      "description": "El nombre de la persona o de la cuenta («Laura Pérez»). Da las iniciales y es el nombre accesible."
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
      "part": "container",
      "tokens": [
        "avatar.size.*"
      ],
      "description": "Lado del círculo y tamaño de las iniciales, del icono y del indicador, de los tokens avatar.size.*: sm en una línea de texto o un comentario, md en una fila de lista y lg en la cabecera de una cuenta."
    }
  ],
  "state": [
    {
      "name": "status",
      "type": "enum",
      "values": [
        "none",
        "available",
        "unavailable",
        "inactive"
      ],
      "default": "none",
      "part": "status-indicator",
      "tokens": [
        "avatar.status.*"
      ],
      "description": "La disponibilidad de la persona, si la pantalla la necesita: available, unavailable o inactive pintan el indicador; none lo quita. Se anuncia con el nombre («Laura Pérez, disponible»)."
    }
  ],
  "interactions": {},
  "accessibility": {
    "role": "img",
    "keyboard": [],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando no hay data.name o tiene que ser otro («Mi cuenta»)."
      },
      {
        "name": "decorative",
        "type": "boolean",
        "default": false,
        "description": "No se anuncia, porque el nombre ya está escrito al lado, como en una fila de lista o en un comentario."
      }
    ]
  },
  "events": [],
  "constraints": [
    {
      "when": {
        "accessibility.decorative": false
      },
      "require": {
        "anyOf": [
          "data.name",
          "accessibility.label"
        ]
      },
      "severity": "error",
      "message": "Un Avatar que se anuncia necesita un nombre: data.name o accessibility.label."
    }
  ],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para representar a una persona o a una cuenta junto a lo que es suyo: un comentario, un mensaje, una fila de una lista, la cabecera de su cuenta.",
      "data.name siempre que se conozca: da las iniciales cuando la foto no carga y es lo que se anuncia.",
      "accessibility.decorative cuando el nombre ya está escrito al lado, para que no se lea dos veces.",
      "La disponibilidad también en texto, junto al Avatar o en su nombre accesible: el punto no puede ser la única señal."
    ],
    "never": [
      "Como botón: si al pulsarlo pasa algo, va dentro de un Button o de la parte que se pulsa de otro componente, que lleva el nombre.",
      "Para un logotipo, un producto o una imagen de contenido: eso es una imagen, no un Avatar.",
      "Con un icono distinto de user-profile o con un color por persona: todos los Avatar sin foto son iguales.",
      "state.status como adorno: si la pantalla no necesita saber si la persona está disponible, none."
    ]
  },
  "openQuestions": [
    "¿Dónde necesita Coppel la disponibilidad (state.status)? Producción la dibuja en las tres plataformas, pero ninguna pantalla documentada la usa. Si es la del chat con un asesor, ¿qué textos se anuncian: «Disponible», «No disponible» y «Sin actividad»?",
    "¿Se necesita un Avatar más grande que lg para la cabecera de perfil (producción usa 80)? Haría falta un rol de tamaño nuevo: ver el informe."
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/avatar/avatar.contrato.json` | `2ad5f15afe29c0de3ec93a458da200255c1b2ee5` |
| `componentes/avatar/avatar.guia.md` | `08dcbaeeeb0092a15c4e88157a3adffe9e43d8d8` |
| `componentes/avatar/avatar.android.md` | `7a0185b1d9a2340df1aa42363b1e48714f10e6b3` |
| `tokens/componentes/avatar.tokens.json` | `af6368d5ddd8a6fb7a8cf8f142eea0868fef6062` |
