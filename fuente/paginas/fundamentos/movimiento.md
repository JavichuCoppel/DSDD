---
title: Movimiento
section: Fundamentos
grupo: Estilos
order: 9
description: "Duraciones, curvas de aceleración y transiciones compuestas que dan vida a la interfaz de forma coherente y funcional."
---

## Tokens de movimiento

Los tres niveles —primitivos, semánticos y de componente— se explican una sola vez en [Tokens · Qué son](#/fundamentos/tokens/que-son). En movimiento, los primitivos son duraciones y curvas; los semánticos, la duración y la curva por intención: `motion.duration.fast` para las microinteracciones, `motion.easing.enter` para lo que aparece, y `motion.duration.loop` con `motion.easing.loop` para lo que se repite mientras dura una espera, como el giro del Spinner. Los de un componente, como `button.transition-duration`, están en su ficha.

## Duraciones

Valores de tiempo que controlan la velocidad de las transiciones. Duraciones más cortas para micro-interacciones, más largas para transiciones de layout.

```tokens
vista: tabla
prefijo: [duration.]
```

## Curvas de aceleración (easing)

Funciones de timing que definen como progresa una animación: las curvas de CSS, con su definición exacta.

```tokens
vista: tabla
prefijo: [easing.]
```

## Transiciones semánticas

Duración y curva con nombre descriptivo: se eligen por lo que hace la animación, no por cuánto dura.

```tokens
vista: tabla
prefijo: [motion.]
```

## Principios de movimiento

### Funcional

Toda animación debe tener un propósito: guiar atención, dar feedback o comunicar relación espacial. Sin animaciones decorativas.

### Rápida

La mayoria de transiciones deben ser de 100-200ms. Solo usar duraciones mayores para cambios de layout grandes o transiciones entre páginas. Una animación que se repite, como el giro del Spinner, no es una transición: cada vuelta dura `motion.duration.loop`, a velocidad constante.

### Respetuosa

Respetar prefers-reduced-motion del sistema operativo. Reducir o eliminar animaciones para usuarios con sensibilidad al movimiento.

Una animación de espera que se repite, con «reducir movimiento», no se desplaza: o se queda quieta, o pulsa en su sitio hasta `opacity.loading`, y cada ida o vuelta dura `motion.duration.loop`.

## Cómo usar y exportar

Los nombres de variable salen de los tokens de esta página: copia y pega.

### Exportar como CSS

```tokens
vista: exportar
prefijo: [duration., easing., motion.]
```
