import { useState } from "react";

function App() {
  const [isPromptExpanded, setIsPromptExpanded] = useState(false);

  const promptText = ` Rol: Sos un programador frontend y diseñador especializado en branding y experiencias visuales únicas.

## Proyecto
Landing page para **Ramen Estudio**, una agencia de marketing digital creativa con estética inspirada en el anime japonés. Es un mockup, así que inventá todo el contenido que sea necesario (copy, nombres de clientes, testimonios, servicios, etc.).

---

## Stack
- React + Vite
- Sitio estático desplegable en Netlify sin backend (solo frontend)
- Usá las librerías que consideres necesarias para el resultado visual (GSAP, Framer Motion, Tailwind, etc.)
- Incluir netlify.toml con el comando de build y la carpeta de publicación configurados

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
- Respetá \`prefers-reduced-motion\`
- Código limpio, comentado por sección`;

  const agents = [
    {
      name: "Primer Agente",
      model: "Claude Code - Sonnet 4.6",
      url: "https://pfo2-cc.netlify.app/",
      label: "Abrir pfo2-cc",
      accent: "coral",
    },
    {
      name: "Segundo Agente",
      model: "Codex - GPT 5.5",
      url: "https://pfo2-codex.netlify.app/",
      label: "Abrir pfo2-codex",
      accent: "teal",
    },
  ];

  return (
    <main className="page">
      <header className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <h1 id="page-title">Proyecto PFO2</h1>
          <p>
            Comparador visual para revisar el prompt y abrir las landing pages
            generadas por cada agente.
          </p>
        </div>

        <div className="preview-panel" aria-hidden="true">
          <div className="preview-toolbar">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div className="preview-content">
            <div className="preview-stat">
              <strong>2</strong>
              <span>versiones</span>
            </div>
            <div className="preview-lines">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="preview-chart">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>

      <section className="prompt-section">
        <div className="prompt-header">
          <div>
            <span className="section-kicker">Base del trabajo</span>
            <h2>Prompt utilizado</h2>
          </div>
          <span className="tag">Prompt final</span>
        </div>
        <div className={`prompt-view ${isPromptExpanded ? "is-expanded" : ""}`}>
          <pre className="prompt-text">{promptText}</pre>
        </div>
        <div className="prompt-actions">
          <button
            className="prompt-toggle"
            type="button"
            aria-expanded={isPromptExpanded}
            onClick={() => setIsPromptExpanded((currentValue) => !currentValue)}
          >
            {isPromptExpanded ? "Colapsar" : "Ver más"}
          </button>
        </div>
      </section>

      <div className="section-title">
        <div>
          <span className="section-kicker">Entregables</span>
          <h2>Landing pages generadas</h2>
          <p>
            Ambas versiones desarrollan una landing page para Ramen Estudio, una
            agencia de marketing digital ficticia con identidad inspirada en el
            anime japonés. El desarrollo fue con los agentes IA sin iteraciones.
          </p>
        </div>
      </div>

      <section className="links-grid">
        {agents.map((agent) => (
          <article className={`card card-${agent.accent}`} key={agent.name}>
            <div className="card-topline">
              <span className="agent-dot"></span>
              <span>{agent.name}</span>
            </div>
            <h3>{agent.model}</h3>
            <p>
              Landing page generada y publicada para comparar resultado, tono
              visual y estructura.
            </p>
            <a
              href={agent.url}
              target="_blank"
              rel="noreferrer"
              className="button"
            >
              {agent.label}
              <span aria-hidden="true">{"->"}</span>
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;
