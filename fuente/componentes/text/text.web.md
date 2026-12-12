---
component: text
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.0
    updated: 09/12/2026
    base: DsText de @coppel/dsdd/componentes, sobre Chakra UI v3
---

# Text · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsText` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` |
| `data.text` | `children` (texto plano o elementos `<a>` nativos para los enlaces) |
| `config.textStyle` | Prop `textStyle`: `lg` → `typography.body.lg`, `md` → `typography.body.md`, `sm` → `typography.body.sm` |
| `config.color` | Prop `color` con el token `text.*` correspondiente |
| `config.align` | Prop `align` (`start` / `center` / `end`) |
| `config.maxLines` | Prop `maxLines` (número); aplica CSS `-webkit-line-clamp`; el texto completo sigue en el DOM |
| `events.onLinkPress` | Prop `onLinkPress` (`(href: string) => void`): se llama al pulsar un `<a href>` hijo; intercepta el clic y evita la navegación nativa |

## Solo en esta plataforma

- Los enlaces del texto se marcan con `<a href="...">` como hijos nativos. La plataforma iOS/Android tiene otra convención; aquí es siempre HTML nativo.
- Los valores `h1`-`h4`, `lg` y `label` de la librería actual no son de Text: los titulares van en Heading o Display.
- **`textStyle`** es el nombre de la prop de estilo (no `variant` ni `size`), alineado con el naming de Chakra (punto «por confirmar» del contrato).
- **Marcado de enlaces**: `<a href>` nativo como hijo. El texto en sí no interpreta Markdown ni fragmentos estructurados (punto «por confirmar» del contrato).
- **Peso de énfasis**: no implementado. El contrato lo deja abierto; con los tokens actuales, el énfasis se expresa con un elemento aparte.

## Área táctil y texto

- Un enlace dentro de una frase sigue a su línea de texto: está exento del mínimo de los enlaces en línea (WCAG 2.5.8 §2).
- Un texto que es solo un enlace, fuera de una frase, tiene un área de pulsación de al menos 24 × 24 px.
- El texto escala con el tamaño de letra del sistema y crece hacia abajo.

## Reglas de la plataforma

- El estilo y el color salen de los tokens `typography.body.*` y `text.*`; nunca un tamaño ni un color sueltos.
- El texto es un elemento de bloque (`p`) por defecto.
- El tamaño de letra cambia con el ancho: por debajo del punto de quiebre `md` (`breakpoint.md`) se usa el tamaño en móvil del token (`mobileFontSize`), y a partir de `md`, el de escritorio. Lo hace el textStyle del tema de Chakra; el componente no añade nada. En los tres estilos de Text, hoy los dos tamaños coinciden.
- Los enlaces hijos reciben los tokens `text.link.*`, `link.underline.*` y `link.focus-ring*` para color, subrayado y anillo de foco.

## Accesibilidad

- **Nivel WCAG:** AA. **Rol:** párrafo (`p`), sin rol de titular.
- Cada enlace es un `<a href>`: Tab llega a él y Enter lo activa.
- `maxLines` recorta lo visible; el texto completo sigue en el DOM (accesible para lectores de pantalla).
- Los colores `secondary`, `inverse`, `disabled` y `states.*` pueden tener bajo contraste sobre fondo claro; el producto es responsable del fondo correcto.

## Código

### Uso

```tsx
import { DsText } from '@coppel/dsdd/componentes'

// Texto de cuerpo estándar
<DsText textStyle="md" data-testid="checkout-legal-note">
  Al continuar aceptas los términos.
</DsText>

// Con color semántico
<DsText textStyle="sm" color="secondary">Envío estimado: 3-5 días hábiles</DsText>

// Con enlace y handler de navegación
<DsText onLinkPress={(href) => navegarA(href)}>
  Consulta los <a href="/terminos">términos y condiciones</a>.
</DsText>

// Corte con puntos suspensivos
<DsText textStyle="md" maxLines={2}>{textoLargo}</DsText>
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 13/11/2026 | Beta | Primera versión, desde el contrato tipográfico |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.3.0 | 09/12/2026 | Beta | Componente React DsText: receta Chakra v3 con textStyles, maxLines, onLinkPress con delegación de clic |
