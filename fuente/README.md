# Fuente de verdad del DSDD

Esta carpeta es **la fuente**: los valores del sistema de diseño viven aquí y en ningún otro sitio. El site de consulta
la lee entera en cada carga (desde Drive), el Storybook se genera de ella y el repositorio público de GitHub la publica tal
cual: lo que no esté aquí no existe.

| Carpeta o fichero | Qué es | Formato |
|---|---|---|
| `tokens/primitivos.tokens.json` | Qué valores existen | DTCG 2025.10 |
| `tokens/semanticos.tokens.json` | Para qué se usa cada valor: referencias a primitivos | DTCG 2025.10 |
| `tokens/componentes/<id>.tokens.json` | Ajuste fino de un componente: referencias a semánticos | DTCG 2025.10 |
| `tokens/dsdd.resolver.json` | En qué orden se leen los tokens y cómo se aplica el tema. Todo fichero de tokens va en él | DTCG 2025.10, módulo Resolver |
| `componentes/_norma-contrato.md` | La norma del contrato: las partes de todo contrato y el formato de los ficheros | Markdown |
| `schemas/contrato.schema.json` | La norma del contrato como esquema: lo valida y lo usan los editores y los tests | JSON Schema 2020-12 |
| `componentes/_plantilla-contrato.json` | La plantilla del contrato de un componente nuevo | JSON |
| `componentes/_plantilla-guia.md` | La plantilla de la guía de un componente nuevo | Markdown |
| `componentes/_plantilla-plataforma.md` | La plantilla común de las implementaciones de plataforma | Markdown con cabecera YAML |
| `componentes/_plantilla-spec.md` | La estructura de la spec que se genera de cada componente. No se rellena a mano | Markdown |
| `componentes/<id>/<id>.contrato.json` | El contrato común a web, Android e iOS: lo que promete | JSON |
| `componentes/<id>/<id>.guia.md` | La guía: para qué sirve y cómo se usa | Markdown |
| `componentes/<id>/<id>.{web,android,ios}.md` | La implementación de cada plataforma | Markdown con cabecera YAML |
| `paginas/**/*.md` | El texto de la documentación: una página por fichero. Los valores, con bloques `tokens`; los esquemas, con bloques `esquema` | Markdown con cabecera YAML |
| `paginas/_identidad.md` | El texto del `DESIGN.md`: el porqué de la identidad visual. El site no lo lee | Markdown |
| `tokens/_nomenclatura.md` | Los nombres de los tokens: lo que exige DTCG 2025.10 y la convención del DSDD (R1-R8 aplicadas; sección 4 abierta) | Markdown |
| `AGENTS.md` | Las reglas para un agente de IA que edite estos ficheros | Markdown |

**No se renombra nada que ya exista** (ni ficheros, ni tokens, ni propiedades): se añade lo nuevo y lo antiguo se marca
como obsoleto (`$deprecated` en un token). Un renombrado rompe todo lo que lo usa en las tres plataformas.

Los componentes con contrato están en `componentes/` y los patterns en `patterns/`; el site y el Storybook los listan. Los tokens están completos: todos los del site
anterior, migrados a DTCG el 03/11/2026 y renombrados ese día con las reglas R1-R7 de `tokens/_nomenclatura.md`; R8 completó la capa semántica (roles `action`, `focus`, `field`, `size`, `typeface`, `font-weight`, `font-size` y `motion`). Su estado y sus avisos, en la página
«Validación» del site.
