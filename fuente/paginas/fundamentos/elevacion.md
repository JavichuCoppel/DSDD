---
title: Elevación
section: Fundamentos
grupo: Estilos
order: 5
description: "Sistema de sombras y profundidad visual que establece la jerarquía de capas en la interfaz. Las sombras comunican la relación espacial entre superficies."
---

## Tokens de elevación

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En elevación, los primitivos son las sombras de `shadow.xs` a `shadow.xl`; los semánticos son niveles con intención, como `elevation.low` para lo que se eleva poco y `elevation.overlay` para lo que va encima de todo, como un modal, y la sombra de cada componente está en su ficha.

## Sombras primitivas

Valores de box-shadow con intensidad progresiva. Pasa el cursor sobre cada vista previa para apreciar la diferencia de profundidad.

```tokens
vista: sombra
prefijo: [shadow.]
```

## Elevación semántica

Tokens con nombre descriptivo que comunican el nivel de profundidad. Usa estos tokens en componentes en lugar de valores de sombra directos.

```tokens
vista: sombra
prefijo: [elevation.]
```

## Capas

Qué queda encima de qué: el orden de apilado por rol (`layer`) y la escala por valor de la que sale (`z-index`, la de Chakra UI v3).

```tokens
vista: tabla
prefijo: [z-index., layer.]
```

## Guía de uso

| Nivel | Uso recomendado | Ejemplo |
| --- | --- | --- |
| `elevation.low` | Elementos ligeramente elevados sobre la superficie | Cards, sidebar |
| `elevation.mid` | Componentes interactivos con hover o focus | Dropdowns, popovers |
| `elevation.high` | Elementos flotantes sobre el contenido | Tooltips, snackbars |
| `elevation.overlay` | Superficies modales que cubren el contenido | Modales, drawers |

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Cómo usar

```css
/* En CSS */
.tarjeta { box-shadow: var(--elevation-low); }
.desplegable { box-shadow: var(--elevation-mid); }
.modal { box-shadow: var(--elevation-overlay); }
```

### Exportar como CSS

```tokens
vista: exportar
prefijo: [shadow., elevation., z-index., layer.]
```
