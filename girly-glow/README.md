# Girly Glow by Lizzy — Sitio Web Premium

Sitio web estático de una página para estética de belleza premium.
Diseño luxury minimal + clean girl aesthetic.

---

## Estructura del proyecto

```
girly-glow/
│
├── index.html                  ← Página principal
│
├── css/
│   ├── variables.css           ← Tokens de diseño (colores, tipografía, radios, etc.)
│   ├── base.css                ← Reset, estilos globales, botones compartidos
│   ├── cursor.css              ← Cursor personalizado
│   ├── nav.css                 ← Navbar + menú móvil + floating CTA
│   ├── hero.css                ← Sección hero fullscreen
│   ├── services.css            ← Tarjetas de servicios glassmorphism
│   ├── about.css               ← Sección filosofía / nosotras
│   ├── gallery.css             ← Grid antes & después estilo Pinterest
│   ├── testimonials.css        ← Tarjetas de testimonios
│   ├── instagram.css           ← Grid editorial de Instagram
│   ├── booking.css             ← Formulario de reserva
│   ├── footer.css              ← Footer oscuro
│   ├── animations.css          ← Keyframes + sistema scroll-reveal
│   └── responsive.css          ← Breakpoints mobile/tablet/desktop
│
├── js/
│   ├── cursor.js               ← Lógica del cursor personalizado (lerp)
│   ├── nav.js                  ← Scroll effects + menú hamburguesa
│   ├── animations.js           ← IntersectionObserver para scroll reveal
│   └── form.js                 ← Validación + submit del formulario
│
└── assets/
    └── (agrega aquí imágenes, logos, íconos)
```

---

## Paleta de colores

| Token            | Valor     | Uso                          |
|------------------|-----------|------------------------------|
| `--sage`         | `#b5c9b0` | Acentos principales          |
| `--sage-light`   | `#cddac9` | Fondos suaves                |
| `--sage-pale`    | `#e8f0e6` | Backgrounds secciones        |
| `--mint`         | `#d4e8d4` | Cards y degradados           |
| `--mint-soft`    | `#eaf4ea` | Hero y booking               |
| `--beige`        | `#f2ede6` | Fondos neutros               |
| `--beige-warm`   | `#ede5d8` | Testimonials                 |
| `--bone`         | `#faf7f2` | Color base del body          |
| `--gold`         | `#c9a96e` | Dorado principal / CTA       |
| `--gold-light`   | `#e0c99a` | Degradados gold suaves       |
| `--gold-pale`    | `#f5eddb` | Fondos dorados               |
| `--nude`         | `#e8d5c4` | Complementario cálido        |
| `--nude-warm`    | `#d4b89a` | Botones secundarios          |

---

## Tipografía

- **Cormorant Garamond** — Títulos, citas, serif elegante (300, 400, italic)
- **Jost** — Cuerpo de texto, etiquetas, sans-serif minimalista (200–500)

Ambas se cargan desde Google Fonts en `index.html`.

---

## Secciones

1. **Hero** — Fullscreen con orbs flotantes, logo SVG, título animado y scroll indicator
2. **Servicios** — 5 tarjetas glassmorphism (Faciales, Skincare, Lashes, Nails, Glow)
3. **Nosotras** — Layout asimétrico con composición visual, badge flotante y valores
4. **Galería** — Grid tipo Pinterest con efecto zoom en hover
5. **Testimonios** — 3 tarjetas flotantes con estrellas y glassmorphism
6. **Instagram** — Grid 6 celdas editorial con overlay en hover
7. **Reserva** — Formulario de cita con validación y feedback animado
8. **Footer** — Fondo oscuro con links, redes sociales y barra inferior

---

## Cómo personalizar

### Agregar imágenes reales
Reemplaza los `<div class="gallery-placeholder">` con etiquetas `<img>`:
```html
<img src="assets/before-after-1.jpg" alt="Antes y después facial" />
```

### Conectar el formulario
En `js/form.js`, busca el comentario `INTEGRATION POINT` y reemplaza
la simulación con tu servicio real:

```js
// Formspree (gratuito):
await fetch('https://formspree.io/f/TU_ID', {
  method: 'POST',
  body: new FormData(form),
  headers: { 'Accept': 'application/json' }
});
```

### Cambiar el handle de Instagram
En `index.html`, busca `@girlyglow.lizzy` y actualiza con el real.

### Cambiar colores
Todos los colores están en `css/variables.css`. Solo modifica ahí.

---

## Características técnicas

- ✅ HTML5 semántico
- ✅ CSS custom properties (variables)
- ✅ Cursor personalizado con animación lerp
- ✅ Navbar scroll con glassmorphism
- ✅ Menú hamburguesa animado (móvil)
- ✅ Floating CTA button
- ✅ IntersectionObserver scroll reveal
- ✅ Validación de formulario sin dependencias
- ✅ Soporte `prefers-reduced-motion`
- ✅ Mobile-first responsive (320px → ∞)
- ✅ Sin frameworks ni dependencias externas
- ✅ Listo para subir a Netlify, Vercel o GitHub Pages

---

## Despliegue

### Netlify (recomendado)
1. Sube la carpeta `girly-glow/` a GitHub
2. Conecta el repo en netlify.com
3. Build command: *(vacío)*, Publish directory: `/`

### GitHub Pages
1. Sube a un repo público
2. Settings → Pages → Source: `main` branch / `root`

### Vercel
```bash
npx vercel --cwd girly-glow
```

---

*Hecho con amor para Girly Glow by Lizzy ✦*
