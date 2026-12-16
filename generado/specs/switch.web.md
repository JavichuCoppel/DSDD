# Switch · Web

**Versión del contrato:** 0.2.3 · **Categoría:** inputs · **Responsable:** Equipo DSDD · **Estado en Web:** beta · **Tecnologías:** Chakra UI

## Propósito y alcance

Activa o desactiva un ajuste que surte efecto al momento, con su etiqueta y su texto de ayuda.

> **Borrador.** Propuesta de /dsdd sobre el Switch de producción de Web (v1.0.0), Android e iOS. Los nombres nativos que siguen «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El Switch activa o desactiva un ajuste que surte efecto al momento, sin botón de guardar: las notificaciones, el modo oscuro, el inicio de sesión con huella. Es un control binario: cada posición es un estado opuesto, y el pulgar a la derecha dice que está activado.

```ejemplo
checked helper: Notificaciones
```

Si el cambio se aplica al enviar un formulario, o hay que aceptar algo para seguir, es un checkbox. Si hay que elegir una opción entre varias, es un radio. Las tarjetas que se eligen de una lista («Elige tu crédito ideal») son la SelectionCard, no un interruptor.

Esta spec se genera desde `componentes/switch/switch.contrato.json`, `componentes/switch/switch.guia.md`, `componentes/switch/switch.web.md`, `tokens/componentes/switch.tokens.json`. Es una copia: cualquier cambio se hace en la Fuente de verdad y la spec se vuelve a generar.

## Uso

### Casos de uso

- Activar o desactivar una función o una configuración: las notificaciones, la ubicación, el inicio de sesión con huella.
- Habilitar o deshabilitar una opción concreta de la app, como la conexión por Wi-Fi o Bluetooth de un dispositivo.
- Cambiar una configuración global, como el modo oscuro.
- Una lista de ajustes: un interruptor por fila, con la etiqueta al principio y el interruptor al final.

### Cuándo usarlo

```ejemplo
checked: Recibir ofertas
```

- Un interruptor por ajuste que surte efecto al momento, sin botón de guardar.
- La etiqueta nombra el ajuste, sin punto final y sin decir si está activado.
- Toda la fila se pulsa, no solo el carril.
- Si el cambio falla, el interruptor vuelve a su posición y la pantalla dice por qué.

### Cuándo no usarlo

```ejemplo
unchecked: Acepto los términos
```

- Dentro de un formulario que se envía: eso es un checkbox.
- Para aceptar unos términos o algo obligatorio: eso es un checkbox.
- Para elegir una opción entre varias: eso es un radio.
- Una etiqueta que cambia con el estado («Activado» o «Desactivado»).
- `disabled` sin explicar en la pantalla por qué.

## Anatomía

```ejemplo
checked helper: Etiqueta
```

1. **Contenedor** (`container`): la fila entera. Se pulsa en cualquier punto, no solo en el carril.
2. **Etiqueta** (`label`): `data.label`, en `switch.label.text`, al principio de la fila. Con `config.labelHidden` no se ve. Baja `switch.size.<tamaño>.content-offset`, para que su primera línea quede a la altura del carril.
3. **Carril** (`track`): la píldora, con `switch.<situación>.bg`, `switch.<situación>.border`, `switch.radius` y `switch.border-width`, separada de la etiqueta por `switch.size.<tamaño>.gap`.
4. **Pulgar** (`thumb`): el círculo, en `switch.<situación>.thumb`, a `switch.thumb-inset` del borde. A la izquierda apagado y a la derecha activado.
5. **Texto de ayuda** (`helper-text`): opcional, con `data.helperText`. Va debajo de la etiqueta, alineado con ella.

**Otros tokens del componente.** Tipografía: `switch.helper-font-size`, `switch.font-family`, `switch.font-weight`, `switch.helper-font-weight`, `switch.line-height`. Medidas: `switch.text-gap`. Color: `switch.helper.text.default`, `switch.helper.text.disabled`. Qué pinta cada uno lo dice su descripción en `switch.tokens.json`.

## API

### anatomy · lo define el diseño

| **Parte** | **Clase** | **Está** | **Interactiva** | **Descripción** |
|---|---|---|---|---|
| `container` | container | Siempre | Sí | La fila entera: etiqueta, texto de ayuda e interruptor. Se pulsa en cualquier punto, no solo en el carril. |
| `label` | text | Siempre | No | El nombre del ajuste, al principio de la fila. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible. |
| `track` | control | Siempre | No | La píldora al final de la fila. Apagado, con contorno; encendido, rellena. Cambia con bindings.checked y state.disabled. |
| `thumb` | indicator | Siempre | No | El círculo dentro del carril: a la izquierda, apagado; a la derecha, encendido. Lo dibuja el componente: no es un icono de la librería. |
| `helper-text` | text | Con `data.helperText` | No | Texto de apoyo debajo de la etiqueta, alineado con ella: qué hace el ajuste. |

### componentId · lo da quien lo usa

Obligatorio. Identificador de la instancia para los tests (por ejemplo, settings-notifications).

### data · lo que muestra o lleva

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | Sí | `label` | — | El nombre del ajuste, sin punto final y sin decir si está activado («Notificaciones»): el estado lo dice el interruptor. |
| `helperText` | string | — | — | No | `helper-text` | — | Texto de ayuda: qué cambia al activar el ajuste. |

### bindings · lo que cambia la persona

| **Valor** | **Tipo** | **Por defecto** | **Evento de cambio** | **Parte** | **Descripción** |
|---|---|---|---|---|---|
| `checked` | boolean | `false` | `onCheckedChange` | `track` | Si el ajuste está activado. La persona lo cambia al pulsar la fila: se emite onCheckedChange con el valor nuevo, quien usa el componente lo guarda y el ajuste surte efecto en ese momento. |

### config · cómo es

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `size` | enum | `sm` · `md` · `lg` | `md` | No | `track` | `switch.size.*` | Tamaño del carril, del pulgar y de la etiqueta. Las apps usan lg. Las medidas salen de los tokens switch.size.\*. |
| `labelHidden` | boolean | — | `false` | No | `label` | — | Oculta la etiqueta cuando el contexto ya la dice, como una fila de una lista. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible. |

### state · en qué situación está

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `disabled` | boolean | — | `false` | No | — | — | No se puede cambiar. Debe explicarse por qué en la pantalla. Anula: `interactions`, `events.onCheckedChange`. |

### interactions · lo que pone la plataforma

| **Parte** | **Interacciones** |
|---|---|
| `container` | `hover` · `press` · `keyboard-focus` |

### accessibility · lo que se anuncia

Rol `switch` · teclado: `toggle`.

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `label` | string | — | — | No | — | — | Nombre accesible cuando tiene que ser distinto de data.label. |
| `hint` | string | — | — | No | — | — | Pista adicional que no está en la pantalla. Si hay helperText, ya se anuncia. |

### events · qué avisa

| **Propiedad** | **Tipo** | **Valores** | **Por defecto** | **Obligatoria** | **Parte** | **Tokens** | **Descripción** |
|---|---|---|---|---|---|---|---|
| `onCheckedChange` | event · lleva `boolean` | — | — | No | — | — | Se emite al pulsar la fila, con el valor nuevo de checked. Es el aviso de cambio de bindings.checked. No se emite con disabled. |

### validation · cómo se valida

No aplica: solo se validan los campos.

### constraints · reglas que comprueba una máquina

Ninguna.

## Variantes y jerarquías

El Switch no tiene variantes: todos los interruptores tienen la misma jerarquía. Cambian su tamaño (`config.size`: `sm`, `md` y `lg`) y su situación (`bindings.checked` y `state.disabled`).

```ejemplo
checked sm: Pequeño
checked md: Mediano
checked lg: Grande
```

En los ejemplos pintados de esta guía, la primera palabra es la situación del interruptor (`unchecked` o `checked`), no una variante.

| Tamaño | Carril | Etiqueta | Cuándo |
|---|---|---|---|
| `sm` | `switch.size.sm.width` × `switch.size.sm.height` | `font-size.body.md` | Listas densas en web, como los ajustes de una tabla. |
| `md` | `switch.size.md.width` × `switch.size.md.height` | `font-size.body.lg` | Por defecto en web. |
| `lg` | `switch.size.lg.width` × `switch.size.lg.height` | `font-size.body.lg` | En las apps, siempre; en web, cuando el ajuste tiene que destacar. |

## Estados

```ejemplo
unchecked: Ubicación
checked: Notificaciones
unchecked hover: Modo oscuro
checked press: Recibir ofertas
checked focus: Inicio con huella
checked disabled: Compartir datos
```

| Estado | Qué pasa |
|---|---|
| Desactivado | `bindings.checked` en `false`: el carril con contorno `switch.unchecked.border.default` y el pulgar gris a la izquierda. |
| Activado | `bindings.checked` en `true`: el carril relleno y el pulgar claro a la derecha. Al pulsar la fila se emite `onCheckedChange` con el valor nuevo, y el ajuste surte efecto en ese momento. |
| Deshabilitado | `state.disabled`: gris, sin interacciones ni `onCheckedChange`. Conserva la posición del pulgar. Gana a todos los demás. |
| Hover y pulsado | En toda la fila. Apagado, el contorno y el pulgar ganan contraste con el cursor y pasan al azul de activado al pulsar; activado, el relleno cambia de tono. |
| Foco de teclado | El anillo `switch.<situación>.focus-ring` alrededor del carril. |

## Tokens autorizados

| **Token** | **Tipo** | **Apunta a** | **Coppel Light** | **Coppel Dark** | **Descripción** |
|---|---|---|---|---|---|
| `switch.unchecked.bg.default` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `switch.unchecked.bg.hover` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `switch.unchecked.bg.active` | color | `field.bg.default` | #FFFFFF | #2E2E2E | — |
| `switch.unchecked.bg.disabled` | color | `field.bg.disabled` | #C9C9C9 | #4A4A4A | — |
| `switch.unchecked.border.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `switch.unchecked.border.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `switch.unchecked.border.active` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `switch.unchecked.border.disabled` | color | `field.border.disabled` | #B5B5B5 | #4A4A4A | — |
| `switch.unchecked.thumb.default` | color | `field.border.strong` | #6B6B6B | #8C8C8C | — |
| `switch.unchecked.thumb.hover` | color | `field.border.hover` | #2E2E2E | #C9C9C9 | — |
| `switch.unchecked.thumb.active` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `switch.unchecked.thumb.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `switch.unchecked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado alrededor del carril. |
| `switch.checked.bg.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `switch.checked.bg.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `switch.checked.bg.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `switch.checked.bg.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `switch.checked.border.default` | color | `border.selected` | #1C42E8 | #758BEC | — |
| `switch.checked.border.hover` | color | `border.states.hover` | #1430A9 | #A1AFEF | — |
| `switch.checked.border.active` | color | `border.states.active` | #4866EA | #CAD2F3 | — |
| `switch.checked.border.disabled` | color | `action.primary.bg.disabled` | #A0A0A0 | #4A4A4A | — |
| `switch.checked.thumb.default` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `switch.checked.thumb.hover` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `switch.checked.thumb.active` | color | `icon.inverse` | #FFFFFF | #081754 | — |
| `switch.checked.thumb.disabled` | color | `action.primary.text.disabled` | #FFFFFF | #8C8C8C | — |
| `switch.checked.focus-ring` | color | `focus.color.default` | #1C42E8 | #758BEC | Anillo de foco de teclado alrededor del carril. |
| `switch.label.text.default` | color | `text.body.default` | #081754 | #E3E3E3 | — |
| `switch.label.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `switch.helper.text.default` | color | `text.body.secondary` | #4A4A4A | #B5B5B5 | — |
| `switch.helper.text.disabled` | color | `text.disabled` | #A0A0A0 | #6B6B6B | — |
| `switch.size.sm.width` | dimension | `spacing.32` | 32px | 32px | Ancho del carril. |
| `switch.size.sm.height` | dimension | `spacing.20` | 20px | 20px | Alto del carril. |
| `switch.size.sm.thumb` | dimension | `spacing.12` | 12px | 12px | Diámetro del pulgar. |
| `switch.size.sm.gap` | dimension | `spacing.8` | 8px | 8px | Separación entre la etiqueta y el carril. |
| `switch.size.sm.font-size` | dimension | `font-size.body.md` | 14px | 14px | Etiqueta. |
| `switch.size.sm.content-offset` | dimension | `spacing.2` | 2px | 2px | Lo que baja el texto para alinear su primera línea con el carril. |
| `switch.size.md.width` | dimension | `spacing.40` | 40px | 40px | — |
| `switch.size.md.height` | dimension | `spacing.24` | 24px | 24px | — |
| `switch.size.md.thumb` | dimension | `spacing.16` | 16px | 16px | — |
| `switch.size.md.gap` | dimension | `spacing.12` | 12px | 12px | — |
| `switch.size.md.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `switch.size.md.content-offset` | dimension | `spacing.none` | 0px | 0px | — |
| `switch.size.lg.width` | dimension | `spacing.56` | 56px | 56px | — |
| `switch.size.lg.height` | dimension | `spacing.32` | 32px | 32px | — |
| `switch.size.lg.thumb` | dimension | `spacing.24` | 24px | 24px | — |
| `switch.size.lg.gap` | dimension | `spacing.16` | 16px | 16px | — |
| `switch.size.lg.font-size` | dimension | `font-size.body.lg` | 16px | 16px | — |
| `switch.size.lg.content-offset` | dimension | `spacing.4` | 4px | 4px | — |
| `switch.thumb-inset` | dimension | `spacing.4` | 4px | 4px | Separación entre el pulgar y el borde exterior del carril, en los dos extremos. |
| `switch.helper-font-size` | dimension | `font-size.body.sm` | 12px | 12px | Texto de ayuda. |
| `switch.text-gap` | dimension | `spacing.2` | 2px | 2px | Separación entre la etiqueta y el texto de ayuda. |
| `switch.radius` | dimension | `rounded.full` | 999px | 999px | Radio del carril y del pulgar: píldora y círculo. |
| `switch.border-width` | dimension | `border-width.2` | 2px | 2px | Grosor del contorno del carril. |
| `switch.font-family` | fontFamily | `typeface.body` | Sharp Sans Disp No2, Poppins, Arial, sans-serif | Sharp Sans Disp No2, Poppins, Arial, sans-serif | — |
| `switch.font-weight` | fontWeight | `font-weight.label` | 600 | 600 | Peso de la etiqueta, el mismo que en el Checkbox: en Book (font-weight.body), la familia del DSDD pinta el 65 % de la tinta del Poppins Regular de producción. |
| `switch.helper-font-weight` | fontWeight | `font-weight.body` | 400 | 400 | Peso del texto de ayuda. |
| `switch.line-height` | number | `line-height.body` | 1.5 | 1.5 | — |
| `switch.focus-ring.width` | dimension | `focus.width` | 2px | 2px | — |
| `switch.focus-ring.offset` | dimension | `focus.offset` | 2px | 2px | — |
| `switch.transition-duration` | duration | `motion.duration.fast` | 100ms | 100ms | El pulgar se desliza y el carril cambia de color. Con «reducir movimiento», cambia sin desplazamiento. |
| `switch.transition-easing` | cubicBezier | `motion.easing.default` | cubic-bezier(0.25, 0.1, 0.25, 1) | cubic-bezier(0.25, 0.1, 0.25, 1) | — |

## Contenido

Guía de voz: contenido/escritura.

## Accesibilidad

- Rol `switch`: se anuncia como interruptor, con su estado, «activado» o «desactivado».
- El nombre accesible es `data.label`, también con `config.labelHidden`. `accessibility.label` solo si tiene que ser distinto. La etiqueta no cambia con el estado: el estado lo anuncia el rol.
- Espacio cambia el interruptor (`toggle`). El foco llega con Tab, y el anillo rodea el carril.
- El estado no depende solo del color: el pulgar cambia de lado y el carril pasa de contorno a relleno.
- La etiqueta va en peso 600, como la del Checkbox: en 400, la familia del DSDD se queda en el 65 % de la tinta del original a 16 px.
- Toda la fila responde al puntero: el área es la de la fila, y nunca menor que la mínima de cada plataforma.
- Contraste (WCAG 1.4.11), sobre las tres superficies (`surface.background.subtle`, `surface.background.primary` y `surface.raised`): el contorno del carril apagado, `field.border.strong`, da al menos 3,22:1 en Coppel Light y 4,04:1 en Coppel Dark; el carril activado, `border.selected`, al menos 4,24:1 y 4,31:1. El pulgar sobre su carril da 5,33:1 y 4,04:1 apagado, y 7,01:1 y 5,28:1 activado. Mientras se pulsa, en Coppel Light, el carril activado (`border.states.active`) baja a 2,91:1 sobre `surface.background.primary`, igual que el Checkbox: es deuda de los semánticos (el anillo de foco, que estaba igual, se corrigió en la v6.18.0), no de este componente.
- Con «reducir movimiento», el pulgar cambia de lado sin desplazarse.
- Comprobado con `validar.mjs` (la etiqueta y el texto de ayuda sobre las superficies, y el anillo de foco) y con la medida del informe (carril y pulgar en los dos temas). No se ha probado con lector de pantalla ni en dispositivo: esta guía no lo certifica.

### En Web

- **Nivel WCAG:** AA · **Rol:** `switch`

**Interacción con teclado**

- Espacio para activar o desactivar.
- Tab para llegar al interruptor y Shift+Tab para volver.

**Lector de pantalla**

- Se anuncia como interruptor, con su estado: activado o desactivado (el `checked` nativo del input oculto, que es `type="checkbox"` con `role="switch"`).
- El texto de ayuda se lee tras la etiqueta, por `aria-describedby`.
- La pista (`hint`) también entra por `aria-describedby` como span oculto.
- Con `config.labelHidden`, la etiqueta sigue en el DOM para el lector de pantalla (SR-only).
- Con `accessibility.label`, el texto visible lleva `aria-hidden` y el nombre accesible va en un `VisuallyHidden` dentro de `Switch.Label`.

**Atributos ARIA**

- `role="switch"` en el input oculto: lo pone `DsSwitch`, porque zag no lo hace (sin él se anunciaría como casilla). El estado sale del `checked` nativo, sin `aria-checked`.
- `aria-describedby` hacia el texto de ayuda y/o la pista.

## Reglas: siempre y nunca

### Siempre

- Un interruptor por ajuste que surte efecto al momento, sin botón de guardar.
- La etiqueta nombra el ajuste, sin punto final y sin decir si está activado.
- Toda la fila se pulsa, no solo el carril.
- Si el cambio falla, el interruptor vuelve a su posición y la pantalla dice por qué.

### Nunca

- Dentro de un formulario que se envía: eso es un checkbox.
- Para aceptar unos términos o algo obligatorio: eso es un checkbox.
- Para elegir una opción entre varias: eso es un radio.
- Una etiqueta que cambia con el estado («Activado» o «Desactivado»).
- disabled sin explicar en la pantalla por qué.

## Implementación por plataforma

### Web

Estado en Web según el contrato: `beta`.

| **Tecnología** | **Estado** | **Versión** | **Actualizada** | **Base** |
|---|---|---|---|---|
| Chakra UI | beta | 0.3.1 | 12/12/2026 | DsSwitch de @coppel/dsdd/componentes, sobre el Switch de Chakra UI v3 (Switch.Root, Switch.Control, Switch.Thumb y Switch.Label de zag) con la receta dsddSwitch |

#### Cómo se llama cada parte del contrato

| Contrato | `DsSwitch` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en `Switch.Root`, el `<label>` de la fila |
| `data.label` | `label` (prop string; contenido de `Switch.Label`) |
| `data.helperText` | `helperText` (ReactNode; aparece bajo la etiqueta con su propio id enlazado por `aria-describedby`) |
| `bindings.checked` | `checked` (modo controlado) · `defaultChecked` (modo no controlado) |
| `config.size` | `size` (receta dsddSwitch: `'sm'`, `'md'`, `'lg'`; por defecto `'md'`) |
| `config.labelHidden` | `labelHidden` (aplica SR-only al slot `label`; el texto de ayuda sigue visible; por defecto `false`) |
| `state.disabled` | `disabled` |
| `accessibility.label` | `aria-label`: sobrescribe el nombre accesible sin cambiar la etiqueta visible (VisuallyHidden dentro de `Switch.Label`) |
| `accessibility.hint` | `hint`: el componente lo pinta oculto y lo enlaza con `aria-describedby` |
| `events.onCheckedChange` | `onCheckedChange(checked: boolean)` (zag pasa `{ checked }`; el componente desenvuelve el valor) |

#### Solo en esta plataforma

| Propiedad | Tipo | Por defecto | Por qué solo aquí |
|---|---|---|---|
| `name` · `value` | `string` | — | Lo que envía el formulario HTML si el interruptor está dentro de uno. Compose y SwiftUI no envían formularios. |
| `defaultChecked` | `boolean` | — | Modo no controlado; zag gestiona el estado interno. |

#### Área táctil y texto

- **Área de pulsación:** la fila entera, `Switch.Root` como `<label>`, con 24 × 24 px como mínimo WCAG 2.5.8. El carril `sm` (`switch.size.sm.height`) mide menos y se centra en ese alto, también con `config.labelHidden`.
- La etiqueta va primero y el carril después, separados por `switch.size.<tamaño>.gap`: en el JSX, `Switch.Label` antes de `Switch.Control`.
- La etiqueta y el texto de ayuda crecen hacia abajo si aumenta el tamaño de letra del navegador; el carril se alinea con la primera línea.

#### Reglas de la plataforma

- Los colores salen de la receta del DS, que lee los tokens `switch.*`; nunca un color suelto en el componente.
- El carril es `Switch.Control` (slot `carril`), con el contorno `switch.border-width` y el radio `switch.radius`. El pulgar es `Switch.Thumb` (slot `pulgar`), de diámetro `switch.size.<tamaño>.thumb`, a `switch.thumb-inset` del borde exterior del carril.
- El pulgar se desliza con `switch.transition-duration` y `switch.transition-easing`; con `prefers-reduced-motion: reduce`, sin transición.
- El foco visible es un contorno alrededor del carril, del grosor `switch.focus-ring.width`, separado `switch.focus-ring.offset`, y solo con `:focus-visible`.
- Los estados hover y active usan `:not([data-disabled])` para no solaparse con el estado deshabilitado.

## Ejemplos de uso

#### Proveedor

```
// main.tsx — la app entera usa el sistema del DS
import { DsProvider } from '@coppel/dsdd/componentes'

export function Providers({ children }) {
  return <DsProvider>{children}</DsProvider>
}
```

#### Básico

```
import { DsSwitch } from '@coppel/dsdd/componentes'
import { useState } from 'react'

const [checked, setChecked] = useState(false)

<DsSwitch label="Notificaciones" checked={checked} onCheckedChange={setChecked} data-testid="settings-notifications" />
```

#### Tamaños

```
<DsSwitch size="sm" label="Pequeño" />
<DsSwitch size="md" label="Mediano" />
<DsSwitch size="lg" label="Grande" />
```

#### Con texto de ayuda

```
<DsSwitch label="Alertas de pedidos" helperText="Se envían por correo y por la app" />
```

#### Estados

```
<DsSwitch label="Activado" checked />
<DsSwitch label="Bloqueado" disabled />
<DsSwitch label="Oculto (SR-only)" labelHidden />
```

## Traducción a Figma

Component set `Switch`.

Sus propiedades salen del contrato con las reglas de `scripts/dsdd-figma-spec-componente.mjs` (`reglasFigma`): las variantes primero, en el orden de `VARIANTES` de `dsdd-figma-orden-propiedades.js`, y después lo demás, en el orden de la anatomía; un interruptor va justo encima de lo que enseña.

| **Propiedad** | **Tipo** | **Valores** | **Sale de** |
|---|---|---|---|
| `size` | variante | `sm` · `md` · `lg` | `config.size` |
| `checked` | variante | `false` · `true` | `bindings.checked` |
| `state` | variante | los estados de la plataforma | interactions |
| `showLabel` | booleano | invertido | `config.labelHidden` |
| `label` | texto | — | `data.label` |
| `showHelperText` | booleano | — | `data.helperText`: enseña `helper-text` |
| `helperText` | texto | — | `data.helperText` |

**Sin propiedad propia en Figma:**

- `state.disabled`: es el valor `disabled` de la variante `state`

**No se deduce del contrato** (lo dice el máster):

- `state.disabled`: algunos másters lo llevan además como variante propia `disabled`, para combinarlo con la selección

Si el máster se aparta de estas reglas, la diferencia se declara en el `informe-figma.md` del componente: manda el máster, y esta tabla no se corrige a mano.

Rellenos, trazos, radios, rellenos interiores y textos se enlazan a las variables de la colección `Componentes`, grupo `switch`: 61 variables, una por token de «Tokens autorizados». Nunca a un semántico ni a un valor suelto.

## Pruebas

Sin pruebas todavía: llegan con el repositorio de la plataforma.

## Decisiones

- 14/11/2026 · Sale del Switch de producción de Web («Switch» v1.0.0, 12 variantes), Android e iOS («Switch», 4 variantes cada uno), que se toman como inventario de casos y no como referencia de calidad. Se pidió construir la mejor versión con los tokens actuales.
- 14/11/2026 · El carril apagado lleva contorno, `field.border.strong`, y el pulgar del mismo gris, como Material 3. En producción, el carril apagado era un relleno gris claro sin contorno que no se distinguía del fondo: 1,66:1 en Web (#C9C9C9 sobre blanco) y 1,35:1 en las apps (#DEDEDE sobre blanco), y el pulgar blanco sobre él daba 1,55:1 y 1,35:1. El 2,49:1 que declara la documentación de iOS es el pulgar deshabilitado (#8C8C8C sobre #DEDEDE), exento de contraste: el fallo que se corrige es el del interruptor habilitado.
- 14/11/2026 · El carril activado usa `border.selected` y su rampa (`border.states.hover` y `border.states.active`), como el Checkbox, y no la rampa de `action.primary.bg` que nombraba el plan de la familia: en Coppel Dark, esa rampa se queda en 2,82, 1,94 y 1,31:1 sobre `surface.raised`, y el pulgar `icon.inverse` sobre ella en 3,46, 2,37 y 1,61:1. El pulgar activado es `icon.inverse`: blanco en Light y azul marino en Dark.
- 14/11/2026 · Sin estado de error ni `validation`. Spectrum, Material, Compose, SwiftUI y React Aria no tienen error en el interruptor: surte efecto al momento y no hay un valor equivocado. Si el cambio falla, quien lo usa lo devuelve a su posición y la pantalla lo explica. Lo que hay que marcar para seguir es un checkbox. Tampoco hay estado de éxito, como en toda la familia.
- 14/11/2026 · Sin `readOnly`, `indeterminate` ni carga. Un ajuste que la persona no puede cambiar es `disabled`, con el porqué en la pantalla.
- 14/11/2026 · La etiqueta va al principio de la fila y el interruptor al final, en las tres plataformas, como en los ajustes de iOS y de Material. Web la tenía a la derecha del interruptor (la demo de producción); Spectrum y Chakra también, pero un ajuste se lee por su nombre y el lector de pantalla anuncia primero la etiqueta. PENDIENTE de revisar con Diseño.
- 14/11/2026 · Gana `data.helperText`, como en el Checkbox: un ajuste suele necesitar una línea que diga qué cambia. Producción no lo tenía.
- 14/11/2026 · Sin la etiqueta visible, `data.label` sigue siendo obligatoria y `config.labelHidden` la oculta, como en el Checkbox. Producción la apagaba con «Label»; la documentación de las apps la llama `contentDescription` y la marca como configurable.
- 14/11/2026 · Tamaños `sm`, `md` y `lg`, con medidas de la escala `spacing.*` y el pulgar igual al alto del carril menos dos veces `switch.thumb-inset`. `lg` es el de las apps y se acerca al de Material 3 y al de iOS. Las medidas de Web (26, 34 y 50 px de ancho) no están en la escala. El contrato quita la duplicidad de producción, donde Web repetía `isChecked` e `isDisabled` como booleano y como variante.
- 14/11/2026 · El pulgar mide lo mismo apagado y activado, y no lleva icono: la posición y el paso de contorno a relleno ya dicen el estado sin depender del color.
- 14/11/2026 · Sin halo detrás del pulgar: el cambio de color del contorno, del pulgar y del relleno se ve en los dos temas, y el halo del Checkbox casi no se ve en Coppel Dark.
- 14/11/2026 · El texto de la documentación de Android que hablaba de «Text Fields», de «Checkbox», de ribbons y de rango de precios es de otras plantillas y no se migra.
- 14/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. PENDIENTE de revisar con Diseño y con el equipo de desarrollo.
- 15/12/2026 · **Es de marca en las dos apps, no el interruptor del sistema** (CDS-T76), como todo componente desde el 29/11/2026: al sistema solo va lo que pinta el sistema operativo.
- 16/12/2026 · **Apagado y pulsado, el contorno y el pulgar en `border.selected`** (CDS-T76). Desde el 15/12/2026, el cursor usa el gris de más contraste, el mismo que el pulsado, y los dos estados se veían igual: el Switch no lleva halo. Ahora el azul frente al gris del cursor da 1,94:1 en Coppel Light y 1,90:1 en Coppel Dark, y anuncia lo que va a pasar, como en el Checkbox, el Radio y el Tag. Contrato 0.2.3.

## Preguntas abiertas

- ¿Hay ajustes de Coppel que, por su efecto (un cargo, un consentimiento legal, dejar de recibir avisos de seguridad), deban pedir confirmación antes de cambiar, en lugar de surtir efecto al momento?

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Switch v1.0.0 de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 12/12/2026 | Beta | El componente React del paquete, `DsSwitch` de `@coppel/dsdd/componentes` (CDS-T116 F5): receta dsddSwitch, `role="switch"` en el input, thumb con animación y `prefers-reduced-motion`, `accessibility.hint` como pista oculta, `labelHidden` SR-only solo en el slot `label`, y el «por confirmar» de `data.helperText` → `aria-describedby` resuelto |
| 0.3.1 | 15/12/2026 | Beta | La etiqueta, a la altura del carril (`switch.size.<tamaño>.content-offset`), y la fila `sm`, con el alto mínimo del área (CDS-T76) |

## Contrato completo · JSON

Contenido íntegro de `componentes/switch/switch.contrato.json`, con SHA-1 `a41889e205904cf4ec110cf382cb2f6e6e340afb`.

```json
{
  "$schema": "../../schemas/contrato.schema.json",
  "schemaVersion": "1.0.0",
  "id": "switch",
  "name": "Switch",
  "version": "0.2.3",
  "category": "inputs",
  "description": "Activa o desactiva un ajuste que surte efecto al momento, con su etiqueta y su texto de ayuda.",
  "owner": "Equipo DSDD",
  "platforms": {
    "web": "beta",
    "android": "beta",
    "ios": "beta"
  },
  "anatomy": [
    {
      "name": "container",
      "kind": "container",
      "required": true,
      "interactive": true,
      "description": "La fila entera: etiqueta, texto de ayuda e interruptor. Se pulsa en cualquier punto, no solo en el carril."
    },
    {
      "name": "label",
      "kind": "text",
      "required": true,
      "description": "El nombre del ajuste, al principio de la fila. Con config.labelHidden no se ve, pero sigue siendo el nombre accesible."
    },
    {
      "name": "track",
      "kind": "control",
      "required": true,
      "description": "La píldora al final de la fila. Apagado, con contorno; encendido, rellena. Cambia con bindings.checked y state.disabled."
    },
    {
      "name": "thumb",
      "kind": "indicator",
      "required": true,
      "description": "El círculo dentro del carril: a la izquierda, apagado; a la derecha, encendido. Lo dibuja el componente: no es un icono de la librería."
    },
    {
      "name": "helper-text",
      "kind": "text",
      "presentWhen": "data.helperText",
      "description": "Texto de apoyo debajo de la etiqueta, alineado con ella: qué hace el ajuste."
    }
  ],
  "componentId": {
    "required": true,
    "description": "Identificador de la instancia para los tests (por ejemplo, settings-notifications)."
  },
  "data": [
    {
      "name": "label",
      "type": "string",
      "required": true,
      "part": "label",
      "description": "El nombre del ajuste, sin punto final y sin decir si está activado («Notificaciones»): el estado lo dice el interruptor."
    },
    {
      "name": "helperText",
      "type": "string",
      "part": "helper-text",
      "description": "Texto de ayuda: qué cambia al activar el ajuste."
    }
  ],
  "bindings": [
    {
      "name": "checked",
      "type": "boolean",
      "default": false,
      "changeEvent": "onCheckedChange",
      "part": "track",
      "description": "Si el ajuste está activado. La persona lo cambia al pulsar la fila: se emite onCheckedChange con el valor nuevo, quien usa el componente lo guarda y el ajuste surte efecto en ese momento."
    }
  ],
  "config": [
    {
      "name": "size",
      "type": "enum",
      "values": [
        "sm",
        "md",
        "lg"
      ],
      "default": "md",
      "part": "track",
      "tokens": [
        "switch.size.*"
      ],
      "description": "Tamaño del carril, del pulgar y de la etiqueta. Las apps usan lg. Las medidas salen de los tokens switch.size.*."
    },
    {
      "name": "labelHidden",
      "type": "boolean",
      "default": false,
      "part": "label",
      "description": "Oculta la etiqueta cuando el contexto ya la dice, como una fila de una lista. data.label sigue siendo obligatoria y pasa a ser solo el nombre accesible."
    }
  ],
  "state": [
    {
      "name": "disabled",
      "type": "boolean",
      "default": false,
      "description": "No se puede cambiar. Debe explicarse por qué en la pantalla.",
      "overrides": [
        "interactions",
        "events.onCheckedChange"
      ]
    }
  ],
  "interactions": {
    "container": [
      "hover",
      "press",
      "keyboard-focus"
    ]
  },
  "accessibility": {
    "role": "switch",
    "keyboard": [
      "toggle"
    ],
    "properties": [
      {
        "name": "label",
        "type": "string",
        "description": "Nombre accesible cuando tiene que ser distinto de data.label."
      },
      {
        "name": "hint",
        "type": "string",
        "description": "Pista adicional que no está en la pantalla. Si hay helperText, ya se anuncia."
      }
    ]
  },
  "events": [
    {
      "name": "onCheckedChange",
      "type": "event",
      "payload": "boolean",
      "description": "Se emite al pulsar la fila, con el valor nuevo de checked. Es el aviso de cambio de bindings.checked. No se emite con disabled."
    }
  ],
  "constraints": [],
  "content": {
    "guideline": "contenido/escritura"
  },
  "rules": {
    "always": [
      "Un interruptor por ajuste que surte efecto al momento, sin botón de guardar.",
      "La etiqueta nombra el ajuste, sin punto final y sin decir si está activado.",
      "Toda la fila se pulsa, no solo el carril.",
      "Si el cambio falla, el interruptor vuelve a su posición y la pantalla dice por qué."
    ],
    "never": [
      "Dentro de un formulario que se envía: eso es un checkbox.",
      "Para aceptar unos términos o algo obligatorio: eso es un checkbox.",
      "Para elegir una opción entre varias: eso es un radio.",
      "Una etiqueta que cambia con el estado («Activado» o «Desactivado»).",
      "disabled sin explicar en la pantalla por qué."
    ]
  },
  "openQuestions": [
    "¿Hay ajustes de Coppel que, por su efecto (un cargo, un consentimiento legal, dejar de recibir avisos de seguridad), deban pedir confirmación antes de cambiar, en lugar de surtir efecto al momento?"
  ]
}
```

## Fuentes y trazabilidad

| **Fichero** | **SHA-1** |
|---|---|
| `componentes/switch/switch.contrato.json` | `a41889e205904cf4ec110cf382cb2f6e6e340afb` |
| `componentes/switch/switch.guia.md` | `969e5d5434f0a90f45fa488544c4a6caa3a9d76a` |
| `componentes/switch/switch.web.md` | `26cc909af3b0cc9c7c4103f21a8483803ffa0067` |
| `tokens/componentes/switch.tokens.json` | `571c6636e281db8faa36e431b7ec890ff4a99ebc` |
