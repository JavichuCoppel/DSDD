# {{name}}

<!-- Spec del componente: se GENERA en generado/specs/<id>.<plataforma>.md y en Figma, y no se edita. Cada sección dice de dónde sale:
C contrato (<id>.contrato.json) · G guía (<id>.guia.md) · P documentos de plataforma (<id>.web.md, .android.md, .ios.md) ·
T tokens (tokens/componentes/<id>.tokens.json) · Gen lo calcula el generador. -->

**Versión:** {{version}} · **Categoría:** {{category}} · **Responsable:** {{owner}}

{{tabla: plataforma · estado · tecnología · versión}}   <!-- Cabecera · C, P -->

## Propósito y alcance

{{description}}                     <!-- C -->

{{Definición}}                      <!-- G -->

{{alcance: los archivos de los que sale esta spec y que es una copia generada}}   <!-- Gen -->

## Uso

{{Casos de uso}} {{Cuándo usarlo}} {{Cuándo no usarlo}}   <!-- G, con sus bloques «ejemplo» pintados -->

## Anatomía

{{Anatomía}}                        <!-- G -->

## API

<!-- C. Una subsección por parte de la API, siempre todas y en este orden; una parte vacía lo dice. Cada propiedad: nombre, tipo,
valores, valor por defecto, obligatoria, parte que pinta, tokens, descripción y, si la tiene, obsolescencia. Cada subsección dice quién
controla la parte. -->

### anatomy · lo define el diseño

### componentId · lo da quien lo usa

### data · lo que muestra o lleva

### bindings · lo que cambia la persona

### config · cómo es

### state · en qué situación está

### interactions · lo que pone la plataforma

### accessibility · lo que se anuncia

### events · qué avisa

### validation · cómo se valida

### constraints · reglas que comprueba una máquina

## Partes con contrato propio

<!-- C, G, P, T de cada hijo (partOf): solo si el componente tiene alguno; si no, la sección no sale. Una subsección por hijo, con su
definición, anatomía, API, estados, accesibilidad, tokens, implementación en la plataforma, reglas, decisiones y contrato en JSON.
El hijo no tiene spec propia (norma, «Un hijo que no se usa suelto»). -->

## Variantes y jerarquías

{{Variantes y jerarquías}}          <!-- G, con los valores de config.variant del contrato -->

## Estados

{{Estados}}                         <!-- G, con state e interactions del contrato -->

## Tokens autorizados

{{tabla: token del componente · semántico al que apunta · Coppel Light · Coppel Dark}}   <!-- T, Gen -->

## Contenido

{{content}}                         <!-- C. Si el componente no lleva texto, se dice -->

## Accesibilidad

{{Accesibilidad}}                   <!-- G: lo común y qué está comprobado -->

{{accessibility de cada plataforma}}   <!-- P -->

## Reglas: siempre y nunca

{{rules.always}} {{rules.never}}    <!-- C -->

## Implementación por plataforma

<!-- P. Una subsección por plataforma que no esté en planned ni en not-applicable: tecnología, estado, versión y base; cómo se llama cada parte del contrato;
lo que solo existe allí; área táctil y texto; temas; reglas de la plataforma. -->

### Web

### Android

### iOS

## Ejemplos de uso

{{bloques «ejemplo» de la guía}} {{Código de cada plataforma}}   <!-- G, P -->

## Traducción a Figma

<!-- C, T, Gen: component set y propiedades con los mismos nombres que el contrato; capas; la variable de cada propiedad; excepciones
sin variable; número de combinaciones que deben existir. -->

## Pruebas

{{qué comprueba la suite de cada plataforma y qué no}}   <!-- P. Hasta que haya repositorios: «Sin pruebas todavía» -->

## Decisiones

{{Decisiones}}                      <!-- G -->

## Preguntas abiertas

{{openQuestions}}                   <!-- C. Si no hay, se dice -->

## Ciclo de vida

{{Ciclo de vida de cada plataforma}}   <!-- P -->

## Contrato completo · JSON

{{<id>.contrato.json, literal, con su SHA-1}}   <!-- C, Gen -->

## Fuentes y trazabilidad

{{tabla: archivo · SHA-1}}           <!-- Gen -->
