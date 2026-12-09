---
# Esta plantilla se copia a componentes/<id>/<id>.<web|android|ios>.md y se rellena. El contrato común está en <id>.contrato.json y la guía, en <id>.guia.md.
# Aquí no se cambia el contrato: se dice cómo se cumple. Las medidas no se escriben: salen de los tokens. Los comentarios se borran.
component: nombre-del-componente    # el id del contrato
platform: web                       # web · android · ios, igual que el nombre del fichero
technologies:
  tecnologia:                       # chakra-ui · xml · jetpack-compose · uikit · swiftui
    name: Nombre de la tecnología
    status: planned                 # planned · beta · stable · deprecated
    version: 0.1.0
    updated: DD/MM/AAAA
    base: Componente nativo sobre el que se construye
---

# NombreDelComponente · Plataforma

## Cómo se llama cada parte del contrato

<!-- Una fila por cada propiedad del contrato (data, bindings, config, state, accessibility y events), y una columna por tecnología.
Un nombre nativo que no se ha comprobado se escribe «por confirmar». Lo comprueba herramientas/cobertura-contrato.mjs. -->

| Contrato | Tecnología |
|---|---|
| `componentId` | |

## Solo en esta plataforma

<!-- Opcional. Lo que no tiene sentido en las demás: no va en el contrato. -->

## Convenciones de navegación

<!-- Solo en una barra de navegación de las apps (norma 1.3.0): una línea por convención, aunque sea para decir que no la tiene.
- **Alineación del título:** 
- **Volver:** 
- **Título grande:** 
- **Menú de acciones:** 
-->

## Variantes

<!-- Opcional. Cómo se construye cada variante en esta plataforma. -->

## Estados

<!-- Opcional. Cómo se ve cada estado, si cambia por la plataforma. -->

## Área táctil y texto

<!-- Si el componente tiene algo que se pulsa, el área de cada parte, con su valor y sin bajar del mínimo de la plataforma: 24 × 24 px en web, 48 × 48 dp en Android, 44 × 44 pt en iOS. Y cómo escala el texto. -->

## Temas

<!-- Opcional. Solo la excepción de este componente: cómo se aplica un tema está en Fundamentos › Temas. -->

## Reglas de la plataforma

## Accesibilidad

## Código

<!-- Un ### por ejemplo. Con varias tecnologías, «### Tecnología · tema»: cada ficha enseña solo los suyos. -->

## Ciclo de vida

| Versión | Fecha | Estado | Cambios |
|---|---|---|---|
| 0.1.0 | DD/MM/AAAA | Planificado | Primera versión |
