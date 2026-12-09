# Norma de los patterns

Un **pattern** es una solución que se repite en el producto, hecha con los componentes del DSDD. No es un componente: no tiene tokens ni
spec propios, y cada pieza se pinta con los tokens de su componente. En Figma vive en los archivos `[DSDD] Patterns Web`, `Android` e
`iOS`, construido solo con instancias.

Norma `1.2.0` (06/12/2026, CDS-T99). La `1.1.0` (29/11/2026, CDS-T67) admitió un pattern como pieza de otro, y la `1.0.0` (17/11/2026,
CDS-T29) solo admitía componentes y recursos. Un pattern de una norma anterior sigue valiendo, y es una composición.

## Tres tipos

Un pattern es de uno de tres tipos, en `kind`. Los niveles de atomic design (átomo, molécula, organismo, plantilla, página) no son tipos
del DSDD: su autor los presenta como un modelo mental, y ningún sistema de referencia organiza así sus archivos. Un componente del DSDD ya
puede componer otros, como el Modal con el Button. El análisis, con sus fuentes, está en `03 Definición del sistema de diseño/Componentes/_tipos-de-pattern/`.

| Tipo | `kind` | Qué es | Ejemplo | Referentes |
|---|---|---|---|---|
| Composición | `composition` | Un bloque fijo que se usa como instancia | ProductCard, OTP, Header | Compositions de Polaris, recipes de Brad Frost |
| Plantilla | `template` | Una pantalla entera, con su estructura, para empezar a diseñar desde ella | EmptyPage | Templates de Polaris, canonical layouts de Material |
| Guía | `guideline` | Cómo se resuelve una tarea que tiene varias soluciones válidas | Form (CDS-T62) | Patterns de GOV.UK, Carbon, Primer y Apple |

- **Composición y plantilla** llevan piezas (`parts`), con prototipo funcional en Figma (decisión del responsable del DSDD, 29/11/2026): las
  interacciones son las de sus piezas, y el pattern solo pone el dispositivo y el flow. Su máster se publica.
- **Una guía no tiene piezas fijas**: dice qué usa (`uses`) y su guía explica cómo se resuelve en la sección «Cómo se resuelve», en
  lugar de Anatomía. En Figma lleva marcos de ejemplo hechos con instancias, sin máster.
- **Solo una composición es pieza de otro pattern** (decisión del responsable del DSDD, 29/11/2026, con la norma `1.1.0`). La EmptyPage, una
  plantilla, enseña recomendados con el ProductCarousel, que es una composición.
- **Lo que solo usa un producto no es un pattern del DSDD.** Una composición de negocio (los seguros, un organismo de una sola
  pantalla) la mantiene el equipo de ese producto en su propia librería, que usa la del DSDD: son las recipes de Brad Frost.

## Ficheros

Cada pattern vive en `patterns/<id>/`, con dos ficheros:

- `<id>.pattern.json`: la composición. Cumple `schemas/pattern.schema.json`.
- `<id>.guia.md`: cómo se usa, con estas secciones y en este orden: Definición, Cuándo usarlo, Cuándo no usarlo, Anatomía, Accesibilidad
  y Decisiones. En una guía, «Cómo se resuelve» va en lugar de Anatomía.

## La composición

| Campo | Qué es |
|---|---|
| `id` | El de la carpeta, en kebab-case |
| `name` | El nombre, en inglés como el de los componentes: `ProductCard` |
| `version` | SemVer del pattern |
| `status` y `platforms` | Los estados de la norma del contrato. Una plataforma `not-applicable` lleva su motivo en `notApplicable` |
| `owner` | Quién responde del pattern |
| `kind` | El tipo: `composition`, `template` o `guideline`. Obligatorio desde la norma `1.2.0` |
| `parts` | Las piezas, en orden. En una composición y una plantilla |
| `uses` | Lo que usa una guía: cada entrada, un `component` o un `pattern` de la fuente, con su `description` |
| `rules` | `always` y `never`: lo que se cumple siempre y lo que no se hace nunca |

Cada pieza de `parts` lleva:

- `name`: su nombre dentro del pattern, en kebab-case y sin repetir.
- `component` (el `id` de un componente de la fuente), `asset` (un recurso de `[DSDD] Icons, Spots & Assets`, como el logotipo) o, desde la
  `1.1.0`, `pattern` (el `id` de otro pattern de la fuente). Solo uno de los tres.
- `config`: los valores de su `config`, de los que admite su contrato. Una pieza `pattern` no lleva: su composición ya fija la de sus piezas.
- `in`: si va dentro de otra pieza, `<pieza>.<slot>`, y ese slot existe en la anatomía de su componente. Una pieza `pattern` puede ir
  dentro de un slot, pero no tiene slots: nada va dentro de ella.
- `required`, `order` y `description`.

## Lo que comprueba el validador

| Código | Regla |
|---|---|
| `P-CAMPO` | Faltan campos, tienen otro tipo o el `schemaVersion` no es de la norma |
| `P-PIEZA` | Una pieza nombra un componente o un pattern que no existe, no nombra ninguno de los tres o nombra más de uno; un pattern que se contiene a sí mismo o forma un ciclo; una pieza `pattern` con la norma `1.0.0` |
| `P-CONFIG` | Un valor de `config` no existe en el contrato de su componente, o una pieza `pattern` lleva `config` |
| `P-SLOT` | `in` nombra una pieza que no existe, una que no es un componente (un recurso o un pattern) o un slot que su componente no tiene |
| `P-PLATAFORMA` | El pattern dice que está en una plataforma donde una pieza obligatoria (componente o pattern) no aplica, o falta el motivo de un `not-applicable` |
| `P-TIPO` | Falta el tipo en la norma `1.2.0`, o lleva tipo con una norma anterior; una guía con `parts` o sin `uses`; una composición o una plantilla con `uses`; una pieza que es una plantilla o una guía |
| `P-SECCION` | A la guía le falta una sección o están en otro orden |
