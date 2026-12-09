---
# BORRADOR (14/11/2026). Lo propio de Android; el contrato común está en breadcrumb.contrato.json y la guía en breadcrumb.guia.md.
# Planificado: en un teléfono la jerarquía se recorre con volver, en la barra superior. Esto dice cómo se construiría en una tableta.
component: breadcrumb
platform: android
technologies:
  xml:
    name: XML
    status: planned
    version: 0.1.0
    updated: 14/11/2026
    base: Un LinearLayout horizontal con un DsLinkView por nivel (por confirmar)
  jetpack-compose:
    name: Jetpack Compose
    status: planned
    version: 0.1.0
    updated: 14/11/2026
    base: DsBreadcrumb, una FlowRow con un DsLink por nivel (por confirmar)
---

# Breadcrumb · Android

## Cómo se llama cada parte del contrato

| Contrato | XML | Jetpack Compose |
|---|---|---|
| `componentId` | `android:tag` | `Modifier.testTag` |
| `data.currentLabel` | `TextView` final, sin `OnClickListener` | Último `Text` de `DsBreadcrumb`, sin `clickable` |
| `config.size` | Estilo `Widget.DS.Breadcrumb.Small`, `.Medium` o `.Large`, que aplica el mismo tamaño a cada `DsLinkView` | Parámetro `size` de `DsBreadcrumb`, que pasa a cada `DsLink` |
| `accessibility.label` | `android:contentDescription` del contenedor, con `accessibilityPaneTitle` (por confirmar) | `Modifier.semantics { contentDescription = … }` del contenedor |

## Área táctil y texto

- Cada nivel es un Link: su área táctil, 48 × 48 dp como mínimo, la de Material Design (ver el Link).
- Los niveles de una fila se separan con el separador y `breadcrumb.gap`, y crecen hasta su área sin pisarse; si no caben, pasan a la fila siguiente.
- El texto escala con el tamaño de letra del sistema, en sp.

## Reglas de la plataforma

- **Planificado.** En un teléfono no se usa: la pantalla madre se alcanza con volver, en la barra superior (TopBar), como piden Material Design y la navegación de Android. Se construiría solo para una app de tableta con varios niveles de catálogo.
- Los colores y las medidas salen de los tokens `breadcrumb.*` y `link.*`; nunca un color suelto.
- La página actual no es pulsable y los separadores no reciben el foco.

## Accesibilidad

- **Nivel WCAG:** AA · **Rol:** sin rol nativo de navegación; el contenedor lleva su nombre y cada nivel se anuncia como enlace.

**TalkBack**

- Recorre los niveles en orden y los anuncia como enlaces; la página actual, como texto, con el estado «actual» (`stateDescription`, por confirmar).
- Los separadores son decorativos: `importantForAccessibility="no"` o `contentDescription = null`.

## Código

> **Ejemplos de referencia, sin compilar.** Planificado: la API puede cambiar cuando se construya.

### Jetpack Compose · Uso

```kotlin
DsBreadcrumb(
    levels = listOf(DsBreadcrumbLevel("Inicio", "coppel://inicio"), DsBreadcrumbLevel("Hombres", "coppel://hombres")),
    currentLabel = "Tenis",
    modifier = Modifier.testTag("plp-breadcrumb"),
    onPress = { destino -> navController.navigate(destino) },
)
```

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | 14/11/2026 | Planificado | Cómo se construiría en una tableta; en un teléfono no se usa |
| 0.3.0 | 16/11/2026 | Planificado | Partes de la anatomía con nombre en inglés (fuente v3.0.0) |
| 0.4.0 | 08/12/2026 | Planificado | Sin icono de inicio, como el contrato (guía, decisión del 08/12/2026) |
