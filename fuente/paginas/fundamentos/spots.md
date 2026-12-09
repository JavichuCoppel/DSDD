---
title: Spots
section: Fundamentos
grupo: Estilos
order: 8
description: "Ilustraciones pequeñas que acompañan un contenido: cuándo usarlas, cómo se construyen y cómo se entregan."
---

## Qué es un spot

Un spot es una ilustración pequeña y contextual que acompaña un contenido. Facilita la comprensión del texto, enfatiza las acciones prioritarias y da contexto al mensaje. Tiene más detalle que un icono y menos que una ilustración: la comparación completa está en [Iconografía](#/fundamentos/iconografia).

Todos vienen de [`[DSDD] Icons, Spots & Assets`](https://www.figma.com/design/INIDIHyFjM61YdV3iB7uhg/), página Icons & Spots, con el prefijo `spot /`. Úsenlos con moderación y solo para dar énfasis en lugares concretos: sus colores aportan mucho peso visual.

## Anatomía

| # | Elemento | Énfasis | Para qué sirve |
| --- | --- | --- | --- |
| 1 | Composición | Alto | Ordena los elementos y guía la atención |
| 2 | Contenedor | Medio | El marco cuadrado del spot |
| 3 | Área restringida | Medio | El espacio mínimo alrededor del dibujo |
| 4 | Línea | Bajo | El contorno del dibujo |
| 5 | Color | Bajo | Identifica la marca y da énfasis |

## Composición

El orden de los elementos comunica un mensaje sin palabras: con los mismos elementos, otro orden cuenta otra historia. Antes de dibujar, decidan qué debe captar primero la atención, qué es protagonista y qué es secundario.

| Atributo | Valor |
| --- | --- |
| Forma | Simple o minimalista. Figuras geométricas de bordes redondeados, lineal y en perspectiva plana |
| Objeto | Geométrico o semiorgánico, con 2 círculos de color como máximo y del mismo tamaño |
| Línea | Gruesa, con puntas redondas |
| Color | El círculo de color es un ornamento que identifica a la marca |
| Espacio | Detalles mínimos, sin llegar a la saturación |

Apóyense en la proximidad, el espacio en blanco, el contraste y la repetición.

## Construcción

| Atributo | Valor |
| --- | --- |
| Contenedor | 48 × 48 px, `space.48` |
| Área restringida | 4 px |
| Área de dibujo | 40 × 40 px |
| Retícula | 1 px, con 2 filas y 2 columnas |
| Línea | 2 px con puntas redondas, y del mismo grosor en todo el spot: `border-width.2` |
| Bordes redondos | 2 px como mínimo |
| Ángulos internos | Si la línea se cruza por dentro, el ángulo queda recto |

## Color

| Uso | Token | Marca |
| --- | --- | --- |
| Color principal | `spot.accent.coppel` | Coppel |
| Línea | `icon.default` | Todas |
| Interior sobre fondo oscuro | `icon.inverse` | Todas |
| Variante | `spot.accent.bancoppel` | BanCoppel y Afore |
| Variante | `spot.accent.max` | Coppel Max |

```tokens
vista: muestras
titulo: Color principal de cada marca
prefijo: [spot.accent.]
```

Usen un solo color principal. Si un spot lleva dos círculos, los dos van del mismo color: dos colores reparten el peso visual y confunden la prioridad.

## Entrega a desarrollo

| Plataforma | Formato |
| --- | --- |
| Web | SVG de 48 × 48 px |
| Android | SVG de 48 × 48 px |
| iOS | PNG en @2x y @3x |

## Si falta un spot

Este recurso evoluciona con las necesidades de diseño y desarrollo. Si detectan una mejora, un error o un caso no contemplado, propónganlo como dice [Contribuir](#/empezar/contribuir).
