# Design System Dirección Digital (DSDD)

Fuente de verdad del sistema de diseño de la Dirección Digital de Coppel: tokens (DTCG 2025.10), contratos de componente,
guías y documentación, y el Storybook que se genera de ellos.

> **Es un ejemplo de trabajo, no la librería de producción de Coppel.** Sirve para probar cómo se publica el sistema —tokens,
> contratos, componentes y documentación en un solo paquete— antes de llevarlo al repositorio oficial. Sus componentes React no
> sustituyen a los que usan hoy los productos.

- **Storybook:** https://javichucoppel.github.io/DSDD/
- **Fuente:** `fuente/` (tokens, componentes, patterns, páginas). Las reglas para editarla, en `fuente/README.md` y `fuente/AGENTS.md`.

## Instalar el sistema en un proyecto

```bash
npm install github:JavichuCoppel/DSDD#v11.7.0
```

| Subruta | Qué es |
| --- | --- |
| `@coppel/dsdd/tokens.css` | Las variables CSS, con los temas Coppel Light y Coppel Dark (`data-tema="coppel-dark"`) |
| `@coppel/dsdd/tokens/chakra` | El tema de Chakra UI v3: `createSystem(defaultConfig, dsddConfig)` |
| `@coppel/dsdd/tokens/coppel-light.json`, `…/coppel-dark.json` | Los valores resueltos de cada tema |
| `@coppel/dsdd/contratos` | El catálogo de componentes y patterns, con sus ficheros |
| `@coppel/dsdd/componentes` | Los componentes React que ya existen (`DsButton`, `DsIconButton`, `DsTextField`) y `DsProvider`, con sus tipos. Necesitan `react`, `react-dom`, `@chakra-ui/react` y `@emotion/react`, que pone el proyecto |
| `@coppel/dsdd/fuente/*` | Los contratos y las guías (`fuente/componentes/<id>/…`) |
| `@coppel/dsdd/DESIGN.md` | La identidad visual, para una IA |
| `@coppel/dsdd/AGENTS.md` | Las reglas para la IA de un producto que usa el sistema |

Los tokens de Android (Compose y recursos XML) e iOS (SwiftUI y catálogo de colores) están en `generado/tokens/`. Qué
cambió en cada versión, y qué versión exigía: `CHANGELOG.md`.

## Ver el Storybook en local

```bash
cd storybook
npm ci
npm run storybook
```

Necesita Node 22.12 o superior. `npm run storybook` genera primero las páginas desde `fuente/` con el núcleo del site
(`apps-script/Nucleo.gs`, que se ejecuta en Node con `herramientas/entorno.mjs`).

Antes de cada versión pasa la puerta `npm run verify` (esquema, cobertura, lint y contraste, generado al día, los casos del
escáner de uso, SemVer, accesibilidad y que cada componente React cumple su contrato). Este repositorio es un espejo de publicación: se actualiza con cada versión, con una tag por versión.
