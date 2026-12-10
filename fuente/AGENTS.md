# AGENTS.md — reglas para editar la fuente del DSDD

Este fichero lo lee un agente de IA antes de tocar la carpeta. Las personas encontrarán lo mismo en `README.md` y en
`componentes/_norma-contrato.md`.

1. **Los valores viven aquí.** Nunca escribas un color, una medida o una propiedad en el código de un componente ni en el
   site: se escriben en un `.tokens.json` o en un `<id>.contrato.json`, y de ahí se generan.
2. **Tokens: formato DTCG 2025.10.** Color como objeto `{ "colorSpace": "srgb", "components": [r, g, b], "hex": "#RRGGBB" }`
   con componentes entre 0 y 1; dimensiones como `{ "value": n, "unit": "px" }`; `$type` en el token o en su grupo;
   referencias `{grupo.token}` a un TOKEN, nunca a un grupo; nombres sin `.`, `{` ni `}`; en `cubicBezier`, las dos x entre 0 y 1.
   Un fichero de tokens o un tema nuevos se dan de alta en `tokens/dsdd.resolver.json`.
   Si cambias un primitivo o un semántico, avisa de que Figma se queda atrás: los estilos son copias, y lo comprueba `herramientas/comparar-figma.mjs`.
3. **Tres niveles:** un token de componente apunta a un semántico, y un semántico a un primitivo. Si falta el semántico,
   no apuntes directo al primitivo sin avisar: propón el semántico.
4. **Contratos:** sigue `componentes/_norma-contrato.md` y `schemas/contrato.schema.json`. El contrato parte de `componentes/_plantilla-contrato.json` (JSON: lo que promete) y la guía, de `_plantilla-guia.md` (Markdown: cómo se usa); lo de una plataforma, de `_plantilla-plataforma.md`. La guía nombra las propiedades del contrato y no las repite. La spec no se escribe: se genera. Una propiedad que solo tiene sentido en una plataforma va en el fichero
   de esa plataforma, no en el contrato. Ningún callback en `data` ni en `config`; `value` nunca en `state`.
5. **Añadir sí; renombrar o borrar, no.** Lo antiguo se marca como obsoleto.
6. **Páginas (`paginas/`):** ningún valor escrito; un color, una medida o un estilo se pintan con un bloque de código
   `tokens` (vista + prefijo), y un esquema de la spec o del contrato, con un bloque `esquema` (`tipo: spec` o `tipo: contrato`),
   que sale de la plantilla y de la norma: nunca se dibuja. Los nombres de token siguen `tokens/_nomenclatura.md` (R1-R8, aplicadas el 03/11/2026).
   Un token de componente apunta a un semántico, nunca a un primitivo: si falta el rol, se crea en
   `semanticos.tokens.json` (sección 2.4 de la nomenclatura).
   El tema vive en los semánticos: `semanticos.tokens.json` es Coppel Light, y `temas/coppel-dark.tokens.json` da valor a cada semántico de color y de sombra. Un semántico nuevo de esos tipos va en los dos.
7. **Antes de dar un cambio por bueno**, valida: `node herramientas/validar.mjs`, `node herramientas/cobertura-contrato.mjs` y
   `node herramientas/validar-esquema.mjs` (desde la carpeta superior). El primero tiene que dar 0 errores, 0 avisos y todas las parejas de contraste en verde. Un aviso se corrige con datos, nunca tocando la regla
   que lo da. Un componente interactivo lleva fondo, texto y borde en los cuatro estados de cada variante, aunque alguno sea
   transparente. Uno sin estados, como el Alert, lleva su reposo.
8. **Si el componente ya es React** (tiene pieza en `herramientas/componentes/piezas/<id>.mjs`), un cambio en su contrato, sus
   tokens o su guía web llega también al componente: `node herramientas/componentes/compilar.mjs`, y la tabla «Cómo se llama cada
   parte del contrato» de su `<id>.web.md` dice qué prop es cada campo. Un componente React son cuatro ficheros, y `compilar.mjs`
   no compila si falta uno: la pieza (receta, registro y tipos), `web/Ds<Nombre>.jsx` exportado en `web/index.js`, sus historias
   (`storybook/src/vivos/<id>.jsx`) y sus comprobaciones (`storybook/scripts/cobertura/<id>.mjs`). Lo comprueba
   `storybook/scripts/cobertura-vivos.mjs` (dentro de `npm run verify`): cada campo del contrato con su prop, y cada valor, estado y
   evento pintado en Chrome.
