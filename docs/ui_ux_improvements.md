# Mejoras UI/UX en la Landing Page (Liceo JVP)

Este documento detalla los ajustes realizados en la Fase 1 para lograr un aspecto más premium, asimétrico y profesional, evitando el aspecto "generado por IA".

## 1. Tipografía Dual (Dual Typography)

**¿Qué hicimos?**
Configuramos y aplicamos un contraste intencional entre dos familias tipográficas clave:
- **Serif (Merriweather)**: Utilizada en los títulos principales (`<h1>`, `<h2>`) y nombres de portales. Esto aporta un tono de elegancia, tradición, historia y seriedad, fundamental para instituciones educativas, conectando con el legado del Dr. Verdaguer.
- **Sans-Serif (Outfit)**: Empleada en los textos de cuerpo, descripciones, botones y etiquetas (badges). Se encarga de la legibilidad moderna y limpia.

**¿Qué encontramos?**
Al aplicar itálicas (`italic`) en palabras clave dentro de los títulos gruesos serif (ej. palabras de acento), logramos un "look" editorial estilo revista de alto nivel que de inmediato elimina la sensación de "plantilla genérica". Esto está muy inspirado en las tendencias actuales de diseño (ej. *PrebuiltUI*).

## 2. Rompiendo la Simetría del Grid (Asimetría Intencional)

**¿Qué hicimos?**
Modificamos drásticamente los contenedores tipo "Grid" de las secciones para que no se vean como una cuadrícula monótona estándar.

- **Sección de Pilares**: Pasamos de un simple grid de 4 o 2 columnas emparejadas, a un "Bento Box" asimétrico, donde algunos elementos ocupan más espacio horizontal o vertical que otros (ej. `col-span-2`, o alternancia de alturas).
- **Desfasaje Vertical (Staggering)**: Implementamos offsets (desfasajes como `translate-y` o márgenes top) diferenciados en pantallas grandes para que los elementos floten en distintas posiciones del eje Y, dándole más dinamismo y aire.

**¿Qué encontramos?**
Al romper la cuadrícula tradicional, la interfaz se siente mucho más "orgánica" y diseñada a mano. El uso de micro-animaciones (movimiento en hover, brillos sutiles) junto con este layout, guía el ojo del usuario de manera más natural y curiosa, reteniendo más la atención que un listado simétrico predecible.

## Inspiración
Estos cambios fueron guiados por principios de diseño de interfaces modernas encontrados en librerías premium como `prebuiltui.com`, donde se prioriza:
1. Menos bordes sólidos, más sombras suaves y fondos que respiran.
2. Contraste tipográfico extremo (Títulos inmensos y elegantes vs. Descripciones mínimas).
3. "Bento Grids" asimétricos para organizar información densa.
