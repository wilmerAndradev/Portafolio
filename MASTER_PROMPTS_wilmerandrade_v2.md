# MASTER DE PROMPTS — wilmerandrade.dev

## Antigravity 2.0 — 5 Agentes

Cada bloque es una misión independiente. Antes de correr cualquier agente, leer el PRD completo (PRD\_wilmerandrade\_v2.md). Validar el output de cada agente antes de pasar al siguiente. No saltarse pasos.

---

## ORDEN DE EJECUCIÓN

Agente 1 → Agente 2 → Agente 3 → Agente 4 → Agente 5

Foundation   Hero+About  Work+Stack  Contact+   Panel

Setup               \+Process    Footer     Admin

---

## AGENTE 1 — Foundation

### Setup \+ Sistema de diseño \+ Nav \+ Layout base

Eres el agente de foundation. Tu trabajo es construir la base sobre la que todos los demás agentes van a trabajar. Lee el PRD completo antes de comenzar. No construyas contenido de secciones todavía.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXTO DEL PROYECTO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Portafolio personal de Wilmer Andrade — Diseñador Gráfico & Desarrollador Web, Santiago, Chile.

Dominio: wilmerandrade.dev | Deploy: Vercel

Estética: Dark Glass Tech — glassmorphism discreto sobre fondo oscuro profundo, tipografía oversized, motion narrativo.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TAREAS

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1\. PROYECTO BASE

   \- Inicializar Next.js 14 con App Router

   \- Instalar: tailwindcss, framer-motion, @supabase/supabase-js, @supabase/ssr

   \- Configurar TypeScript estricto

2\. TAILWIND CONFIG

   Agregar tokens en tailwind.config.ts:

   \- bg-base: \#040813

   \- color-white: \#FFFFFF

   \- color-accent: \#0033FF

   \- glass-bg: rgba(255,255,255,0.04)

   \- glass-border: rgba(255,255,255,0.08)

   \- glass-border-accent: rgba(0,51,255,0.4)

3\. GLOBALS.CSS

   Definir clases utilitarias reutilizables:

   

   .glass-panel {

     background: rgba(255, 255, 255, 0.04);

     backdrop-filter: blur(20px);

     \-webkit-backdrop-filter: blur(20px);

     border: 1px solid rgba(255, 255, 255, 0.08);

     border-radius: 16px;

   }

   

   .glass-panel-accent {

     border-color: rgba(0, 51, 255, 0.4);

     box-shadow: 0 0 40px rgba(0, 51, 255, 0.12),

                 inset 0 1px 0 rgba(255, 255, 255, 0.1);

   }

   

   .glow-radial {

     background: radial-gradient(

       ellipse 60% 50% at 50% 0%,

       rgba(0, 51, 255, 0.08) 0%,

       transparent 70%

     );

   }

4\. TIPOGRAFÍA (next/font)

   \- Space Grotesk: pesos 500, 700, 800 → para títulos y labels

   \- Inter: pesos 400, 500 → para cuerpo

   Aplicar en app/layout.tsx como variables CSS

5\. CLIENTES SUPABASE

   \- lib/supabase/client.ts → cliente browser (createBrowserClient)

   \- lib/supabase/server.ts → cliente server-side (createServerClient con cookies)

   \- Leer variables de NEXT\_PUBLIC\_SUPABASE\_URL y NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY

6\. TIPOS TYPESCRIPT

   Crear lib/types.ts con:

   

   export interface Project {

     id: string

     title: string

     category: string

     description: string | null

     stack: string\[\]

     image\_url: string | null

     link: string | null

     published: boolean

     order: number

     created\_at: string

   }

7\. LAYOUT BASE (app/layout.tsx)

   \- Aplicar fuentes como variables CSS

   \- Fondo base \#040813 en body

   \- Metadata SEO completa (ver PRD sección 7\)

   \- scroll-behavior: smooth

8\. NAV (components/ui/NavBar.tsx)

   \- Sticky, z-50

   \- Fondo: rgba(4,8,19,0.8) \+ backdrop-filter: blur(12px)

   \- Border-bottom: 1px solid rgba(255,255,255,0.06) — SOLO aparece después de scrollear 50px (usar useScrollPosition hook)

   \- Izquierda: "WA" en Space Grotesk 700, color blanco

   \- Derecha: links \[ Work · Stack · Process · About · Contacto \]

   \- Hover en links: color \#0033FF, transition 150ms

   \- Mobile: hamburger icon → menú full-width con fondo \#040813 sólido, animación slide-down con Framer Motion

   \- Links del nav hacen scroll suave a los IDs de cada sección

9\. PÁGINA PRINCIPAL (app/page.tsx)

   Estructura vacía con los IDs de sección listos:

   

   \<main\>

     \<NavBar /\>

     \<section id="hero"\>   {/\* Agente 2 \*/}

     \<section id="work"\>   {/\* Agente 3 \*/}

     \<section id="stack"\>  {/\* Agente 3 \*/}

     \<section id="process"\>{/\* Agente 3 \*/}

     \<section id="about"\>  {/\* Agente 2 \*/}

     \<section id="contact"\>{/\* Agente 4 \*/}

     \<Footer /\>            {/\* Agente 4 \*/}

   \</main\>

10\. CONTEXT.md en la raíz

    Documenta: tokens de color, clases glass, tipografía, escala de tamaños,

    reglas de motion, convenciones de naming de componentes.

    Este archivo es la referencia que los agentes siguientes deben leer primero.

11\. .env.local.example

    NEXT\_PUBLIC\_SUPABASE\_URL=

    NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY=

    SUPABASE\_SERVICE\_ROLE\_KEY=

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ENTREGABLE ESPERADO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Muéstrame primero el plan completo con el contenido de CONTEXT.md.

Espera aprobación antes de generar cualquier archivo.

CHECKLIST DE SALIDA:

□ npm run dev arranca sin errores

□ NavBar visible y responsive

□ Clases .glass-panel disponibles y funcionales

□ Tipos TypeScript sin errores (tsc \--noEmit)

□ CONTEXT.md completo y claro

---

## AGENTE 2 — Hero \+ About

### Las dos secciones con identidad personal de Wilmer

Eres el agente de identidad. Construyes las dos secciones más personales del sitio: Hero y About.

Lee CONTEXT.md antes de comenzar. Todos los tokens y clases glass ya están definidos — úsalos.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXTO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Wilmer Andrade — Diseñador Gráfico & Desarrollador Web, Santiago, Chile.

Foto personal en: /public/images/wilmer.jpg

CV descargable en: /public/cv/Wilmer\_Andrade\_CV.pdf

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

HERO (components/sections/Hero.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT GENERAL:

\- Altura: min-h-screen, centrado verticalmente

\- Grid 2 columnas: 55% izquierda (tipografía) / 45% derecha (foto \+ info)

\- Glow radial azul sutil centrado hacia la derecha, detrás de la foto

━━ COLUMNA IZQUIERDA — Tipografía oversized ━━

TRES PALABRAS APILADAS (Space Grotesk 800, clamp(3.5rem, 7vw, 8rem)):

\- "DISEÑO."        → color \#FFFFFF

\- "DESARROLLO."    → color \#FFFFFF

\- "INTELIGENCIA."  → color \#0033FF

\- Alineadas a la izquierda, line-height: 0.9 (compacto, monumental)

━━ COLUMNA DERECHA — Foto \+ identidad ━━

FOTO:

\- next/image, src="/images/wilmer.jpg"

\- Ocupa el alto del hero, border-radius: 12px

\- object-fit: cover, object-position: top

\- Contenedor con glow detrás: box-shadow 0 0 120px rgba(0,51,255,0.1)

PANEL GLASS (posición absoluta, parte inferior de la foto):

\- Clase .glass-panel, padding 20px

\- "Wilmer Andrade" → Space Grotesk 700, blanco

\- "Diseñador Gráfico & Desarrollador Web" → Inter 400, rgba(255,255,255,0.8)

\- "Santiago, Chile · Disponible para proyectos" → Inter 400, rgba(255,255,255,0.5), 0.875rem

TAGLINE (debajo de la foto, fuera del panel):

"Convierto ideas en proyectos reales — del concepto al mundo real."

\- Inter 400, 1rem, rgba(255,255,255,0.6), max-width: 320px

CTAs (en fila, gap 16px, debajo del tagline):

1\. "Ver proyectos →"

   \- Clase .glass-panel \+ borde 1px rgba(255,255,255,0.2)

   \- Hover: .glass-panel-accent (borde azul \+ glow)

   \- onClick: scroll suave a \#work

2\. "↓ Descargar CV"

   \- \<a href="/cv/Wilmer\_Andrade\_CV.pdf" download="Wilmer\_Andrade\_CV.pdf"\>

   \- Solo texto blanco con underline azul

   \- Hover: color \#0033FF

ANIMACIÓN DE ENTRADA (Framer Motion, una sola vez al montar):

\- t=0ms:   glow radial fade in (opacity 0→1, duration 800ms)

\- t=0ms:   "DISEÑO." fade \+ translateY(20px→0)

\- t=120ms: "DESARROLLO." mismo

\- t=240ms: "INTELIGENCIA." mismo

\- t=200ms: foto columna derecha fade in \+ scale(0.98→1)

\- t=400ms: panel glass sobre foto fade in

\- t=500ms: tagline fade in

\- t=600ms: CTAs fade in

\- Usar motion.div con variants y staggerChildren

RESPONSIVE (mobile / tablet \< 1024px):

\- Layout en columna: tipografía arriba, foto \+ panel \+ tagline \+ CTAs abajo

\- Tipografía: clamp mínimo 3rem

\- CTAs: apilados full-width

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ABOUT (components/sections/About.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT DESKTOP (grid 2 columnas, gap 64px):

\- Izquierda (45%): foto

\- Derecha (55%): texto

FOTO:

\- next/image, src="/images/wilmer.jpg", border-radius 12px

\- Envuelta en un div con clase .glass-panel para dar profundidad

\- Glow azul sutil detrás: box-shadow 0 0 80px rgba(0,51,255,0.08)

TEXTO:

Párrafo 1:

"Soy diseñador gráfico y desarrollador web con base en Santiago. Trabajo en la intersección entre diseño y código — no soy solo uno de los dos."

Párrafo 2:

"He construido desde campañas publicitarias para marcas de perfumes y sistemas de e-commerce enterprise hasta SaaS de monitoreo de precios y herramientas de automatización. Co-fundé FuTek Studio con la idea de que el diseño y el desarrollo no deberían vivir en silos."

Párrafo 3:

"Actualmente integrando IA en flujos de trabajo reales — GPTs personalizados, automatización de procesos y herramientas propias. No como tendencia, sino como ventaja concreta."

\- Inter 400, line-height 1.75, color rgba(255,255,255,0.85)

\- Espaciado entre párrafos: 24px

BOTÓN DESCARGAR CV (al final del bloque de texto):

\- \<a href="/cv/Wilmer\_Andrade\_CV.pdf" download\>↓ Descargar CV\</a\>

\- Mismo estilo que el CTA secundario del Hero

ANIMACIÓN (whileInView, once: true):

\- Foto: fade \+ translateX(-30px→0), delay 0ms

\- Texto: fade \+ translateX(30px→0), delay 150ms

\- Ambos: duration 600ms

RESPONSIVE:

\- Mobile/Tablet: layout en columna — foto arriba, texto abajo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ENTREGABLE ESPERADO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Muéstrame el plan de estructura de ambos componentes antes de generar código.

CHECKLIST DE SALIDA:

□ Animación de entrada del Hero funciona una sola vez

□ "INTELIGENCIA." está en \#0033FF, las otras dos en blanco

□ Layout dos columnas en desktop, columna en mobile

□ Panel glass posicionado sobre la foto (absolute bottom)

□ Tagline visible debajo de la foto: "Convierto ideas en proyectos reales — del concepto al mundo real."

□ Descarga del CV funciona (href correcto con atributo download)

□ Panel glass con valores exactos del CONTEXT.md

□ Foto de About con next/image

□ Layout About responsive: columna en mobile, grid en desktop

□ Sin console.log

---

## AGENTE 3 — Work \+ Stack \+ Process

### El núcleo del portafolio

Eres el agente de contenido. Construyes las tres secciones centrales del sitio.

Lee CONTEXT.md antes de comenzar. Los datos de proyectos vienen de Supabase.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXTO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Paleta: \#040813 fondo / \#FFFFFF texto / \#0033FF acento

Glassmorphism: clases .glass-panel y .glass-panel-accent ya disponibles

Supabase: clientes en lib/supabase/client.ts y lib/supabase/server.ts

Tipos: interface Project en lib/types.ts

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WORK (components/sections/Work.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DATOS:

\- Server Component: fetch desde Supabase tabla \`projects\` donde published=true, order ASC

\- Skeleton loader mientras carga (3 cards placeholder con glass-panel y animate-pulse)

\- Si no hay proyectos: mensaje "Próximamente" en texto secundario

COMPONENTE ProjectCard (components/ui/ProjectCard.tsx):

Props: project: Project

Estructura visual:

  .glass-panel (border-radius 16px, overflow hidden)

  ├── imagen (next/image, aspect-ratio 16/9, object-fit cover, border-radius 12px 12px 0 0\)

  ├── contenido (padding 24px)

  │   ├── label categoría (uppercase, Space Grotesk 500, font-size 0.75rem, letter-spacing 0.15em, opacity 50%)

  │   ├── título (Space Grotesk 700, 1.25rem)

  │   ├── descripción (Inter 400, 0.875rem, 2 líneas, line-clamp-2, opacity 80%)

  │   ├── tags stack (flex wrap, gap 8px)

  │   │   └── cada tag: glass-panel pequeño, padding 2px 10px, font-size 0.75rem

  │   └── link "Ver proyecto →" (alineado derecha, hover color \#0033FF)

HOVER STATE del card completo:

  border-color: rgba(0,51,255,0.5)

  box-shadow: 0 0 60px rgba(0,51,255,0.12), 0 20px 40px rgba(0,0,0,0.4)

  transform: translateY(-4px)

  transition: all 200ms ease

IMAGE FALLBACK: si image\_url es null, mostrar div con fondo rgba(255,255,255,0.04) y texto "Sin imagen"

GRID LAYOUT:

\- Desktop: CSS Grid 2 columnas. El primer proyecto (order=0) tiene grid-column: span 2 (featured)

\- Tablet (768px): 2 columnas iguales, sin featured

\- Mobile: 1 columna

DATOS MOCK (usar hasta que Supabase esté configurado):

const MOCK\_PROJECTS: Project\[\] \= \[

  { id:'1', title:'PriceScout Chile', category:'SaaS / Desarrollo', description:'Plataforma de monitoreo de precios en tiempo real para el mercado chileno.', stack:\['Next.js','FastAPI','Supabase','Celery'\], image\_url:null, link:'https://github.com/wilmerAndradev', published:true, order:0, created\_at:'' },

  { id:'2', title:'FuTek Studio', category:'Agencia / Branding', description:'Sitio web y sistema de identidad para agencia de diseño y desarrollo digital.', stack:\['Next.js','GSAP','Figma'\], image\_url:null, link:'https://github.com/wilmerAndradev', published:true, order:1, created\_at:'' },

  { id:'3', title:'Campaña Silk \#1', category:'Diseño / Publicidad', description:'Campaña gráfica multiplataforma para lanzamiento de fragancia.', stack:\['Illustrator','After Effects','Photoshop'\], image\_url:null, link:null, published:true, order:2, created\_at:'' },

  { id:'4', title:'Elite Moto', category:'Web / Desarrollo', description:'Sitio web para concesionaria de motocicletas con catálogo y formulario de contacto.', stack:\['HTML5','CSS3','JavaScript'\], image\_url:null, link:'https://github.com/wilmerAndradev', published:true, order:3, created\_at:'' },

  { id:'5', title:'RetroPaint Studio', category:'App / Desarrollo', description:'Aplicación de dibujo retro con capas, paletas y exportación.', stack:\['React','TypeScript','Zustand'\], image\_url:null, link:'https://github.com/wilmerAndradev', published:true, order:4, created\_at:'' },

  { id:'6', title:'Campaña Silk \#2', category:'Diseño / Publicidad', description:'Campaña visual para temporada de ventas con piezas para redes y punto de venta.', stack:\['Illustrator','Photoshop'\], image\_url:null, link:null, published:true, order:5, created\_at:'' },

\]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

STACK (components/sections/Stack.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT:

\- Título "STACK" oversized (Space Grotesk 800, clamp(2.5rem,5vw,5rem))

\- 4 bloques de disciplinas, separados con border-top sutil rgba(255,255,255,0.06)

CONTENIDO EXACTO:

  DESARROLLO WEB

  Next.js — React — TypeScript — JavaScript — HTML5 · CSS3 — Tailwind CSS — FastAPI — Supabase — APIs REST — WordPress

  DISEÑO

  Figma — Adobe Illustrator — Adobe Photoshop — Adobe After Effects — UI/UX — Branding — Identidad Visual — Diseño Publicitario

  PLATAFORMAS & HERRAMIENTAS

  Shopify Enterprise — Vercel — GitHub — VS Code

  IA & AUTOMATIZACIÓN

  Claude API — ChatGPT API — Gemini API — GPTs personalizados — Flujos multi-agente — Antigravity

TIPOGRAFÍA:

\- Nombre de disciplina: Space Grotesk 700, uppercase, letter-spacing 0.1em, 0.75rem, color rgba(255,255,255,0.4)

\- Herramientas: Inter 400, 1rem–1.125rem, color rgba(255,255,255,0.85)

ANIMACIÓN (Framer Motion whileInView, once:true):

\- Cada bloque entra con fade \+ translateY(15px→0)

\- staggerChildren: 0.08s

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROCESS (components/sections/Process.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT:

\- Título "CÓMO TRABAJO" oversized

\- 4 steps en columna, con buen espaciado vertical (gap 48px)

CONTENIDO:

  01 — ENTENDER

  Antes de abrir un editor, entiendo el problema.

  Briefing, contexto, objetivos reales — no supuestos.

  02 — DISEÑAR

  Criterio visual primero. El diseño no es decoración,

  es la primera capa de comunicación.

  03 — CONSTRUIR

  Código limpio, componentes reusables, deploy real.

  No prototipos — producción.

  04 — ITERAR

  Nada está terminado en el primer release.

  El trabajo mejora con feedback real.

ESTADO DE CADA STEP:

  Reposo:

    \- Número (01–04): Space Grotesk 800, 3rem, color rgba(0,51,255,0.2)

    \- Título: Space Grotesk 700, color rgba(255,255,255,0.3)

    \- Descripción: Inter 400, color rgba(255,255,255,0.3)

    \- Sin borde izquierdo

  Activo (cuando entra al viewport):

    \- Número: color \#0033FF, opacity 1

    \- Título \+ descripción: color rgba(255,255,255,0.9)

    \- border-left: 2px solid \#0033FF

    \- padding-left: 24px

    \- Transición: todos los cambios en 400ms ease

IMPLEMENTACIÓN:

\- Usar Framer Motion whileInView para cada step individualmente

\- once: true — cada step se activa la primera vez que entra al viewport

\- NO usar scroll-linked complejo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ENTREGABLE ESPERADO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Muéstrame el plan de los tres componentes antes de generar código.

CHECKLIST DE SALIDA:

□ ProjectCard con hover glass correcto (valores exactos del PRD)

□ Grid featured funciona — primer proyecto ocupa 2 columnas en desktop

□ Skeleton loader visible mientras carga Supabase

□ Datos mock funcionan si Supabase no está configurado

□ Stack: 4 bloques con contenido exacto, sin inventar herramientas

□ Process: activación por viewport funciona, no en loop

□ Responsive verificado en los 3 breakpoints

□ Sin console.log

---

## AGENTE 4 — Contact \+ Footer \+ CV Download

### Cierre del sitio

Eres el agente de cierre. Construyes la sección de contacto, el footer y verificas

que la descarga del CV funcione correctamente desde ambos puntos del sitio.

Lee CONTEXT.md antes de comenzar.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXTO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Email: wilmerandradev@gmail.com

GitHub: https://github.com/wilmerAndradev

LinkedIn: https://linkedin.com/in/wilmerandrade

CV: /public/cv/Wilmer\_Andrade\_CV.pdf

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT (components/sections/Contact.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT:

\- Centrado horizontal, padding vertical generoso (128px arriba y abajo)

\- Glow radial azul de fondo (mismo .glow-radial del Hero — simetría visual con el inicio del sitio)

CONTENIDO:

  "¿Tienes un proyecto?"

  → Inter 400, 1.25rem, color rgba(255,255,255,0.6)

  

  "Hablemos."

  → Space Grotesk 800, clamp(3rem,6vw,6rem), color \#0033FF

  

  \[separador: border 1px rgba(255,255,255,0.08), ancho 80px, margin vertical 40px\]

  

  "wilmerandradev@gmail.com"

  → \<a href="mailto:wilmerandradev@gmail.com"\>

  → Inter 500, 1.125rem, color \#FFFFFF

  → Hover: color \#0033FF, transition 150ms

  

  Links secundarios (en fila, gap 32px):

  "GitHub" → https://github.com/wilmerAndradev, target="\_blank"

  "LinkedIn" → https://linkedin.com/in/wilmerandrade, target="\_blank"

  → Inter 400, color rgba(255,255,255,0.5)

  → Hover: color \#0033FF

ANIMACIÓN:

\- "¿Tienes un proyecto?" → fade in al entrar viewport

\- "Hablemos." → fade in \+ pulso de opacidad azul (0.7→1→0.7) durante 2 ciclos, luego para

  Implementar con Framer Motion animate={{ opacity: \[0.7, 1, 0.7\] }} repeat: 2

\- Email y links → fade in con stagger 100ms

\- Glow radial → fade in lento 1000ms

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FOOTER (components/ui/Footer.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT:

\- border-top: 1px solid rgba(255,255,255,0.06)

\- Padding: 32px 0

\- Flex, justify-between, align-center

CONTENIDO:

\- Izquierda: "wilmerandrade.dev"  → Inter 400, color rgba(255,255,255,0.3), font-size 0.875rem

\- Derecha: "© 2025 Wilmer Andrade" → mismo estilo

MOBILE: los dos textos en columna, centrados

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

VERIFICACIÓN CV DOWNLOAD

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

El CV se descarga desde DOS puntos del sitio. Verifica que ambos tengan el atributo correcto:

1\. Hero (Hero.tsx) — CTA secundario:

   \<a href="/cv/Wilmer\_Andrade\_CV.pdf" download="Wilmer\_Andrade\_CV.pdf"\>

     ↓ Descargar CV

   \</a\>

2\. About (About.tsx) — al final del texto:

   \<a href="/cv/Wilmer\_Andrade\_CV.pdf" download="Wilmer\_Andrade\_CV.pdf"\>

     ↓ Descargar CV

   \</a\>

El archivo debe estar en /public/cv/Wilmer\_Andrade\_CV.pdf

Si el archivo no existe todavía, agregar un comentario en el código y en el README indicando que debe colocarse ahí antes del deploy.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

METADATA Y SEO FINAL (app/layout.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Verificar que layout.tsx tenga:

export const metadata \= {

  title: 'Wilmer Andrade — Diseñador Gráfico & Desarrollador Web',

  description: 'Portafolio de Wilmer Andrade. Diseñador gráfico y desarrollador web en Santiago, Chile. Especialista en UI/UX, desarrollo frontend y campañas digitales.',

  keywords: \['diseñador gráfico Chile', 'desarrollador web Santiago', 'diseñador UI/UX Chile', 'desarrollador frontend freelance Chile', 'FuTek Studio'\],

  openGraph: {

    title: 'Wilmer Andrade — Diseño & Desarrollo',

    description: 'Diseñador gráfico y desarrollador web. Santiago, Chile.',

    url: 'https://wilmerandrade.dev',

    siteName: 'Wilmer Andrade',

    locale: 'es\_CL',

    type: 'website',

  }

}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ENTREGABLE ESPERADO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Muéstrame el plan antes de generar código.

CHECKLIST DE SALIDA:

□ Glow radial de Contact hace simetría visual con el Hero

□ "Hablemos." hace pulso 2 ciclos y para — no loop infinito

□ Links de contacto abren en nueva pestaña (target="\_blank" \+ rel="noopener noreferrer")

□ Ambos botones de descarga de CV tienen href y atributo download correctos

□ Metadata de OpenGraph completa en layout.tsx

□ Footer responsive

□ npm run build pasa sin errores

---

## AGENTE 5 — Panel Admin

### CRUD de proyectos con Supabase Auth

Eres el agente del panel de administración. Tu trabajo es completamente

separado del sitio público — construyes la interfaz privada para que

Wilmer pueda gestionar sus proyectos sin tocar código.

Lee CONTEXT.md y el PRD sección 6 antes de comenzar.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXTO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Auth: Supabase Auth — solo el email wilmerandradev@gmail.com tiene acceso

Rutas: /admin (dashboard), /admin/login, /admin/new

Diseño del panel: utilitario — fondo \#F8F9FA, Inter, colores funcionales

NO uses el estilo glass/dark del sitio público — el panel es deliberadamente diferente para que sea claro que es el área de administración

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MIDDLEWARE (app/admin/middleware.ts o middleware.ts en raíz)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

\- Usar @supabase/ssr para leer la sesión desde las cookies

\- Si la ruta empieza por /admin (excepto /admin/login) y no hay sesión → redirect a /admin/login

\- Si hay sesión y está en /admin/login → redirect a /admin

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LOGIN (/admin/login/page.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Formulario simple:

\- Input email (type="email")

\- Input password (type="password")

\- Botón "Entrar"

\- Llamar a supabase.auth.signInWithPassword()

\- En éxito: redirect a /admin

\- En error: mostrar mensaje "Credenciales incorrectas"

\- Diseño centrado, card blanca con sombra suave, logo/nombre "Panel — wilmerandrade.dev"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DASHBOARD (/admin/page.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

HEADER del panel:

\- "wilmerandrade.dev — Panel Admin" en texto, botón "Cerrar sesión" a la derecha

\- Cerrar sesión: supabase.auth.signOut() → redirect a /admin/login

CUERPO:

\- Título "Proyectos" \+ botón "+ Agregar proyecto" (link a /admin/new)

\- Tabla o lista de todos los proyectos (publicados Y borradores)

CADA FILA DE PROYECTO:

| Imagen (40x40 thumbnail) | Título | Categoría | Orden | Estado | Acciones |

\- Estado: badge verde "PUBLICADO" o gris "BORRADOR"

\- Acciones:

  \* Toggle publicar/despublicar (llamada a Supabase, actualiza UI sin recargar)

  \* Botón "Eliminar" → abre modal de confirmación

MODAL DE CONFIRMACIÓN (eliminar):

\- "¿Eliminar \[nombre del proyecto\]? Esta acción no se puede deshacer."

\- Botones: "Cancelar" y "Eliminar" (rojo)

\- Al confirmar:

  1\. Si hay image\_url → eliminar de Supabase Storage bucket "project-images"

  2\. Eliminar registro de la tabla projects

  3\. Actualizar lista sin recargar página

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FORMULARIO NUEVO PROYECTO (/admin/new/page.tsx)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CAMPOS:

title (requerido)

  → input type="text", placeholder "Nombre del proyecto"

category (requerido)

  → select con opciones predefinidas:

    "SaaS / Desarrollo"

    "App / Desarrollo"  

    "Web / Desarrollo"

    "Diseño / Publicidad"

    "Agencia / Branding"

    \+ opción "Otro (escribir)" que habilita un input texto

description

  → textarea, máx 150 caracteres

  → Contador visible: "X / 150 caracteres"

stack (tags)

  → Input texto \+ botón "Agregar" o Enter para agregar tag

  → Cada tag muestra × para eliminar

  → Estado local: string\[\]

image

  → input type="file", accept="image/\*"

  → Preview de la imagen seleccionada antes de subir

  → Al guardar: sube a Supabase Storage bucket "project-images"

     con nombre: \`${Date.now()}\_${filename}\`

  → Guarda la URL pública en image\_url

link

  → input type="url", placeholder "https://..."

published

  → toggle/checkbox, label "Publicar inmediatamente"

  → default: false

order

  → input type="number", default: 0

  → Nota: número menor \= aparece antes en el grid

BOTONES:

\- "Guardar proyecto" → inserta en Supabase → redirect a /admin con mensaje de éxito

\- "Cancelar" → link a /admin sin guardar

VALIDACIÓN:

\- title: requerido, mínimo 2 caracteres

\- description: máximo 150 caracteres (bloquear si supera)

\- link: si está relleno, debe ser URL válida

\- Mostrar errores inline bajo cada campo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUPABASE SQL — ejecutar en Supabase Dashboard

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Incluir este SQL como comentario en README o como archivo /supabase/schema.sql:

create table projects (

  id          uuid        default gen\_random\_uuid() primary key,

  title       text        not null,

  category    text        not null,

  description text,

  stack       text\[\]      default '{}',

  image\_url   text,

  link        text,

  published   boolean     default false,

  "order"     integer     default 0,

  created\_at  timestamptz default now()

);

alter table projects enable row level security;

create policy "public\_read\_published"

  on projects for select

  using (published \= true);

create policy "admin\_full\_access"

  on projects for all

  using (auth.role() \= 'authenticated');

\-- Storage bucket (crear manualmente en Supabase Dashboard → Storage)

\-- Nombre: project-images

\-- Público: sí (para que las URLs sean accesibles sin auth)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ENTREGABLE ESPERADO

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Muéstrame el plan de las 3 rutas del panel antes de generar código.

CHECKLIST DE SALIDA:

□ Middleware redirige correctamente en ambas direcciones

□ Login muestra error útil si las credenciales son incorrectas

□ Toggle publicar/despublicar actualiza la UI sin recargar

□ Modal de confirmación antes de eliminar

□ Eliminar borra también la imagen de Storage

□ Formulario valida todos los campos antes de guardar

□ Preview de imagen antes de subir

□ Contador de caracteres en description

□ El panel NO usa estilos glass ni dark — es deliberadamente utilitario

□ npm run build pasa sin errores

---

## NOTAS GENERALES PARA TODOS LOS AGENTES

ANTES DE EMPEZAR CUALQUIER AGENTE:

1\. Leer el PRD completo (PRD\_wilmerandrade\_v2.md)

2\. Leer CONTEXT.md en la raíz del proyecto

3\. Mostrar plan antes de generar código — siempre

4\. Esperar aprobación antes de proceder

REGLAS DE CÓDIGO:

\- TypeScript estricto — sin any implícito

\- Componentes funcionales con tipos explícitos en props

\- No usar useEffect para fetching — usar Server Components de Next.js donde sea posible

\- Imágenes siempre con next/image, nunca \<img\>

\- Links externos: siempre target="\_blank" rel="noopener noreferrer"

\- Sin console.log en código de producción

REGLAS DE DISEÑO (todos los agentes):

\- Paleta SOLO: \#040813, \#FFFFFF, \#0033FF \+ variaciones de opacidad

\- Glass: usar SOLO las clases .glass-panel y .glass-panel-accent definidas en globals.css

\- border-radius: 16px en paneles, 12px en imágenes — nunca 0, nunca más de 16px

\- Sin gradientes de color — solo el glow radial azul definido en CONTEXT.md

\- prefers-reduced-motion: todos los motion.div deben respetar este media query

ARCHIVOS QUE DEBEN EXISTIR ANTES DEL DEPLOY:

\- /public/images/wilmer.jpg

\- /public/cv/Wilmer\_Andrade\_CV.pdf

\- .env.local con las variables de Supabase  
