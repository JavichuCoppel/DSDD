---
title: Temas
section: Fundamentos
grupo: Estilos
order: 10
description: "Coppel Light y Coppel Dark: dónde vive el tema y cómo se aplica en cada plataforma."
---

## Qué es un tema

Un tema es el contexto en el que se pinta la interfaz, no una propiedad de un componente. El sistema tiene dos: **Coppel Light** y **Coppel Dark**.

Ningún componente tiene una propiedad `theme`. Lo pone la aplicación, una vez, y todo lo que hay dentro lo hereda.

## Dónde vive

| Capa | Qué hace con el tema |
|---|---|
| Primitivos | Nada: la paleta es la misma en los dos temas |
| Semánticos | Aquí vive: cada rol apunta a un primitivo distinto según el tema |
| Tokens de componente | Nada: apuntan a un semántico y heredan su valor |

Coppel Light es `tokens/semanticos.tokens.json`. Coppel Dark es `tokens/temas/coppel-dark.tokens.json`, que sobrescribe por nombre los semánticos de color y de sombra. Los demás, como espaciado o tipografía, valen igual en los dos.

## Valores

La tabla enseña los roles principales en los dos temas.

```tokens
vista: tabla
prefijo: [surface.background., surface.raised, text.body., text.link.default, action.primary.bg.default]
```

## Cómo se aplica

### Chakra UI

Los semánticos llevan los dos valores, y Chakra elige por la clase del documento.

```ts
semanticTokens: { colors: { surface: { raised: { value: { base: '#FFFFFF', _dark: '#2E2E2E' } } } } }
```

### Jetpack Compose y XML

En Compose, el tema sale de `isSystemInDarkTheme()`. En XML, los colores de Coppel Dark van en `res/values-night/colors.xml`.

### SwiftUI y UIKit

Cada color lleva sus dos apariencias, Any y Dark, en el catálogo de recursos. La vista las toma de `colorScheme`, y UIKit, de `UIColor(named:)`.

## Reglas

- Un componente nunca pregunta en qué tema está. Si algo cambia, cambia un token.
- Todo token nuevo de color o de sombra lleva su valor en los dos temas: el validador falla si falta.
- El contraste se mide en los dos temas.
- `dark` y `light` son nombres de tema. Un semántico nunca se llama así.

El código de esta página no se ha compilado.
