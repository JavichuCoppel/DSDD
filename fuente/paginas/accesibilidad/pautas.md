---
title: Pautas WCAG 2.2 AA
section: Accesibilidad
order: 1
description: El mínimo de accesibilidad del DSDD, cómo lo cumple cada componente y qué está comprobado y qué no.
---

El DSDD toma como mínimo las **Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2, nivel AA**. Están escritas para la web,
y en Android e iOS se aplican igual, con las medidas de cada plataforma. Accesible quiere decir que se puede usar con un lector de
pantalla, con el teclado, con poca visión, sin distinguir colores, con la letra más grande o con poca precisión al pulsar.

## Lo que pide cada componente

| Pauta | Criterio | Cómo lo cumple el DSDD |
| --- | --- | --- |
| Contraste del texto | 1.4.3 · 4,5:1 | Los textos usan tokens semánticos, y la fuente mide cada texto contra su fondo en Coppel Light y en Coppel Dark |
| Contraste de controles y gráficos | 1.4.11 · 3:1 | Lo mismo con los bordes, los iconos que informan y el anillo de foco |
| No depender solo del color | 1.4.1 | Un estado o un error se distingue también por la forma, un icono o un texto; un enlace va subrayado |
| Foco visible | 2.4.7 | Todo lo que se puede pulsar tiene su anillo de foco, con sus tokens: `focus.color.*`, `focus.width` y `focus.offset` |
| Área que se pulsa | 2.5.8 | Cada implementación declara el área de cada parte pulsable: 24 × 24 px en web, 48 × 48 dp en Android y 44 × 44 pt en iOS como mínimo |
| Teclado | 2.1.1 | El contrato dice qué se puede hacer con el teclado (`accessibility.keyboard`); qué tecla hace cada cosa lo dice cada plataforma |
| Nombre, rol y valor | 4.1.2 | El contrato declara el rol (`accessibility.role`) y las propiedades que leen las tecnologías de apoyo (`accessibility.properties`) |
| Errores de un campo | 3.3.1 · 3.3.3 | El error se dice en texto, va asociado a su campo, que queda marcado como no válido, y dice cómo corregirlo: [Mensajes de error](#/contenido/mensajes-de-error) |
| Etiquetas e instrucciones | 3.3.2 | Cada campo lleva su etiqueta visible, y el formato que no es obvio va de ejemplo en el texto de ayuda: [Guía de escritura](#/contenido/escritura) |
| Animación | 2.2.2 · 2.3.3 | Las duraciones y las curvas son tokens; con «reducir movimiento», el Spinner se queda quieto y enseña su etiqueta, y el Skeleton deja de latir |
| Tema | — | Los dos temas cumplen el contraste: el tema vive en los semánticos y el componente no cambia |

La accesibilidad de cada componente, con lo propio de cada plataforma, está en su ficha, en la pestaña Accesibilidad. Un resumen de
todos: [Por componente](#/accesibilidad/por-componente).

## Lo nuevo de WCAG 2.2

WCAG 2.2 añade seis criterios de nivel A y AA a la versión 2.1, y retira 4.1.1 (análisis sintáctico).

| Criterio | Qué pide | Dónde afecta |
| --- | --- | --- |
| 2.4.11 Foco no tapado | Lo que tiene el foco no queda escondido bajo una cabecera o un pie fijos | Pantallas con barras fijas, Modal, Toast |
| 2.5.7 Arrastrar | Lo que se hace arrastrando también se puede hacer con un solo toque o clic | Listas que se reordenan, deslizadores |
| 2.5.8 Tamaño del objetivo | Lo que se pulsa mide al menos 24 × 24 px, o tiene ese espacio libre alrededor | Todo componente que se pulsa |
| 3.2.6 Ayuda en el mismo sitio | Los medios de ayuda están en el mismo lugar en todas las pantallas | Pantallas y flujos |
| 3.3.7 No pedir dos veces | Lo que ya se dio en el mismo proceso no se vuelve a pedir | Formularios y flujos de varios pasos |
| 3.3.8 Autenticación accesible | Entrar no exige recordar ni resolver nada: se puede pegar la contraseña y usar un gestor | Inicio de sesión, PinField |

## Qué está comprobado y qué no

**Lo comprueba la fuente en cada cambio**, y un fallo no deja darlo por bueno:

- El contraste de cada texto, icono y anillo de foco de cada componente sobre sus fondos, en los dos temas.
- Que Coppel Dark da valor a todos los semánticos de color y de sombra.
- Que cada componente que se pulsa declara su área en cada plataforma.

**Todavía no se comprueba**: el uso con lector de pantalla y con teclado en cada plataforma, que llega con las pruebas de cada
repositorio. Cómo se prueba a mano mientras tanto: [Cómo se prueba](#/accesibilidad/como-se-prueba).
