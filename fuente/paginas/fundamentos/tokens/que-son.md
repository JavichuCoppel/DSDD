---
title: Qué son
section: Fundamentos
grupo: Tokens
order: 11
description: Qué es un token, sus tres niveles y las reglas que los unen.
---

Un token es un valor con nombre: un color, una medida, una sombra, una duración. Se escribe una vez en la fuente de verdad y de
ahí lo toman Figma, este site y el código de cada plataforma. Así, cambiar un valor es cambiar un fichero.

## Arquitectura de tokens: tres niveles

### Primitivos: qué valores existen

Las escalas puras, sin intención de uso: la paleta, la escala de espaciado, los radios, las familias y los tamaños de letra.

```tokens
vista: tabla
prefijo: [color.blue.500]
```

### Semánticos: qué significan

Dan intención a un primitivo: el fondo de una acción principal, el texto de un enlace, la separación de un bloque.

```tokens
vista: tabla
prefijo: [action.primary.bg.default]
```

### De componente: cómo se aplican

El ajuste de un componente concreto. Cada uno tiene los suyos, y están en su ficha, en Anatomía › Tokens.

```tokens
vista: tabla
prefijo: [button.primary.bg.default]
```

## Las reglas que los unen

- **Un token de componente apunta a un semántico, y un semántico a un primitivo.** Un componente nunca usa un primitivo.
- **Si falta el rol, se propone el semántico**: no se apunta directo a un primitivo.
- **Ningún valor suelto**, ni en el código ni en Figma ni en una página: todo valor tiene su token.
- **El tema vive en los semánticos.** Coppel Light es la base, y Coppel Dark da otro valor a cada semántico de color y de
  sombra. Los primitivos no cambian con el tema: [Temas](#/fundamentos/temas).

## Dónde seguir

- Cómo se nombran: [Nomenclatura de tokens](#/fundamentos/tokens/nomenclatura).
- Cómo se usan en Figma: [En diseño](#/fundamentos/tokens/en-diseno). En el código: [En código](#/fundamentos/tokens/en-codigo).
- Todos, con su valor en cada tema y un filtro: [Todos los tokens](#/fundamentos/tokens/todos).
