---
title: Checklist por rol
section: Accesibilidad
order: 2
description: Lo que comprueba cada rol antes de dar por bueno un componente o una pantalla.
---

Cada lista se recorre antes de entregar. Un punto que no se cumple se corrige o se apunta como pregunta abierta en el contrato,
con quién responde de él.

## Diseño

- El texto contrasta al menos 4,5:1 con su fondo, y los bordes, iconos que informan y el anillo de foco, 3:1, en Coppel Light y en
  Coppel Dark.
- Nada depende solo del color: un error lleva icono y texto, un estado cambia también de forma, un enlace va subrayado.
- Están diseñados todos los estados: reposo, cursor encima, pulsado, foco con teclado, deshabilitado y error si lo tiene.
- Lo que se pulsa no baja del mínimo de la plataforma: 24 × 24 px en web, 48 × 48 dp en Android, 44 × 44 pt en iOS.
- El orden de lectura y de foco es el visual.
- Lo que se arrastra tiene otra forma de hacerse con un solo toque.
- El diseño aguanta la letra más grande sin cortar texto ni montar elementos.

## Desarrollo

- La semántica es la correcta: encabezados, regiones, botones y enlaces de verdad; el rol, el del contrato.
- Todo se puede usar con el teclado, en el orden en que se ve, y el foco no se queda atrapado salvo en un diálogo.
- El foco se ve en todo lo que se puede pulsar, y no queda tapado por una barra fija.
- Cada control tiene nombre accesible; los iconos sin texto, el suyo (`accessibility.label`).
- Los cambios que no se ven (un aviso, un error, una carga) se anuncian a las tecnologías de apoyo.
- Con «reducir movimiento», las animaciones que no son esenciales se quedan quietas.
- La letra crece con la del sistema: en Android, en sp.

## Contenido

- Los textos son claros y cortos, sin frases encadenadas ni jerga.
- Los botones y enlaces dicen lo que hacen («Guardar dirección», no «Haz clic aquí»).
- Un error dice qué pasó y cómo se arregla.
- Las imágenes con contenido tienen texto alternativo; las decorativas, ninguno.
- Lo que ya se pidió en el mismo proceso no se vuelve a pedir.

Cómo se escribe cada texto: [Voz y tono](#/contenido/voz-y-tono), [Guía de escritura](#/contenido/escritura),
[Mensajes de error](#/contenido/mensajes-de-error) y [Lenguaje inclusivo](#/contenido/lenguaje-inclusivo).
