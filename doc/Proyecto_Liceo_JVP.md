# Proyecto Plataforma Educativa: Liceo Dr. Juan Verdaguer Planas (JVP)

## 📌 Visión del Proyecto
Construir una plataforma web interactiva, moderna y viva que refleje los pilares del Liceo JVP: **Arte, Medio Ambiente, Multiculturalidad y Diversidad**.
No será solo una página informativa, sino una **Intranet / LMS (Learning Management System)** con características de **Red Social Comunitaria** para alumnos, apoderados y profesores.

## 🛠️ Stack Tecnológico Acordado

| Tecnología | Rol en el Proyecto |
| :--- | :--- |
| **Next.js (App Router)** | Versión 16.1.6 (Acorde a VicTech-Web). |
| **React** | Versión 19.2.1 (Acorde a VicTech-Web). |
| **Tailwind CSS** | Versión 3.4.1 (Acorde a VicTech-Web). |
| **Shadcn UI & Magic UI** | Componentes base y micro-animaciones premium extraídas de `uix_and_designs`. |
| **Supabase (PostgreSQL)** | Base de Datos Relacional para: Usuarios, Cursos, Contraseñas y Sistema LMS (Relaciones complejas). |
| **Sanity CMS** | Base de Datos para contenido público: Noticias, Galerías de imágenes, Afiches del muro. |
| **Jitsi Meet API** | Integración ("jixi") embebida para las aulas virtuales (Videollamadas). |

---

## 🎯 Funcionalidades Core (Web Informativa)

1. **Sección Histórica y Pilares**: Historia del Dr. Juan Verdaguer Planas y los 4 pilares educativos.
2. **Ubicación y Contacto**: Google Maps interactivo, teléfonos, correos.
3. **Enlaces Externos Clave**:
    *   Ministerio de Educación (MINEDUC).
    *   Sistema de Admisión Escolar (SAE).
    *   **Biblioteca Digital Escolar (BDEscolar)**: Accesible vía RUT.
4. **Programa "Escuela Abierta" (Municipalidad de Recoleta)**:
    *   Módulo informativo e interactivo sobre este programa municipal, el cual permite a los vecinos y organizaciones usar las instalaciones del colegio (martes a viernes de 17:00 a 21:30, y sábados de 10:00 a 19:00).
    *   Se incluirá un formulario digital directo o enlaces para descargar la Ficha de Solicitud de Espacios, conectando el colegio con la comunidad de Recoleta.
5. **Portales Institucionales**: Enlaces directos a los proyectos *Codeverso* (Centro de Alumnos) y *Geometra* (Centro de Padres).
6. **Comunidad Escolar**: Sección informativa sobre Leyes Estudiantiles, Derechos de los Niños y Convivencia Escolar.

---

## 🏫 Plataforma Educativa (Intranet / LMS)

1. **Gestión de Roles**:
    *   **Administradores** (Dirección).
    *   **Profesores**: Con perfiles públicos/privados y asignación como *Profesor Jefe* de un curso.
    *   **Alumnos**: Con perfil propio e inicio de sesión seguro (RUT).
2. **Portal Académico por Alumno**:
    *   Visualización de su **Horario de Clases** semanal.
    *   Visualización de los alumnos de su clase.
    *   Acceso a las carpetas de las distintas asignaturas para **descargar material / libros** subidos por sus respectivos profesores.
    *   Aula Virtual propia de cada bloque vía Jitsi.
3. **Muro Interactivo (Cartelera)**:
    *   Publicación de "Afiches" (Ej: Completada el sábado 16).
    *   **Sistema de Votación Democrática (Likes)**: Donde los alumnos proponen y votan iniciativas del Centro de Alumnos usando su sesión única para evitar votos dobles.

---

## 🚀 "Killer Features" (Funcionalidades Estrella de Innovación)

1. **Gamificación Ecológica y Artística**: 
    - Un sistema donde los profesores otorgan insignias digitales (Ej: "Estudiante Verde", "Medalla Picasso") a los alumnos que participan en reciclaje, teatro y actos de convivencia.
2. **Ropero y Biblioteca Comunitaria (Donaciones)**: 
    - Un sistema de anuncios de apoderados/alumnos para donar libros o uniformes usados de forma anónima y organizada. El Colegio/Convivencia Escolar hace de *intermediario* físico.
3. **Buzón de "Pánico" (Convivencia Escolar)**: 
    - Un botón encriptado 100% anónimo para que cualquier joven o apoderado mande una alerta directa y privada al Psicólogo del liceo (Casos de Bullying, depresión, etc.).
4. **Exposición Virtual de Arte (3D Panorama)**: 
    - Una galería virtual (estilo Google Street View) inmersa en la web para que todo el mundo camine virtualmente viendo las obras de arte y cuadernillos de los alumnos.

---

## 📝 Próximos Pasos (Hoja de Ruta de Desarrollo)

Dado que las ideas ya están 100% confirmadas y documentadas en esta carpeta, los siguientes hitos técnicos son:

1. Crear el repositorio base `npx create-next-app@latest` con Tailwind.
2. Instalar Shadcn UI / Magic UI.
3. Estructurar la Base de Datos en Supabase (Tablas de usuarios, cursos, materias).
4. Levantar entorno en Sanity para las fotos del colegio.
5. Desarrollar Landing Page (Pública).
6. Desarrollar Intranet y Dashboards (Privada - Alumnos/Profesores).
