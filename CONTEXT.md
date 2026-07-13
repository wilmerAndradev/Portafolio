# CONTEXT.md — wilmerandrade.dev

"Reading this as: personal portfolio for Wilmer Andrade (creative/tech recruiters & clients), with an electric dark glass tech language, leaning toward custom sans-serif display + scroll-driven/booting animation + GSAP and Framer Motion for premium narrative motion."

## Diales de Diseño
- DESIGN_VARIANCE: 8
- MOTION_INTENSITY: 7
- VISUAL_DENSITY: 4

## Sistema de Diseño

### Paleta de Colores
- Fondo base: `#030712` (flat, no degradado de fondo)
- Texto principal: `#FFFFFF`
- Acento eléctrico: `#0052FF` (azul eléctrico vibrante)
- Fondo Glassmorphism: `rgba(255, 255, 255, 0.04)`
- Bordes Glassmorphism: `rgba(255, 255, 255, 0.08)` (o `border-white/10` para refracción)
- Glow radial: `rgba(0, 82, 255, 0.08)` de fondo

### Tipografía (Google Fonts)
- Títulos y Labels: `Space_Grotesk` (Pesos: 500, 700)
- Párrafos y Cuerpo: `Inter` (Pesos: 400, 500)

### Clases utilitarias en CSS
- `.glass-panel`:
  ```css
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08); /* border-white/10 */
  border-radius: 16px;
  ```
- `.glass-panel-accent`:
  ```css
  border-color: rgba(0, 82, 255, 0.4);
  box-shadow: 0 0 40px rgba(0, 82, 255, 0.12),
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
  ```
- `.glow-radial`:
  ```css
  background: radial-gradient(
    ellipse 60% 50% at 50% 0%,
    rgba(0, 82, 255, 0.08) 0%,
    transparent 70%
  );
  ```

### Reglas de Animación
- Utilizar Framer Motion (`whileInView`) para animaciones eficientes.
- Respetar siempre `prefers-reduced-motion`.
- Límite de eyebrows: Máximo 1 eyebrow por cada 3 secciones.
