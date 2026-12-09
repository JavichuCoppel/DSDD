---
title: En código
section: Fundamentos
grupo: Tokens
order: 13
description: Los ficheros de tokens, su formato DTCG 2025.10 y cómo se llama y se mide un token en Web, Android e iOS.
---

## Los ficheros

| Fichero | Qué tiene |
| --- | --- |
| `tokens/primitivos.tokens.json` | Los primitivos |
| `tokens/semanticos.tokens.json` | Los semánticos, con sus valores de Coppel Light |
| `tokens/temas/coppel-dark.tokens.json` | El valor de cada semántico de color y de sombra en Coppel Dark |
| `tokens/componentes/<id>.tokens.json` | Los de cada componente, uno por fichero |
| `tokens/dsdd.resolver.json` | En qué orden se leen los ficheros y qué temas hay |

Qué es cada fichero y por qué ese formato: [Formato de los ficheros](#/fuente-de-verdad/formato-de-los-ficheros).

## El formato: DTCG 2025.10

- Un color es un objeto con su espacio de color, sus componentes entre 0 y 1 y su hexadecimal.
- Una dimensión lleva su valor y su unidad (`{ "value": 16, "unit": "px" }`).
- Una referencia apunta a otro token, entre llaves (`{color.blue.500}`), nunca a un grupo.

## Cómo se llama en cada plataforma

El nombre de la fuente va en minúsculas, con un punto entre grupos (`text.link.hover`). Al exportar:

| Plataforma | Forma | Ejemplo |
| --- | --- | --- |
| Web | Variable CSS, con la ruta unida por guiones | `--text-link-hover` |
| Android | camelCase | `textLinkHover` |
| iOS | camelCase | `textLinkHover` |

## Cómo se mide en cada plataforma

1 px del token equivale a 1 px en web, 1 dp en Android y 1 pt en iOS. En Android, los tamaños de letra van en sp, para que
respeten el tamaño de letra de quien usa la app.

## Exportar como CSS

```tokens
vista: exportar
titulo: Un ejemplo de los tres niveles
prefijo: [color.blue.500, color.grey.200, space.16, action.primary.bg.default, text.body.default, spacing.16, button.primary.bg.default]
```

Los de un componente se exportan desde su ficha, en Anatomía › Tokens.
