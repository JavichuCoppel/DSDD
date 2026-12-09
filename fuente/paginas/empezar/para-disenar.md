---
title: Para diseñar
section: Empezar
order: 3
description: Las librerías de Figma del DSDD y cómo se trabaja con ellas.
---

## Las librerías de Figma

| Archivo | Qué tiene |
| --- | --- |
| `DSDD \| Foundations \| 2027` | Las variables primitivas y semánticas, los estilos de texto y el kit visual de cada fundamento. Se publica como librería |
| `DSDD \| Componentes Web ChakraUI \| 2027` | Los componentes de web, con sus variables de componente |
| `DSDD \| Componentes App Android \| 2027` | Los componentes de Android |
| `DSDD \| Componentes App iOS \| 2027` | Los componentes de iOS |
| `[DSDD] Patterns Web \| 2027` | Los patterns de web, hechos solo con instancias de los componentes y agrupados por tipo: composiciones, plantillas y guías |
| `[DSDD] Patterns Android \| 2027` | Los patterns de Android |
| `[DSDD] Patterns iOS \| 2027` | Los patterns de iOS |
| `[DSDD] Icons, Spots & Assets` | Iconos, spots, logotipos y recursos. Se publica como librería |

Cómo se organizan las variables y los temas: [Tokens en diseño](#/fundamentos/tokens/en-diseno).

## Cómo se trabaja

### 1. Activar las librerías

En el archivo de trabajo, desde el panel de recursos (Assets), se activan las librerías del DSDD.

### 2. Usar los componentes como instancia

Se cambian con sus propiedades, que se llaman como en el contrato. No se desacoplan: una instancia desacoplada deja de recibir los
cambios del sistema.

### 3. Pintar con variables

Para lo que no es un componente, las variables semánticas. Nunca un valor suelto.

### 4. Comprobar el tema

Coppel Dark es un modo de la colección de variables semánticas: se aplica al marco para ver el diseño en oscuro.

### 5. Iconos, spots y logotipos, de la librería

No se dibujan. Si falta uno, se pide al equipo del sistema.

### 6. Entregar a desarrollo

La ficha del componente en este site, y su spec junto al máster en Figma, dicen qué promete y cómo se llama cada parte en cada
plataforma.

Si hace falta un componente que no existe, se pide: [Contribuir](#/empezar/contribuir).

## Buenas prácticas

### DO

- Usar las instancias sin desacoplar
- Pintar con las variables del sistema
- Usar los estilos de texto de la librería
- Diseñar todos los estados: reposo, cursor encima, pulsado, foco y deshabilitado, y el de error si lo tiene
- Medir el contraste: 4,5:1 en texto y 3:1 en controles y gráficos

### DON'T

- Desacoplar una instancia para cambiarla
- Escribir un color hexadecimal en lugar de una variable
- Crear estilos de texto fuera de la escala
- Dibujar un icono o un spot que no está en la librería
- Usar el color como única señal
