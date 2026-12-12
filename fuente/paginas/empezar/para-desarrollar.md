---
title: Para desarrollar
section: Empezar
order: 4
description: Qué ofrece el DSDD a desarrollo en Web, Android e iOS y cómo se consume.
---

## Qué hay para desarrollo

- **La fuente de verdad**, en la carpeta de Drive del proyecto: los tokens, en formato DTCG 2025.10; un contrato en JSON por
  componente, y su guía y un documento por plataforma en Markdown.
- **Lo generado**, en `generado/`, que no se edita: una spec por componente y plataforma (`specs/<id>.<plataforma>.md`) y
  `DESIGN.md`, el sistema resumido en un solo fichero.
- **La ficha de cada componente** en este site: en API, su contrato, cómo se llama cada parte en cada plataforma y sus medidas;
  en Código, los ejemplos de la tecnología elegida en «Ver en».

> **Todavía no hay un paquete publicado** (a 15/11/2026). El destino son los repositorios de cada plataforma; hasta entonces,
> los valores y el código de ejemplo se toman de la ficha y de la fuente.

## Lo común a las tres plataformas

- **Los nombres son los del contrato.** Un componente se llama como su `name` (`Button`, `TextField`), y cada parte, como en
  «Cómo se llama cada parte del contrato» de su ficha, en la pestaña API.
- **Ningún valor suelto.** Los tokens, con su nombre de cada plataforma: [Tokens en código](#/fundamentos/tokens/en-codigo).
- **El tema no es una propiedad.** Coppel Light y Coppel Dark cambian los tokens semánticos; el componente no cambia.
- **Accesibilidad**, en [Accesibilidad](#/accesibilidad) y en la pestaña Accesibilidad de cada ficha.
- **Versiones y estados**, en [Estados y versiones](#/empezar/estados-y-versiones).

## Web

- **Tecnología:** React con Chakra UI, la base web del sistema. La web Coppel se compone de micro-frontends.
- **Tokens:** variables CSS con la ruta del token unida por guiones (`--text-link-hover`). Unidad: rem (16 px = 1rem), salvo los
  grosores de borde y de foco, en px. Con Chakra UI, el nombre del token tal cual (`color="text.link.hover"`).
- **Componentes:** Avatar, Badge, Button, Countdown, CounterBadge, Display, Heading, IconButton, Price, ProgressBar, Skeleton, Spinner, Stepper, Text y TextField ya son componentes React del paquete (`@coppel/dsdd/componentes`), con sus
  props sacadas del contrato. Cómo se instala: [Tokens en código](#/fundamentos/tokens/en-codigo).
- En cada ficha, «Ver en» › Web · Chakra UI.

## Android

- **Tecnologías:** XML y Jetpack Compose. Cada componente dice en su ficha sobre qué se construye en cada una (Historial ›
  Estado, «Construido sobre»).
- **Tokens:** en Compose, PascalCase dentro de `DsTokens` (`DsTokens.TextLinkHover`); en los recursos XML, snake_case
  (`@color/text_link_hover`). Unidad: dp; los tamaños de letra, en sp, para que respeten el tamaño de letra de quien usa la app.
- En cada ficha, «Ver en» › Android · XML o Android · Jetpack Compose.

## iOS

- **Tecnologías:** UIKit y SwiftUI. La versión mínima de iOS la dice cada componente, en su ficha.
- **Tokens:** camelCase dentro de `DsTokens` (`DsTokens.textLinkHover`). Unidad: pt.
- En cada ficha, «Ver en» › iOS · UIKit o iOS · SwiftUI.
