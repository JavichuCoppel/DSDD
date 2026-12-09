# Text

## Definición

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone en pantalla texto corrido con uno de los tres estilos de cuerpo y un rol de color. Es el texto de párrafos, descripciones y notas. Su
vecino es Heading: si el texto nombra lo que viene detrás, es un titular. La etiqueta de un control no es un Text: la pone el componente
con sus tokens.

## Casos de uso

- El cuerpo de una pantalla o de una tarjeta.
- La descripción que acompaña a un titular.
- Una nota o un texto legal, con un enlace dentro si hace falta.

## Cuándo usarlo

- Para el texto corrido de una pantalla: párrafos, descripciones, notas y textos de ayuda.
- El color por su rol: secondary para lo que acompaña, los estados para su mensaje.

## Cuándo no usarlo

- Para un titular: eso es Heading o Display.
- Para la etiqueta de un control: la pone el componente con sus tokens.
- Con un color suelto o un tamaño fuera de los tres estilos de cuerpo.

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

## Anatomía

1. **Texto** (`text`): el texto, con su estilo y su color. Crece hacia abajo; con `config.maxLines`, se corta con puntos suspensivos.
2. **Enlace** (`link`): un fragmento del texto que lleva a otro sitio, con el color `text.link.*` y subrayado.

## Estados

| Estado | Qué pasa |
|---|---|
| Reposo | El texto con su estilo y su color. |
| Enlace con el cursor encima (`hover`) | El enlace toma `text.link.hover`. |
| Enlace pulsado (`press`) | El enlace toma `text.link.active` y se emite `events.onLinkPress` con su destino. |
| Enlace con foco de teclado (`keyboard-focus`) | El enlace lleva el anillo de foco. |

## Accesibilidad

- El texto se lee en su orden; no es un titular, así que no lleva rol de titular.
- Cada enlace es enfocable y se activa con Enter. Se distingue del texto por el subrayado, no solo por el color.
- `config.maxLines` no esconde el texto al lector de pantalla: lo cortado sigue en el texto accesible.
- El contraste de cada rol de color sobre su fondo es el de los tokens `text.*`; esta guía no lo ha medido por su cuenta.

## Decisiones

- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.body.*`
  (excepción C del plan del texto; norma, «Un componente tipográfico»).
- **13/11/2026 · Enlaces dentro del texto, con evento.** el responsable del DSDD: «Sí, con evento». Android e iOS ya los tienen; web los implementa.
- **13/11/2026 · Solo roles de color `text.*`.** el responsable del DSDD: «Solo roles text.*». El `customColor` de iOS queda como deuda.
- 17/11/2026 · **Cuándo va cada estilo.** `md` es el cuerpo de todo (por eso es el de por defecto); `lg`, la entrada de una sección o un texto destacado corto; y `sm`, lo secundario: notas, condiciones y pies.
