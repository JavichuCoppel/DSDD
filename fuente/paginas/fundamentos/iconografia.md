---
title: Iconografía
section: Fundamentos
grupo: Estilos
order: 7
description: "Qué es un icono, cómo se construye, cómo se nombra y cómo se entrega a desarrollo."
---

## Icono, spot o ilustración

Los tres son elementos visuales, pero cada uno tiene un propósito y un nivel de detalle distintos. Los iconos simplifican, los spots acompañan y las ilustraciones cuentan historias completas.

| | Icono | Spot | Ilustración |
| --- | --- | --- | --- |
| Qué es | Refuerzo visual: una guía rápida a una acción o un concepto. Muy poco detalle | Ilustración pequeña y contextual que acompaña un contenido. Más detalle que un icono | Imagen elaborada que comunica ideas, emociones o escenas completas. Alto nivel de detalle |
| Qué hace | Refuerza acciones y navegación | Humaniza y da contexto | Transmite emociones e identidad |
| Dónde va | Botones, menús, estados pequeños | Modales, estados vacíos, cards, mensajes clave | Headers, portadas, comunicaciones visuales |
| Qué evitar | Usarlo como adorno | Ponerlo como relleno | Usarla en exceso o sin propósito |

**Un logotipo no es un icono ni un spot.** Iconos y spots apoyan la navegación y dan contexto; el logotipo identifica a la marca y la diferencia de otras. Los spots tienen su [propia página](#/fundamentos/spots).

## Arquitectura de iconos

### Primitivos

Tamaños base (16, 20, 24, 32px) y grosor de trazo (ver «Líneas y rellenos»). Definen las dimensiones disponibles.

### Semánticos

Tamaño asociado a contexto, de `size.icon.xs` a `size.icon.xl`: en línea, botón, navegación y destacado. El tamaño correcto según dónde se use.

### Componente

Icono específico de un componente: el chevron de un select, el check de un checkbox, la X de cerrar un modal.

## Escala de tamaños

Cuatro tamaños estándar cubren casi todos los contextos; el Button pequeño usa uno más, de 14 px (`size.icon.xs`). Cada icono se renderiza dentro de un viewBox de 24x24 y se escala al tamaño indicado.

| Tamaño | Uso |
| --- | --- |
| 16px | Inline con texto, badges, indicadores |
| 20px | Botones small, campos de formulario |
| 24px | Tamaño por defecto, botones, navegación |
| 32px | Headers, estados vacíos, destacados |

```tokens
vista: escala
prefijo: [size.icon.]
```

## Biblioteca de iconos

Todos los iconos del sistema vienen de un solo archivo de Figma: [`[DSDD] Icons, Spots & Assets`](https://www.figma.com/design/INIDIHyFjM61YdV3iB7uhg/), página Icons & Spots. Ningún componente dibuja los suyos ni los toma de otra biblioteca.

- **Para buscarlos:** cada icono tiene un nombre (`add`, `arrow-right`, `loader`) y su descripción lleva sinónimos en español.
- **Si falta uno:** se integra en ese archivo. No se dibuja dentro de un componente.
- **Logotipos y otros recursos:** están en el mismo archivo, página Logos (marcas de Coppel, pagos, sellos y redes sociales), Flags (banderas) y Device UI (barras del sistema, teclados, cursores y pantallas). Se buscan por categoría: `logo /`, `payment /`, `tag /`, `social /`, `flag /`, `bar /`, `keyboard /`, `cursor /` y `screen /`.
- **Color de los logotipos:** los de Coppel llevan el token de su color cuando existe uno exacto; los que no, y los de otras marcas, conservan su hexadecimal.
- **Color:** por defecto, `icon.default` (navy 600). Un componente pinta el icono con su token de texto, y al cambiar de icono el color se conserva si su capa interna se llama `Icon`.
- **Multicolor:** cada color del icono lleva su token: `icon.default`, `icon.inverse` para el interior de las casillas, e `icon.states.error.default` o `icon.states.warning.default` para el punto de aviso. Estos iconos no toman el color del componente, y los logotipos conservan el suyo.

## Anatomía

Cada elemento cumple una función en la construcción del icono.

| # | Elemento | Énfasis | Para qué sirve |
| --- | --- | --- | --- |
| 1 | Composición | Alto | Ordena los elementos para lograr equilibrio y comunicar con claridad |
| 2 | Contenedor | Medio | El marco que sostiene el icono, siempre cuadrado |
| 3 | Área restringida | Medio | El espacio mínimo que rodea al dibujo y protege su legibilidad |
| 4 | Línea | Bajo | El contorno: grosor, color y forma de los extremos |
| 5 | Color | Bajo | Destaca, mejora la accesibilidad y guía la navegación |

## Composición

Un icono se basa en formas simples que comunican su significado de manera inmediata y autónoma. A diferencia de un símbolo, cuyo significado cambia con la cultura de quien lo lee, un icono se reconoce sin explicación.

| Atributo | Valor |
| --- | --- |
| Forma | Simple o minimalista. Círculos de tamaño uniforme, figuras geométricas de esquinas redondas, lineal con relleno y perspectiva plana |
| Objeto | Geométrico o semiorgánico |
| Línea | Gruesa, con puntas redondas |
| Espacio | Detalles mínimos, sin llegar a la saturación |

Úsenlos con moderación: repetirlos en un mismo lugar satura la pantalla.

## Construcción

El tamaño maestro es de 24 × 24 px, con 2 px de área restringida y 20 px de área de dibujo.

| Contenedor | Área restringida | Área de dibujo |
| --- | --- | --- |
| 16 px | 1 px | 14 px |
| 24 px (maestro) | 2 px | 20 px |
| 32 px | 3 px | 26 px |
| 40 px | 4 px | 32 px |

Todos usan una retícula de 1 px y un layout de 2 filas y 2 columnas, con el área de dibujo como separación. Respeten el área restringida: invadirla altera el peso visual y dificulta la lectura.

**PENDIENTE:** esta tabla viene de la documentación anterior y no coincide del todo con la escala de arriba. No define 14 px ni 20 px, y 40 px no tiene token.

## Líneas y rellenos

| Atributo | Valor |
| --- | --- |
| Línea | Un solo grosor en toda la biblioteca, con puntas redondas, que casa con el peso de las etiquetas (`font-weight.label`, seminegrita): el icono no pesa más ni menos que el texto al que acompaña |
| Bordes redondos | 1,3 px como mínimo |
| Relleno | Casi siempre un relleno sólido, que define la silueta y mejora la visibilidad |
| Ángulos internos | Si la línea se cruza por dentro, el ángulo queda recto |

El grosor es **1,5 px a 24 px** de lado (se escala con el icono). Los iconos de la biblioteca están convertidos a contorno, así que la cifra rige para dibujar uno nuevo, antes de convertirlo; el único que conserva el trazo mide 1,5 px.

## Color del icono

| Uso | Token | Valor |
| --- | --- | --- |
| Color principal | `icon.default` | Navy 600 |
| Sobre fondo oscuro | `icon.inverse` | Blanco |
| Mensajes y estados | `icon.states.*` | Según el estado |
| Sobre el fondo suave de un estado | `icon.states.*.deep` sobre `surface.states.*.subtle` | El profundo del mismo tono |
| De un estado, sobre la superficie invertida | `icon.states.*.inverse` sobre `surface.inverse.default` | El claro del mismo tono en Coppel Light y el oscuro en Coppel Dark |

Usen un solo color principal. Se cambia solo para estados de mensajes, modales informativos o interacciones.

Un icono sobre un fondo de color lleva la pareja de su tono, como el [Badge](#/componentes/badge): el fondo `subtle` con el icono `deep`, que pasa de 4,5:1 en los dos temas, o con `icon.default`. El color del glifo se elige midiendo su contraste con el fondo en Coppel Light y en Coppel Dark (3:1, WCAG 1.4.11), no por el tono: `icon.inverse` va sobre la superficie invertida, y no sobre un fondo suave de estado.

## Nomenclatura

El nombre permite que diseño y desarrollo hablen el mismo idioma y se refieran a un icono sin describirlo.

| Atributo | Regla |
| --- | --- |
| Nombre | En inglés, en minúsculas, de hasta 3 palabras separadas por guion medio. Se prefiere el término más conocido: `search`, `home` |
| Descripción | Palabras clave en inglés y español, separadas por guion medio |

Ejemplo: el nombre `videogame` lleva la descripción `game-controller-consoles-videogames-department-category-control-videojuego-consolas-departamento-categoria`.

## Entrega a desarrollo

| Plataforma | Formato |
| --- | --- |
| Web | SVG de 24 × 24 px |
| Android | SVG de 24 × 24 px |
| iOS | PNG en @2x y @3x |

iOS se entrega ya en sus densidades para que nadie tenga que redimensionar. Web y Android usan un solo archivo para todas las pantallas.

**PENDIENTE:** cómo se empaquetan y distribuyen los iconos en cada repositorio. Hasta decidirlo, los ejemplos nombran cada icono por su nombre en la biblioteca.

## Lineamientos de uso

### Correcto

- Usar el tamaño de icono apropiado al contexto
- Incluir aria-label en iconos que son la única acción
- Usar aria-hidden en iconos decorativos junto a texto
- Usar el icono tal como está en la biblioteca, sin editar su forma
- Usar currentColor para heredar el color del padre
- Usar un icono para distinguir datos parecidos de una tarjeta (la hora, el precio, cuántas personas), siempre junto al dato: con aria-hidden si el dato se entiende solo, y con su nombre accesible si no

### Incorrecto

- Usar tamaños de icono fuera de la escala (18px, 22px)
- Mezclar estilos de icono (outline + filled) en el mismo contexto
- Usar iconos sin texto ni label como única forma de comunicar
- Hardcodear colores en el SVG en lugar de usar currentColor
- Usar imágenes JPG, o PNG fuera de la entrega a iOS
