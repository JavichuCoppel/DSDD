# Heading · Web

**Versión del contrato:** 0.2.1 · **Categoría:** typography · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Pone el titular de una pantalla o de una sección con uno de los cinco estilos de titular.

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone el titular de una pantalla o de una sección con uno de los cinco estilos de titular. Su vecino es Display, que solo va en una portada o una campaña; y Text, que es el texto corrido que sigue al titular.

Esta spec se genera desde `componentes/heading/heading.contrato.json`, `componentes/heading/heading.guia.md`, `componentes/heading/heading.web.md`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- El título de una pantalla.
- El título de una sección o de una tarjeta.

### Cuándo usarlo

- Para el titular de una pantalla o de una sección.
- inverse solo sobre un fondo oscuro.

### Cuándo no usarlo

- Para el titular de una portada o de una campaña: eso es Display.
- Para texto corrido: eso es Text.
- Con un enlace al lado dentro del mismo componente: el «Ver todo» de una selección va en la cabecera del Carousel o del ProductGroup.

## Anatomía

1. **Texto** (`text`): el titular, con su estilo y su color. Si no cabe, pasa a la línea siguiente.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `text` | text | Siempre | No | El titular, con el estilo de config.level y el color de config.color. Si no cabe, pasa a la línea siguiente. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, cart-summary-title).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `text` | string | — | — | Sí | `text` | — | El texto del titular. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `level` | enum | `header-1` · `header-2` · `header-3` · `subheader-1` · `subheader-2` | `header-2` | No | `text` | `typography.header.1` · `typography.header.2` · `typography.header.3` · `typography.subheader.1` · `typography.subheader.2` | Estilo del titular. En móvil, cada uno baja un paso (modo Móvil de la colección Tipografía). |
| `color` | enum | `default` · `inverse` | `default` | No | `text` | `text.heading.default` · `text.heading.inverse` | Rol de color del titular: default sobre fondo claro, inverse sobre fondo oscuro. Solo roles text.\*. |
| `align` | enum | `start` · `center` · `end` | `start` | No | `text` | — | Alineación del texto dentro de su ancho. start y end siguen la dirección de lectura. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

Ninguna.

### accessibility · lo que se anuncia

Rol `heading` · teclado: —.

Sin propiedades en esta parte.

### events · qué avisa

Sin propiedades en esta parte.

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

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

## Estados

No tiene estados: no se pulsa ni cambia.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `text.heading.default` | color | `color.navy.600` | #081754 | #E3E3E3 | Encabezado sobre las superficies del tema |
| `text.heading.inverse` | color | `color.base.white` | #FFFFFF | #081754 | Encabezado sobre una superficie invertida |
| `typography.header.1` | typography | valor | Sharp Sans Disp No2 · 36px / 1.3 · 600 | Sharp Sans Disp No2 · 36px / 1.3 · 600 | — |
| `typography.header.2` | typography | valor | Sharp Sans Disp No2 · 28px / 1.3 · 600 | Sharp Sans Disp No2 · 28px / 1.3 · 600 | — |
| `typography.header.3` | typography | valor | Sharp Sans Disp No2 · 24px / 1.3 · 600 | Sharp Sans Disp No2 · 24px / 1.3 · 600 | — |
| `typography.subheader.1` | typography | valor | Sharp Sans Disp No2 · 20px / 1.3 · 600 | Sharp Sans Disp No2 · 20px / 1.3 · 600 | — |
| `typography.subheader.2` | typography | valor | Sharp Sans Disp No2 · 18px / 1.3 · 600 | Sharp Sans Disp No2 · 18px / 1.3 · 600 | — |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Se anuncia como titular en las tres plataformas. En web lleva además su nivel (h1 a h6); Android e iOS no tienen niveles.
- El contraste de `text.heading.default` y `text.heading.inverse` es el de sus tokens; esta guía no lo ha medido por su cuenta.

### En Web

- **Nivel WCAG:** AA. **Rol:** titular, con su nivel semántico (`h1`-`h5`) por defecto o el que diga `as`.
- El texto hereda el color del token semántico `text.heading.*`: cumple contraste AA frente al fondo del tema (Coppel Light y Coppel Dark).

## Reglas: siempre y nunca

### Siempre

- Para el titular de una pantalla o de una sección.
- inverse solo sobre un fondo oscuro.

### Nunca

- Para el titular de una portada o de una campaña: eso es Display.
- Para texto corrido: eso es Text.
- Con un enlace al lado dentro del mismo componente: el «Ver todo» de una selección va en la cabecera del Carousel o del ProductGroup.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 09/12/2026 | DsHeading de @coppel/dsdd/componentes, sobre Chakra UI v3 |

#### Cómo se llama cada parte del contrato

| Contrato | `DsHeading` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.level` | Prop `level`: aplica el textStyle `typography.header.1`…`typography.subheader.2` y fija la etiqueta semántica por defecto (`header-1`→h1, `header-2`→h2, `header-3`→h3, `subheader-1`→h4, `subheader-2`→h5) |
| `config.color` | Prop `color` con el token `text.heading.default` o `text.heading.inverse` |
| `config.align` | Prop `align` (`start` / `center` / `end`) |

#### Solo en esta plataforma

- **La prop `as`** sobreescribe la etiqueta semántica (h1-h6) sin cambiar el estilo tipográfico: un `header-2` que sea el primer titular de la página puede ir con `as="h1"`.
- El enlace del `ComponentHeading` de la librería actual no es de Heading: es el «Ver todo» de la cabecera del Carousel o del ProductGroup.
- **`subheader-2` → `h5` por defecto** (responsable del DSDD, 12/12/2026): es el nivel natural tras `subheader-1` → `h4`. Con la prop `as` se ajusta por página sin cambiar el token tipográfico.

#### Reglas de la plataforma

- El estilo tipográfico sale del textStyle `typography.header.*` / `typography.subheader.*`; el color, del token semántico `text.heading.*`.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada.

## Ejemplos de uso

#### Uso

```tsx
import { DsHeading } from '@coppel/dsdd/componentes'

// Titular de sección (h2 por defecto con level='header-2')
<DsHeading level="header-2" data-testid="cart-summary-title">Resumen de tu compra</DsHeading>

// Primer titular de la página: estilo header-2 con etiqueta h1
<DsHeading level="header-2" as="h1" data-testid="page-title">Mi cuenta</DsHeading>
```

## Traducción a Figma

No tiene máster ni prototipo: es un componente tipográfico (norma, «Un componente tipográfico»). En Figma es un texto con un estilo de Foundations (`typography/header/1` · `typography/header/2` · `typography/header/3` · `typography/subheader/1` · `typography/subheader/2`) y su color, una variable `text/*` (2 roles en «Tokens autorizados»). Esta spec va en Foundations, junto a los estilos.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.header.*` o
  `typography.subheader.*`.
- **13/11/2026 · Heading es solo texto.** el responsable del DSDD: «No, Heading es solo texto». El «ver todo» del `ComponentHeading` de web es un patrón
  de cabecera de sección, aparte.
- **13/11/2026 · El nivel del documento es de web.** Por la regla 4 de la norma: Android e iOS marcan el titular sin nivel.
- 17/11/2026 · **Cuándo va cada nivel.** `header-1` es el título de la pantalla, uno por pantalla; `header-2`, el de cada sección (por eso es el de por defecto); `header-3`, el de una subsección; y `subheader-1` y `subheader-2`, los de bloques pequeños, como una tarjeta o una lista.
- 17/11/2026 · **No se saltan niveles del documento.** En web, un `h3` va dentro de un `h2`: el lector de pantalla navega por niveles. El estilo puede ser otro: el nivel del documento lo elige quien usa el componente, aparte del estilo, como `as` en Polaris. Por defecto, `header-1` es `h1`, `header-2` es `h2`, `header-3` es `h3` y los `subheader`, `h4`.
- 08/12/2026 · **El «ver todo» no es la SectionHeader.** El título con enlace del `ComponentHeading` es la cabecera de una selección, y su «Ver todo» lo tienen el Carousel y el ProductGroup. La SectionHeader (CDS-T64) es otra cosa: la cabecera de una página interior, con sus migas y sus pestañas. Lo que decía la decisión del 13/11/2026, «un patrón de cabecera de sección», se refiere a lo primero.

## Preguntas abiertas

Ninguna.

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | Componente React DsHeading: receta Chakra v3 con textStyles, prop `as`, etiqueta semántica por nivel |

## Contrato completo · JSON

Contenido íntegro de `componentes/heading/heading.contrato.json`, con SHA-1 `328199fb8efa897233b924b8b7a0946e349bcc1a`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "heading",
  "name": "Heading",
  "version": "0.2.1",
  "category": "typography",
  "description": "Pone el titular de una pantalla o de una sección con uno de los cinco estilos de titular.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "text",
      "kind": "text",
      "required": true,
      "description": "El titular, con el estilo de config.level y el color de config.color. Si no cabe, pasa a la línea siguiente."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, cart-summary-title)."
  },
  "data": [
    {
      "name": "text",
      "type": "string",
      "required": true,
      "description": "El texto del titular.",
      "part": "text"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "level",
      "type": "enum",
      "values": [
        "header-1",
        "header-2",
        "header-3",
        "subheader-1",
        "subheader-2"
      ],
      "default": "header-2",
      "description": "Estilo del titular. En móvil, cada uno baja un paso (modo Móvil de la colección Tipografía).",
      "tokens": [
        "typography.header.1",
        "typography.header.2",
        "typography.header.3",
        "typography.subheader.1",
        "typography.subheader.2"
      ],
      "part": "text"
    },
    {
      "name": "color",
      "type": "enum",
      "values": [
        "default",
        "inverse"
      ],
      "default": "default",
      "description": "Rol de color del titular: default sobre fondo claro, inverse sobre fondo oscuro. Solo roles text.*.",
      "tokens": [
        "text.heading.default",
        "text.heading.inverse"
      ],
      "part": "text"
    },
    {
      "name": "align",
      "type": "enum",
      "values": [
        "start",
        "center",
        "end"
      ],
      "default": "start",
      "description": "Alineación del texto dentro de su ancho. start y end siguen la dirección de lectura.",
      "part": "text"
    }
  ],
  "state": [],
  "interactions": {},
  "accessibility": {
    "role": "heading",
    "keyboard": [],
    "properties": []
  },
  "events": [],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para el titular de una pantalla o de una sección.",
      "inverse solo sobre un fondo oscuro."
    ],
    "never": [
      "Para el titular de una portada o de una campaña: eso es Display.",
      "Para texto corrido: eso es Text.",
      "Con un enlace al lado dentro del mismo componente: el «Ver todo» de una selección va en la cabecera del Carousel o del ProductGroup."
    ]
  }
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/heading/heading.contrato.json` | `328199fb8efa897233b924b8b7a0946e349bcc1a` |
| `componentes/heading/heading.guia.md` | `3a6cb22aa21cb3feee0cd4f7adf2be857293615e` |
| `componentes/heading/heading.web.md` | `ab455ab60667683f557712884a31a1d910c385c2` |
