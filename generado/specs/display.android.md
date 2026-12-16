# Display · Android

**Versión del contrato:** 0.2.1 · **Categoría:** typography · **Responsable:** Equipo DSDD · **Estado en Android:** planned · **Tecnologías:** Jetpack Compose

## Propósito y alcance

Pone el titular de una portada o de una campaña con el estilo display, el único con la familia de titulares (Reckless).

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone el titular de una portada o de una campaña con el estilo `display`, el único con la familia de titulares (Reckless Neue Medium). Su vecino es Heading: el titular de una pantalla o de una sección es un Heading.

Esta spec se genera desde `componentes/display/display.contrato.json`, `componentes/display/display.guia.md`, `componentes/display/display.android.md`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- El titular de la portada de una sección del sitio.
- El titular de una campaña.

### Cuándo usarlo

- Solo en el titular de una portada o de una campaña.
- Uno por pantalla.

### Cuándo no usarlo

- Dos en la misma pantalla.
- En un formulario o en un flujo de compra.
- Para el titular de una sección: eso es Heading.

## Anatomía

1. **Texto** (`text`): el titular, con el estilo `display` y su color.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `text` | text | Siempre | No | El titular, con el estilo typography.display (48 px, 36 en móvil) y el color de config.color. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, campaign-hero-title).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `text` | string | — | — | Sí | `text` | `typography.display` | El texto del titular. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `color` | enum | `default` · `inverse` | `default` | No | `text` | `text.heading.default` · `text.heading.inverse` | Rol de color del titular: default sobre fondo claro, inverse sobre fondo oscuro o sobre una imagen. Solo roles text.\*. |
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

No tiene variantes. Un solo estilo, `typography.display`: 48 px en escritorio y 36 en móvil.

```ejemplo
display: Ofertas de temporada
```

## Estados

No tiene estados: no se pulsa ni cambia.

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `text.heading.default` | color | `color.navy.600` | #081754 | #E3E3E3 | Encabezado sobre las superficies del tema |
| `text.heading.inverse` | color | `color.base.white` | #FFFFFF | #081754 | Encabezado sobre una superficie invertida |
| `typography.display` | typography | valor | Reckless Neue · 48px / 1.3 · 500 | Reckless Neue · 48px / 1.3 · 500 | — |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Se anuncia como titular en las tres plataformas.
- El contraste de `text.heading.default` y `text.heading.inverse` es el de sus tokens; esta guía no lo ha medido por su cuenta.

### En Android

- **Nivel WCAG:** AA. Se anuncia como titular: `Modifier.semantics { heading() }`.

## Reglas: siempre y nunca

### Siempre

- Solo en el titular de una portada o de una campaña.
- Uno por pantalla.

### Nunca

- Dos en la misma pantalla.
- En un formulario o en un flujo de compra.
- Para el titular de una sección: eso es Heading.

## Implementación por plataforma

### Android

Estado en Android según el contrato: `planned`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Jetpack Compose | planned | 0.1.0 | 13/11/2026 | Por construir: ningún repositorio tiene hoy un Display |

#### Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` |
| `data.text` | Parámetro `text` |
| `config.color` | Parámetro `color`, desde el token `text.heading.*` (por confirmar) |
| `config.align` | `config.textAlign` |

#### Reglas de la plataforma

- Por construir. El estilo sale de `typography.display` y el color, de `text.heading.*`.

## Ejemplos de uso

#### Jetpack Compose · Uso

Por construir.

## Traducción a Figma

No tiene máster ni prototipo: es un componente tipográfico (norma, «Un componente tipográfico»). En Figma es un texto con un estilo de Foundations (`typography/display`) y su color, una variable `text/*` (2 roles en «Tokens autorizados»). Esta spec va en Foundations, junto a los estilos.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- **13/11/2026 · Display en Reckless Medium.** Decisión F: lo dicen el brandbook y la guía tipográfica digital (fuente `v1.77.0`).
- **13/11/2026 · Solo en portadas y campañas, uno por pantalla.** el responsable del DSDD: «Portadas y campañas, 1 por pantalla».
- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.display`.

## Preguntas abiertas

- Ningún repositorio tiene hoy un Display: ¿quién lo construye en cada plataforma, y el lg del Text de Web es su antecedente?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Planificado | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |

## Contrato completo · JSON

Contenido íntegro de `componentes/display/display.contrato.json`, con SHA-1 `dfac9942f1d0b7760d66779a21b2dcbe8e6353ee`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "display",
  "name": "Display",
  "version": "0.2.1",
  "category": "typography",
  "description": "Pone el titular de una portada o de una campaña con el estilo display, el único con la familia de titulares (Reckless).",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "planned",
    "android": "planned",
    "ios": "planned"
  },
  "anatomy": [
    {
      "name": "text",
      "kind": "text",
      "required": true,
      "description": "El titular, con el estilo typography.display (48 px, 36 en móvil) y el color de config.color."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, campaign-hero-title)."
  },
  "data": [
    {
      "name": "text",
      "type": "string",
      "required": true,
      "description": "El texto del titular.",
      "part": "text",
      "tokens": [
        "typography.display"
      ]
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "color",
      "type": "enum",
      "values": [
        "default",
        "inverse"
      ],
      "default": "default",
      "description": "Rol de color del titular: default sobre fondo claro, inverse sobre fondo oscuro o sobre una imagen. Solo roles text.*.",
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
      "Solo en el titular de una portada o de una campaña.",
      "Uno por pantalla."
    ],
    "never": [
      "Dos en la misma pantalla.",
      "En un formulario o en un flujo de compra.",
      "Para el titular de una sección: eso es Heading."
    ]
  },
  "openQuestions": [
    "Ningún repositorio tiene hoy un Display: ¿quién lo construye en cada plataforma, y el lg del Text de Web es su antecedente?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/display/display.contrato.json` | `dfac9942f1d0b7760d66779a21b2dcbe8e6353ee` |
| `componentes/display/display.guia.md` | `2337d6e194db90c92d6116b97ab8f97932a51bcd` |
| `componentes/display/display.android.md` | `7b26a9f5dc7a935fb783071030692e9af703e6b9` |
