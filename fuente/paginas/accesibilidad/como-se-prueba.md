---
title: Cómo se prueba
section: Accesibilidad
order: 3
description: Qué comprueba la fuente sola y cómo se prueba a mano en web, Android e iOS.
---

## Lo que comprueba la fuente sola

En cada cambio de la fuente, el validador mide el contraste de cada componente en los dos temas y comprueba que cada componente que
se pulsa declara su área en cada plataforma. El resultado está en [Validación](#/fuente-de-verdad/validacion): sin errores ni
avisos, un cambio no se da por bueno. Lo demás se prueba a mano, en cada plataforma.

## En web

- **Teclado:** recorrer la pantalla solo con Tab, Mayúsculas+Tab, Intro, Espacio, Esc y las flechas. Todo se alcanza, el foco se ve
  y sigue el orden visual.
- **Lector de pantalla:** VoiceOver en macOS y NVDA en Windows. Cada control dice su nombre, su rol y su estado.
- **Ampliación:** al 200 % no se pierde contenido, y a 320 px de ancho no aparece desplazamiento horizontal.
- **Herramientas:** axe DevTools, una extensión del navegador; la auditoría de accesibilidad de Lighthouse, y
  eslint-plugin-jsx-a11y, para revisar el código de React.

## En Android

- **Lector de pantalla:** TalkBack. Cada elemento se anuncia con su nombre, su rol y su estado, en el orden en que se ve.
- **Tamaño de letra:** con el tamaño de letra del sistema al máximo, nada se corta ni se monta.
- **Herramientas:** Accessibility Scanner, de Google, señala contrastes bajos, áreas pequeñas y elementos sin nombre.

## En iOS

- **Lector de pantalla:** VoiceOver. Cada elemento se anuncia con su nombre, su rasgo y su estado, en el orden en que se ve.
- **Tamaño de letra:** con el texto grande de Accesibilidad al máximo, nada se corta ni se monta.
- **Herramientas:** el Inspector de accesibilidad de Xcode.

## Contraste

La fuente lo mide en cada cambio. Para comprobar un color fuera de ella, un comprobador como el de WebAIM: 4,5:1 para el texto y
3:1 para los controles y los gráficos.
