---
# IMPLEMENTADO (14/12/2026). Lo propio de web; el contrato común está en segmented-button.contrato.json y la guía en segmented-button.guia.md.
component: segmented-button
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.4.0
    updated: 14/12/2026
    base: DsSegmentedButton de @coppel/dsdd/componentes, sobre SegmentGroup de Chakra UI v3 (Root, Indicator, Item, ItemText e ItemHiddenInput) con la receta del DS en lugar de sus tamaños y colores
---

# SegmentedButton · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSegmentedButton` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `SegmentGroup.Root` |
| `bindings.value` | `value` de `SegmentGroup.Root` (controlado) |
| `config.type` | Variante `type` de la receta del DS (`text`, `detail`, `icon`, `image`); determina qué pinta cada `DsSegmentedButton.Item`: etiqueta, etiqueta + detalle, icono o imagen con la etiqueta en `VisuallyHidden`. Con `text` y `detail`, el `icon` de cada `Item` va delante de la etiqueta |
| `config.fullWidth` | Variante `fullWidth` de la receta: `display: grid; width: 100%` en `Root`, con `box-sizing: border-box` para que el relleno y el borde del carril queden dentro del contenedor, y columnas iguales (`grid-auto-columns: 1fr`) |
| `config.emphasized` | Variante `emphasized` de la receta del DS: el `SegmentGroup.Indicator` con el relleno `segmented-button-item.emphasized.*`. Con `type` `image` no se aplica: el componente pinta sin énfasis y avisa en la consola (`[DSDD] DsSegmentedButton: …`), como manda la constraint del contrato |
| `accessibility.label` | `aria-label` de `SegmentGroup.Root`, o `aria-labelledby` con el id del título visible |
| `events.onValueChange` | `onValueChange(valor)`, con la cadena del `value` elegido: el DS desempaqueta el `{ value }` de `SegmentGroup.Root` |

## Área táctil y texto

- Cada segmento: su área táctil, el segmento entero, del alto del carril (`segmented-button.height`) menos dos veces su relleno (`segmented-button.padding`) y su borde, o más con la etiqueta en dos líneas; nunca menos de 24 × 24 px.
- Las áreas no se pisan: los segmentos van seguidos, con `segmented-button.gap` entre ellos.
- La etiqueta que no cabe se parte en dos líneas, solo entre palabras: `white-space: normal`, `text-align: center`, sin `hyphens`, con `overflow-wrap: normal` y `word-break: normal`, así que una palabra nunca se parte por dentro; si no cabe en su segmento, la guía manda usar menos segmentos o etiquetas más cortas. El segmento lleva `min-height` (el alto del carril menos su relleno y su borde) en lugar de un alto fijo y `padding-block` de `segmented-button.padding-vertical`, y la rejilla de segmentos estira todos al más alto (`align-items: stretch`), así que el carril crece con ellos. El icono de delante, centrado en el alto de la etiqueta (`align-items: center`). Con `type` `image`, la imagen va centrada, con `height` de `segmented-button.image.height`, `width: auto` y `max-width: 100%` del segmento sin su relleno, y `object-fit: contain` si es un `img`: si no cabe, se reduce entera. Con `type` `detail`, la etiqueta se parte igual y el detalle también, solo entre palabras.
- El texto crece si aumenta el tamaño de letra del navegador (la letra va en `rem`); el segmento crece con él y, si la etiqueta o el detalle no caben en una línea, pasan a la siguiente dentro de su segmento. Ninguna palabra se sale: el segmento tiene el `min-width` de la rejilla (`auto`, su palabra más larga) y el `Root`, `min-width: min-content`. El `Root` va dentro de un contenedor propio (`[data-dsdd-sb-desplaza]`, `overflow-x: auto`, `max-width: 100%`): si el carril no cabe, se desplaza ahí y nunca la página. Todos los segmentos miden lo que el más ancho también cuando no caben: las pistas `1fr` de la rejilla solo se igualan si sobra sitio, así que `DsSegmentedButton` mide el ancho mínimo de cada `Item` (con un `ResizeObserver`, que responde a la letra y a la fuente al cargar, y escribe en el fotograma siguiente: dentro de su aviso, el navegador lanza «ResizeObserver loop completed with undelivered notifications») y lo pone como suelo de todas (`grid-auto-columns: minmax(var(--dsdd-sb-col-min, auto), 1fr)`); sin JavaScript, la pista es `1fr`. Al recibir el foco, cada `Item` hace `scrollIntoView({ block: 'nearest', inline: 'nearest' })`. Con `type` `image`, el segmento sigue con `min-width: 0`: la imagen se reduce. Nunca `text-overflow: ellipsis` ni `flex-wrap` en la fila.

## Reglas de la plataforma

- Marcado (lo pone Chakra, sobre el grupo de radios de Ark UI): `role="radiogroup"` en `SegmentGroup.Root`, un `input type="radio"` oculto en cada segmento (`SegmentGroup.ItemHiddenInput`) y `data-state="checked"` en el elegido.
- La caja del elegido es `SegmentGroup.Indicator`, con el fondo y el borde de `segmented-button-item.selected.*` (o el relleno de `segmented-button-item.emphasized.*`), y se desliza al segmento elegido en `segmented-button.transition-duration` con `segmented-button.transition-easing`; sin movimiento con `prefers-reduced-motion`.
- El carril es el `SegmentGroup.Root`, con el fondo, el borde y las esquinas de `segmented-button.*`.
- Los colores y las medidas salen de los tokens `segmented-button.*` y `segmented-button-item.*`; nunca el `colorPalette` ni los tamaños de Chakra.
- Si elegir lleva a otra página o cambia lo que se ve, no es un SegmentedButton: son enlaces o un Tabs.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `radiogroup`, con `aria-label` o `aria-labelledby`.

**Interacción con teclado**

- Tab entra en el grupo por el segmento elegido (los demás llevan `tabindex="-1"`) y la siguiente pulsación sale del grupo.
- Flecha izquierda y derecha (y arriba y abajo): el segmento anterior y el siguiente, en círculo, y lo eligen al llegar. Saltan los deshabilitados.
- Espacio elige el segmento con foco si no lo está.

**Lector de pantalla**

- Se anuncia «Plazo, grupo de opciones», y cada segmento, «12 meses, $1,250 al mes, botón de opción, seleccionado, 2 de 3».
- Un segmento de icono o de imagen se anuncia por su `data.label`: el icono o la imagen llevan `aria-hidden="true"` (un `img`, con `alt=""`).
- Con un icono delante de la etiqueta, el segmento se anuncia por su etiqueta y su detalle: el icono lleva `aria-hidden="true"`.

## Código

### Plazo, con texto de detalle

```tsx
import { DsSegmentedButton } from '@coppel/dsdd/componentes'

const plazos = [['6', '6 meses', '$2,400 al mes'], ['12', '12 meses', '$1,250 al mes'], ['18', '18 meses', '$870 al mes']]

<DsSegmentedButton type="detail" aria-label="Plazo" value={plazo} onValueChange={setPlazo} data-testid="credit-term">
  {plazos.map(([valor, etiqueta, detalle]) => (
    <DsSegmentedButton.Item key={valor} value={valor} label={etiqueta} detail={detalle} data-testid={`credit-term-${valor}`} />
  ))}
</DsSegmentedButton>
```

### Entrega, solo con iconos

El icono llega como elemento, de la biblioteca de iconos del DS (la subruta de iconos llega con CDS-T16); el `label` sigue siendo el nombre accesible de cada segmento.

```tsx
<DsSegmentedButton type="icon" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" icon={<IconHome />} />
  <DsSegmentedButton.Item value="store" label="En tienda" icon={<IconStore />} />
</DsSegmentedButton>
```

### Entrega, con un icono delante

Con `type` `text` o `detail`, el `icon` va delante de la etiqueta, en todos los segmentos.

```tsx
<DsSegmentedButton type="detail" aria-label="Entrega" value={entrega} onValueChange={setEntrega} data-testid="delivery">
  <DsSegmentedButton.Item value="home" label="A domicilio" detail="Llega mañana" icon={<IconHome />} data-testid="delivery-home" />
  <DsSegmentedButton.Item value="store" label="En tienda" detail="Recoge hoy" icon={<IconStore />} data-testid="delivery-store" />
</DsSegmentedButton>
```

### Medio de pago, solo con imágenes

Con `type` `image`, cada segmento enseña solo su `image`, un elemento (el SVG de `[DSDD] Icons, Spots & Assets` con sus colores, o un `img`), y
el `label` es el nombre accesible. Con un logotipo, `imageOnDark` es su versión para fondo oscuro: el DS la pinta en Coppel Dark (`.dark`), en todos los segmentos. `type` `image` no admite `emphasized`.

```tsx
<DsSegmentedButton type="image" aria-label="Medio de pago" value={pago} onValueChange={setPago} data-testid="payment">
  <DsSegmentedButton.Item value="coppel" label="Crédito Coppel" image={<LogoCoppel version="primary" color="blue" />} imageOnDark={<LogoCoppel version="primary" color="white" />} data-testid="payment-coppel" />
  <DsSegmentedButton.Item value="card" label="Tarjeta" image={<PaymentMetodosDePago />} data-testid="payment-card" />
</DsSegmentedButton>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/12/2026 | Beta | Primera versión (CDS-T126): elige un valor, como Lyft, con sus cuatro estilos; de marca e igual en las tres plataformas |
| 0.2.0 | 14/12/2026 | Beta | Implementado en web: DsSegmentedButton.jsx, receta segmented-button.mjs, historias, cobertura y guía actualizada (CDS-T116 F5, tanda T3) |
| 0.3.0 | 14/12/2026 | Beta | Contrato 0.2.0: un icono o un logotipo delante de la etiqueta con `type` `text` o `detail` (props `icon` y `logo` de `DsSegmentedButton.Item`), solo con dos segmentos; la etiqueta en dos líneas, entre palabras, si no cabe; tokens `segmented-button.leading.*`, `segmented-button.logo.height` y `segmented-button.padding-vertical` |
| 0.4.0 | 14/12/2026 | Beta | Contrato 0.3.0, cambio que rompe: `type` `image`, solo la imagen (props `image` e `imageOnDark` de `DsSegmentedButton.Item`), con dos o tres segmentos; se retira la prop `logo` y el logotipo delante de la etiqueta; token `segmented-button.image.height` en lugar de `segmented-button.logo.height`. Y un arreglo: con `fullWidth`, el carril ya no se sale de su contenedor (iba en `content-box` y sumaba `segmented-button.padding-horizontal` y `segmented-button.border-width`, a cada lado, al 100 %). Con la etiqueta en una línea, su alto no cambia. Y la etiqueta ya no parte una palabra por dentro (`overflow-wrap: normal` en lugar de `anywhere`): con texto, tres segmentos en un teléfono. Con texto grande, el carril se desplaza en su propio contenedor (`[data-dsdd-sb-desplaza]`) y los segmentos siguen midiendo lo que el más ancho (`--dsdd-sb-col-min`). `type` `image` no admite `emphasized` (constraint del contrato): si llega, se pinta sin énfasis y se avisa en la consola; `imageOnDark`, solo en Coppel Dark |
