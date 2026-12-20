---
title: Introducción
section: Empezar
order: 1
description: Qué es el Design System Dirección Digital, por qué existe y cómo está organizado este site.
---

## Qué es el DSDD

El Design System Dirección Digital (DSDD) es la base común de diseño, documentación y tecnología con la que se diseñan y se
desarrollan la web Coppel, la App Coppel (Android e iOS) y el Kiosco en tienda. Reúne los tokens, los componentes y las reglas
para que lo que se decide una vez en diseño llegue igual a cada canal, adaptado a cada uno.

## Por qué existe

Cada canal construía por su cuenta. La App tiene librerías de componentes en código para Android e iOS, y en la web conviven
varias tecnologías: React con Chakra UI, PrimeNG, Salesforce y el CMS. Cada iniciativa nueva paga la diferencia entre lo que
dice Figma y lo que hay en el código. El DSDD pone **una sola fuente** de la que salen Figma, esta documentación y los
repositorios, con los mismos nombres en los tres.

## Cómo está hecho

- **La fuente de verdad** es una carpeta de ficheros de texto: los tokens, en el formato estándar DTCG; un contrato en JSON por
  componente, y guías en Markdown. Manda sobre Figma y sobre los repositorios. Qué es cada fichero, en
  [Specs y contratos](#/fuente-de-verdad/specs-y-contratos).
- **Un contrato, tres plataformas.** Cada componente promete lo mismo en Web, Android e iOS; cómo lo cumple cada una va en su
  documento de plataforma.
- **Dos temas**, Coppel Light y Coppel Dark. Otras marcas, más adelante.
- **Este site solo consulta.** Se genera de los ficheros de la fuente de verdad con cada versión y no guarda ningún valor: para
  cambiar algo se cambia el fichero.

## Qué hay en este site

| Sección | Qué se encuentra |
| --- | --- |
| Empezar | Esta introducción, los principios, cómo se trabaja según el perfil, cómo contribuir y cómo se versiona |
| Fundamentos | Los estilos (color, tipografía, espaciado, elevación, bordes, movimiento, iconografía, spots, temas) y los tokens |
| Componentes | Una ficha por componente, con Web, Android e iOS dentro |
| Patterns | Soluciones que se repiten, hechas con componentes: composiciones (la ProductCard, el OTP), plantillas de pantalla (la EmptyPage) y guías de cómo resolver una tarea, cada una con su guía y lo que usa |
| Contenido | La voz y el tono, la guía de escritura, los mensajes de error y el lenguaje inclusivo |
| Accesibilidad | Cómo cumple el DSDD las pautas WCAG 2.2 AA y cómo se comprueba |
| Fuente de verdad | Specs y contratos, el formato de los ficheros, la norma del contrato y la validación |

## Cómo se organiza: componentes y patterns

Todo lo que se construye con el DSDD es de uno de estos cuatro tipos. Los niveles de atomic design (átomo, molécula, organismo,
plantilla y página) sirven para pensar en cómo se compone una interfaz, pero no son tipos del DSDD: un componente ya puede componer
otros, como el Modal con el Button.

| Tipo | Qué es | Ejemplos | Dónde vive |
| --- | --- | --- | --- |
| Componente | Una pieza genérica, sin contenido de negocio, con su contrato, sus tokens y su spec | Button, TextField, Modal | Su ficha en Componentes. En Figma, `DSDD \| Componentes <Plataforma> \| 2027`, una página por componente |
| Composición | Un bloque fijo hecho con componentes, que se usa como instancia | ProductCard, OTP, Header | Patterns › Composiciones. En Figma, `[DSDD] Patterns <Plataforma> \| 2027`, con su máster publicado |
| Plantilla | Una pantalla entera con su estructura, para empezar a diseñar desde ella | EmptyPage | Patterns › Plantillas. En Figma, en el mismo archivo y con su máster publicado |
| Guía | Cómo se resuelve una tarea que tiene varias soluciones válidas, con los componentes que usa | Form | Patterns › Guías. En Figma, ejemplos hechos con instancias, sin máster |

- **Solo una composición puede ir dentro de otro pattern.** La EmptyPage lleva el ProductCarousel, y este, la ProductCard.
- **Lo que solo usa un producto no es del DSDD.** Es una receta de ese producto: la mantiene su equipo, en su propia librería de Figma,
  hecha con los componentes y los patterns del DSDD.
- Las reglas de cada tipo y lo que comprueba el validador, en la [Norma de los patterns](#/fuente-de-verdad/norma-pattern).

## Por dónde empezar

- [Principios](#/empezar/principios): las reglas con las que se decide.
- [Para diseñar](#/empezar/para-disenar): las librerías de Figma y cómo se usan.
- [Para desarrollar](#/empezar/para-desarrollar): qué hay para cada plataforma y cómo se consume.
- [Trabajar con IA](#/empezar/trabajar-con-ia): lo que leen los agentes y cómo se les pide trabajo.
- [Estados y versiones](#/empezar/estados-y-versiones): qué quiere decir Beta o Estable, y qué cambia de una versión a otra.
