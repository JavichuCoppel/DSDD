---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en announcement-bar.contrato.json y la guía en announcement-bar.guia.md.
component: announcement-bar
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.2.0
    updated: 15/12/2026
    base: DsAnnouncementBar de @coppel/dsdd/componentes, sobre LinkBox (un section con nombre) y LinkOverlay de Chakra UI v3, con una receta propia del DS (variante brand y promotion)
---

# AnnouncementBar · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsAnnouncementBar` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en la raíz |
| `data.href` | `href`, el del `LinkOverlay`. Sin él, el enlace lleva `#`, no navega y solo emite `onPress` |
| `data.message` | `message` (texto) |
| `data.linkLabel` | `linkLabel` (texto); si está, la franja lleva `LinkOverlay` |
| `config.variant` | `variant` de la receta del DS: `brand` y `promotion` |
| `accessibility.label` | `aria-label` del `section` raíz, «Anuncio» por defecto |
| `events.onPress` | `onPress(evento)`, al pulsar cualquier punto de la franja con enlace. Con `evento.preventDefault()`, navega quien lo usa |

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
  `outline-offset` negativo (`announcement-bar.focus-ring-offset` hacia dentro), solo con teclado (`:has(:focus-visible)`), en la franja.
- Si el mensaje pasa de ocho palabras, la etiqueta de tres o el mensaje lleva más de un emoji, el componente avisa en la consola.
- Los colores, el relleno, el alto mínimo y la tipografía salen de los tokens `announcement-bar.*` por la receta; nunca un valor suelto.

## Accesibilidad

- **Emoji:** el componente envuelve cada emoji del mensaje, con el espacio de delante, en un `span` con `aria-hidden="true"` (reconoce `\p{Extended_Pictographic}` con
  sus modificadores de tono y sus uniones): en modo lectura no se dice su nombre.
- **Nombre del enlace:** el `aria-label` del `LinkOverlay`, que el componente arma con el mensaje sin el emoji, un punto y la etiqueta:
  «Quiero todo para mi bebé. Ver artículos», con la pausa del punto. No se deja calcular del contenido porque Chrome mete un espacio
  entre las partes de la fila («bebé . Ver artículos»). Empieza por el texto visible (WCAG 2.5.3). El chevron es un `svg` con `aria-hidden`.
- La región no lleva `role="status"` ni `aria-live`: el anuncio está en la página desde que carga y no se anuncia solo.

## Código

### Con enlace

```tsx
import { DsAnnouncementBar } from '@coppel/dsdd/componentes'

<DsAnnouncementBar
  data-testid="cintillo-bebe"
  variant="brand"
  message="Quiero todo para mi bebé 👶"
  linkLabel="Ver artículos"
  href="/bebes"
/>
```

### Sin enlace, y con un enrutador

```tsx
<DsAnnouncementBar variant="promotion" message="Envío gratis en compras desde $999" />

<DsAnnouncementBar message="Regreso a clases" linkLabel="Ver artículos" href="/escolar"
  onPress={(e) => { e.preventDefault(); router.push('/escolar') }} />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 07/12/2026 | Beta | Primera versión, desde el inventario del Cintillo de Android e iOS (CDS-T103) |
| 0.2.0 | 15/12/2026 | Beta | El componente React del paquete, `DsAnnouncementBar` de `@coppel/dsdd/componentes` (CDS-T116 F5): la franja entera se pulsa, sin `href` solo emite `onPress`, y avisa de los límites de palabras y de emoji |
