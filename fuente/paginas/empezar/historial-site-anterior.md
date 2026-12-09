---
title: Historial del site anterior
section: Empezar
order: 10
menu: false
description: Registro de cambios del site anterior, hasta la v1.43.2 (03/11/2026). Lo de después, en Novedades.
---

> **Historial del site anterior.** Estas son las versiones del site en Next.js, que se retiró el 03/11/2026 al pasar la
> documentación a la fuente de verdad. Desde entonces, cada componente lleva su ciclo de vida en su implementación de plataforma.

## v1.43.2

3 de noviembre de 2026

- **Cambio** · Get Started › Contribuir remite a los canales internos del equipo: se retira el enlace a un repositorio externo
- **Cambio** · Sin sitemap ni dominio de despliegue: la documentación es interna

## v1.43.1

24 de octubre de 2026

- **Corrección** · Foundations › Tipografía muestra los estilos Body.lg, Body.md y Body.sm, que la tabla dejaba fuera porque buscaba el nombre «Body» exacto. La descripción de los semánticos ya no nombra un estilo Caption que no existe

## v1.43.0

13 de octubre de 2026

- **Nuevo** · Seis colores semánticos por intención, para los tokens del botón que apuntaban directamente a un primitivo: surface.states.hover-subtle, surface.states.active-subtle, surface.states.error.hover, text.body.secondary, border.disabled y border.focus.error
- **Cambio** · Button los usa: button-secondary-hover-bg, -active-bg y -disabled-border, button-neutral-text y -disabled-border, button-danger-hover-bg y -focus-ring referencian ahora al semántico (componente → semántico → primitivo). El tema de Chakra UI declara esos semánticos y el botón los consume
- **Nuevo** · Primitivos tipográficos de interlineado (font.line-height.display, heading y body) y de espaciado de párrafo (font.paragraph-spacing.0, 14, 16 y 18). Cada estilo de texto los referencia
- **Corrección** · El interletrado de los estilos pasa a 0: sus valores 14/16/18 eran el espaciado de párrafo, guardado en Figma en la variable type/letter-spacing
- **Cambio** · Los tokens de componente salen de Foundations › Color y se documentan en la pestaña Uso de cada componente, con su exportación CSS

## v1.42.3

6 de octubre de 2026

- **Cambio** · Los teléfonos de App, con medidas reales: Samsung Galaxy S23 (360 × 780 dp) con Android puro —barra de estado, barra superior y navegación de Material 3, barra de gestos— e iPhone 17 (402 × 874 pt) con Dynamic Island, barra de navegación, barra de pestañas e indicador de inicio. Los dos a la misma escala, con el botón en su proporción real

## v1.42.2

6 de octubre de 2026

- **Cambio** · Las dos carpetas de la documentación llevan la versión en el nombre (documentación-DSDD-nextjs-v1.42.2 y documentación-DSDD-html-v1.42.2); las renombra versionar-carpetas.mjs

## v1.42.1

6 de octubre de 2026

- **Cambio** · La versión HTML lleva la versión en el nombre del fichero (documentación-DSDD-v1.42.1.html); al regenerar se retira la anterior

## v1.42.0

5 de octubre de 2026

- **Cambio** · Components se organiza en Web y App en lugar de Centrales: Button vive en los dos espacios
- **Nuevo** · Una URL por tecnología: Web › Chakra UI; App › Android (XML y Jetpack Compose) e iOS (UIKit y SwiftUI). La barra de tecnologías enlaza entre ellas
- **Nuevo** · Button en Chakra UI v3 con su receta generada de los tokens del sistema, props y ejemplos
- **Nuevo** · Button en App sin código: el botón dentro de una pantalla de móvil hecha en HTML, especificaciones de cada toolkit (medidas, área táctil, variantes, estados) y accesibilidad con TalkBack y VoiceOver
- **Corrección** · Retiradas de la ficha las tecnologías anteriores. /components/button redirige a la versión de Chakra UI, y las URL con mayúsculas se aceptan

## v1.41.0

1 de octubre de 2026

- **Cambio** · Foundations y Tokens se fusionan en una sola sección, Foundations: cada página reúne arquitectura, primitivos, semánticos, componente y «Cómo usar y exportar». Las URL /tokens/* redirigen a su página
- **Cambio** · «Layout» pasa a «Layout y breakpoints» y «Border radius» a «Bordes y radios»
- **Corrección** · Exportación CSS corregida: los nombres con punto (--surface.background.primary) no son variables válidas; ahora van en kebab-case. Los ejemplos de uso salen de tokens reales
- **Corrección** · Retirados todos los componentes salvo Button, y las secciones Patterns y Content

## v1.40.0

1 de octubre de 2026

- **Cambio** · El sitio adopta la identidad corporativa de Coppel, la misma que la versión HTML: cabecera azul marino con el logo, papel gris azulado, Poppins, sidebar y pie
- **Nuevo** · Cabecera, sidebar, migas y pie son componentes compartidos por las dos documentaciones, con una sola hoja de estilos (app/chasis.css)
- **Corrección** · Retirado el conmutador claro/oscuro: tema claro corporativo en las dos
- **Cambio** · Favicon cuadrado DS / DD, y al iniciar solo la primera sección del sidebar abierta

## v1.39.0

1 de octubre de 2026

- **Cambio** · Colores primitivos oficiales v2.4: 13 escalas con el paso 50 (antes 11 escalas del 100 al 900), extraídos del PDF oficial con nombre, hexadecimal y HSL
- **Nuevo** · Escalas nuevas: Navy y Crimson
- **Cambio** · Semánticos y de componente resuelven su valor desde el primitivo al que apuntan: siguen a la paleta nueva sin cambiar de mapeo
- **Cambio** · Button y la paleta del tema actualizados a los hexadecimales nuevos

## v1.38.0

1 de octubre de 2026

- **Nuevo** · Versión HTML de un solo archivo (documentación-DSDD-html/), generada desde estas mismas páginas con la identidad corporativa de Coppel
- **Cambio** · El sitio Next pasa a la carpeta documentación-DSDD-nextjs/
- **Corrección** · Retirados el login, el panel de administración (DS Manager) y las APIs de sesión
- **Cambio** · Móvil: el selector de tecnología, los filtros del catálogo, la escala de espaciado y los tamaños tipográficos ya caben a 390 px

## v1.37.0

3 de abril de 2026

- **Cambio** · Tokens regenerados desde Figma: data/figma/Primitives.json y Semantic.json sustituyen a los ficheros antiguos
- **Nuevo** · Exportación en texto para Figma: primitivos.txt, semanticos.txt y componentes.txt
- **Nuevo** · Tokens semánticos de ancho de borde (SEMANTIC_BORDER_WIDTH)
- **Corrección** · Tokens de motion vaciados: no existen en las variables de Figma

## v1.36.0

23 de marzo de 2026

- **Nuevo** · Componente Button con 5 variantes (Primary, Secondary, Secondary Neutral, Tertiary, Danger)
- **Nuevo** · 3 tamaños de botón (lg, md, sm) con border-radius full
- **Nuevo** · Props leftIcon y rightIcon con switches en el playground
- **Nuevo** · Dropdown de estado (Default, Hover, Press, Disabled, Focus) con forceState
- **Nuevo** · 23 tokens de componente para todas las variantes de botón
- **Cambio** · Accent color: dorado → blue-500 (#1C42E8) para coherencia con la marca
- **Corrección** · Contraste WCAG AA en light mode: text-muted #a3a3a3 → #6b6b6b (4.7:1)
- **Cambio** · Switch de controles centrado verticalmente
- **Cambio** · Tabla de props compacta con bordes gris claro

## v1.35.0

22 de marzo de 2026

- **Nuevo** · Tokens reales: 6 escalas primitivas (100-900), 43 semánticos, 10 componente
- **Nuevo** · PrimitiveColorScale: visualización compacta de degradado (strip horizontal)
- **Nuevo** · Copy-to-clipboard en todos los colores (primitivos, semánticos, componente)
- **Cambio** · Cards semánticas/componente rediseñadas como filas compactas
- **Nuevo** · Tipografía: Desktop/Mobile con Playfair Display + Poppins
- **Nuevo** · Stack tipográfico 3 niveles: Sharp Sans / Poppins / Arial (sans), Reckless Neue / Playfair / Times (display), Monosten / Courier Prime / Courier (mono)
- **Nuevo** · Fuentes locales: Sharp Sans Display No.2, Reckless Neue, Monosten
- **Cambio** · Border radius alineados con la marca (rounded-none/sm/md/full)
- **Nuevo** · Grid breakpoints con container, padding, columnas y gap
- **Cambio** · Bordes uniformes gris claro en tablas de tipografía

## v1.34.0

22 de marzo de 2026

- **Cambio** · Node 20 pinned, eliminado deploy CLI destructivo

## v1.33.0

22 de marzo de 2026

- **Corrección** · Fix alto sidebar header alineado (h-14) con header principal
- **Cambio** · Do (hacer) / Don't (no hacer) en guidelines de componentes

## v1.32.0

22 de marzo de 2026

- **Cambio** · Solo la tecnología principal con datos reales, resto de tecnologías con placeholder vacío
- **Cambio** · Default tab 'uso' en vez de 'usage'

## v1.31.0

22 de marzo de 2026

- **Cambio** · Layout 2 columnas permanente, tabs en español
- **Retirado** · Eliminado sub-selector Web/iOS/Android de tab Code

## v1.30.0

22 de marzo de 2026

- **Cambio** · 6 tabs con iconos: Usage, Anatomy, Props, Accessibility, Code, Lifecycle
- **Nuevo** · Tab Anatomy con diagrama placeholder y partes numeradas por componente
- **Nuevo** · Tab Lifecycle con historial de versiones, estado actual y disponibilidad por tech
- **Cambio** · Accessibility mejorada: badge WCAG, Keyboard Navigation y Screen Reader separados
- **Nuevo** · Code tab con sub-selector Web/iOS/Android
- **Cambio** · Usage tab con layout 2 columnas (preview \| meta + tokens summary)

## v1.29.0

22 de marzo de 2026

- **Corrección** · Breadcrumbs corregidos para todas las páginas
- **Cambio** · Detalle de componente reestructurado a 2 columnas

## v1.28.0

22 de marzo de 2026

- **Nuevo** · 6 tecnologías: Legacy, sistema anterior, Chakra UI, Prime (Web) + App Android + App iOS
- **Nuevo** · Filtros de componentes por plataforma y status
- **Cambio** · Cards de componentes rediseñadas
- **Cambio** · TechSelector con 3 bloques: Web / Android / iOS

## v1.27.0

22 de marzo de 2026

- **Nuevo** · Modal de ayuda con 8 secciones en el header
- **Corrección** · Sidebar toggle: secciones y subsecciones abren/cierran correctamente

## v1.26.0

22 de marzo de 2026

- **Nuevo** · Favicon SVG con isotipo DD

## v1.25.0

22 de marzo de 2026

- **Corrección** · Fix React 19 strict mode: eliminado setState en effects del sidebar
- **Cambio** · Componentes anidados: Centrales/Transversales/Individuales dentro de Components

## v1.24.0

22 de marzo de 2026

- **Cambio** · Subsecciones verificadas: búsqueda, breadcrumbs y auto-open correctos

## v1.23.0

22 de marzo de 2026

- **Cambio** · Breadcrumbs corregidos para componentes en subsecciones
- **Cambio** · Buscador encuentra componentes dentro de subsecciones
- **Cambio** · Subsecciones se abren automáticamente al navegar

## v1.22.0

22 de marzo de 2026

- **Cambio** · Components anidados: Centrales/Transversales/Individuales dentro de Components
- **Nuevo** · Sidebar soporta subsecciones colapsables anidadas

## v1.21.0

22 de marzo de 2026

- **Nuevo** · Pirámide de componentes: Centrales, Transversales, Individuales
- **Nuevo** · 5 nuevos componentes: Header Web, Card de Producto, Footer Web, Cotizador de Préstamos, Comparador de Planes
- **Cambio** · Sidebar: 3 secciones de componentes con iconos propios
- **Cambio** · Badges de categoría con color por nivel en detalle de componente

## v1.20.0

22 de marzo de 2026

- **Nuevo** · Botón copiar en todos los bloques de código
- **Nuevo** · Componente CodeBlock reutilizable con clipboard API

## v1.19.0

22 de marzo de 2026

- **Cambio** · Fix logo: componente ThemeLogo con CSS puro (sin flash en cambio de tema)

## v1.18.0

22 de marzo de 2026

- **Cambio** · Admin sidebar: X para volver a la doc (sin cerrar sesión)
- **Cambio** · Cerrar sesión: clic en avatar del perfil → dropdown
- **Cambio** · Docs sidebar: muestra "DS Manager" si hay sesión, "Iniciar sesión" si no
- **Cambio** · Admin siempre visible en desktop (sin colapso)

## v1.17.0

22 de marzo de 2026

- **Cambio** · Fix logo login: usa useTheme() en vez de clases dark: de Tailwind

## v1.16.0

22 de marzo de 2026

- **Nuevo** · Iconos Heroicons en cada sección del sidebar
- **Cambio** · Tipografía del sidebar aumentada (text-sm en vez de text-[12px])
- **Cambio** · Login reubicado al footer del sidebar
- **Cambio** · Sidebar más ancho (w-72) para mejor legibilidad
- **Nuevo** · Botón hamburguesa en mobile para abrir sidebar

## v1.15.0

22 de marzo de 2026

- **Nuevo** · Panel de administración (DS Manager) con sidebar propio
- **Nuevo** · Login con email corporativo (@dd.com / @bandd.com) + contraseña
- **Nuevo** · Overview dashboard con stats de usuarios
- **Nuevo** · Gestión de usuarios: tabla con roles (Admin/CoAdmin/Miembro), toggle activo
- **Nuevo** · Middleware protege /admin/* con iron-session
- **Nuevo** · Icono de usuario en el header para acceder al login

## v1.14.0

22 de marzo de 2026

- **Cambio** · Iconos de sidebar toggle invertidos: expand en sidebar, collapse en header

## v1.13.0

22 de marzo de 2026

- **Nuevo** · "Design System" debajo del logo en el sidebar
- **Cambio** · Sidebar toggle con iconos panel: flecha izquierda para contraer, flecha derecha para expandir
- **Cambio** · Botón expandir solo visible cuando el sidebar está colapsado

## v1.12.0

22 de marzo de 2026

- **Nuevo** · Buscador funcional en el header con resultados y navegación
- **Nuevo** · Búsqueda con teclado: flechas, Enter, Escape, ⌘K
- **Cambio** · Breadcrumbs corregidos para rutas dinámicas (/components/[slug])
- **Retirado** · Eliminado buscador del sidebar

## v1.11.0

22 de marzo de 2026

- **Nuevo** · Logo DD en sidebar (light y dark)
- **Cambio** · Logo cambia automáticamente con el tema

## v1.10.0

22 de marzo de 2026

- **Cambio** · Dark mode: fondos negros puros (zinc) en lugar de azulados/morados
- **Cambio** · Paleta alineada con estilo Black del DesignOps Playbook

## v1.9.0

22 de marzo de 2026

- **Cambio** · Auditoría de contraste: 40 archivos corregidos para WCAG AA
- **Cambio** · Clases semánticas de tema: text-theme-primary/secondary/muted, bg-code
- **Cambio** · Texto legible en light y dark mode en todas las páginas

## v1.8.0

22 de marzo de 2026

- **Nuevo** · Tema light/dark/system con persistencia en localStorage
- **Nuevo** · ThemeToggle en el header con desplegable de 3 opciones
- **Nuevo** · Script inline anti-flash para cargar tema antes del render
- **Nuevo** · CSS variables semánticas que cambian con el tema

## v1.7.0

22 de marzo de 2026

- **Nuevo** · Soporte multi-tecnología: Legacy+Adaptador, sistema anterior, Chakra UI, Prime
- **Nuevo** · TechSelector: barra de selección de tecnología encima de las tabs
- **Nuevo** · Las 5 tabs se actualizan según la tecnología seleccionada
- **Nuevo** · ComponentPreview: live preview visual del componente en Overview
- **Nuevo** · VariantControls: dropdowns y toggles para cambiar variantes en tiempo real
- **Nuevo** · Registry refactorizado: datos por tecnología + definición de variantes

## v1.6.0

22 de marzo de 2026

- **Nuevo** · Fase 5 — Template de componentes con 5 tabs, 4 componentes

## v1.5.0

22 de marzo de 2026

- **Nuevo** · Fase 4 — Tokens: 7 páginas con catálogo interactivo
- **Nuevo** · Color: swatches por escala + tablas semánticas y componente
- **Nuevo** · Tipografía: familias, pesos, tamaños + specimens semánticos
- **Nuevo** · Espaciado: barras proporcionales + tabla combinada
- **Nuevo** · Sombras: cards con preview de profundidad
- **Nuevo** · Bordes: radios con preview visual
- **Nuevo** · Movimiento: demos interactivas de easing y transiciones
- **Nuevo** · Breakpoints: barras proporcionales + media queries
- **Nuevo** · Cada página incluye sección "Cómo usar" y "Exportar como CSS"

## v1.4.0

22 de marzo de 2026

- **Nuevo** · Fase 2 — Get Started: 4 páginas con contenido

## v1.3.0

22 de marzo de 2026

- **Nuevo** · Fase 3 — Foundations: 8 páginas con contenido real
- **Nuevo** · Arquitectura de tokens en 3 niveles: Primitivos → Semánticos → Componente
- **Nuevo** · 8 componentes de visualización y lib/tokens.ts centralizado

## v1.2.0

22 de marzo de 2026

- **Nuevo** · Sidebar colapsable en desktop y mobile
- **Nuevo** · Changelog con historial de versiones

## v1.1.0

22 de marzo de 2026

- **Nuevo** · Routing completo: 32 páginas en 8 secciones
- **Nuevo** · Sidebar dinámico con secciones colapsables y contadores
- **Nuevo** · Breadcrumbs contextuales en el header

## v1.0.0

22 de marzo de 2026

- **Nuevo** · Shell inicial: sidebar, header con buscador, sistema de pestañas
- **Nuevo** · Tema oscuro, Tailwind v4, gobernanza .claude
