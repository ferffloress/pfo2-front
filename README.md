# PFO2 Front End

## Datos del estudiante

- Nombre: Fernanda Flores
- Asignatura: Desarrollo de Sistemas Web (Front End) - 2° Comision E

## Link al deploy unificado

- Placeholder: `https://<tu-link-vercel>.vercel.app`

## Prompt exacto utilizado

```
Rol: Sos un programador frontend y diseñador especializado en branding y experiencias visuales únicas.

## Proyecto
Landing page para **Ramen Estudio**, una agencia de marketing digital creativa con estética inspirada en el anime japonés. Es un mockup, así que inventá todo el contenido que sea necesario (copy, nombres de clientes, testimonios, servicios, etc.).

---

## Stack
- React + Vite
- Sitio estático desplegable en Netlify sin backend (solo frontend)
- Usá las librerías que consideres necesarias para el resultado visual (GSAP, Framer Motion, Tailwind, etc.)
- Incluir `netlify.toml` con el comando de build y la carpeta de publicación configurados

---

## Identidad Visual

La estética debe evocar el anime japonés contemporáneo aplicado a branding de agencia boutique. Tenés libertad total sobre la paleta, tipografía y composición — tomá decisiones de diseño deliberadas y justificadas, no defaults genéricos. El resultado debe sentirse como un sitio que solo podría ser de esta agencia.

**Elemento firma (signature)**: Las secciones deben incluir un elemento visual recurrente inspirado en el anime (speed lines, paneles de manga, efectos neón, etc.) implementado de forma coherente a lo largo del sitio. Este debe ser el elemento recordable del diseño.

---

## Secciones requeridas

### 1. Header / Navegación
- Logo: "ラーメン" (kanji decorativo) + "RAMEN ESTUDIO" en tipografía bold
- Menú: Inicio | Nosotros | Servicios | Testimonios | Contacto
- Sticky, con fondo que gana opacidad al hacer scroll
- Botón CTA en el menú: "Trabajemos juntos"

### 2. Hero Section
- Título impactante de 2–3 líneas
- Subtítulo de apoyo
- Botón CTA primario y botón secundario
- Elemento visual animado que evoque el universo anime. Sin imágenes externas — usá SVG inline, Canvas, o CSS.
- Animación de entrada al cargar la página

### 3. Sobre Nosotros
- Párrafo de presentación de la agencia
- 3 stats destacados: años de experiencia, proyectos completados, clientes activos

### 4. Servicios
- 6 servicios en grid de cards:
  1. Branding & Identidad Visual
  2. Social Media Management
  3. Producción de Contenido
  4. Diseño Web & UX
  5. Campañas Pagas (SEM/Meta Ads)
  6. Estrategia Digital
- Cada card: ícono, título, descripción breve (inventar), hover effect

### 5. Testimonios
- 3 testimonios de clientes ficticios con nombre, empresa y reseña

### 6. Formulario de Contacto
- Campos: Nombre, Email, Empresa (opcional), Servicio de interés (select), Mensaje
- Botón de envío: "Mandanos tu proyecto"
- Sin funcionalidad backend — el submit muestra un mensaje de éxito en pantalla

### 7. Footer
- Logo repetido
- Links a redes sociales: Instagram, LinkedIn, Behance, TikTok (íconos, hrefs="#")
- Tagline en japonés + traducción
- Copyright: © 2025 Ramen Estudio. Todos los derechos reservados.

---

## Requisitos técnicos

- Totalmente responsive: mobile (375px), tablet (768px), desktop (1280px+)
- Smooth scroll entre secciones
- Animaciones fluidas y con propósito
- Respetá `prefers-reduced-motion`
- Código limpio, comentado por sección
```

## Portada del proyecto

La aplicación inicia en una página de portada que contiene el prompt utilizado y dos accesos directos:

1. **Link 1:** Landing Page generada por el Primer Agente.
   - URL: https://pfo2-cc.netlify.app/
   - Agente: Claude Code
   - Modelo: Claude Code Sonnet 4.6
2. **Link 2:** Landing Page generada por el Segundo Agente.
   - URL: https://pfo2-codex.netlify.app/
   - Agente: Codex
   - Modelo: GPT 5.5

## Capturas de pantalla de ambos sitios generados

### Primer Agente: Claude Code Sonnet 4.6

![Hero del sitio generado por Claude Code Sonnet 4.6](public/img/screenshot1.png)

![Sección Nosotros del sitio generado por Claude Code Sonnet 4.6](public/img/screenshot2.png)

![Sección Servicios del sitio generado por Claude Code Sonnet 4.6](public/img/screenshot3.png)

### Segundo Agente: GPT 5.5

![Hero del sitio generado por GPT 5.5](public/img/screenshot4.png)

![Sección Nosotros del sitio generado por GPT 5.5](public/img/screenshot5.png)

![Sección Servicios del sitio generado por GPT 5.5](public/img/screenshot6.png)
