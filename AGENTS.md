# AGENTS.md — cómo usar el DSDD en un producto

Este fichero lo lee la IA de un proyecto que instala `@coppel/dsdd`. Para **editar** el sistema de diseño las reglas son
otras, y están en `fuente/AGENTS.md`.

1. **Ningún valor a mano.** Un color, una medida, un radio, una sombra o un estilo de texto salen de un token, nunca de un
   literal (`#1C42E8`, `16px`). Si el valor que necesitas no tiene token, no lo inventes: dilo.
2. **El token más específico que exista.** Primero el del componente (`button.primary.bg.default`); si no hay, el
   semántico (`action.primary.bg.default`, `text.body.default`); nunca el primitivo (`color.blue.500`) en un producto.
3. **Web.** `import '@coppel/dsdd/tokens.css'` y `var(--text-link-hover)`: el nombre del token con guiones. El tema oscuro
   se activa con `data-tema="coppel-dark"` (o la clase `dark`) en un ancestro. Las medidas van en rem (16 px = 1rem),
   salvo los grosores de borde y de foco, en px. Con Chakra UI v3:
   `createSystem(defaultConfig, dsddConfig)`, con `dsddConfig` de `@coppel/dsdd/tokens/chakra`, y el token por su nombre
   (`bg="button.primary.bg.default"`). Los valores ya resueltos, por tema, en `@coppel/dsdd/tokens/coppel-light.json` y
   `@coppel/dsdd/tokens/coppel-dark.json`.
4. **Antes de construir o usar un componente, su contrato.** `@coppel/dsdd/contratos` es el catálogo: por cada componente,
   su estado en cada plataforma y sus ficheros. El contrato (`fuente/componentes/<id>/<id>.contrato.json`) dice qué
   opciones (`config`), datos (`data`) y eventos (`events`) tiene, y su guía de plataforma (`<id>.web.md`, `.android.md`,
   `.ios.md`), cómo se traduce. No añadas opciones que el contrato no tenga. Si una plataforma está como `not-applicable`,
   ese componente no existe ahí.
5. **Para el contexto general, `@coppel/dsdd/DESIGN.md`**: la identidad visual resumida para una IA.
6. **Versiones.** Fija la versión con la tag (`github:JavichuCoppel/DSDD#vX.Y.Z`) y lee `CHANGELOG.md` antes de subirla:
   un cambio MAYOR quita o renombra algo que tu código puede estar usando.
