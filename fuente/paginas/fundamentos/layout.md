---
title: Layout y breakpoints
section: Fundamentos
grupo: Estilos
order: 4
description: "Sistema de grid de 12 columnas, breakpoints responsive y patrones de composición que estructuran cada pantalla de la aplicación."
---

## Tokens de layout

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En layout, los primitivos son los puntos de quiebre, en px, y la rejilla de 12 columnas; los semánticos dicen cuántas columnas, qué separación y qué margen lateral lleva cada punto de quiebre, y los anchos de mensajes y diálogos (abajo).

## Grid de 12 columnas

El sistema utiliza un grid flexible de 12 columnas con gap configurable. Las columnas se combinan para crear layouts de cualquier proporción.

| Composición | Columnas |
| --- | --- |
| 12 columnas iguales | `1` `2` `3` `4` `5` `6` `7` `8` `9` `10` `11` `12` |
| 6 + 6 (mitad y mitad) | `col-span-6` `col-span-6` |
| 4 + 8 (sidebar + contenido) | `col-span-4` `col-span-8` |
| 3 + 3 + 3 + 3 (cuartos) | `col-span-3` `col-span-3` `col-span-3` `col-span-3` |
| 3 + 6 + 3 (centrado) | `col-span-3` `col-span-6` `col-span-3` |

## Breakpoints responsive

Puntos de quiebre que definen como se adapta la interfaz a diferentes tamaños de pantalla. Usamos mobile-first: los estilos base aplican a móvil y se sobreescriben en breakpoints mayores.

```tokens
vista: tabla
prefijo: [breakpoint.]
```

| Token | Dispositivo |
| --- | --- |
| `breakpoint.sm` | Móvil horizontal |
| `breakpoint.md` | Tablet vertical |
| `breakpoint.lg` | Tablet horizontal / Laptop |
| `breakpoint.xl` | Desktop |
| `breakpoint.2xl` | Desktop grande |

## Especificación de grid por breakpoint

Cada breakpoint define su contenedor, padding, columnas y gap. La configuración cambia de 4 a 12 columnas a partir de md (768px).

```tokens
vista: rejilla
prefijo: [grid.]
```

## Patrones responsive comunes

### Stack a Grid

Elementos apilados en móvil que pasan a grid en pantallas grandes. Patrón más común para cards y listados.

`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3`

### Sidebar colapsable

Sidebar oculta en móvil, visible como columna fija en desktop. El contenido ocupa el ancho completo en pantallas pequeñas.

`hidden lg:block lg:w-64`

### Contenedor centrado

Contenido con ancho máximo centrado horizontalmente. Padding lateral aumenta con el tamaño de pantalla.

`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`

### Texto responsive

Tamaños de texto que escalan con el viewport para mantener proporciones visuales adecuadas.

`text-xl md:text-2xl lg:text-3xl`

## Anchos de mensajes y diálogos

Lo que flota sobre la pantalla tiene un ancho mínimo y uno máximo, para que no se estire en pantallas anchas ni se parta en las estrechas. Los de mensaje, los avisos que flotan (como el Toast o el Tooltip); los de diálogo, el Modal, con un ancho máximo por talla.

```tokens
vista: tabla
prefijo: [size.message., size.dialog.]
```

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Exportar como CSS

```tokens
vista: exportar
prefijo: [breakpoint.]
```

```css
/* Las custom properties no valen dentro de @media: usa los valores de arriba. */
```
