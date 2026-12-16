# Text · Web

**Versión del contrato:** 0.2.1 · **Categoría:** typography · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Pone en pantalla texto corrido con uno de los tres estilos de cuerpo y un rol de color.

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone en pantalla texto corrido con uno de los tres estilos de cuerpo y un rol de color. Es el texto de párrafos, descripciones y notas. Su vecino es Heading: si el texto nombra lo que viene detrás, es un titular. La etiqueta de un control no es un Text: la pone el componente con sus tokens.

Esta spec se genera desde `componentes/text/text.contrato.json`, `componentes/text/text.guia.md`, `componentes/text/text.web.md`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- El cuerpo de una pantalla o de una tarjeta.
- La descripción que acompaña a un titular.
- Una nota o un texto legal, con un enlace dentro si hace falta.

### Cuándo usarlo

- Para el texto corrido de una pantalla: párrafos, descripciones, notas y textos de ayuda.
- El color por su rol: secondary para lo que acompaña, los estados para su mensaje.

### Cuándo no usarlo

- Para un titular: eso es Heading o Display.
- Para la etiqueta de un control: la pone el componente con sus tokens.
- Con un color suelto o un tamaño fuera de los tres estilos de cuerpo.

## Anatomía

1. **Texto** (`text`): el texto, con su estilo y su color. Crece hacia abajo; con `config.maxLines`, se corta con puntos suspensivos.
2. **Enlace** (`link`): un fragmento del texto que lleva a otro sitio, con el color `text.link.*` y subrayado.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `text` | text | Siempre | No | El texto, con el estilo de config.textStyle y el color de config.color. Crece hacia abajo. |
| `link` | text | Opcional | Sí | Un fragmento del texto que lleva a otro sitio, con el color text.link.\* y subrayado. Solo existe si data.text lo marca. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, checkout-legal-note).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `text` | string | — | — | Sí | `text` | — | El texto. Puede marcar fragmentos de enlace; cómo se marcan lo dice cada implementación de plataforma. |

### bindings · lo que cambia la persona

Ninguno: la persona no cambia ningún valor que guarde quien lo usa.

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `textStyle` | enum | `lg` · `md` · `sm` | `md` | No | `text` | `typography.body.lg` · `typography.body.md` · `typography.body.sm` | Estilo de cuerpo: lg, md o sm. El tamaño no cambia en móvil. |
| `color` | enum | `default` · `secondary` · `inverse` · `disabled` · `success` · `error` · `warning` · `information` | `default` | No | `text` | `text.body.default` · `text.body.secondary` · `text.body.inverse` · `text.disabled` · `text.states.success.default` · `text.states.error.default` · `text.states.warning.default` · `text.states.information.default` | Rol de color del texto. Solo roles text.\*: ningún color suelto. |
| `align` | enum | `start` · `center` · `end` | `start` | No | `text` | — | Alineación del texto dentro de su ancho. start y end siguen la dirección de lectura. |
| `maxLines` | number | — | — | No | `text` | — | Número máximo de líneas. Lo que no cabe se corta con puntos suspensivos. Sin valor, el texto se ve entero. |

### state · en qué situación está

Sin propiedades en esta parte.

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `link` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `text` · teclado: `activate`.

Sin propiedades en esta parte.

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onLinkPress` | event · lleva `string` | — | — | No | — | — | Se emite al pulsar un enlace del texto, con su destino. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

No tiene variantes. `config.textStyle` elige el estilo de cuerpo:

| Estilo | Token | Escritorio | Móvil |
|---|---|---|---|
| `lg` | `typography.body.lg` | 16 px | 16 px |
| `md` | `typography.body.md` | 14 px | 14 px |
| `sm` | `typography.body.sm` | 12 px | 12 px |

```ejemplo
lg: Texto de entrada de una sección
md: Texto de cuerpo
sm: Nota o condición
```

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El texto con su estilo y su color. |
| Enlace con el cursor encima (`hover`) | El enlace toma `text.link.hover`. |
| Enlace pulsado (`press`) | El enlace toma `text.link.active` y se emite `events.onLinkPress` con su destino. |
| Enlace con foco de teclado (`keyboard-focus`) | El enlace lleva el anillo de foco. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `text.disabled` | color | `color.grey.400` | #A0A0A0 | #6B6B6B | Texto de un elemento deshabilitado. No tiene que cumplir contraste (WCAG 1.4.3 exime los componentes inactivos). |
| `text.body.default` | color | `color.navy.600` | #081754 | #E3E3E3 | Texto de cuerpo sobre las superficies del tema |
| `text.body.inverse` | color | `color.base.white` | #FFFFFF | #081754 | Texto de cuerpo sobre una superficie invertida |
| `text.body.secondary` | color | `color.grey.700` | #4A4A4A | #B5B5B5 | Texto cuerpo secundario, menos contraste |
| `text.states.success.default` | color | `color.green.500` | #0ABF4F | #25E970 | Texto de éxito |
| `text.states.error.default` | color | `color.red.500` | #FF594D | #FF7269 | Texto de error |
| `text.states.warning.default` | color | `color.orange.500` | #F3971B | #FFAE43 | Texto de advertencia |
| `text.states.information.default` | color | `color.sky.500` | #0594E8 | #1CA8F7 | Texto informativo |
| `typography.body.lg` | typography | valor | Sharp Sans Disp No2 · 16px / 1.5 · 400 | Sharp Sans Disp No2 · 16px / 1.5 · 400 | — |
| `typography.body.md` | typography | valor | Sharp Sans Disp No2 · 14px / 1.5 · 400 | Sharp Sans Disp No2 · 14px / 1.5 · 400 | — |
| `typography.body.sm` | typography | valor | Sharp Sans Disp No2 · 12px / 1.5 · 400 | Sharp Sans Disp No2 · 12px / 1.5 · 400 | — |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- El texto se lee en su orden; no es un titular, así que no lleva rol de titular.
- Cada enlace es enfocable y se activa con Enter. Se distingue del texto por el subrayado, no solo por el color.
- `config.maxLines` no esconde el texto al lector de pantalla: lo cortado sigue en el texto accesible.
- El contraste de cada rol de color sobre su fondo es el de los tokens `text.*`; esta guía no lo ha medido por su cuenta.

### En Web

- **Nivel WCAG:** AA. **Rol:** párrafo (`p`), sin rol de titular.
- Cada enlace es un `<a href>`: Tab llega a él y Enter lo activa.
- `maxLines` recorta lo visible; el texto completo sigue en el DOM (accesible para lectores de pantalla).
- Los colores `secondary`, `inverse`, `disabled` y `states.*` pueden tener bajo contraste sobre fondo claro; el producto es responsable del fondo correcto.

## Reglas: siempre y nunca

### Siempre

- Para el texto corrido de una pantalla: párrafos, descripciones, notas y textos de ayuda.
- El color por su rol: secondary para lo que acompaña, los estados para su mensaje.

### Nunca

- Para un titular: eso es Heading o Display.
- Para la etiqueta de un control: la pone el componente con sus tokens.
- Con un color suelto o un tamaño fuera de los tres estilos de cuerpo.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.0 | 09/12/2026 | DsText de @coppel/dsdd/componentes, sobre Chakra UI v3 |

#### Cómo se llama cada parte del contrato

| Contrato | `DsText` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` (texto plano o elementos `<a>` nativos para los enlaces) |
| `config.textStyle` | Prop `textStyle`: `lg` → `typography.body.lg`, `md` → `typography.body.md`, `sm` → `typography.body.sm` |
| `config.color` | Prop `color` con el token `text.*` correspondiente |
| `config.align` | Prop `align` (`start` / `center` / `end`) |
| `config.maxLines` | Prop `maxLines` (número); aplica CSS `-webkit-line-clamp`; el texto completo sigue en el DOM |
| `events.onLinkPress` | Prop `onLinkPress` (`(href: string) => void`): se llama al pulsar un `<a href>` hijo; intercepta el clic y evita la navegación nativa |

#### Solo en esta plataforma

- Los enlaces del texto se marcan con `<a href="...">` como hijos nativos. La plataforma iOS/Android tiene otra convención; aquí es siempre HTML nativo.
- Los valores `h1`-`h4`, `lg` y `label` de la librería actual no son de Text: los titulares van en Heading o Display.
- **`textStyle`** es el nombre de la prop de estilo (no `variant` ni `size`), alineado con el naming de Chakra (punto «por confirmar» del contrato).
- **Marcado de enlaces**: `<a href>` nativo como hijo. El texto en sí no interpreta Markdown ni fragmentos estructurados (punto «por confirmar» del contrato).
- **Peso de énfasis**: no implementado. El contrato lo deja abierto; con los tokens actuales, el énfasis se expresa con un elemento aparte.

#### Área táctil y texto

- Un enlace dentro de una frase sigue a su línea de texto: está exento del mínimo de los enlaces en línea (WCAG 2.5.8 §2).
- Un texto que es solo un enlace, fuera de una frase, tiene un área de pulsación de al menos 24 × 24 px.
- El texto escala con el tamaño de letra del sistema y crece hacia abajo.

#### Reglas de la plataforma

- El estilo y el color salen de los tokens `typography.body.*` y `text.*`; nunca un tamaño ni un color sueltos.
- El texto es un elemento de bloque (`p`) por defecto.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada. En los tres estilos de Text, hoy los dos tamaños coinciden.
- Los enlaces hijos reciben los tokens `text.link.*`, `link.underline.*` y `link.focus-ring*` para color, subrayado y anillo de foco.

## Ejemplos de uso

#### Uso

```tsx
import { DsText } from '@coppel/dsdd/componentes'

// Texto de cuerpo estándar
<DsText textStyle="md" data-testid="checkout-legal-note">
  Al continuar aceptas los términos.
</DsText>

// Con color semántico
<DsText textStyle="sm" color="secondary">Envío estimado: 3-5 días hábiles</DsText>

// Con enlace y handler de navegación
<DsText onLinkPress={(href) => navegarA(href)}>
  Consulta los <a href="/terminos">términos y condiciones</a>.
</DsText>

// Corte con puntos suspensivos
<DsText textStyle="md" maxLines={2}>{textoLargo}</DsText>
```

## Traducción a Figma

No tiene máster ni prototipo: es un componente tipográfico (norma, «Un componente tipográfico»). En Figma es un texto con un estilo de Foundations (`typography/body/lg` · `typography/body/md` · `typography/body/sm`) y su color, una variable `text/*` (8 roles en «Tokens autorizados»). Esta spec va en Foundations, junto a los estilos.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.body.*`
  (excepción C del plan del texto; norma, «Un componente tipográfico»).
- **13/11/2026 · Enlaces dentro del texto, con evento.** el responsable del DSDD: «Sí, con evento». Android e iOS ya los tienen; web los implementa.
- **13/11/2026 · Solo roles de color `text.*`.** el responsable del DSDD: «Solo roles text.\*». El `customColor` de iOS queda como deuda.
- 17/11/2026 · **Cuándo va cada estilo.** `md` es el cuerpo de todo (por eso es el de por defecto); `lg`, la entrada de una sección o un texto destacado corto; y `sm`, lo secundario: notas, condiciones y pies.

## Preguntas abiertas

- ¿Text admite un peso de énfasis (regular o semibold) para un fragmento, o el énfasis va siempre en un texto aparte?
- ¿Cómo se marcan los enlaces dentro de data.text, igual en las tres plataformas: Markdown, HTML o una lista de fragmentos?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | Componente React DsText: receta Chakra v3 con textStyles, maxLines, onLinkPress con delegación de clic |

## Contrato completo · JSON

Contenido íntegro de `componentes/text/text.contrato.json`, con SHA-1 `ba29494a13dfe945df2305055f08df63ead0ec90`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "text",
  "name": "Text",
  "version": "0.2.1",
  "category": "typography",
  "description": "Pone en pantalla texto corrido con uno de los tres estilos de cuerpo y un rol de color.",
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
      "description": "El texto, con el estilo de config.textStyle y el color de config.color. Crece hacia abajo."
    },
    {
      "name": "link",
      "kind": "text",
      "interactive": true,
      "description": "Un fragmento del texto que lleva a otro sitio, con el color text.link.* y subrayado. Solo existe si data.text lo marca."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, checkout-legal-note)."
  },
  "data": [
    {
      "name": "text",
      "type": "string",
      "required": true,
      "description": "El texto. Puede marcar fragmentos de enlace; cómo se marcan lo dice cada implementación de plataforma.",
      "part": "text"
    }
  ],
  "bindings": [],
  "config": [
    {
      "name": "textStyle",
      "type": "enum",
      "values": [
        "lg",
        "md",
        "sm"
      ],
      "default": "md",
      "description": "Estilo de cuerpo: lg, md o sm. El tamaño no cambia en móvil.",
      "tokens": [
        "typography.body.lg",
        "typography.body.md",
        "typography.body.sm"
      ],
      "part": "text"
    },
    {
      "name": "color",
      "type": "enum",
      "values": [
        "default",
        "secondary",
        "inverse",
        "disabled",
        "success",
        "error",
        "warning",
        "information"
      ],
      "default": "default",
      "description": "Rol de color del texto. Solo roles text.*: ningún color suelto.",
      "tokens": [
        "text.body.default",
        "text.body.secondary",
        "text.body.inverse",
        "text.disabled",
        "text.states.success.default",
        "text.states.error.default",
        "text.states.warning.default",
        "text.states.information.default"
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
    },
    {
      "name": "maxLines",
      "type": "number",
      "description": "Número máximo de líneas. Lo que no cabe se corta con puntos suspensivos. Sin valor, el texto se ve entero.",
      "part": "text"
    }
  ],
  "state": [],
  "interactions": {
    "link": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "text",
    "keyboard": [
      "activate"
    ],
    "properties": []
  },
  "events": [
    {
      "name": "onLinkPress",
      "type": "event",
      "description": "Se emite al pulsar un enlace del texto, con su destino.",
      "payload": "string"
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Para el texto corrido de una pantalla: párrafos, descripciones, notas y textos de ayuda.",
      "El color por su rol: secondary para lo que acompaña, los estados para su mensaje."
    ],
    "never": [
      "Para un titular: eso es Heading o Display.",
      "Para la etiqueta de un control: la pone el componente con sus tokens.",
      "Con un color suelto o un tamaño fuera de los tres estilos de cuerpo."
    ]
  },
  "openQuestions": [
    "¿Text admite un peso de énfasis (regular o semibold) para un fragmento, o el énfasis va siempre en un texto aparte?",
    "¿Cómo se marcan los enlaces dentro de data.text, igual en las tres plataformas: Markdown, HTML o una lista de fragmentos?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/text/text.contrato.json` | `ba29494a13dfe945df2305055f08df63ead0ec90` |
| `componentes/text/text.guia.md` | `0a04f6746bb9a82ca8ad66156a37712b3b9bdef4` |
| `componentes/text/text.web.md` | `4f298e9f125534d67a49b9277e02270d6d2fb840` |
