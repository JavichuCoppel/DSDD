---
title: En diseño
section: Fundamentos
grupo: Tokens
order: 12
description: Cómo llegan los tokens a Figma: las colecciones de variables, los temas y los estilos de texto.
---

En Figma, los tokens son **variables**. Salen de la fuente de verdad: no se crean ni se cambian a mano.

## Dónde está cada nivel

| Nivel | Archivo | Colección |
| --- | --- | --- |
| Primitivos | `DSDD \| Foundations \| 2027`, publicado como librería | `Primitivos` |
| Semánticos | `DSDD \| Foundations \| 2027` | `Semánticos`, con los modos Coppel Light y Coppel Dark |
| De componente | El archivo de cada plataforma (Web, Android, iOS) | `Componentes`, con un grupo por componente, ocultas en los selectores |

Los tamaños de los estilos de texto van en la colección `Tipografía`, con dos modos, Escritorio y Móvil.

## El tema es un modo

Coppel Dark no es una variante de cada componente: es el modo de la colección `Semánticos`. Se aplica al marco que contiene el
diseño, y todo lo que hay dentro cambia de tema.

## Los estilos de texto

Los estilos `typography/*` de la librería salen de los tokens tipográficos, uno por estilo. El corte y el interlineado van fijos
en cada estilo, y se comprueban contra sus tokens: [Tipografía](#/fundamentos/tipografia).

## Cuando cambia la fuente

Las variables y los estilos de Figma son una copia de la fuente. Si cambia un primitivo o un semántico, Figma se queda atrás hasta
que se actualiza y se vuelve a publicar la librería.
