# Plan de Desarrollo y Etapas (Liceo JVP)

Este documento detalla el plan paso a paso para la construcción de la plataforma del Liceo Dr. Juan Verdaguer Planas, basado en las instrucciones del cliente. El objetivo es ir construyendo progresivamente desde lo visual hasta las bases de datos y el CMS corporativo.

## Fase 1: Finalización Visual y UI/UX (Actual)
1. Terminar los detalles estéticos de la landing page (fuentes tipográficas duales, romper la asimetría del grid).
2. Dejar el frontend lo más profesional, dinámico (animaciones) y "orgánico" posible antes de conectar bases de datos reales.
3. Asegurarnos de que el diseño se vea realista y no "generado por IA".

## Fase 2: Autenticación (Google Auth)
1. Integrar Google OAuth (o un proveedor compatible, como Supabase Auth con proveedor de Google).
2. Crear la pantalla de login donde profesores, estudiantes y apoderados puedan iniciar sesión fácilmente mediante su cuenta de Google.

## Fase 3: Base de Datos Relacional y Lógica de LMS (Supabase / SQL)
1. Conectar y configurar el proyecto con Supabase.
2. Definir en la base de datos SQL todos los perfiles, asignando roles: `ADMIN`, `TEACHER`, `STUDENT`.
3. Crear las cruces de relaciones: Cursos, Alumnos, Profesores y Asignaturas.
4. Habilitar la subida y descarga de metadatos/archivos pequeños (como PDFs de estudio) y la interacción del "Muro" (Sistema de Likes del Centro de Alumnos).

## Fase 4: Integración del CMS para Gestión Multimedia (Sanity)
1. Instalar y configurar **Sanity CMS** como la fuente de la verdad para el contenido público y la galería gráfica.
2. Crear un **Dashboard de Admin (dentro del portal del perfil del director/admin en la web del Liceo)** para que se puedan subir imágenes directamente a Sanity sin tener que salir del sitio.

### Optimización de Imágenes (Patrón Injoycee Joyas)
Para que el sitio no se sature al cargar las fotos, aplicaremos las prácticas del proyecto *Injoyce Joyas*:
- Las imágenes no se guardarán en el código base (repositorio web local).
- Cuando el usuario navegue en la galería, usamos los componentes de Next.js (`<Image>`) junto con el constructor `urlFor(imagen).width(800).url()` de Sanity.
- Esto pide a la CDN de Sanity una versión redimensionada y súper ligera de la foto solo en el momento en que está visible en pantalla (carga perezosa o *lazy loading*).

### Álbumes y Fotos Prioritarias a Migrar al CMS
Una vez conectado Sanity, subiremos los archivos relevantes extraídos de las redes sociales del Liceo (Facebook), segmentados en carpetas/categorías de posts:
- Graduación de Octavos Básicos 2025.
- Graduación de Cuartos Medios 2025.
- Inicio de Clases 2026.
- Listas de Útiles y Textos Escolares.
- Eventos como la "Fiesta Tropical".
