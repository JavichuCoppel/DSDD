# Display

## Definición

> **Borrador (13/11/2026).** Componente tipográfico (`"category": "typography"`): su aspecto es un estilo de texto de Foundations, sin tokens de componente ni máster en Figma. Pendiente de revisión del equipo.

Pone el titular de una portada o de una campaña con el estilo `display`, el único con la familia de titulares (Reckless Neue Medium).
Su vecino es Heading: el titular de una pantalla o de una sección es un Heading.

## Casos de uso

- El titular de la portada de una sección del sitio.
- El titular de una campaña.

## Cuándo usarlo

- Solo en el titular de una portada o de una campaña.
- Uno por pantalla.

## Cuándo no usarlo

- Dos en la misma pantalla.
- En un formulario o en un flujo de compra.
- Para el titular de una sección: eso es Heading.

## Variantes y jerarquías

No tiene variantes. Un solo estilo, `typography.display`: 48 px en escritorio y 36 en móvil.

```ejemplo
display: Ofertas de temporada
```

## Anatomía

1. **Texto** (`text`): el titular, con el estilo `display` y su color.

## Estados

No tiene estados: no se pulsa ni cambia.

## Accesibilidad

- Se anuncia como titular en las tres plataformas.
- El contraste de `text.heading.default` y `text.heading.inverse` es el de sus tokens; esta guía no lo ha medido por su cuenta.

## Decisiones

- **13/11/2026 · Display en Reckless Medium.** Decisión F: lo dicen el brandbook y la guía tipográfica digital (fuente `v1.77.0`).
- **13/11/2026 · Solo en portadas y campañas, uno por pantalla.** el responsable del DSDD: «Portadas y campañas, 1 por pantalla».
- **13/11/2026 · Componente tipográfico.** Sin tokens de componente ni máster en Figma: su aspecto es el estilo `typography.display`.
