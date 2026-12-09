# Texto del DESIGN.md

Este fichero es el porqué de la identidad visual. `herramientas/generar-design-md.mjs` lo junta con los tokens y los contratos
para generar `generado/DESIGN.md`. Aquí no se escriben valores: los pone el generador. Los títulos van en inglés porque los
exige el formato. El site no lee este fichero.

## Overview

Design System de la Dirección Digital de Coppel. Unifica la experiencia digital de la Dirección Digital y sus marcas en web,
Android e iOS. Sus principios son consistencia, eficiencia y escalabilidad: una experiencia coherente en cualquier equipo o
plataforma, componentes y patrones validados, y soporte para varias marcas.

Este fichero describe cómo se ve el sistema. Qué propiedades admite cada componente lo dice su contrato. Cómo se trabaja en cada
repositorio lo dice su `AGENTS.md`.

## Colors

Los colores se eligen por su rol, nunca por su aspecto: una acción usa `action`, un texto usa `text` y una superficie usa
`surface`. El azul de marca lleva las acciones principales y los enlaces. Los grises sostienen textos, bordes y superficies. Rojo,
verde, naranja y azul claro comunican error, éxito, aviso e información, y siempre van acompañados de texto o icono: el color nunca
es la única señal. Los textos de los componentes cumplen WCAG 2.2 AA sobre su fondo.

## Typography

La familia de la interfaz es Sharp Sans Display No.2. Reckless Neue queda para los titulares de mayor peso visual. Los estilos se
agrupan por intención: `display`, `header`, `subheader` y `body`. En pantallas pequeñas los títulos reducen su tamaño.

## Layout

La web usa una rejilla flexible de 12 columnas y una escala de espaciado fija: ningún margen se elige a mano. Las medidas de este
fichero están en px, y tienen el mismo valor en dp en Android y en pt en iOS.

## Elevation & Depth

La profundidad se expresa con cuatro niveles de sombra con intención, de `low` a `overlay`, y comunica la relación entre superficies.
Un elemento sube de nivel cuando se coloca por encima de otros: un menú, una ventana modal.

## Shapes

Los radios salen de una escala que va de las esquinas rectas a la forma de píldora. Los botones son siempre píldoras. Un radio
coherente da cohesión visual a la interfaz.

## Components

Cada componente hereda su aspecto de estos tokens. Las variantes de estado se llaman `<componente>-<variante>-<estado>`.
