# Heading

## Definición

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone el titular de una pantalla o de una sección con uno de los cinco estilos de titular. Su vecino es Display, que solo va en una
portada o una campaña; y Text, que es el texto corrido que sigue al titular.

## Casos de uso

- El título de una pantalla.
- El título de una sección o de una tarjeta.

## Cuándo usarlo

- Para el titular de una pantalla o de una sección.
- inverse solo sobre un fondo oscuro.

## Cuándo no usarlo

- Para el titular de una portada o de una campaña: eso es Display.
- Para texto corrido: eso es Text.
- Con un enlace al lado dentro del mismo componente: el «Ver todo» de una selección va en la cabecera del Carousel o del ProductGroup.

## Variantes y jerarquías

No tiene variantes. `config.level` elige el estilo de titular:

| Nivel | Token | Escritorio | Móvil |
|---|---|---|---|
| `header-1` | `typography.header.1` | 36 px | 28 px |
| `header-2` | `typography.header.2` | 28 px | 24 px |
| `header-3` | `typography.header.3` | 24 px | 20 px |
| `subheader-1` | `typography.subheader.1` | 20 px | 18 px |
| `subheader-2` | `typography.subheader.2` | 18 px | 16 px |

```ejemplo
header-1: Mi cuenta
header-2: Pedidos recientes
header-3: Entregados
subheader-1: Dirección de entrega
subheader-2: Forma de pago
```

## Anatomía

1. **Texto** (`text`): el titular, con su estilo y su color. Si no cabe, pasa a la línea siguiente.

## Estados

No tiene estados: no se pulsa ni cambia.

## Accesibilidad

- Se anuncia como titular en las tres plataformas. En web lleva además su nivel (h1 a h6); Android e iOS no tienen niveles.
- El contraste de `text.heading.default` y `text.heading.inverse` es el de sus tokens; esta guía no lo ha medido por su cuenta.

## Decisiones

- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.header.*` o
  `typography.subheader.*`.
- **13/11/2026 · Heading es solo texto.** el responsable del DSDD: «No, Heading es solo texto». El «ver todo» del `ComponentHeading` de web es un patrón
  de cabecera de sección, aparte.
- **13/11/2026 · El nivel del documento es de web.** Por la regla 4 de la norma: Android e iOS marcan el titular sin nivel.
- 17/11/2026 · **Cuándo va cada nivel.** `header-1` es el título de la pantalla, uno por pantalla; `header-2`, el de cada sección (por eso es el de por defecto); `header-3`, el de una subsección; y `subheader-1` y `subheader-2`, los de bloques pequeños, como una tarjeta o una lista.
- 17/11/2026 · **No se saltan niveles del documento.** En web, un `h3` va dentro de un `h2`: el lector de pantalla navega por niveles. El estilo puede ser otro: el nivel del documento lo elige quien usa el componente, aparte del estilo, como `as` en Polaris. Por defecto, `header-1` es `h1`, `header-2` es `h2`, `header-3` es `h3` y los `subheader`, `h4`.
- 08/12/2026 · **El «ver todo» no es la SectionHeader.** El título con enlace del `ComponentHeading` es la cabecera de una selección, y su «Ver todo» lo tienen el Carousel y el ProductGroup. La SectionHeader (CDS-T64) es otra cosa: la cabecera de una página interior, con sus migas y sus pestañas. Lo que decía la decisión del 13/11/2026, «un patrón de cabecera de sección», se refiere a lo primero.
