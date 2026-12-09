---
title: Espaciado
section: Fundamentos
grupo: Estilos
order: 3
description: "Sistema de spacing consistente que controla márgenes, paddings y gaps en toda la interfaz. Basado en una escala progresiva de 4px."
---

## Tokens de espaciado

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En espaciado, los primitivos son la escala de `space.0` a `space.560`, en px; los semánticos (`spacing.4`, `spacing.16`, `spacing.32`…) dicen la escala de uso, y el relleno o la separación de cada componente está en su ficha, en Anatomía › Tokens.

## Escala primitiva

Valores atómicos de espaciado. La barra visual representa el tamaño proporcional de cada token.

```tokens
vista: escala
prefijo: [space.]
```

## Espaciado semántico

Tokens con nombre descriptivo que referencian la escala primitiva. Usa estos tokens en lugar de valores directos para mantener consistencia.

```tokens
vista: escala
prefijo: [spacing.]
```

## Guía de uso

### Correcto

- Usar tokens semánticos en componentes
- Mantener la escala progresiva (no saltar niveles)
- Usar spacing.16 como valor por defecto para padding

### Incorrecto

- Usar valores magicos como 13px o 7px
- Referenciar primitivos directamente en componentes
- Mezclar diferentes sistemas de espaciado

## Tamaños de control

Alto de botones, campos y selects. Un control de la misma talla mide lo mismo en cualquier componente.

Una talla toma cada medida de su escala, y no la calcula: alto, relleno, separación e icono suben o bajan un paso respecto a la
talla vecina, o se quedan en el suyo si no necesitan cambiar. Así lo hace el Button: de `sm` a `md`, el alto pasa de
`size.control.sm` a `size.control.md`, el relleno de `spacing.16` a `spacing.20`, la separación de `spacing.6` a `spacing.8` y el
icono de `size.icon.xs` a `size.icon.sm`; de `md` a `lg`, la separación se queda en `spacing.8`.

```tokens
vista: tabla
prefijo: [size.control.]
```

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Cómo usar

```css
/* En CSS */
.tarjeta {
  padding: var(--spacing-16);
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-24);
}
```

### Exportar como CSS

```tokens
vista: exportar
prefijo: [space., spacing., size.control.]
```
