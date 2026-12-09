---
# BORRADOR (13/11/2026). Lo propio de web; el contrato común está en text.contrato.json y la guía en text.guia.md.
component: text
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 13/11/2026
    base: Text de @coppel/components-library, sobre Text de Chakra UI v3
---

# Text · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` |
| `config.textStyle` | Prop `textStyle`: `lg` → `p`, `md` → `small`, `sm` → `caption` (por confirmar: el tamaño de cada valor de hoy no está medido) |
| `config.color` | Prop `color` con el token `text.*` (por confirmar) |
| `config.align` | Prop `textAlign` |
| `config.maxLines` | Prop `lineClamp` |
| `events.onLinkPress` | `onClick` del enlace dentro del texto (por confirmar: el Text de hoy no tiene enlaces) |

## Solo en esta plataforma

- Los valores `h1` a `h4`, `lg` y `label` del `textStyle` de hoy no son de Text: los titulares son Heading y Display, y la etiqueta la
  pone cada componente.

## Área táctil y texto

- Un enlace dentro de una frase sigue a su línea de texto: está exento del mínimo de los enlaces en línea.
- Un texto que es solo un enlace, fuera de una frase, tiene un área de pulsación de al menos 24 × 24 px (WCAG 2.5.8).
- El texto escala con el tamaño de letra del sistema y crece hacia abajo.

## Reglas de la plataforma

- El estilo y el color salen de los tokens `typography.body.*` y `text.*`; nunca un tamaño ni un color sueltos.
- El texto es un elemento de bloque (`p`) por defecto.

## Accesibilidad

- **Nivel WCAG:** AA. **Rol:** el del elemento de texto, sin rol de titular.
- Cada enlace es un `a` con `href`: Tab llega a él y Enter lo activa.
- `lineClamp` corta lo que se ve; el texto entero sigue en el DOM.

## Código

### Chakra UI · Uso

```tsx
// Sin compilar: no hay repositorio del DSDD todavía.
<Text data-testid="checkout-legal-note" textStyle="caption" color="text.body.secondary">
  Al continuar aceptas los términos.
</Text>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
