---
title: Mensajes de error
section: Contenido
order: 3
description: Cómo se escribe un error, dónde se muestra según su tipo y las plantillas de los casos que más se repiten.
---

Un error dice **qué pasó y qué hacer ahora**, con las palabras de quien usa la pantalla. Si saber por qué ayuda a arreglarlo, se
dice también. Es lo que piden las pautas WCAG 3.3.1 (identificar el error) y 3.3.3 (sugerir cómo corregirlo).

## La forma de un mensaje

Qué pasó, y qué hacer. Dos frases como mucho: si un error necesita más, lo que falla es el flujo, no el texto.

| Sí | No | Por qué |
| --- | --- | --- |
| «Escribe un correo con @» | «Correo inválido» | Dice qué falta y cómo se arregla |
| «El código no coincide. Revísalo o pide uno nuevo» | «Código incorrecto» | Ofrece dos salidas |
| «No pudimos guardar tus cambios. Inténtalo de nuevo en unos minutos» | «Error 500» | Sin códigos técnicos, y Coppel se hace cargo |
| «Puedes agregar hasta 50 piezas» | «Solo puedes agregar un máximo de 50 piezas» | Dice el límite como lo que sí se puede hacer |

## Dónde va cada error

| Error | Dónde se muestra | Cuándo |
| --- | --- | --- |
| De un campo | En su texto de error, debajo del campo (`errorText`), con icono, y el campo marcado | Al salir del campo, nunca mientras se escribe; desaparece al corregirlo |
| De un formulario, al enviarlo | Los de cada campo, y un [Alert](#/componentes/alert) arriba que resume cuántos hay | Al enviar; el Alert se anuncia y el foco va al primer campo con error |
| De una acción que se puede repetir | Un [Toast](#/componentes/toast) de tipo `error`, con «Reintentar» si cabe | Al fallar la acción |
| Uno que impide seguir | Un Alert en la pantalla, o un [Modal](#/componentes/modal) si hay que decidir algo | Al fallar |
| Al cargar una pantalla | Un estado vacío de error con «Reintentar» (ver la [Guía de escritura](#/contenido/escritura)) | Al cargar |

El error de un campo nunca borra lo escrito: el valor se conserva para corregirlo. Y nunca se distingue solo por el color.

## Plantillas

Son el punto de partida; cada pantalla las ajusta a su dato.

| Caso | Mensaje |
| --- | --- |
| Campo obligatorio | «Escribe tu nombre», «Elige un estado» |
| Formato | «Escribe un correo con @», «Escribe los 10 dígitos de tu celular». Si el formato no es obvio, el ejemplo va antes, en el texto de ayuda: «Ejemplo: 81 1234 5678» |
| Rango | «Elige un día entre el 17 y el 30 de agosto», «Puedes agregar hasta 50 piezas» |
| Dato que ya existe | «Ya hay una cuenta con este correo. Inicia sesión o usa otro correo» |
| Código que no coincide | «El código no coincide. Revísalo o pide uno nuevo» |
| Intentos | «Te quedan 2 intentos. Después tendrás que pedir otro código» |
| Sin conexión | «No tienes conexión a internet. Revisa tu red e inténtalo de nuevo» |
| Falla del servicio | «No pudimos guardar tus cambios. Inténtalo de nuevo en unos minutos» |
| Tiempo agotado | «Está tardando más de lo normal. Puedes esperar o intentarlo más tarde» |
| Pago rechazado | «Tu banco no aceptó el pago. Revisa los datos de tu tarjeta o elige otra forma de pago» |
| Sesión terminada | «Tu sesión terminó por seguridad. Inicia sesión de nuevo para continuar» |

## Lo que un error no hace nunca

- **«Error» a secas**, ni como título ni como texto.
- **«Inválido» o «incorrecto»** sin decir qué se espera.
- **Códigos técnicos ni nombres de sistemas** («Error 500», «timeout»).
- **Culpar**: «Escribiste mal tu correo» o «No seguiste las instrucciones».
- **Un «Lo sentimos» de relleno**: la disculpa va solo cuando el fallo es de Coppel, y entonces basta «No pudimos».
- **Volver a pedir lo que ya se dio** en el mismo proceso (WCAG 3.3.7).

## Accesibilidad

- **3.3.1 Identificar el error**: el error se describe en texto, y el campo queda marcado como no válido para las tecnologías de
  apoyo, con su texto de error asociado. Cómo lo hace cada componente, en su ficha.
- **3.3.3 Sugerir la corrección**: el mensaje dice qué hacer, como en todas las plantillas de arriba.
- **3.3.7 No pedir dos veces**: un error no obliga a repetir lo que ya estaba bien.
- **Anuncio**: el error que aparece por algo que acaba de hacer la persona, como enviar un formulario, se anuncia sin que tenga
  que buscarlo.

El resto de las pautas, en [Pautas WCAG 2.2 AA](#/accesibilidad/pautas).

## Decisiones

- **El error de un campo, al salir de él.** Es lo que fija el TextField (`validation.showOn: blur`): avisar mientras se escribe
  señala un error que todavía no lo es.
- **Imperativo en vez de «Este campo es obligatorio».** «Escribe tu nombre» dice lo mismo, dice qué hacer y es más corto.
- **El límite en positivo.** «Puedes agregar hasta 50 piezas» da la misma información que «Solo puedes agregar…» sin sonar a
  reproche.
- **El ejemplo de formato, en la ayuda y no en el error.** Se ve antes de equivocarse, que es lo que pide WCAG 3.3.2, y el error
  queda para decir qué falta (18/11/2026).
