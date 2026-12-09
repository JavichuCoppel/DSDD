---
title: Contribuir
section: Empezar
order: 6
description: Qué se puede pedir al equipo del DSDD, cómo se pide hoy y qué tiene que cumplir un cambio.
---

## Qué se puede pedir

| Petición | Cuándo |
| --- | --- |
| Avisar de un error | Un componente no hace lo que promete su contrato, o se ve distinto de su ficha |
| Pedir un componente | Hace falta uno que no existe |
| Mejorar uno existente | Le falta una variante, una propiedad o un estado |
| Corregir la documentación | Una página o una ficha dice algo que no es cierto, o le falta algo |
| Pedir un token | Hace falta un valor que no existe en ninguno de los tres niveles |
| Documentar un patrón | Una combinación de componentes que se repite y debería explicarse |

## Cómo se pide hoy

El proceso de solicitud y contribución está **por definir** (a 15/11/2026). Mientras tanto, se pide al equipo del sistema por
sus canales internos, y el trabajo se sigue en el tablero de Jira del proyecto.

## Los repositorios

El código de cada plataforma irá en Azure Repos (decidido el 13/11/2026). Para subir cambios a esos repositorios hace falta una
RFC aprobada; cómo se solicita está **por definir** (a 15/11/2026).

## Qué pasa con un componente nuevo

1. **Se analiza.** Se reúnen los casos que tiene que cubrir: los de Figma y los de cada plataforma.
2. **Se escribe aparte.** Contrato, guía, tokens y un documento por plataforma, en una propuesta que no toca la fuente, y se
   valida.
3. **Se aprueba y entra en la fuente**, en Beta.
4. **Se construye en Figma**, en cada archivo de plataforma, con su spec y su prototipo, y sale en este site.
5. **Propuesta:** pasa a Estable cuando lo aprueban las plataformas.

## Qué tiene que cumplir un cambio

- Todos los valores con tokens; ninguno suelto.
- Todos los estados que el componente pueda tener.
- WCAG 2.2 AA, medido.
- Los ficheros del componente completos (contrato, guía, tokens y uno por plataforma) y los validadores en verde: 0 errores y
  0 avisos.
- Añadir sí; renombrar o borrar, no.

Cómo se escribe cada fichero lo explica la «[Guía] Cómo documentar un componente», en la carpeta del proyecto (01 Metodología de
trabajo › Procesos).
