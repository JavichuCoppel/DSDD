---
# BORRADOR (14/11/2026). Lo propio de web; el contrato común está en spinner.contrato.json y la guía en spinner.guia.md.
component: spinner
platform: web
technologies:
  chakra-ui:
    name: Chakra UI
    status: beta
    version: 0.3.1
    updated: 15/12/2026
    base: DsSpinner de @coppel/dsdd/componentes, un chakra.div con rol status y una slotRecipe propia del DS
---

# Spinner · Web

## Cómo se llama cada parte del contrato

| Contrato | `DsSpinner` (`@coppel/dsdd/componentes`) |
|---|---|
| `componentId` | `data-testid` en el elemento raíz |
| `data.label` | Prop `label`: el texto debajo del icono (o del bloque de puntos); sirve también de `aria-label` del `role="status"` |
| `config.size` | Prop `size` (`sm` / `md` / `lg`): controla el tamaño del icono con `spinner.size.<tamaño>.box` y la tipografía de la etiqueta con `spinner.size.<tamaño>.font-size` |
| `config.appearance` | Prop `appearance` (`default` / `brand` / `brand-navy`): `brand` y `brand-navy` sustituyen el icono SVG por cuatro puntos animados en ola |
| `config.labelHidden` | Prop `labelHidden` (boolean): cuando es `true`, aplica CSS de visually-hidden a la etiqueta; con `prefers-reduced-motion` el CSS se revierte para hacer visible la etiqueta |

## Solo en esta plataforma

- El Spinner de Chakra no se usa: dibuja un borde que gira, y el DS usa el icono `loader` de la librería (el mismo que el estado de carga del Button).
- `appearance="brand"` fuerza `labelHidden=false` porque el contraste de los puntos amarillos es 1,51:1 (inferior a 3:1); la etiqueta visible es el único nombre accesible en ese modo.

## Reglas de la plataforma

- Colores, medidas y animación salen de tokens `spinner.*`; nunca valores sueltos en el componente.
- El giro del icono usa la animación global `dsddGiro` (`1turn` en `spinner.rotation-duration`, `spinner.rotation-easing`).
- La ola de los puntos usa la animación global `dsddOla`: cada punto interpola entre dos posiciones y dos tamaños (`--x1`, `--d1` → `--x2`, `--d2`) calculados como fracción de `--ds-spin-box`.
- Con `@media (prefers-reduced-motion: reduce)`, ambas animaciones se anulan (`animationName: 'none'`).
- El elemento raíz tiene `role="status"` (`aria-live="polite"` implícito): al aparecer el lector anuncia `data.label` sin interrumpir.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `status`.

**Lector de pantalla**

- Al insertarse en el DOM, `role="status"` anuncia la etiqueta de forma no intrusiva.
- El icono SVG lleva `aria-hidden="true"`; los puntos de `brand` y `brand-navy` también.
- El Spinner no recibe el foco.
- `labelHidden=true` oculta la etiqueta visualmente con CSS visually-hidden, pero la mantiene accesible. Con `prefers-reduced-motion`, el CSS se revierte y la etiqueta pasa a ser visible.
- `appearance="brand"` siempre muestra la etiqueta visible porque los puntos amarillos no tienen contraste suficiente como único indicador.

**Atributos ARIA**

- `role="status"` · `aria-label` (con el texto de `data.label`).

## Código

### Uso básico

```jsx
import { DsSpinner } from '@coppel/dsdd/componentes'

{cargando && <DsSpinner label="Buscando resultados" />}
```

### Tamaños

```jsx
<DsSpinner label="Pequeño" size="sm" />
<DsSpinner label="Mediano" size="md" />
<DsSpinner label="Grande" size="lg" />
```

### Apariencias

```jsx
{/* Por defecto: icono SVG giratorio */}
<DsSpinner label="Cargando" appearance="default" />

{/* brand: cuatro puntos amarillos en ola; label siempre visible */}
<DsSpinner label="Cargando" appearance="brand" />

{/* brand-navy: cuatro puntos azules en ola */}
<DsSpinner label="Cargando" appearance="brand-navy" />
```

### Etiqueta oculta

```jsx
{/* Solo visible para lectores de pantalla; con prefers-reduced-motion la etiqueta se hace visible */}
<DsSpinner label="Actualizando el total" size="sm" labelHidden />
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Primera versión, desde el inventario de los Figma de producción |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.2.1 | 16/11/2026 | Beta | La talla `lg` en la escala de iconos: `size.icon.2xl` (48), en lugar de `size.control.lg` |
| 0.3.0 | 10/12/2026 | Beta | Componente implementado (`DsSpinner`): slot recipe `dsddSpinner`, animación `dsddOla` para puntos de brand/brand-navy, `labelHidden` vía CSS visually-hidden con reversión en `prefers-reduced-motion`, `brand` fuerza `labelHidden=false` |
| 0.3.1 | 15/12/2026 | Beta | Los ejemplos de «Código» son los del componente del paquete: ya no llevan el aviso de que eran solo de referencia |
