---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en switch.contrato.json y la guía en switch.guia.md.
component: switch
platform: android
technologies:
  jetpack-compose:
    name: Jetpack Compose
    status: beta
    version: 0.1.0
    updated: 14/11/2026
    base: Interruptor propio del DS (carril y pulgar dibujados con Box y animateDpAsState) dentro de una fila con Modifier.toggleable
---

# Switch · Android

## Cómo se llama cada parte del contrato

| Contrato | Jetpack Compose |
|---|---|
| `componentId` | `Modifier.testTag` en la fila |
| `data.label` | Parámetro `label` |
| `data.helperText` | Parámetro `helperText` |
| `bindings.checked` | Parámetro `checked` (state hoisting) |
| `config.size` | Parámetro `size`; las apps usan `lg` |
| `config.labelHidden` | Parámetro `labelHidden`: la etiqueta pasa a `Modifier.semantics { contentDescription = … }` |
| `state.disabled` | `enabled = false` (Compose lo invierte) |
| `accessibility.label` | `Modifier.semantics { contentDescription = … }` |
| `accessibility.hint` | `Modifier.semantics { onClick(label = …) }`, la acción que lee TalkBack (por confirmar) |
| `events.onCheckedChange` | Parámetro `onCheckedChange: (Boolean) -> Unit`, desde `Modifier.toggleable(role = Role.Switch)` |

## Área táctil y texto

- **Área táctil:** la fila entera, con 48 × 48 dp como mínimo (`minimumInteractiveComponentSize`). El carril no crece: crece la fila, que mide lo que su área, con la etiqueta y el carril centrados en ella. Así, varios interruptores apilados en una lista no pisan sus áreas.
- En una lista de ajustes, la fila ocupa el ancho de su contenedor: la etiqueta al principio y el carril al final.
- **Texto escalable:** en sp, respeta el tamaño de fuente del sistema. La fila crece hacia abajo.

## Reglas de la plataforma

- Los colores salen de los tokens `switch.*`: nunca un color suelto.
- No se usa el `Switch` de Material 3: sus medidas son fijas y su pulgar cambia de tamaño. El carril es un `Box` con el contorno `switch.border-width` y la forma `switch.radius`, y el pulgar se desplaza con `animateDpAsState`, con `switch.transition-duration`.
- `onCheckedChange` va en el `Modifier.toggleable` de la fila, para que haya un solo destino de toque.
- Con «Quitar animaciones» del sistema, el pulgar cambia de lado sin desplazarse.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** `Role.Switch`

**Interacción con teclado y TalkBack**

- Doble toque, o Espacio con teclado, para activar o desactivar.
- TalkBack lee la etiqueta (`contentDescription`, configurable), el rol («Interruptor»), el estado (`stateDescription`: «Activado» o «Desactivado», no configurable) y el texto de ayuda. Añade la pista del sistema, «Toca 2 veces para alternar».
- Al alternar, TalkBack anuncia el estado nuevo: «Activado» o «Desactivado».
- Con `state.disabled`, TalkBack lo anuncia como desactivado y no responde al doble toque.

**Semántica**

- `Modifier.toggleable(role = Role.Switch)` en la fila, para que se anuncie como un solo elemento.
- El interruptor no está dentro de una lista de opciones: no anuncia posición.

## Código

### Básico

```
var notifications by rememberSaveable { mutableStateOf(true) }

DsSwitch(
    checked = notifications,
    onCheckedChange = { notifications = it },
    label = "Notificaciones",
    helperText = "Avisos de tus pedidos y pagos",
    modifier = Modifier.testTag("settings-notifications"),
)
```

### Estados

```
DsSwitch(checked = false, onCheckedChange = { }, label = "Modo oscuro")
DsSwitch(checked = true, enabled = false, onCheckedChange = { }, label = "Inicio de sesión con huella")
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Beta | Propuesta desde el Switch de producción, con la API del contrato |
| 0.2.0 | 16/11/2026 | Beta | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
