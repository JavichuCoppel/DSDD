---
# IMPLEMENTADO (15/12/2026). Lo propio de web; el contrato común está en alert.contrato.json y la guía en alert.guia.md.
component: alert
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.6.0
    updated: 15/12/2026
    base: DsAlert de @coppel/dsdd/componentes, sobre el Alert de Chakra UI v3 (Root, Indicator, Content, Title y Description) con una receta propia del DS, DsIconButton para cerrar y DsLink para el enlace
---

# Alert · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsAlert` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.title` | `title`, en `Alert.Title`: texto, sin rol de encabezado |
| `data.message` | `message`, en `Alert.Description` |
| `data.linkLabel` | `linkLabel`: el texto de un `DsLink` `md` |
| `bindings.open` | `open` (controlado) o `defaultOpen` (no controlado, `true` por defecto). Con `false`, `DsAlert` no pinta nada |
| `config.variant` | `variant` (receta del DS): el icono y los colores. No cambia el rol |
| `config.showIcon` | `showIcon`, que pinta `Alert.Indicator` con el icono de la variante |
| `config.dismissible` | `dismissible`, que pinta cerrar: un `DsIconButton` `tertiary-neutral` `sm` |
| `accessibility.closeLabel` | `closeLabel`, el `aria-label` de cerrar («Cerrar» por defecto) |
| `events.onClose` | `onClose()`, al pulsar cerrar. Sin `open`, la alerta se cierra sola; con `open`, la cierra quien la usa |
| `events.onLinkPress` | `onLinkPress()`, al pulsar el enlace |

## Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `linkHref` | `string` | — | El destino del enlace. El contrato no lo tiene, y en web un enlace sin `href` no es un enlace: sin `linkHref`, el `DsLink` lleva `#`, no navega y solo emite `onLinkPress`. |
| `defaultOpen` | `boolean` | `true` | `bindings.open` sin controlar. |
| `role` | `'status' \| 'alert'` | `'status'` | El rol del contrato es `status`, que no interrumpe. Que un aviso interrumpa depende de si aparece por algo que acaba de hacer la persona (guía, decisión del 17/11/2026), y eso el componente no lo sabe: quien lo usa pasa `role="alert"` cuando lo muestra tras una acción, como enviar un formulario con error. |

## Área táctil y texto

- Cerrar es un IconButton tertiary-neutral `sm`, con sus tokens (`icon-button.size.sm.*`): su área de pulsación, 32 × 32 px, es el propio botón.
- El mensaje crece hacia abajo si aumenta el tamaño de letra del navegador.
- El enlace es un Link `md`, subrayado.
- El título, si lo hay, va encima del mensaje, con `alert.title.*`. Título, mensaje y enlace se separan `alert.content-gap`.
- El bloque de textos baja `alert.content-offset` para alinear su primera línea con el icono: la del título si lo hay, y si no, la del mensaje.
- Cerrar centra su icono en el alto del icono de tipo.
- El sombreado de cerrar es el del IconButton tertiary-neutral, `icon-button.tertiary-neutral.bg.*`.

## Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `alert.*`; nunca un color suelto en el componente.
- El ancho es el del contenedor, `width: 100%`, entre `alert.min-width` y `alert.max-width`. La medida del máster de Figma no se traslada.
- El icono de cada variante sale de la biblioteca del DSDD, no de Chakra: los trazados que el paquete lleva por dentro (`info`, `check-mark`, `alert-info` y `alert-warning`), con `aria-hidden`.
- Cerrar y el enlace son `DsIconButton` y `DsLink` (regla 31): sin tokens propios, cambian con ellos. Cerrar lleva además el Tooltip del IconButton con su nombre.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status` en todas las variantes, como el contrato: no interrumpe. Un aviso que aparece tras una acción de la persona (enviar un formulario con error) lleva `role="alert"`, que lo pasa quien lo usa, y se anuncia en cuanto aparece; uno que ya está en la página al cargarla se queda en `status` y se lee en su orden (guía, decisión del 17/11/2026).

**Interacción con teclado**

- Tab llega al enlace y a cerrar.
- Enter activa el enlace. Enter o Espacio activan cerrar.

**Lector de pantalla**

- El mensaje llega a 4,5:1 sobre su fondo, y el icono, a 3:1.
- Cerrar se anuncia con `accessibility.closeLabel`.
- El título es texto: `Alert.Title` no lleva rol de encabezado, y no se le pone.
- PENDIENTE: adónde va el foco al cerrar. Hoy el componente no lo mueve: al desaparecer cerrar, el foco vuelve al documento.

**Atributos ARIA**

- `aria-label` en cerrar, con `closeLabel`.
- `role="status"` en la raíz por defecto; `role="alert"` cuando quien lo usa lo pasa, tras una acción de la persona.
- `aria-hidden="true"` en el icono de la variante: el tipo lo dice el mensaje.

## Código

### Uso

```
import { DsAlert } from '@coppel/dsdd/componentes'

<DsAlert variant="info" message="La fecha de entrega puede variar" dismissible={false} data-testid="cart-delivery-notice" />

// No controlado: se cierra solo al pulsar cerrar, y avisa con onClose
<DsAlert variant="success" message="Guardamos tu dirección" onClose={() => registrar('cerrada')} />
```

### Controlado, con título y enlace, tras enviar un formulario

El error aparece porque la persona acaba de enviar el formulario: lleva `role="alert"` para que se anuncie en cuanto aparece.

```
const [abierta, setAbierta] = useState(true)

<DsAlert
  variant="error"
  role="alert"
  title="No se guardó tu dirección"
  message="Revisa el código postal y vuelve a intentarlo."
  linkLabel="Ver direcciones guardadas"
  linkHref="/mi-cuenta/direcciones"
  onLinkPress={registrarClic}
  open={abierta}
  onClose={() => setAbierta(false)}
/>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 05/11/2026 | Beta | Primera versión, desde el Alert v2.0.0 de Figma |
| 0.1.1 | 05/11/2026 | Beta | Área de pulsación de cerrar |
| 0.1.2 | 05/11/2026 | Beta | Enlace subrayado |
| 0.1.3 | 05/11/2026 | Beta | Mensaje y cerrar alineados con el icono |
| 0.1.4 | 06/11/2026 | Beta | Sombreado de cerrar en hover y pulsado |
| 0.1.5 | 06/11/2026 | Beta | Medidas por su token, y área con su valor |
| 0.2.0 | 12/11/2026 | Beta | `open` en `bindings`, con `onClose` como evento de cambio |
| 0.3.0 | 13/11/2026 | Beta | Título opcional, `data.title`, y `alert.content-gap` entre título, mensaje y enlace |
| 0.3.1 | 13/11/2026 | Beta | Ancho mínimo y máximo, `alert.min-width` y `alert.max-width` |
| 0.4.0 | 16/11/2026 | Beta | Cerrar es un IconButton y el enlace un Link (regla 31) |
| 0.5.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.6.0 | 15/12/2026 | Beta | El componente React del paquete, `DsAlert` de `@coppel/dsdd/componentes` (CDS-T116 F5): cerrar es un `DsIconButton` y el enlace un `DsLink`, `open` controlado y no controlado, `linkHref` solo en web y `role` status por defecto (alert lo pasa quien lo usa, tras una acción) |
