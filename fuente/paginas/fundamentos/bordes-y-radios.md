---
title: Bordes y radios
section: Fundamentos
grupo: Estilos
order: 6
description: "Escala de radios de borde que define la curvatura de los elementos en la interfaz. Un radio consistente comunica cohesión visual."
---

## Tokens de bordes y radios

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En radios, los primitivos van de `radius.0` a `radius.40`, más `radius.full` para el círculo; los semánticos dicen cuánto redondeo lleva cada tipo de elemento (`rounded.sm`, `rounded.full`), y el radio de cada componente está en su ficha.

## Radios primitivos

Valores base de border-radius. La vista previa muestra la forma resultante al aplicar cada radio a un cuadrado.

```tokens
vista: radio
prefijo: [radius.]
```

## Radios semánticos

Tokens con nombre descriptivo que referencian la escala primitiva. Usa estos en componentes para mantener consistencia al escalar el sistema.

```tokens
vista: radio
prefijo: [rounded.]
```

## Comparativa visual

Todos los radios semánticos lado a lado para facilitar la comparación directa.

```tokens
vista: radio
prefijo: [rounded.]
```

## Grosores de borde

Primitivos por valor (`stroke`) y semánticos que los usan (`border-width`). El anillo de foco toma el suyo de `focus.width`.

```tokens
vista: tabla
prefijo: [stroke., border-width.]
```

## Guía de uso

| Token | Uso recomendado | Ejemplo |
| --- | --- | --- |
| `rounded.sm` | Elementos pequeños con esquinas ligeramente redondeadas | Badges, chips, tooltips |
| `rounded.md` | Radio por defecto para la mayoria de componentes | Botones, inputs, selects |
| `rounded.lg` | Contenedores y superficies elevadas | Cards, modales, drawers |
| `rounded.xl` | Elementos destacados con redondeo pronunciado | Banners, hero sections |
| `rounded.full` | Forma de pastilla completamente redondeada | Tags, pills, avatares, toggles |

Un borde no envuelve a algo que ya está dentro de otro borde. Un grupo dentro de una tarjeta se separa con espacio o con un
[Divider](#/componentes/divider), no con una caja más.

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Cómo usar

```css
/* En CSS */
.tarjeta {
  border-radius: var(--rounded-md);
  border-width: var(--border-width-1);
}
.avatar { border-radius: var(--rounded-full); }
```

### Exportar como CSS

```tokens
vista: exportar
prefijo: [radius., rounded., stroke., border-width.]
```
