---
title: Tipografía
section: Fundamentos
grupo: Estilos
order: 2
description: "Escala tipográfica, familias, pesos y estilos que garantizan jerarquía visual y legibilidad en toda la interfaz."
---

## Tokens tipográficos

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En tipografía, los primitivos son familias, pesos y escala de tamaños; los semánticos son los estilos compuestos (`typography.display`, `.header`, `.subheader` y `.body`), que combinan familia, tamaño, peso e interlineado, y los tokens por rol (`typeface`, `font-weight`, `font-size` y `line-height`), para un componente que necesita una sola propiedad. Los de cada componente están en su ficha.

## Familias de marca

El sistema usa tres familias. Cada peso del sistema corresponde a un corte concreto del archivo de la fuente.

| Peso | Sharp Sans Display No.2 | Reckless Neue | Monosten Pro |
|---|---|---|---|
| `font.weight.regular` (400) | Book | Book | Regular |
| `font.weight.medium` (500) | No se usa | Medium | No se usa |
| `font.weight.semibold` (600) | SmBd | No se usa | No se usa |
| `font.weight.bold` (700) | Bold | No se usa | No se usa |

- **Sharp Sans Display No.2** (Monotype) es la familia de la interfaz. El nombre de familia de sus archivos es `Sharp Sans Disp No2`, y por eso es el primer valor de `font.family.sans`.
- **Reckless Neue** (Displaay) queda para los titulares de mayor peso visual.
- **Monosten Pro** (Colophon) es la familia de código y valores técnicos.

Este site muestra Poppins y Playfair Display, el respaldo de cada pila, salvo que quien lo consulta tenga instaladas las fuentes de marca. Antes de publicar estas fuentes en una web, confirmen que la licencia cubre ese uso.

## Tokens primitivos

### Familias tipográficas

```tokens
vista: tabla
prefijo: [font.family.]
```

### Pesos

```tokens
vista: tabla
prefijo: [font.weight.]
```

### Escala de tamaños

```tokens
vista: tabla
prefijo: [font.size.]
```

### Interlineado

```tokens
vista: tabla
prefijo: [font.line-height.]
```

### Espaciado de párrafo

```tokens
vista: tabla
prefijo: [font.paragraph-spacing.]
```

### Espaciado entre letras

```tokens
vista: tabla
prefijo: [font.letter-spacing.]
```

## Estilos de texto — Desktop

Estilos tipográficos completos para pantallas de escritorio (≥ 768px). Cada estilo combina familia, peso, tamaño e interlineado.

```tokens
vista: tipografia
prefijo: [typography.]
```

## Estilos de texto — Mobile

Estilos tipográficos adaptados para pantallas móviles (< 768px). Los tamaños se reducen para mantener la jerarquía en pantallas pequeñas.

```tokens
vista: tipografia
prefijo: [typography.]
tamano: movil
```

## Encabezados y párrafos

- **Una sección lleva un encabezado mayor que sus subsecciones**: `typography.header.2` para la sección y
  `typography.header.3` para la subsección, cada uno con el nivel de encabezado que le corresponde en el marcado. Lo que se ve
  más grande es el nivel superior (WCAG 1.3.1).
- **Los titulares se equilibran**: sus líneas quedan de largo parecido, con `text-wrap: balance` en web y `LineBreak.Heading`
  en Compose.
- **Un párrafo no acaba con una palabra suelta en la última línea**: lo evita la plataforma, con `text-wrap: pretty` en web,
  `LineBreak.Paragraph` en Compose y `lineBreakStrategy` en iOS. Nunca con saltos de línea a mano: con la letra más grande caen
  en otro sitio.

## Diferencias con el brandbook

La jerarquía del Coppel Brand Toolkit («Type hierarchy») es la de las piezas impresas y de marca. La de los canales digitales sale de la guía
tipográfica digital del equipo, y se aparta del brandbook en esto (decidido el 13/11/2026):

| Rol del brandbook | Brandbook | DSDD |
|---|---|---|
| Headline | Reckless Medium, interlineado 100 %, tracking −15 | `typography.display`: Reckless Medium, 130 %, tracking 0 |
| Header 2 y Subheader | Sharp Sans No. 2 Bold, 120 % | `typography.header.*` y `typography.subheader.*`: SemiBold, 130 % |
| Body | Sharp Sans No. 2 Medium, 120 a 140 % | `typography.body.*`: Book, 150 % |
| Callout | Sharp Sans No. 2 Medium Oblique | Sin estilo propio |
| CTA | Sharp Sans No. 2 Bold, 120 % | No es un estilo de pantalla: la etiqueta la pone cada componente con sus tokens |
| Eyebrow y Metadata | Monosten | Fuera de digital: son de impresión |

## En Figma

- El texto de una pantalla lleva un **estilo de texto** (`typography/…`), y su color, una variable semántica `text/*`. Nada de familia, tamaño ni peso sueltos.
- El tamaño de cada estilo sale de la colección **Tipografía**, con dos modos: **Escritorio** y **Móvil**. Con el modo Móvil en un marco, los titulares bajan un paso y el cuerpo no cambia.
- El corte y el interlineado van fijos en cada estilo: Figma no aplica por variable un corte de Sharp Sans, y una variable en el interlineado son píxeles. Los dos se comprueban contra estos tokens.
- Los componentes no usan estos estilos: toman su tipografía de sus tokens de componente.

## Tipografía por rol

Una propiedad suelta con intención de uso. Las usa un componente cuando no le sirve un estilo completo: el Button toma su familia de `typeface.label`, su peso de `font-weight.label`, su tamaño de `font-size.label.<talla>` y su interlineado de `line-height.label`.

```tokens
vista: tabla
titulo: Familia
prefijo: [typeface.]
```

```tokens
vista: tabla
titulo: Peso
prefijo: [font-weight.]
```

```tokens
vista: tabla
titulo: Tamaño
prefijo: [font-size.]
```

```tokens
vista: tabla
titulo: Interlineado
prefijo: [line-height.]
```

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Cómo usar

```css
/* En CSS */
.texto {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-16);
  font-weight: var(--font-weight-regular);
  line-height: var(--font-line-height-150);
  margin-bottom: var(--font-paragraph-spacing-16);
}
```

### Exportar como CSS

```tokens
vista: exportar
prefijo: [font.family., font.weight., font.size., font.line-height., font.paragraph-spacing., font.letter-spacing., typeface., font-weight., font-size., line-height.]
```
