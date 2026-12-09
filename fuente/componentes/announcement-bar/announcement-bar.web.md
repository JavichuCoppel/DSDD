---
# BORRADOR (07/12/2026). Lo propio de web; el contrato común está en announcement-bar.contrato.json y la guía en announcement-bar.guia.md.
component: announcement-bar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.1.0
    updated: 07/12/2026
    base: Box propio del DS con una receta (variante brand y promotion), dentro de un section con nombre; con enlace, LinkBox y LinkOverlay
---

# AnnouncementBar · Web

## Cómo se llama cada parte del contrato

| Contrato | Chakra UI |
|---|---|
| `componentId` | `data-testid` en la raíz |
| `data.href` | `href` del `LinkOverlay` |
| `data.message` | `message` (texto) |
| `data.linkLabel` | `linkLabel` (texto); si está, la franja lleva `LinkOverlay` |
| `config.variant` | `variant` de la receta del DS: `brand` y `promotion` |
| `accessibility.label` | `aria-label` del `section` raíz, «Anuncio» por defecto |
| `events.onPress` | `onClick` del `LinkOverlay`, además de `href` |

## Solo en esta plataforma

- **Encima de la cabecera del sitio**, como primera región de la página, y fuera del `header` fijo: se va con el scroll.
- Ocupa el ancho de la ventana, también en escritorio; el contenido se centra y no pasa del ancho máximo de la página.

## Área táctil y texto

- **Área de pulsación:** toda la franja, y nunca menos de 24 × 24 px, el mínimo de WCAG 2.5.8.
- La franja no tiene alto fijo: con el texto grande del navegador o en una pantalla estrecha, el mensaje pasa a dos líneas y la franja crece.
  Nunca se corta con puntos suspensivos.

## Reglas de la plataforma

- La raíz es un `section` con `aria-label`: una región que el lector encuentra en su lista de regiones.
- Con `data.linkLabel`, la franja es un «enlace en bloque», como la Card que se pulsa: `LinkBox` en la raíz y `LinkOverlay` alrededor del
  mensaje y la etiqueta, que extiende su área a toda la franja con un `::before`.
- Hover y pulsado cambian `background-color` a `announcement-bar.<tono>.bg.hover` y `.active`, con `announcement-bar.transition-duration`
  y `announcement-bar.transition-easing`; con `prefers-reduced-motion`, sin transición.
- El anillo de foco es un `outline` del color `announcement-bar.<tono>.focus-ring-inset`, de `announcement-bar.focus-ring-width`, con
  `outline-offset` negativo (`announcement-bar.focus-ring-offset` hacia dentro), solo con teclado (`:has(:focus-visible)`).
- Los colores, el relleno, el alto mínimo y la tipografía salen de los tokens `announcement-bar.*` por la receta; nunca un valor suelto.

## Accesibilidad

- **Emoji:** el componente envuelve cada emoji del mensaje, con el espacio de delante, en un `span` con `aria-hidden="true"` (reconoce `\p{Extended_Pictographic}` con
  sus modificadores de tono y sus uniones). Entre el mensaje y la etiqueta va «. » visualmente oculto, así que el nombre del enlace es
  «Quiero todo para mi bebé. Ver artículos», con la pausa del punto y sin el nombre del emoji.
- **Nombre del enlace:** el texto del `LinkOverlay`, que contiene el mensaje y la etiqueta. El chevron es un `svg` con `aria-hidden`.
- La región no lleva `role="status"` ni `aria-live`: el anuncio está en la página desde que carga y no se anuncia solo.

## Código

### Chakra UI · con enlace

```tsx
<AnnouncementBar
  data-testid="cintillo-bebe"
  variant="brand"
  message="Quiero todo para mi bebé 👶"
  linkLabel="Ver artículos"
  href="/bebes"
/>
```

### Chakra UI · receta

```tsx
// La raíz: section con nombre; con enlace, LinkBox. El emoji, fuera del nombre accesible.
<LinkBox as="section" aria-label={label ?? 'Anuncio'} data-testid={testId} className={recipe({ variant })}>
  <LinkOverlay href={href} onClick={onPress}>
    <span className="message">{conEmojiOculto(message)}</span>
    {linkLabel && <span className="link">{linkLabel}<ChevronRightIcon aria-hidden /></span>}
  </LinkOverlay>
</LinkBox>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 07/12/2026 | Beta | Primera versión, desde el inventario del Cintillo de Android e iOS (CDS-T103) |
