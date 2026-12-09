---
title: Principios
section: Empezar
order: 2
description: Las reglas con las que se toman las decisiones del DSDD, sacadas de lo que el proyecto ya ha decidido.
---

Cada principio sale de una decisión que consta en el proyecto: el brief, la norma del contrato o una decisión del equipo.
Cuando haya que decidir algo nuevo, se decide con ellos.

## 1. La fuente manda

Los valores y las promesas viven en la fuente de verdad. Figma, este site y los repositorios se generan desde ella o se comprueban
contra ella. Si no coinciden, se corrige el que no es la fuente.

## 2. Un contrato, tres plataformas

Un componente promete lo mismo en Web, Android e iOS. Lo que cambia es cómo lo cumple cada plataforma, y eso va en su documento
de plataforma, nunca en el contrato.

## 3. Ningún valor suelto

Un color, una medida o un estilo se nombran con un token. Un componente usa tokens semánticos, y un semántico apunta a un
primitivo. Si falta el rol que hace falta, se propone el semántico: no se apunta directo a un primitivo.

## 4. El tema vive en los semánticos

Coppel Light y Coppel Dark cambian el valor de los tokens semánticos, no los componentes. Ningún contrato lleva una propiedad de
tema, y todo componente se comprueba en los dos.

## 5. Accesible desde el diseño

WCAG 2.2 AA es el mínimo, y se mide: el contraste, el área que se pulsa, el foco y que nada dependa solo del color se comprueban
al construir, no después.

## 6. Añadir sí; renombrar o borrar, no

Lo publicado no se rompe. Una propiedad nueva se añade, y la antigua se marca como obsoleta, con la que la sustituye, hasta que
nadie la use.

## 7. La mejor versión con los tokens actuales

Un componente nuevo no copia cómo está hoy en una plataforma. Se diseña la mejor versión con los tokens del sistema y las
prácticas de los sistemas de referencia, y cada decisión se explica en su guía.

## 8. Nada se aprueba solo

Un componente nuevo sale en Beta o Planificado, nunca directamente en Estable. Lo que queda por decidir se escribe en su
contrato como pregunta abierta, con quién responde de él.
