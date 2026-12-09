# Design System Dirección Digital (DSDD)

Fuente de verdad del sistema de diseño de la Dirección Digital de Coppel: tokens (DTCG 2025.10), contratos de componente,
guías y documentación, y el Storybook que se genera de ellos.

- **Storybook:** https://javichucoppel.github.io/DSDD/
- **Fuente:** `fuente/` (tokens, componentes, patterns, páginas). Las reglas para editarla, en `fuente/README.md` y `fuente/AGENTS.md`.

## Ver el Storybook en local

```bash
cd storybook
npm ci
npm run storybook
```

Necesita Node 22.12 o superior. `npm run storybook` genera primero las páginas desde `fuente/` con el núcleo del site
(`apps-script/Nucleo.gs`, que se ejecuta en Node con `herramientas/entorno.mjs`).

Este repositorio es un espejo de publicación: se actualiza con cada versión, con una tag por versión.
