---
title: Formato de los ficheros
section: Fuente de verdad
order: 2
description: "En qué formato va cada fichero de la fuente, cómo escalan los de un componente y qué secciones llevan las specs de tokens."
---

Qué es una spec y qué es un contrato: [Specs y contratos](#/fuente-de-verdad/specs-y-contratos), apartados 1 a 3. Aquí, cómo se
escribe cada fichero, con la numeración que seguían las dos páginas cuando eran una (el registro del proceso la cita). Las secciones
de la spec de un componente (el antiguo apartado 7) son las de su plantilla, `fuente/componentes/_plantilla-spec.md`, y las pinta el
esquema de Specs y contratos.

## 4. En qué formato se construye cada archivo

Se construye ya en el formato del destino final, un repositorio de Coppel, aunque hoy los archivos vivan en Drive.

| Archivo | Formato | Qué es | Quién lo escribe | Estado |
|---|---|---|---|---|
| `tokens/primitivos.tokens.json`, `semanticos.tokens.json`, `componentes/<id>.tokens.json`, `temas/*.tokens.json` | JSON, estándar DTCG 2025.10 | Los valores | Una persona | Vigente |
| `tokens/dsdd.resolver.json` | JSON, resolver de DTCG 2025.10 | Orden de lectura y temas | Una persona | Vigente |
| `schemas/contrato.schema.json` | JSON Schema 2020-12 | La norma del contrato, como esquema | Una persona | Vigente desde el 11/11/2026, pendiente de validación técnica |
| `componentes/<id>/<id>.contrato.json` | JSON | El contrato: **obliga** | Una persona | Vigente desde el 11/11/2026, pendiente de validación técnica. Sustituye a la cabecera YAML de `<id>.contrato.md` |
| `componentes/<id>/<id>.guia.md` | Markdown | La guía: **explica** (definición, uso, anatomía visual, decisiones) | Una persona | Vigente desde el 11/11/2026, pendiente de validación técnica. Sustituye al cuerpo de `<id>.contrato.md` |
| `componentes/<id>/<id>.web.md`, `.android.md`, `.ios.md` | Markdown con cabecera YAML, desde la plantilla común `_plantilla-plataforma.md` | Cómo se cumple el contrato en cada plataforma | Una persona | Vigente |
| `generado/specs/<id>.<plataforma>.md` | Markdown, **generado** | La spec del componente, una por plataforma | El generador | Vigente desde el 11/11/2026 |
| Spec del componente en Figma | Spec nativa de Figma, **generada** | La misma spec, junto al componente, en el archivo de cada plataforma | El generador, con `/dsdd` | Vigente desde el 11/11/2026 |
| `tokens-primitivos.md`, `tokens-semanticos.md` y sus specs de Figma | Markdown y spec nativa de Figma, **generados** | Las specs de tokens | El generador, con `/dsdd` | Vigente desde el 11/11/2026 |

- **JSON para lo que leen programas** (tokens, contrato y esquema): todos los lenguajes del DSDD lo leen sin intermediarios.
  TypeScript lo importa, Kotlin y Swift lo leen de forma nativa, y el site, con `JSON.parse`.
- **Markdown para lo que leen personas** (guía, plataformas y specs).
- **Los nombres de archivo llevan el id delante y el rol detrás**, con un punto entre los dos: `<id>.contrato.json`,
  `<id>.guia.md`, `<id>.web.md`.
- **Lo generado no se edita.** Se cambia la fuente y se vuelve a generar.

### 4.1 Los archivos de un componente y cómo escalan

(Decidido, 11/11/2026.) Cada componente tiene **cinco archivos**: dos comunes y tres de plataforma que parten de **una misma
plantilla**. La estructura es la misma en todas las plataformas; lo que cambia son los valores.

```
componentes/<id>/
├── <id>.contrato.json   ┐ comunes: lo que promete y cómo se usa
├── <id>.guia.md         ┘
├── <id>.web.md          ┐
├── <id>.android.md      ├ los tres desde _plantilla-plataforma.md: mismas secciones, distintos valores
└── <id>.ios.md          ┘
tokens/componentes/<id>.tokens.json   los valores visuales del componente
```

- **La tabla «Cómo se llama cada parte del contrato» es la pieza común de los tres.** Tiene las mismas filas en todas las
  plataformas, una por propiedad del contrato, y una columna por tecnología con su nombre en esa tecnología. Por ejemplo,
  `data.message` es `Alert.Description` en Chakra UI, `app:message` en XML y el parámetro `message` en Compose y en SwiftUI.
  `cobertura-contrato.mjs` comprueba que cada propiedad tenga su valor en cada tecnología.
- **Una tecnología no es una plataforma.** La plataforma es el destino (web, Android, iOS). La tecnología es con qué se construye
  (Chakra UI, PrimeNG o Modern.js en web; XML o Compose en Android; UIKit o SwiftUI en iOS).

| Si se añade… | Qué se hace | ¿Cambia la estructura? |
|---|---|---|
| **Una tecnología** dentro de una plataforma (por ejemplo, PrimeNG en web) | Una entrada más en `technologies` del documento de esa plataforma y una columna más en su tabla de equivalencias | No |
| **Una plataforma** nueva | Un archivo `<id>.<plataforma>.md` nuevo, desde la misma plantilla, y la plataforma en `platforms` del contrato | No. Solo se añade la plataforma a la lista que admite el esquema |

### 4.2 Style Dictionary y el validador de esquema

Son dos herramientas distintas que trabajan sobre archivos JSON distintos. **Una transforma; la otra comprueba.**

| | Style Dictionary | Validador de esquema (JSON Schema + Ajv) |
|---|---|---|
| **Qué es** | Una herramienta que **transforma** tokens en el formato de cada tecnología | Un **molde** (el esquema) y un programa que comprueba si un archivo encaja en él |
| **Sobre qué trabaja** | Los tokens: `*.tokens.json` | Los contratos: `<id>.contrato.json` |
| **Qué produce** | Archivos nuevos: variables CSS, constantes de TypeScript, recursos de Android, constantes de Swift, temas de librerías | Nada nuevo: un sí o un no, con la lista de errores |
| **Qué pregunta responde** | ¿Cómo se escribe este valor en cada tecnología? | ¿Este contrato cumple la norma? |
| **Cuándo se ejecuta** | Al publicar los tokens, para entregarlos a cada repositorio | Al escribir o cambiar un contrato, y en cada revisión de cambios |

**Por qué Style Dictionary para los tokens:**
- **Los tokens son valores, y cada tecnología los escribe distinto.** Un mismo color es una variable CSS en web, un recurso en
  Android y una constante en Swift. Escribir cada formato a mano multiplica los errores.
- **Una sola fuente para todas las tecnologías.** Web con Angular o con React, Android e iOS reciben los mismos valores desde el
  mismo JSON. Para los temas de librerías como PrimeNG o Chakra UI se añade un formato de salida propio.
- **Es el estándar de facto para tokens** y lee el formato DTCG en el que ya están los tokens del DSDD. Está por comprobar si
  acepta tal cual el color de DTCG 2025.10 (un objeto con `colorSpace`) y el resolver de temas, o si hace falta una
  transformación propia.

**Por qué un validador de esquema para los contratos:**
- **El contrato no es un valor que haya que transformar: es una promesa que hay que comprobar.** Style Dictionary no sirve para
  propiedades, eventos o anatomía.
- **JSON Schema es un estándar con validadores en todos los lenguajes.** El mismo esquema lo pueden usar el site, los tests de cada
  plataforma y los agentes, sin reescribir la norma en cada sitio.
- **El editor avisa mientras se escribe.** Un contrato con `"$schema"` marca los errores en el editor de código, antes de guardar.
- **Ajv** es el validador de JSON Schema más extendido en JavaScript. Es el que usa la comprobación de la Fuente de verdad
  (`herramientas/validar-esquema.mjs`).
- **Lo que el esquema no puede expresar lo comprueba el validador del site:** que el valor por defecto esté entre los valores, que
  un nombre no se repita dentro de una parte y que `value` no esté en `state`.

## 5. Spec de tokens primitivos: secciones

Título: **Tokens primitivos**. En Figma, `[DSDD] Foundations | 2027` › Specs de tokens.

| # | Sección | Qué dice | De dónde sale |
|---|---|---|---|
| 1 | Alcance y fuente | Cuántos tokens hay, de qué fichero salen y su SHA-1, y que la spec es una copia generada | Plantilla, con el recuento y el SHA-1 calculados |
| 2 | Arquitectura y uso | Qué es la capa primitiva, la ruta de consumo primitivo → semántico → componente, y que los componentes no la usan | Plantilla |
| 3 | Cómo se nombran | Por valor o por posición en la escala, nunca por uso; la forma `<categoría>.<familia>.<paso>`; minúsculas, punto y guion | Plantilla |
| 4 | Una sección por categoría | Color (con una subsección por rampa), Espaciado, Radios, Tipografía (con familias, pesos, tamaños, interlineado y espaciados), Sombras, Puntos de quiebre, Rejilla, Grosores de trazo, Duraciones, Curvas de aceleración, Orden de apilado y Opacidad | El texto, del `$description` de cada grupo; la tabla, de los tokens |

Cada tabla lleva: **Token · Tipo · Valor · Descripción**.

## 6. Spec de tokens semánticos: secciones

Título: **Tokens semánticos**. En la misma página, a la derecha de la de primitivos.

| # | Sección | Qué dice | De dónde sale |
|---|---|---|---|
| 1 | Alcance y fuente | Cuántos tokens hay, de qué ficheros salen (semánticos y tema Coppel Dark) y sus SHA-1 | Plantilla, con recuentos y SHA-1 calculados |
| 2 | Contrato de consumo | Los componentes solo consumen esta capa; se conserva el alias, no el valor resuelto | Plantilla |
| 3 | Arquitectura y uso | Qué es la capa semántica, cómo se nombra (por propósito, `<rol>.<elemento>.<estado>`, el estado al final) y la equivalencia de nombres en Figma | Plantilla |
| 4 | Temas | El tema es contexto; Coppel Light es la base, y Coppel Dark sobrescribe color y sombra | Plantilla |
| 5 | Una sección por categoría | Superficies, Texto, Iconos, Spots, Bordes, Estilos tipográficos, Espaciado, Redondeo, Grosor de borde, Elevación, Acciones (con una subsección por variante), Foco, Campos, Tamaños (controles e iconos), Familia, peso, tamaño de letra e interlineado por rol, Movimiento, Capas y Opacidad | El texto, del `$description` de cada grupo; la tabla, de los tokens resueltos en los dos temas |

Cada tabla lleva **Token · Tipo · Coppel Light · Coppel Dark · Descripción** si la categoría cambia con el tema (color y
sombra), con el alias y su valor resuelto en cada celda. Si no cambia, lleva **Token · Tipo · Alias · Valor · Descripción**.

Frente a las specs de tokens del repositorio de referencia, las dos tienen sus secciones (alcance y fuente, arquitectura y uso,
contrato de consumo y una por categoría con la descripción del JSON) y añaden «Cómo se nombran» y «Temas», porque el DSDD tiene
dos temas.
