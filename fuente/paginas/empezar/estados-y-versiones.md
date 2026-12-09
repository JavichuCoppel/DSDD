---
title: Estados y versiones
section: Empezar
order: 7
description: Qué quiere decir que un componente esté Planificado, en Beta, Estable u Obsoleto, o que no aplique en una plataforma, y cómo se versiona.
---

## Los estados

Cada componente tiene un estado en cada plataforma (en su contrato, `platforms`) y cada tecnología el suyo (en su documento de
plataforma). La ficha enseña los dos.

| Estado | En el contrato | Qué quiere decir |
| --- | --- | --- |
| Planificado | `planned` | Está decidido que existirá en esa plataforma, pero todavía no tiene implementación |
| Beta | `beta` | Está documentado y construido, y espera la aprobación de la plataforma |
| Estable | `stable` | Aprobado: desde aquí solo cambia añadiendo |
| Obsoleto | `deprecated` | Se mantiene hasta que nadie lo use; dice desde qué versión lo está (`since`) y qué lo sustituye (`replacedBy`) |
| No aplica | `not-applicable` | No existirá en esa plataforma, y la ficha dice por qué. Solo para la plataforma entera, no para una tecnología |

Un componente nuevo sale en Beta o Planificado, nunca directamente en Estable. «No aplica» no es un paso del camino: es una
decisión sobre la plataforma, con su motivo (ver «Un componente en varias plataformas» en la [Norma del contrato](#/fuente-de-verdad/norma-contrato)). **Propuesta:** el criterio exacto para pasar de
Beta a Estable en cada plataforma está por definir con las plataformas.

Lo obsoleto que alguien usa lleva la señal también en las librerías de Figma: su nombre y su descripción dicen «Obsoleto» y
qué lo sustituye, para que nadie lo ponga en una pantalla nueva y quien ya lo tiene sepa a qué cambiarlo. Lo que nadie usa no se
marca: se borra, como `config.iconOnly` del Button al llegar el [IconButton](#/componentes/icon-button).

## Añadir sí; renombrar o borrar, no

Una propiedad publicada no se renombra: se añade la nueva y la antigua se marca como obsoleta, con la versión y la que la
sustituye, hasta que ninguna app la use. Lo mismo vale para un token. Así, una app puede actualizar sin que se le rompa nada y
elegir cuándo dejar lo antiguo.

## Versiones

- **El contrato** lleva su versión en `version`, con el formato SemVer: `MAYOR.MENOR.PARCHE`.
- **Cada tecnología** lleva la suya en su documento de plataforma, y su historia, en «Ciclo de vida» (en la ficha, la pestaña
  Historial).

**Propuesta: qué sube cada número.**

| Sube | Cuándo |
| --- | --- |
| MAYOR | Se retira algo que estaba obsoleto: quien lo use tiene que cambiar |
| MENOR | Se añade algo: una propiedad, una variante, un estado |
| PARCHE | Se corrige sin cambiar la API: una descripción o un error de una implementación |
