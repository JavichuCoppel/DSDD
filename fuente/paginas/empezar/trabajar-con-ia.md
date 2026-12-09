---
title: Trabajar con IA
section: Empezar
order: 5
description: Qué ficheros del DSDD leen los agentes de IA y cómo se les pide trabajo con el sistema.
---

La fuente del DSDD está escrita para que la lean personas y agentes: los valores en JSON, las reglas en Markdown y lo que se
genera, en ficheros que no se editan a mano.

## Qué lee un agente

| Fichero | Qué es |
| --- | --- |
| `fuente/AGENTS.md` | Las reglas para editar la fuente. Un agente lo lee antes de tocar la carpeta |
| `componentes/<id>/<id>.contrato.json` | El contrato: la API exacta del componente, con su esquema en `schemas/contrato.schema.json` |
| `generado/DESIGN.md` | El sistema resumido en un solo fichero: colores, tipografía, layout, elevación, formas y componentes |
| `generado/specs/<id>.<plataforma>.md` | La spec de un componente en una plataforma, entera |
| `tokens/*.tokens.json` | Los valores, en formato DTCG 2025.10 |

## Para construir con el sistema

- Se le da al agente `DESIGN.md` y el contrato de cada componente que vaya a usar, y se le pide que use solo sus tokens y las
  propiedades del contrato.
- El resultado se comprueba contra la ficha del componente en este site, en la plataforma que toque.

## Para cambiar la fuente

El agente sigue `AGENTS.md`:

- Los valores, en un `.tokens.json` o en un contrato, nunca en el código ni en una página.
- Un token de componente apunta a un semántico, y un semántico a un primitivo. Si falta el semántico, lo propone.
- Los contratos, según la [norma del contrato](#/fuente-de-verdad/norma-contrato).
- Añadir sí; renombrar o borrar, no.
- Antes de dar un cambio por bueno, los validadores: 0 errores, 0 avisos y todas las parejas de contraste en verde. El
  resultado se ve en [Validación](#/fuente-de-verdad/validacion).

## Lo que un agente no hace

- **No aprueba.** Un componente nuevo sale en Beta o Planificado, y pasa a Estable por decisión del equipo.
- **No inventa un token.** Si falta un rol, lo propone.
- **No edita lo generado.** Se cambia la fuente y se vuelve a generar.
