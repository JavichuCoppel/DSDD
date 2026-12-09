---
title: Specs y contratos
section: Fuente de verdad
order: 1
description: "Qué es la spec de un componente, qué es su contrato y cómo se relacionan."
---

> **Borrador.** El contrato en JSON se aplicó el 11/11/2026, y su API, ordenada por quién controla cada valor,
> la decidió el responsable del sistema de diseño el 12/11/2026. Los nombres nativos de cada plataforma los confirma el equipo de desarrollo.

Cada componente del DSDD tiene un **contrato**, lo que promete, y una **spec**, el documento que lo explica entero. En este site,
la ficha de cada componente es su spec: la pestaña **API** enseña su contrato, sus reglas y el JSON tal cual, y el resto
de pestañas lo explican. En Figma, la misma spec va junto al máster en el archivo de cada plataforma.

**Un hijo que nunca se usa suelto** (13/11/2026), como el Radio en el RadioGroup, tiene contrato pero no ficha ni spec propias: su API
va en la del padre, en la pestaña API, y en la sección «Partes con contrato propio» de su spec. Lo marca `"partOf"` en su contrato.

## De un vistazo: la spec y el contrato dentro

La spec se genera desde cuatro archivos que se escriben a mano, y uno de ellos es el contrato. La spec lleva una copia del contrato
en dos de sus secciones, resaltadas abajo. El esquema sale de la plantilla de la spec: si cambian sus secciones, cambia también aquí.

```esquema
tipo: spec
```

## 1. Qué es una spec

**La spec es el documento que explica un componente, o una capa de tokens, a personas y a agentes.** Reúne en un solo sitio todo
lo que hace falta para usarlo y construirlo: para qué sirve, cuándo se usa, cómo es, qué promete, cómo se cumple en cada
plataforma, cómo se lleva a Figma y qué se decidió. Responde a **«¿qué es y por qué?»**.

- **Es una vista, no una fuente.** Se **genera** desde los archivos que sí son fuente (contrato, guía, plataformas y tokens) y
  nunca se edita a mano. Lo que se cambie solo en la spec, también en una spec de Figma, se pierde en la siguiente generación.
- **Vive en dos sitios:** como Markdown en el repositorio, y como spec nativa de Figma junto a lo que documenta, para quien
  diseña y para los agentes que leen Figma.
- **Puede ser tan completa como haga falta**, porque nadie la mantiene a mano.

## 2. Qué es el contrato

**El contrato es la lista de lo que un componente promete, igual en web, Android e iOS.** Sus propiedades, valores, estados,
eventos, tokens y reglas. Lo lee una máquina, y con él se valida: un test, el validador o un agente comprueban contra el contrato si
una implementación lo cumple. Responde a **«¿qué debe cumplirse?»**.

- **Es la fuente.** Lo escribe una persona, y todo lo demás se ajusta a él: la implementación, el diseño de Figma y la spec.
- **Es ligero:** solo lleva lo que se puede comprobar. Lo que se explica con prosa va en la guía.
- **Su API se ordena por quién controla cada valor:** `anatomy` (el diseño), `componentId` y `data` (quien lo usa), `bindings` (lo
  cambia la persona), `config` y `state` (quien lo usa), `interactions` (la plataforma), `accessibility`, `events` (lo avisa el
  componente), `validation` (solo campos) y `constraints` (reglas que comprueba una máquina). Las reglas de cada parte están en la
  [Norma del contrato](#/fuente-de-verdad/norma-contrato).
- **Lo comprueba la norma**, escrita como esquema: el molde en el que se escriben todos los contratos.


### El contrato por dentro

Tres bloques: quién es el componente, su API ordenada por quién controla cada valor y las reglas que se comprueban.

```esquema
tipo: contrato
```

## 3. ¿Uno forma parte del otro?

**La spec lleva una copia del contrato. El original es el archivo `<id>.contrato.json`, y es el que manda.**

- **Como documento**, la copia aparece en dos secciones de la spec: «Contrato completo · JSON», literal y con la huella del
  archivo original, y «API», que la explica en tablas.
- **Como autoridad**, manda el original: la spec se genera desde él. Si la copia y el original no coinciden, la spec está
  desactualizada y se vuelve a generar. La copia nunca se corrige a mano.
- **No es una contradicción.** Una foto contiene tu cara, pero si sale mal no te cambias la cara: repites la foto. La spec es la
  foto y el contrato, la cara.
- **No son sinónimos.** Algunos sistemas llaman «spec» a lo que aquí es el contrato; al citarlos, se aclara.

## Dónde seguir

- En qué formato va cada fichero, cómo escalan y qué secciones llevan las specs de tokens: [Formato de los ficheros](#/fuente-de-verdad/formato-de-los-ficheros).
- Las secciones de la spec de un componente salen de su plantilla (`fuente/componentes/_plantilla-spec.md`): son las del esquema de arriba.
- Las reglas que cumple todo contrato: [Norma del contrato](#/fuente-de-verdad/norma-contrato).
