# SearchField

## Definición

> **Borrador.** Es una propuesta de /dsdd. No reproduce los buscadores de producción: es la mejor versión que se puede construir con los semánticos actuales. Los casos que tiene que cubrir salen de la página Search de Web y del `_SearchField` de la TopBar de Android e iOS. Los nombres nativos marcados «por confirmar» los cierra el equipo de desarrollo en el documento de cada plataforma.

El SearchField sirve para buscar en un catálogo o en una lista: la persona escribe lo que busca y pulsa Intro, la tecla Buscar del teclado o el botón de buscar. La lupa va al principio de la caja y el botón de borrar, al final, en cuanto hay texto.

```ejemplo
filled label submit: Buscar productos
```

Es de la familia de campos y comparte con el TextField la etiqueta, la caja y sus tokens `field.*`. Se separa de él porque cambia la API: otro rol (`searchbox`), otro evento (`onSubmit`) y una etiqueta que normalmente no se ve. Sus vecinos:

- Para escribir un dato de un formulario, el TextField.
- Para elegir entre opciones cerradas, el Select.
- Las sugerencias y los resultados no son parte del SearchField: van en una lista aparte, debajo del campo.

## Casos de uso

- El buscador de la tienda, en la cabecera de Web y en la barra superior de las apps («Busca tus productos»), con la etiqueta oculta.
- Filtrar una tabla o una lista larga en web, con `config.size` `sm`.
- Buscar dentro de una pantalla, como una sucursal o un artículo de ayuda, con la etiqueta visible (`config.labelHidden` `false`) si la pantalla tiene más campos.
- El botón de buscar (`config.showSubmitButton`), donde buscar es la acción principal de la pantalla: la cabecera de la tienda en web. En las apps no hace falta, porque la tecla Buscar del teclado envía.

Un buscador por pantalla, y arriba: es el primer sitio donde se mira. Si hay sugerencias, la lista aparece debajo del campo, con su propio componente.

## Cuándo usarlo

```ejemplo
empty: Buscar productos
```

- La lupa al principio de la caja, en todos los buscadores, para que se reconozcan.
- `data.label` en todos, aunque no se vea: es el nombre que anuncia el lector de pantalla.
- Un placeholder que diga qué se busca («Busca tus productos») cuando la etiqueta está oculta.
- Intro busca; en las apps, la tecla Buscar del teclado. El botón de buscar, solo donde la búsqueda es la acción principal de la pantalla.
- Las sugerencias y los resultados, en una lista aparte, debajo del campo.
- En las apps, `config.size` `lg`.

## Cuándo no usarlo

```ejemplo
empty label: Correo electrónico
```

- Un dato de un formulario, como un correo o un nombre: eso es un TextField.
- Elegir entre opciones cerradas: eso es un Select.
- Una segunda lupa en el botón de buscar: el botón lleva texto.
- El placeholder como único nombre del campo: desaparece al escribir.
- Buscar con el texto vacío: Intro no hace nada hasta que hay texto.
- Un mensaje de error en el campo: si no hay resultados, lo dice la lista o la página de resultados.

## Variantes y jerarquías

```ejemplo
filled sm: Filtrar pedidos
filled md: Buscar productos
filled lg: Buscar productos
filled submit: Buscar productos
```

El SearchField no tiene variantes de jerarquía. Cambian el tamaño (`config.size`), si se ve la etiqueta (`config.labelHidden`) y si lleva el botón de buscar (`config.showSubmitButton`).

| Tamaño | Alto | Texto escrito | Cuándo |
|---|---|---|---|
| `sm` | `search-field.size.sm.height` | `font-size.body.md` | Filtrar tablas y listas densas en web |
| `md` | `search-field.size.md.height` | `font-size.body.lg` | Por defecto en web |
| `lg` | `search-field.size.lg.height` | `font-size.body.lg` | Apps, y la cabecera de la tienda en web |

## Anatomía

```ejemplo
filled label submit: Buscar productos
```

1. **Etiqueta** (`label`): `data.label`, encima de la caja, en `search-field.label.text` y en seminegrita. Con `config.labelHidden`, el valor por defecto, no se ve, pero es el nombre accesible.
2. **Caja** (`box`): el rectángulo con `search-field.box.bg`, `search-field.box.border`, `search-field.box.border-width` y `search-field.radius`, los mismos que los del TextField. Al pulsar en cualquier punto, el foco pasa al texto.
3. **Lupa** (`leading-icon`): al principio de la caja, en `search-field.icon`. Es decorativa y siempre se ve.
4. **Valor** (`value`): `bindings.value`, o `data.placeholder` cuando está vacío.
5. **Botón de borrar** (`clear-button`): el icono de cerrar. Aparece en cuanto hay texto; vacía la búsqueda y deja el foco en el campo.
6. **Botón de buscar** (`submit-button`): `data.submitText` («Buscar»), con `config.showSubmitButton`, Es un Button primary de la talla de la caja, encajado al final: tapa el borde de la caja en su tramo (con los tokens del Button, `button.primary.*` y `button.size.*.padding-horizontal`).

**Otros tokens del componente.** Tipografía: `search-field.label-font-size`, `search-field.font-family`, `search-field.label-font-weight`, `search-field.font-weight`, `search-field.line-height`. Movimiento: `search-field.transition-duration`, `search-field.transition-easing`. Medidas: `search-field.label-gap`, `search-field.focus-ring.width`, `search-field.focus-ring.offset`. Qué pinta cada uno lo dice su descripción en `search-field.tokens.json`.

## Estados

```ejemplo
empty: Vacío
filled: Con texto
empty hover: Con el cursor
filled focus: Con foco
filled disabled: Deshabilitado
```

| Estado | Qué pasa |
|---|---|
| Reposo | Borde de 1 px en `search-field.box.border.default`, con al menos 3:1 sobre la superficie. Si está vacío, se ve el placeholder en `search-field.value.text.placeholder`. |
| Hover | El borde oscurece a `search-field.box.border.hover`. Solo con cursor. |
| Foco | El borde pasa a 2 px y a `search-field.box.border.focus`. Cambian a la vez el grosor y el color, así que no depende solo del color. Llega por cualquier medio (`focus`), también al tocarlo. |
| Con texto | El texto en `search-field.value.text.default` y el botón de borrar al final. Escape vacía el campo, igual que el botón. |
| Buscando | Intro, la tecla Buscar o el botón de buscar emiten `onSubmit` con el texto. Con el texto vacío no se emite. |
| Deshabilitado | `state.disabled`: gris, sin interacciones, sin `onValueChange` ni `onSubmit`, y sin botón de borrar. |
| Botones | El de borrar tiene hover y pulsado (`search-field.action.halo.*` e icono `search-field.action.icon.*`); el de buscar, los del Button primary (`button.primary.*`). Los dos llevan el anillo de foco de teclado. |

## Accesibilidad

- El rol es `searchbox`: el lector de pantalla anuncia que el campo busca. El nombre accesible es `data.label`, también con la etiqueta oculta, y el placeholder no lo sustituye.
- `accessibility.hint` dice qué se puede buscar si el placeholder no lo dice, como pide la documentación de las apps.
- Intro (`activate`) busca y Escape (`dismiss`) vacía el campo. Los dos botones están dentro de la caja, llevan nombre propio (`accessibility.clearLabel` y el texto «Buscar») y su área es la mínima de cada plataforma, con el valor en cada documento de plataforma.
- La lupa es decorativa y no se anuncia.
- El borde de reposo y el de foco dan al menos 3:1 sobre las tres superficies en Coppel Light y Coppel Dark (WCAG 1.4.11), como los del TextField. El texto y el placeholder dan 4,5:1, y el texto del botón de buscar, 4,5:1 sobre su fondo en reposo, con el cursor y pulsado.
- Si hay una lista de sugerencias, el campo y la lista se anuncian juntos como un combobox. Eso lo resuelve la lista, no este componente.
- Lo comprobado: el contraste de los textos, los iconos y los anillos, con `validar.mjs`. No se ha probado con lector de pantalla ni en un dispositivo, así que esta guía no lo certifica.

## Decisiones

- 15/11/2026 · **El fondo de «Buscar» frente a la caja da 2,82:1 en Coppel Dark, y se acepta.** WCAG 1.4.11 pide 3:1 a lo que hace falta para identificar un control; aquí lo identifica su texto, «Buscar», que cumple 4,5:1 en los dos temas. Es la misma pareja que la del Button primario sobre `surface.raised`. Medido en Figma el 15/11/2026.
- 15/11/2026 · **El icono de un botón pulsado, en `icon.default`** (fuente `v2.20.3`). Con `icon.states.active` sobre el sombreado pulsado (`surface.states.active-subtle`) daba 2,27:1 en Coppel Light, por debajo del 3:1 de WCAG 1.4.11; con `icon.default` da 7,85:1 en Light y 10,77:1 en Dark. El pulsado se sigue distinguiendo del cursor: el icono pasa de `icon.states.hover` a `icon.default` y el sombreado, de `hover-subtle` a `active-subtle`.
- 15/11/2026 · **«Cancelar» de iOS con tokens propios** (`search-field.cancel.text.*`, fuente `v2.14.1`). Sin ellos, su texto no tenía a qué variable enlazarse en Figma. Va con los colores del enlace (`text.link.default` y `text.link.hover`), y el pulsado es `action.tertiary.text.active`, como en el Link, porque `text.link.active` no llega a 4,5:1 en Coppel Light. Aprobado por el responsable del sistema de diseño.
- 15/11/2026 · **La mejor versión, no la de hoy.** El responsable del sistema de diseño pidió construir la mejor versión con los tokens actuales. El buscador de Web (página Search, con `.InputSearch`, `.ListSearch`, `.ContentMenu`, `Search-v2` y los cuatro tipos de `.Search-v1`) y el `_SearchField` de la TopBar de Android e iOS sirven de inventario de casos, no de modelo. El inventario está en `03 …/Componentes/search-field/`.
- 15/11/2026 · **Componente aparte del TextField, con su anatomía.** Comparte la caja, el valor y los tokens `field.*`, pero cambia la API: rol `searchbox`, evento `onSubmit` y etiqueta oculta por defecto. Es el criterio de la familia (plan de campos de entrada, F6), y el que siguen Spectrum y React Aria, que tienen SearchField y TextField por separado. Cumple lo que dice la guía del TextField: un campo sin etiqueta visible es un SearchField.
- 15/11/2026 · **Etiqueta oculta por defecto, nunca ausente.** `data.label` es obligatoria y `config.labelHidden` vale `true`, como el buscador de GOV.UK y el `aria-label` de Spectrum: la lupa y el placeholder bastan a la vista, y el lector de pantalla necesita un nombre que no desaparezca al escribir. Es la misma propiedad que la del Checkbox y la del Switch.
- 15/11/2026 · **La lupa al principio, siempre, y el botón de borrar al final.** Así lo hacen Spectrum, Material y el `.searchable` de SwiftUI, y así lo tienen las apps. En Web, la lupa del principio era opcional y estaba apagada por defecto (`ShowIconInput`); se deja fija para que el buscador se reconozca igual en las tres plataformas.
- 15/11/2026 · **El botón de buscar lleva texto, «Buscar», y es opcional.** Web lo pinta con texto o con lupa (`.Search-v1`, `Type`) y las apps no lo tienen. Con texto no hay dos lupas en la caja y el botón se entiende sin icono. Va dentro del borde de la caja, con los colores del Button primario (`action.primary.*`), porque buscar es la acción principal de esa pantalla. Se descarta el amarillo de marca de Web (`colors/brand`, #F0D224): con el icono y el texto blancos (`colors/text/invert`) da 1,51:1, medido sobre el `.InputSearch` md, y WCAG pide 3:1 al icono y 4,5:1 al texto.
- 15/11/2026 · **Intro busca y Escape borra.** `onSubmit` lleva el texto y no se emite con el texto vacío: una búsqueda vacía no tiene resultados que enseñar. En las apps, la tecla del teclado se llama Buscar. Borrar con el botón o con Escape emite `onValueChange` con «», como el botón de borrar del TextField, y no hay un evento propio de borrar.
- 15/11/2026 · **Las sugerencias son una lista aparte**, como dice el plan de la familia. Las secciones de `.ListSearch` de Web (Recomendaciones, Categoría, Marcas y Búsqueda avanzada) y sus filas (`.ContentMenu`, con la lupa y la flecha para completar el texto) pasan a ese componente, que no existe todavía. Con la lista enganchada, el conjunto se anuncia como combobox; la norma no tiene cómo componer dos contratos, y queda como decisión del equipo en el informe.
- 15/11/2026 · **Sin error, sin texto de ayuda y sin solo lectura.** Ningún buscador de producción los tiene, y Material, Spectrum y GOV.UK tampoco los usan en la búsqueda: si no hay resultados, lo dice la lista o la página de resultados. Si un caso los necesita, es un TextField.
- 15/11/2026 · **Los tamaños y el radio del TextField**, `sm`, `md` y `lg` con `size.control.*` y `rounded.sm`, para que un buscador junto a un formulario no cambie de forma. Se descarta la caja rellena de gris y sin borde de las apps: el borde es lo que da el 3:1 de WCAG 1.4.11.
- 15/11/2026 · **La búsqueda por voz queda fuera del contrato** hasta que se decida si se ofrece: la tienen Web e iOS, y Android la aplaza por una nota de producto. Está en `openQuestions`.
- 15/11/2026 · Todas estas decisiones son propuesta de /dsdd, a petición del responsable del sistema de diseño. Quedan PENDIENTES de revisar con Diseño y con el equipo de desarrollo.
- 16/11/2026 · **El botón de buscar compone el Button primary** (regla 31 de `/dsdd`, decisión del responsable del DSDD). Era una copia más baja que el Button, dentro del borde; el Button de cada talla mide lo que la caja y no cabe dentro, así que va **encajado al final, de la talla de la caja, tapando el borde en su tramo** (patrón de grupo de entrada). La caja no cambia de alto, y el relleno del botón pasa a ser el del Button de su talla.
- 17/11/2026 · **Sin tokens propios en el botón de buscar** (fuente v6.0.0, CDS-T41). Se pintan con los del componente que componen (regla 31): ningún archivo de Figma enlazaba los suyos, que repetían los mismos semánticos. Se borraron `search-field.submit.*`, `search-field.submit-font-weight` y `search-field.size.*.submit-padding-horizontal`.
- 18/11/2026 · **Lo que enseña la lista de sugerencias, a `openQuestions`**: si con el campo vacío y con foco enseña búsquedas recientes y populares, y si admite filas de producto con precio o valoración. Las dos son de esa lista, que todavía no existe, y no del SearchField (CDS-T46; contrastado con Spectrum, Material 3 y WAI-ARIA APG).
- 15/12/2026 · **El ancho lo da el contenedor, y no baja del que deja leer entero el placeholder** (CDS-T76). Si no cabe, primero se quita el botón de buscar (`config.showSubmitButton`), porque la lupa y la tecla Buscar ya lo cubren; después se acorta el placeholder. El botón de borrar y el de buscar sí conviven: uno vacía y el otro busca.
- 15/12/2026 · **Deshabilitado, todo se apaga** (CDS-T76): el botón de buscar usa el estado deshabilitado del Button, y «Cancelar» de iOS, `search-field.cancel.text.disabled`. En Figma los dos seguían en su color de reposo.
