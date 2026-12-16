---
title: Color
section: Fundamentos
grupo: Estilos
order: 1
description: "Paleta de colores del sistema, organizada en tres niveles: valores atómicos (primitivos), significados (semánticos) y aplicaciones específicas por componente. Aquí viven los dos primeros; los de componente están en la pestaña Uso de cada componente."
---

## Tokens de color

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En color, los primitivos son las escalas puras (`color.blue.500`, `color.grey.200`); los semánticos les dan significado (`action.primary.bg.default`, `text.link.default`), y los de cada componente están en su ficha, en Anatomía › Tokens.

## Temas

Los semánticos cambian de valor entre Coppel Light y Coppel Dark, y los primitivos no. Lo explica [Temas](#/fundamentos/temas).

## Colores primitivos

Escalas de color que forman la base de toda la paleta. Cada escala incluye variaciones de luminosidad (50-900). Cada muestra lleva su nombre, su hexadecimal y su HSL.

```tokens
vista: paleta
prefijo: [color.]
```

## Colores semánticos

Tokens con significado funcional que referencian los primitivos. Definen colores para superficies, texto, iconos, bordes y estados del sistema.

Colores de fondo y superficies. Definen la jerarquía visual de capas.

```tokens
vista: muestras
titulo: Surface
prefijo: [surface.]
```

El hover nunca iguala a lo elegido. En Coppel Light `surface.selected` vale lo mismo que `surface.states.hover-subtle` (en Coppel
Dark, desde la v6.10.0, es un azul más oscuro), así que un componente que tiene los dos marca el hover en el borde y no en el fondo, como la opción de la
[SelectionCard](#/componentes/selection-card), o usa otro fondo, como el gris del [BottomNav](#/componentes/bottom-nav).

El borde de un campo con el cursor encima, `field.border.hover`, es el gris de más contraste, `border.contrast`: se distingue del reposo,
`field.border.strong` (2,55:1 entre los dos en Coppel Light y 2,03:1 en Coppel Dark), sin parecerse al azul del foco. Lo comparten los campos, la casilla, el radio, el
interruptor, el Tag y el SegmentedButton.

Colores de texto para encabezados, cuerpo, enlaces y estados. `text.selected` es el azul de lo elegido cuando va sin relleno, como la
etiqueta de una pestaña: llega a 4,5:1 sobre todas las superficies y sobre el sombreado del cursor y del pulsado, donde el azul de
acción se queda corto en Coppel Light.

```tokens
vista: muestras
titulo: Text
prefijo: [text.]
```

Colores para iconos en diferentes contextos y estados.

```tokens
vista: muestras
titulo: Icon
prefijo: [icon.]
```

Colores de borde para contenedores, inputs y estados.

```tokens
vista: muestras
titulo: Border
prefijo: [border.]
```

Colores de los controles que ejecutan una acción: `action.<variante>.<propiedad>.<estado>`. El Button usa estos, y cualquier control nuevo con las mismas variantes también. Un fondo o un borde transparente significa que esa variante no lo pinta. `action.inverse.*` es solo para lo que va sobre la superficie invertida, `surface.inverse.default`, como la acción del [Toast](#/componentes/toast).

```tokens
vista: muestras
titulo: Action
prefijo: [action.]
```

Campos donde se escribe o se elige un valor (texto, select, textarea, buscador, fecha): fondo, borde y texto por estado.

```tokens
vista: muestras
titulo: Field
prefijo: [field.]
```

Indicadores de cantidad: lo que ya se completó y la pista que queda, en una barra de progreso o un medidor. `indicator.fill` llega a 3:1 sobre las tres superficies; la pista no carga con ese contraste, porque su final lo marca un punto con `indicator.fill`.

```tokens
vista: muestras
titulo: Indicator
prefijo: [indicator.]
```

Anillo de foco de cualquier elemento interactivo. El grosor y la separación están en `focus.width` y `focus.offset`. Sobre la superficie invertida, el anillo es `focus.color.inverse`.

```tokens
vista: muestras
titulo: Focus
prefijo: [focus.color.]
```

## Opacidad

Para un elemento deshabilitado que no tiene colores propios. Un control con colores de deshabilitado, como el Button, no la usa: lo atenuaría dos veces. `opacity.loading` es el punto más tenue del pulso de una espera.

```tokens
vista: tabla
prefijo: [alpha., opacity.]
```

## Uso

- **Los colores saturados son para actuar o avisar.** `action.primary.*`, `action.danger.*`, los fondos fuertes de estado
  (`surface.states.*.strong`), la promoción (`surface.promotion.default`) y el aviso de cantidad (`surface.notification.default`)
  quedan para las acciones y los indicadores de estado. Nunca son decoración.
- **Sobre un fondo fuerte de estado no va texto.** Ningún semántico de texto llega a 4,5:1 sobre `surface.states.*.strong` en los
  dos temas (el blanco se queda en 2,27:1 sobre el naranja en Coppel Light, y `text.body.default`, en 1,26:1 sobre el verde en
  Coppel Dark). Un estado que lleva texto usa la pareja suave y profunda del mismo tono, `surface.states.*.subtle` con
  `text.states.*.deep` e `icon.states.*.deep`, como el [Badge](#/componentes/badge).
- **El azul marino de la marca, en lo que se lee.** Va en el texto, los encabezados, los iconos y la superficie invertida
  (`surface.inverse.default`), la de una pieza pequeña que flota sobre la página, como el [Tooltip](#/componentes/tooltip). Las
  superficies grandes van en neutros: `surface.background.*` y `surface.raised`.

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Cómo usar

```css
/* En CSS */
.boton-primario {
  background-color: var(--action-primary-bg-default);
  color: var(--action-primary-text-default);
}
.boton-primario:hover {
  background-color: var(--action-primary-bg-hover);
}
.boton-primario:focus-visible {
  outline: var(--focus-width) solid var(--focus-color-default);
  outline-offset: var(--focus-offset);
}
.campo-con-error {
  border-color: var(--field-border-error);
}
```

### Exportar como CSS

```tokens
vista: exportar
prefijo: [color., surface., text., icon., border., action., field., indicator., focus., alpha., opacity.]
```
