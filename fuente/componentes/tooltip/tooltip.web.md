---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en tooltip.contrato.json y la guía en tooltip.guia.md.
component: tooltip
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.5.0
    updated: 15/12/2026
    base: DsTooltip de @coppel/dsdd/componentes, sobre Tooltip de Chakra UI v3 con receta propia del DS
---

# Tooltip · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsTooltip` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid`, en `Tooltip.Content` |
| `data.text` | `text` |
| `bindings.open` | `open`, controlado; sin él, `defaultOpen` (solo en web) y el componente lo guarda |
| `config.placement` | `placement`: `top`, `bottom`, `start` o `end`. `start` y `end` pasan a `left` y `right` según el sentido de lectura (`useLocaleContext` de Chakra) |
| `config.align` | `align`: `start`, `center` o `end`. Con `start` y `end`, sufijo `-start` o `-end` de la colocación de floating-ui (`top-start`, `left-end`) |
| `config.showArrow` | `showArrow`: la flecha es una parte propia, `pico` de la receta |
| `events.onOpenChange` | `onOpenChange`, con el valor nuevo (`true` o `false`) |
| El control que lo abre | El hijo de `DsTooltip`, un único elemento que recibe el foco (`Tooltip.Trigger asChild`) |

## Área táctil y texto

- El tooltip no tiene nada que se pulse: el área es la del control que lo abre, y no baja de 24 × 24 px.
- El texto se parte en varias líneas al llegar a `tooltip.max-width` y crece hacia abajo si aumenta el tamaño de letra del navegador.

## Reglas de la plataforma

- Los colores y las medidas salen de los tokens `tooltip.*`, también la flecha. La receta es `dsddTooltip`; la usa también el tooltip de `DsIconButton`.
- **La flecha es un triángulo propio**, no `Tooltip.Arrow`: mide `tooltip.arrow-size` de alto y el doble de base, y se coloca en el lado que mira al control y al inicio, en el centro o al final de ese lado, separada del borde `tooltip.radius`. La de Chakra apunta siempre al centro del control, y el contrato la pone donde dice `config.align`. Si el tooltip no cabe y pasa al lado contrario, la flecha lo sigue: se coloca por el lado y la alineación reales (`data-side` y `data-placement` de `Tooltip.Content`).
- **El hueco con el control**, `tooltip.offset` entre la punta de la flecha y el control (sin flecha, entre el tooltip y el control): lo pone un margen de `Tooltip.Content` dentro de `Tooltip.Positioner`, y `positioning.gutter` queda a cero. `gutter` solo admite píxeles, y así el valor sale del token y no de un número en el código.
- `zIndex` de `Tooltip.Positioner`, `tooltip.layer`.
- **La capa va junto al control**, en el mismo sitio del árbol y no al final de `body`, con `positioning.strategy` en `fixed`: hereda la clase `dark` del tema (Coppel Dark) y el `overflow` de un antepasado no la recorta. Sin `Portal`: con un contenedor por `ref`, `Tooltip.Positioner` se monta un pintado después, y un tooltip que nace abierto (controlado) se quedaba sin colocar. Lo que no evita: un antepasado que cree su propio contexto de apilamiento (`z-index` con `position`, `transform`, `filter`) la deja dentro de ese contexto.
- **Límites conocidos de la capa:**
  - Con `strategy: 'fixed'` y sin `Portal`, un antepasado con `transform`, `filter` o `perspective` pasa a ser el bloque contenedor de la capa: se coloca respecto a ese antepasado y no a la ventana, y puede quedar mal colocada o recortada. En ese caso, el tooltip va fuera de ese antepasado.
  - Si el tooltip no cabe y floating-ui lo desplaza a lo largo del lado (`shift`), la flecha se queda en su sitio por `align` y deja de apuntar al control.
- Se abre con el cursor tras el retardo por defecto de Chakra (`openDelay`) y sin retardo con el foco del teclado (el foco visible, `:focus-visible`; no el de un clic).
- `interactive` en `true`: el valor por defecto de Chakra es `false`, y entonces el cursor no puede pasar al tooltip (WCAG 1.4.13).
- **Se queda abierto mientras el foco de teclado o el cursor sigan en el control o en el tooltip.** Chakra lo cierra al salir el cursor aunque el control conserve el foco; `DsTooltip` lo lleva siempre controlado por dentro y descarta ese cierre.
- **Escape lo cierra sin mover el foco**, también en ese caso: lo escucha `DsTooltip` mientras está abierto (`closeOnEscape` de Chakra queda en `false`, porque solo escucha en su estado «abierto»). Pulsar el control también lo cierra (`closeOnPointerDown` y `closeOnClick` de Chakra).
- Aparece y se va con un fundido de opacidad de `tooltip.transition-duration` y `tooltip.transition-easing`, con `@starting-style` al aparecer y `transition-behavior: allow-discrete` al irse (`unmountOnExit` en `false`). Con «reducir movimiento» (`prefers-reduced-motion: reduce`), sin transición.
- El control que lo abre es un elemento que recibe el foco (`button`, `a`), nunca un `span` ni un control con `disabled`. Un control deshabilitado que necesite explicación lleva texto en la pantalla.
- `DsIconButton` ya trae este Tooltip con su nombre (`tooltip`, por defecto activado). Para un botón de solo icono con otro texto, o con otra colocación, va dentro de `DsTooltip` con `tooltip={false}`.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `tooltip`, que pone `Tooltip.Content`.

**Interacción con teclado**

- Tab hasta el control lo abre, sin retardo.
- Escape lo cierra sin mover el foco.
- Salir del control con Tab lo cierra, salvo que el cursor siga encima del control o del tooltip.

**Lector de pantalla**

- El control se enlaza con `aria-describedby` al tooltip abierto: se lee después del nombre del control.
- Si el control es un botón de solo icono cuyo `aria-label` es el mismo texto que el tooltip, `DsTooltip` no lo enlaza (`aria-describedby` en `null`, que quita el de Chakra), para que no se lea dos veces.
- El texto pasa de 4,5:1 sobre su fondo en los dos temas.

**Atributos ARIA**

- `role="tooltip"` en `Tooltip.Content`.
- `aria-describedby` en el control mientras está abierto, salvo el caso del botón de solo icono.

## Código

### Uso

```
import { DsTooltip, DsButton, DsIconButton } from '@coppel/dsdd/componentes'

<DsTooltip text="Compara hasta cuatro productos" placement="bottom" align="start">
  <DsButton variant="tertiary">Comparar</DsButton>
</DsTooltip>

// Un botón de solo icono con otra colocación: sin su tooltip propio, y sin enlazarse dos veces
<DsTooltip text="Realiza tus búsquedas por voz" placement="end">
  <DsIconButton aria-label="Realiza tus búsquedas por voz" tooltip={false}><IconoMicrofono /></DsIconButton>
</DsTooltip>
```

### Controlado

```
const [abierto, setAbierto] = useState(false)

<DsTooltip text="Compara hasta cuatro productos" open={abierto} onOpenChange={setAbierto}>
  <DsButton variant="tertiary">Comparar</DsButton>
</DsTooltip>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario del Tooltip v2.0.0 de Figma |
| 0.2.0 | 15/11/2026 | Beta | Fondo azul marino (`surface.inverse.default`), la flecha al inicio, en el centro o al final del lado (`config.align`) y sin flecha (`config.showArrow`) |
| 0.4.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.5.0 | 15/12/2026 | Beta | El componente React del paquete, `DsTooltip` (CDS-T116 F5, T4): flecha propia colocada por el lado y la alineación reales, hueco por margen desde `tooltip.offset`, capa junto al control con el tema, abierto mientras sigan el foco o el cursor, Escape propio y sin doble lectura en un botón de solo icono |
