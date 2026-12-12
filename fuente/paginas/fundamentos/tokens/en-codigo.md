---
title: En código
section: Fundamentos
grupo: Tokens
order: 13
description: Los ficheros de tokens, su formato DTCG 2025.10, cómo se llama y se mide un token en Web, Android e iOS, y cómo se instala el sistema en un proyecto.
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

El nombre de la fuente va en minúsculas, con un punto entre grupos (`text.link.hover`). Así sale en el código generado:

| Plataforma | Forma | Ejemplo |
| --- | --- | --- |
| Web | Variable CSS, con la ruta unida por guiones | `--text-link-hover` |
| Web, Chakra UI | El nombre de la fuente; un grupo llamado `value`, que Chakra reserva, se escribe `value_` | `color="text.link.hover"` · `color="text-field.value_.text.default"` |
| Android, Compose | PascalCase, en `DsTokens` | `DsTokens.TextLinkHover` |
| Android, recursos XML | snake_case | `@color/text_link_hover` |
| iOS, SwiftUI | camelCase, en `DsTokens` | `DsTokens.textLinkHover` |

## Cómo se mide en cada plataforma

1 px del token equivale a 1 dp en Android y 1 pt en iOS. En Android, los tamaños de letra van en sp, para que respeten el
tamaño de letra de quien usa la app. En web van en rem, con 16 px = 1rem, por la misma razón; los grosores de borde y de foco
se quedan en px.

## Instalar el sistema en un proyecto

Un comando instala los tokens de todas las plataformas, los contratos, las guías y los componentes React que ya existen, fijados
a una versión:

```bash
npm install github:JavichuCoppel/DSDD#vX.Y.Z
```

`vX.Y.Z` es la versión que quieres, con su `v`: la última es la primera de [Novedades](#/empezar/novedades).

| Qué | Cómo se importa |
| --- | --- |
| Las variables CSS, con los dos temas | `import '@coppel/dsdd/tokens.css'` |
| El tema de Chakra UI v3 | `import { dsddConfig } from '@coppel/dsdd/tokens/chakra'` |
| Los componentes React (Avatar, Badge, Button, Countdown, CounterBadge, Display, Heading, IconButton, Price, ProgressBar, Skeleton, Spinner, Stepper, Text y TextField), con sus tipos | `import { DsProvider, DsButton } from '@coppel/dsdd/componentes'` |
| Los valores resueltos de un tema | `@coppel/dsdd/tokens/coppel-light.json` y `@coppel/dsdd/tokens/coppel-dark.json` |
| El catálogo de componentes | `@coppel/dsdd/contratos` |
| La identidad visual para una IA | `@coppel/dsdd/DESIGN.md` |

Los componentes necesitan `react`, `react-dom`, `@chakra-ui/react` y `@emotion/react`, que pone el proyecto: el paquete los pide,
pero no los instala, para que quien solo quiere los tokens no los reciba.

Los estilos de texto (`typography.*`) traen dos tamaños: el de escritorio y, por debajo del punto de quiebre `md` (768 px), el de
móvil. El CSS cambia `--typography-*-font-size` en un `@media`, el tema de Chakra lo hace en su `textStyle`, y el JSON lo da
aparte, en `movil`.

El tema oscuro se activa con `data-tema="coppel-dark"` en un elemento: lo hereda todo lo que tiene dentro. Antes de subir de
versión, el `CHANGELOG.md` del paquete dice qué cambió; un cambio MAYOR quita o renombra algo.

## Exportar como CSS

```tokens
vista: exportar
titulo: Un ejemplo de los tres niveles
prefijo: [color.blue.500, color.grey.200, space.16, action.primary.bg.default, text.body.default, spacing.16, button.primary.bg.default]
```

Los de un componente se exportan desde su ficha, en Anatomía › Tokens.
