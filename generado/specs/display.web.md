# Display · Web

**Versión del contrato:** 0.2.1 · **Categoría:** typography · **Responsable:** Equipo DSDD · **Estado en Web:** planned · **Tecnologías:** Chakra UI

## Propósito y alcance

Pone el titular de una portada o de una campaña con el estilo display, el único con la familia de titulares (Reckless).

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone el titular de una portada o de una campaña con el estilo `display`, el único con la familia de titulares (Reckless Neue Medium). Su vecino es Heading: el titular de una pantalla o de una sección es un Heading.

Esta spec se genera desde `componentes/display/display.contrato.json`, `componentes/display/display.guia.md`, `componentes/display/display.web.md`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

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

### En Web

- **Nivel WCAG:** AA. **Rol:** titular `h1` por defecto.
- El color `inverse` está diseñado para fondos oscuros; el contraste frente al fondo claro no cumple AA y no debe usarse sobre fondo blanco.

## Reglas: siempre y nunca

### Siempre

- Solo en el titular de una portada o de una campaña.
- Uno por pantalla.

### Nunca

- Dos en la misma pantalla.
- En un formulario o en un flujo de compra.
- Para el titular de una sección: eso es Heading.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `planned`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | planned | 0.3.0 | 09/12/2026 | DsDisplay de @coppel/dsdd/componentes, sobre Chakra UI v3 |

#### Cómo se llama cada parte del contrato

| Contrato | `DsDisplay` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.color` | Prop `color`: `default` → `text.heading.default`, `inverse` → `text.heading.inverse` |
| `config.align` | Prop `align` (`start` / `center` / `end`) |

#### Solo en esta plataforma

- **La prop `as`** sobreescribe la etiqueta semántica (h1 por defecto). El contrato dice «uno por pantalla»; la etiqueta es siempre `h1` salvo que el contexto exija otro nivel.

#### Reglas de la plataforma

- El estilo tipográfico viene del textStyle `typography.display` (Reckless Neue, peso 500); el color, del token semántico `text.heading.*`.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada.

## Ejemplos de uso

#### Uso

```tsx
import { DsDisplay } from '@coppel/dsdd/componentes'

// Titular de portada (h1 por defecto)
<DsDisplay data-testid="campaign-hero-title">Ofertas de hoy</DsDisplay>

// Con color inverse sobre fondo oscuro
<div style={{ background: '#081754' }}>
  <DsDisplay color="inverse">Ofertas de hoy</DsDisplay>
</div>
```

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
| 0.3.0 | 09/12/2026 | Planificado | Componente React DsDisplay: receta Chakra v3 con textStyle typography.display, prop `as` |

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
| `componentes/display/display.web.md` | `ef7911334c5e8c351791ef8f247d9820b97d6bc4` |
