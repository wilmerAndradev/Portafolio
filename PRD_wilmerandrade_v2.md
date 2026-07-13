# PRD — wilmerandrade.dev

## Portafolio Personal con Panel Admin

Documento de producto. Define qué se construye, cómo se ve y cómo funciona. No incluye prompts de agentes — esos están en MASTER\_PROMPTS.md.

**Versión:** 2.0 — Estilo Dark Glass Tech **Última actualización:** 2025

---

## 1\. VISIÓN

Un portafolio personal que funciona como obra en sí misma. No una landing page con secciones — un sitio con personalidad visual tech, motion narrativo y capacidad de autoadministración. El diseño comunica criterio antes de que el visitante lea una sola línea.

**Objetivo principal:** Que quien llega quiera contactar a Wilmer en menos de 2 minutos de navegación.

### Datos del proyecto

| Campo | Valor |
| :---- | :---- |
| Dominio | wilmerandrade.dev |
| Deploy | Vercel |
| Propietario | Wilmer Andrade |
| Email | [wilmerandradev@gmail.com](mailto:wilmerandradev@gmail.com) |
| GitHub | github.com/wilmerAndradev |
| LinkedIn | linkedin.com/in/wilmerandrade |

### Audiencia objetivo

| Perfil | Lo que necesita ver |
| :---- | :---- |
| Cliente potencial (marca / empresa) | Proyectos reales, criterio visual, capacidad de ejecución |
| Reclutador / HR | Stack técnico, experiencia, modo de trabajo |

---

## 2\. STACK TÉCNICO

| Capa | Tecnología |
| :---- | :---- |
| Framework | Next.js 14 (App Router) |
| Estilos | Tailwind CSS |
| Animaciones | Framer Motion |
| Base de datos | Supabase (PostgreSQL) |
| Auth panel admin | Supabase Auth |
| Storage imágenes | Supabase Storage |
| Deploy | Vercel |
| Tipografía | next/font — Space Grotesk \+ Inter |

---

## 3\. SISTEMA DE DISEÑO

### 3.1 Estética — Dark Glass Tech

El sitio vive en un espacio oscuro profundo. Los componentes flotan como paneles de vidrio iluminados desde dentro. El azul eléctrico aparece con moderación como fuente de luz — no como color de relleno.

**Referencia conceptual:** interfaz de sistema operativo futurista. Oscuro, preciso, con sensación de profundidad. Sofisticado sin ser frío.

### 3.2 Paleta — 3 colores

| Rol | HEX | Uso |
| :---- | :---- | :---- |
| Fondo base | \#040813 | Fondo de página, nav, footer |
| Blanco | \#FFFFFF | Texto principal, bordes sutiles |
| Azul eléctrico | \#0033FF | Acento, glows, CTAs, highlights |

**Derivados permitidos** (variaciones de opacidad, no colores nuevos):

- rgba(255, 255, 255, 0.04) → relleno de paneles glass  
- rgba(255, 255, 255, 0.08) → borde de paneles glass  
- rgba(255, 255, 255, 0.5) → texto secundario / metadata  
- rgba(0, 51, 255, 0.12) → glow de fondo en elementos destacados  
- rgba(0, 51, 255, 0.6) → glow en hover states

### 3.3 Glassmorphism — Reglas exactas

/\* Panel glass estándar \*/

background: rgba(255, 255, 255, 0.04);

backdrop-filter: blur(20px);

\-webkit-backdrop-filter: blur(20px);

border: 1px solid rgba(255, 255, 255, 0.08);

border-radius: 16px;

/\* Panel glass con acento azul (hover / destacado) \*/

border-color: rgba(0, 51, 255, 0.4);

box-shadow: 0 0 40px rgba(0, 51, 255, 0.12), 

            inset 0 1px 0 rgba(255, 255, 255, 0.1);

/\* Glow radial de fondo (hero, sección contact) \*/

background: radial-gradient(

  ellipse 60% 50% at 50% 0%,

  rgba(0, 51, 255, 0.08) 0%,

  transparent 70%

);

**Dónde aplica glassmorphism:**

- Tarjetas de proyectos (Work)  
- Panel del Hero (nombre \+ título flotando)  
- Tags de stack  
- Botón CTA principal  
- Panel admin (cards de proyecto)

**Dónde NO aplica:**

- Fondo de secciones (siempre \#040813 plano)  
- Tipografía oversized de títulos de sección  
- Footer

### 3.4 Tipografía

| Rol | Fuente | Peso | Uso |
| :---- | :---- | :---- | :---- |
| Display / Títulos | Space Grotesk | 700–800 | Títulos de sección, hero statement |
| Cuerpo | Inter | 400–500 | Párrafos, descripciones |
| Labels / Metadata | Space Grotesk | 500 | Uppercase, letter-spacing 0.15em |

**Escala de tamaños clave:**

- Hero statement: clamp(3.5rem, 8vw, 9rem)  
- Títulos de sección: clamp(2.5rem, 5vw, 5rem)  
- Subtítulos: clamp(1.1rem, 2vw, 1.5rem)  
- Cuerpo: 1rem / 1.125rem  
- Labels: 0.75rem

### 3.5 Motion Design

**Principios:**

- Animaciones responden al scroll o a acciones del usuario — nunca loops automáticos  
- Cada sección tiene su propio reveal — no todos iguales  
- Microinteracciones en hover: 150–200ms, con propósito  
- prefers-reduced-motion siempre respetado

**Sistema de motion por sección:**

| Sección | Tipo | Detalle |
| :---- | :---- | :---- |
| Hero | Load animation | Stagger de palabras: fade \+ translateY(20px), 120ms entre cada una |
| Work | Scroll reveal \+ hover | Cards: fade \+ scale(0.98)→scale(1) al entrar. Hover: glow azul aparece |
| Stack | Scroll reveal stagger | Cada bloque entra con 80ms de diferencia |
| Process | Scroll-triggered activation | Cada step se "activa" al entrar al viewport (borde azul \+ texto brightens) |
| About | Scroll reveal | Fade \+ slide desde izquierda, foto y texto con delay entre sí |
| Contact | Scroll reveal \+ pulse | "Hablemos." con pulso azul sutil, 2–3 ciclos, para |

---

## 4\. ARQUITECTURA

### 4.1 Rutas

/               → Sitio público one-page

/admin          → Panel admin (protegido, redirect a /admin/login si no hay sesión)

/admin/login    → Login del panel

/admin/new      → Formulario nuevo proyecto

### 4.2 Estructura de carpetas

wilmerandrade-portfolio/

├── app/

│   ├── page.tsx                    → One-page: importa todas las secciones

│   ├── layout.tsx                  → Metadata SEO, fuentes, providers

│   ├── globals.css                 → Variables CSS, reset, utilidades glass

│   └── admin/

│       ├── middleware.ts            → Protege /admin con Supabase session

│       ├── page.tsx                → Dashboard: lista de proyectos

│       ├── login/

│       │   └── page.tsx            → Formulario login

│       └── new/

│           └── page.tsx            → Formulario nuevo proyecto

│

├── components/

│   ├── sections/

│   │   ├── Hero.tsx

│   │   ├── Work.tsx

│   │   ├── Stack.tsx

│   │   ├── Process.tsx

│   │   ├── About.tsx

│   │   └── Contact.tsx

│   ├── ui/

│   │   ├── NavBar.tsx

│   │   ├── Footer.tsx

│   │   ├── ProjectCard.tsx

│   │   └── GlassPanel.tsx          → Componente reutilizable del panel glass

│   └── admin/

│       ├── ProjectList.tsx

│       └── ProjectForm.tsx

│

├── lib/

│   ├── supabase/

│   │   ├── client.ts               → Cliente browser

│   │   └── server.ts               → Cliente server-side

│   └── types.ts                    → Tipos TypeScript globales

│

├── public/

│   ├── images/

│   │   └── wilmer.jpg

│   └── cv/

│       └── Wilmer\_Andrade\_CV.pdf

│

├── CONTEXT.md                      → Tokens, reglas de diseño, convenciones

├── .env.local                      → Variables de entorno (no commitear)

└── .env.local.example              → Template de variables

### 4.3 Variables de entorno

NEXT\_PUBLIC\_SUPABASE\_URL=https://\[proyecto\].supabase.co

NEXT\_PUBLIC\_SUPABASE\_ANON\_KEY=\[anon-key\]

SUPABASE\_SERVICE\_ROLE\_KEY=\[service-role-key\]

---

## 5\. SECCIONES — SITIO PÚBLICO

### NAV

- Sticky, background: rgba(4, 8, 19, 0.8), backdrop-filter: blur(12px)  
- Border-bottom: 1px solid rgba(255,255,255,0.06) — aparece al hacer scroll (no visible en top)  
- Izquierda: "WA" en Space Grotesk 700  
- Derecha: Work · Stack · Process · About · Contacto  
- Hover en links: color \#0033FF, transición 150ms  
- Mobile: hamburger → menú full-width con fondo \#040813 sólido

---

### SECCIÓN 1 — HERO

**Concepto:** Layout dos columnas. Izquierda: tres palabras oversized que definen lo que hace Wilmer. Derecha: foto personal con panel glass encima conteniendo nombre, tagline y CTAs. El glow azul radial sutil crea profundidad detrás de la foto.

**Layout (grid 2 columnas, 55% izquierda / 45% derecha):**

\[glow radial azul muy sutil, centrado hacia la derecha donde está la foto\]

COLUMNA IZQUIERDA                    COLUMNA DERECHA

─────────────────────                ──────────────────────────────────

DISEÑO.          ← blanco            \[foto de Wilmer, border-radius 12px\]

DESARROLLO.      ← blanco

AUTOMATIZACIÓN.    ← color \#0033FF     \[panel glass flotante sobre la foto\]

                                       Wilmer Andrade

                                       Diseñador Gráfico & Desarrollador Web

                                       Santiago, Chile · Disponible

                                     \[/panel\]

                                     "Convierto ideas en proyectos reales

                                      — del concepto al mundo real."

                                     ← tagline debajo del panel, Inter 400

                                     \[Ver proyectos →\]  \[↓ Descargar CV\]

**Tipografía de las tres palabras:**

- Space Grotesk 800, clamp(3.5rem, 7vw, 8rem)  
- "DISEÑO." y "DESARROLLO." → \#FFFFFF  
- "INTELIGENCIA." → \#0033FF  
- Apiladas verticalmente, alineadas a la izquierda  
- Line-height ajustado: 0.9 para que queden compactas y monumentales

**Foto (columna derecha):**

- next/image, border-radius: 12px  
- Ocupa el alto del hero, object-fit: cover, object-position: top  
- Glow azul radial detrás: box-shadow: 0 0 120px rgba(0,51,255,0.1) en el contenedor

**Panel glass sobre la foto (posición absoluta, parte inferior de la foto):**

- Clase .glass-panel, padding 20px  
- "Wilmer Andrade" → Space Grotesk 700  
- "Diseñador Gráfico & Desarrollador Web" → Inter 400, opacidad 80%  
- "Santiago, Chile · Disponible para proyectos" → Inter 400, opacidad 50%, font-size pequeño

**Tagline (debajo del panel, fuera de la foto):**

*Convierto ideas en proyectos reales — del concepto al mundo real.*

- Inter 400, 1rem, rgba(255,255,255,0.6), máx 320px de ancho

**CTAs:**

- Ver proyectos → — panel glass con borde, hover: borde azul \+ glow  
- ↓ Descargar CV — texto con underline azul, href="/cv/Wilmer\_Andrade\_CV.pdf" download

**Animación de entrada (Framer Motion):**

1. Glow de fondo: fade in lento (800ms)  
2. "DISEÑO." → fade \+ translateY(20px→0), delay 0ms  
3. "DESARROLLO." → mismo, delay 120ms  
4. "AUTOMATIZACIÓN.." → mismo, delay 240ms  
5. Foto columna derecha → fade in \+ scale(0.98→1), delay 200ms  
6. Panel glass sobre foto → fade in, delay 400ms  
7. Tagline → fade in, delay 500ms  
8. CTAs → fade in, delay 600ms

**Responsive:**

- Mobile/Tablet: layout en columna — palabras arriba, foto \+ panel \+ tagline \+ CTAs abajo  
- Las tres palabras reducen con clamp (mínimo 3rem)  
- CTAs apilados full-width en mobile

---

### SECCIÓN 2 — WORK

**Concepto:** Grid de tarjetas glass. Cada proyecto flota sobre el fondo oscuro. El glow azul aparece en hover como si el panel se iluminara desde dentro.

**Tarjeta (ProjectCard):**

┌─────────────────────────────────────────┐  ← glass panel, border-radius 16px

│                                         │

│  \[Screenshot 16:9, border-radius 12px\]  │

│                                         │

│  CATEGORÍA                              │  ← label, uppercase, opacidad 50%

│  Nombre del Proyecto                    │  ← Space Grotesk 700

│  Descripción corta, máx 2 líneas        │  ← Inter 400

│                                         │

│  \[Next.js\]  \[Supabase\]  \[FastAPI\]       │  ← tags glass pequeños

│                                  Ver →  │  ← hover: color azul

└─────────────────────────────────────────┘

**Hover state:**

border-color: rgba(0, 51, 255, 0.5);

box-shadow: 0 0 60px rgba(0, 51, 255, 0.12),

            0 20px 40px rgba(0, 0, 0, 0.4);

transform: translateY(-4px);

transition: all 200ms ease;

**Grid:**

- Desktop: 2 columnas. Proyecto 1 (PriceScout) ocupa ambas columnas — featured  
- Tablet: 2 columnas iguales  
- Mobile: 1 columna

**Proyectos (orden fijo inicial):**

| \# | Proyecto | Categoría | Stack |
| :---- | :---- | :---- | :---- |
| 1 ★ | PriceScout Chile | SaaS / Desarrollo | Next.js, FastAPI, Supabase |
| 2 | FuTek Studio Landing | Agencia / Branding | Next.js, GSAP |
| 3 | Campaña Silk \#1 | Diseño / Publicidad | Illustrator, After Effects |
| 4 | Elite Moto | Web / Desarrollo | *(confirmar)* |
| 5 | RetroPaint Studio | App / Desarrollo | React, TypeScript, Zustand |
| 6 | Campaña Silk \#2 | Diseño / Publicidad | Illustrator, After Effects |

★ El proyecto featured ocupa el ancho completo del grid  
Proyecto 7 (app financiera IA) se agrega desde el panel admin cuando esté lista

**Datos:** fetch desde Supabase, solo published \= true, ordenado por order ASC. Skeleton loader mientras carga.

---

### SECCIÓN 3 — STACK

**Concepto:** Lista tipográfica editorial. Cuatro bloques de disciplinas. Sin pills, sin íconos, sin barras de progreso. La densidad del texto ES el statement.

STACK                                ← título oversized

DESARROLLO WEB

Next.js — React — TypeScript — JavaScript — HTML5 · CSS3

Tailwind CSS — FastAPI — Supabase — APIs REST — WordPress

DISEÑO

Figma — Adobe Illustrator — Adobe Photoshop — Adobe After Effects

UI/UX — Branding — Identidad Visual — Diseño Publicitario

PLATAFORMAS & HERRAMIENTAS

Shopify Enterprise — Vercel — GitHub — VS Code

IA & AUTOMATIZACIÓN

Claude API — ChatGPT API — Gemini API

GPTs personalizados — Flujos multi-agente — Antigravity

**Animación:** reveal escalonado por bloque, stagger 80ms, whileInView de Framer Motion.

---

### SECCIÓN 4 — PROCESS

**Concepto:** 4 pasos. Al hacer scroll, cada step se activa secuencialmente. En reposo: texto con opacidad reducida, sin borde. Al activarse: borde izquierdo azul aparece, texto a opacidad 100%.

CÓMO TRABAJO                         ← título oversized

01  ENTENDER

    Antes de abrir un editor, entiendo el problema.

    Briefing, contexto, objetivos reales — no supuestos.

02  DISEÑAR

    Criterio visual primero. El diseño no es decoración,

    es la primera capa de comunicación.

03  CONSTRUIR

    Código limpio, componentes reusables, deploy real.

    No prototipos — producción.

04  ITERAR

    Nada está terminado en el primer release.

    El trabajo mejora con feedback real.

**Estado reposo:** número en rgba(0,51,255,0.2), texto en rgba(255,255,255,0.4), sin borde izquierdo **Estado activo:** número en \#0033FF, texto en \#FFFFFF, border-left: 2px solid \#0033FF

---

### SECCIÓN 5 — ABOUT

**Concepto:** La sección más humana del sitio. Foto con panel glass de fondo. Texto directo, primera persona. Botón de descarga de CV al final.

**Layout desktop:** foto izquierda (45%) \+ texto derecha (55%)

**Foto:**

- border-radius: 12px  
- Envuelta en un panel glass que le da profundidad  
- Glow azul muy sutil detrás de la foto

**Texto:**

Soy diseñador gráfico y desarrollador web con base en Santiago. Trabajo en la intersección entre diseño y código — no soy solo uno de los dos.

He construido desde campañas publicitarias para marcas de perfumes y sistemas de e-commerce enterprise hasta SaaS de monitoreo de precios y herramientas de automatización. Co-fundé FuTek Studio con la idea de que el diseño y el desarrollo no deberían vivir en silos.

Actualmente integrando IA en flujos de trabajo reales — GPTs personalizados, automatización de procesos y herramientas propias. No como tendencia, sino como ventaja concreta.

**Botón:** ↓ Descargar CV — mismo estilo que en Hero, href="/cv/Wilmer\_Andrade\_CV.pdf" download

**Animación:** foto slide desde izquierda \+ texto slide desde derecha, ambos con whileInView.

---

### SECCIÓN 6 — CONTACT

**Concepto:** Una sola cosa. Frase grande, medio de contacto directo. Sin formulario.

¿Tienes un proyecto?

Hablemos.                            ← "Hablemos." en \#0033FF, oversized

wilmerandradev@gmail.com

GitHub  —  LinkedIn

**Links:**

- Email: mailto:wilmerandradev@gmail.com  
- GitHub: https://github.com/wilmerAndradev  
- LinkedIn: https://linkedin.com/in/wilmerandrade

**Glow de fondo:** radial gradient azul sutil centrado, mismo efecto que el Hero — da simetría al sitio (empieza y termina con glow).

**Animación:** "Hablemos." hace fade in \+ pulso de opacidad azul, 2–3 ciclos, para.

---

### FOOTER

wilmerandrade.dev — 2025  ·  Diseñado y construido por Wilmer Andrade

- border-top: 1px solid rgba(255,255,255,0.06)  
- Texto en rgba(255,255,255,0.3)  
- Sin navegación, sin links extra

---

## 6\. PANEL ADMIN

### Acceso y auth

- URL: /admin  
- Sin sesión → redirect automático a /admin/login  
- Login con Supabase Auth (email \+ password — solo wilmerandradev@gmail.com registrado)  
- Middleware de Next.js protege toda la ruta /admin/\*

### Funcionalidades V1

| Acción | Descripción |
| :---- | :---- |
| Ver proyectos | Lista con estado publicado / borrador |
| Agregar proyecto | Formulario completo |
| Publicar / despublicar | Toggle sin eliminar |
| Eliminar | Confirmación → borra registro \+ imagen en Storage |

### Campos del formulario

| Campo | Tipo | Validación |
| :---- | :---- | :---- |
| title | text | Requerido |
| category | select | Opciones predefinidas \+ opción custom |
| description | textarea | Máx 150 chars, contador visible |
| stack | tags input | Enter para agregar, × para quitar |
| image | file upload | Sube a Supabase Storage project-images |
| link | url | Opcional |
| published | toggle | Default: false |
| order | number | Controla posición en grid |

**Categorías predefinidas:**

- SaaS / Desarrollo  
- App / Desarrollo  
- Web / Desarrollo  
- Diseño / Publicidad  
- Agencia / Branding

### Schema SQL

create table projects (

  id          uuid    default gen\_random\_uuid() primary key,

  title       text    not null,

  category    text    not null,

  description text,

  stack       text\[\]  default '{}',

  image\_url   text,

  link        text,

  published   boolean default false,

  "order"     integer default 0,

  created\_at  timestamptz default now()

);

\-- Row Level Security

alter table projects enable row level security;

\-- Lectura pública: solo proyectos publicados

create policy "public\_read\_published"

  on projects for select

  using (published \= true);

\-- Escritura: solo usuario autenticado

create policy "admin\_full\_access"

  on projects for all

  using (auth.role() \= 'authenticated');

### Diseño del panel

Utilitario, no brutalista ni glass. Fondo \#F8F9FA, tipografía Inter. Colores funcionales:

- Verde \#16A34A → publicado  
- Gris \#6B7280 → borrador  
- Rojo \#DC2626 → eliminar

---

## 7\. SEO & METADATA

// app/layout.tsx

export const metadata \= {

  title: 'Wilmer Andrade — Diseñador Gráfico & Desarrollador Web',

  description: 'Portafolio de Wilmer Andrade. Diseñador gráfico y desarrollador web en Santiago, Chile. Especialista en UI/UX, desarrollo frontend y campañas digitales.',

  keywords: \[

    'diseñador gráfico Chile',

    'desarrollador web Santiago',

    'diseñador UI/UX Chile',

    'desarrollador frontend freelance Chile',

    'FuTek Studio'

  \],

  openGraph: {

    title: 'Wilmer Andrade — Diseño & Desarrollo',

    description: 'Diseñador gráfico y desarrollador web. Santiago, Chile.',

    url: 'https://wilmerandrade.dev',

    siteName: 'Wilmer Andrade',

    locale: 'es\_CL',

    type: 'website',

  }

}

**Reglas SEO:**

- Un solo \<h1\> — en el Hero  
- Alt text en todas las imágenes de proyectos  
- next/image para todas las imágenes (optimización automática)  
- Lazy loading en secciones fuera del viewport inicial

---

## 8\. CHECKLIST DE SALIDA (por agente)

Cada agente debe verificar antes de entregar:

- [ ] Paleta de 3 colores respetada — sin grises intermedios ni colores nuevos  
- [ ] Glassmorphism aplicado con los valores exactos de sección 3.3  
- [ ] border-radius: 16px en paneles, 12px en imágenes — consistente  
- [ ] Motion: sin loops automáticos, prefers-reduced-motion respetado  
- [ ] Responsive verificado en 375px / 768px / 1280px  
- [ ] Contraste WCAG AA: blanco sobre \#040813 ✓ — verificar texto secundario  
- [ ] Sin console.log en código de producción  
- [ ] TypeScript sin errores (tsc \--noEmit)

---

## 9\. NOTAS OPERATIVAS

- **Foto personal:** /public/images/wilmer.jpg — agregar antes de correr Agente 2  
- **CV PDF:** /public/cv/Wilmer\_Andrade\_CV.pdf — agregar antes de Agente 2\. Para actualizar: reemplazar el archivo, sin tocar código  
- **Imágenes de Silk:** screenshots o renders de alta calidad — necesarios antes de Agente 3  
- **Elite Moto:** confirmar si el sitio está live (link externo) o va a GitHub  
- **App financiera IA:** cuando esté lista, se agrega desde el panel admin — sin tocar código  
- **Dominio:** configurar en Vercel → Settings → Domains después del primer deploy exitoso  
- **Supabase Auth:** registrar wilmerandradev@gmail.com manualmente en el dashboard de Supabase antes de usar el panel admin

