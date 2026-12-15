# Portafolio personal

Portafolio bilingüe (ES/EN) con modo claro/oscuro, galería de proyectos con filtros y página de detalle por proyecto. Hecho con **React + TypeScript + Vite + Tailwind CSS** y listo para **GitHub Pages**.

## Probar en local

Requisitos: [Node.js](https://nodejs.org) 20.19+ (incluye npm).

```bash
npm install        # instala dependencias (solo la primera vez)
npm run dev        # servidor de desarrollo con recarga en caliente → http://localhost:5173
npm run build      # genera la versión final en /dist
npm run preview    # sirve /dist tal como quedará publicado → http://localhost:4173
npm run lint       # revisa el código con ESLint
```

## Editar tu contenido

Todo tu contenido está en `src/data/`. No necesitas tocar los componentes.

| Archivo | Qué contiene |
|---|---|
| `src/data/profile.ts` | Nombre, rol, bio, ubicación, correo, redes, CV, idiomas, cifras |
| `src/data/skills.ts` | Tecnologías por categoría y habilidades blandas |
| `src/data/projects.ts` | Proyectos (galería y página de detalle) |
| `src/data/experience.ts` | Experiencia, formación y certificaciones |
| `src/data/tech.ts` | Catálogo de logos de tecnologías (añade aquí las que falten) |
| `src/i18n/ui.ts` | Textos fijos de la interfaz (menú, botones…) |
| `src/index.css` | Colores (cambia `--accent` para otro color principal) |
| `index.html` | Título y descripción para Google y redes sociales |

Archivos en `public/`:

- `public/cv/CV_ES.pdf` y `public/cv/CV_EN.pdf`: **reemplázalos por tu CV real** (los actuales son de ejemplo).
- `public/projects/<slug>/`: capturas de cada proyecto. Formato 16:10 recomendado (p. ej. 1600×1000), en `.webp`, `.png` o `.jpg`. Actualiza las rutas en `projects.ts`.
- `public/og-image.png`: imagen de 1200×630 que se ve al compartir el enlace en LinkedIn o WhatsApp.
- `public/favicon.svg`: icono de la pestaña (cambia las iniciales).
- Foto de perfil: colócala en `public/` (p. ej. `avatar.jpg`) y pon `photo: 'avatar.jpg'` en `profile.ts`.

### Formulario de contacto

Por defecto, el formulario abre el programa de correo del visitante con el mensaje ya escrito. Si quieres recibir los mensajes sin que salgan de la página, crea un formulario gratuito en [Formspree](https://formspree.io) y pega su ID en `formspreeId` en `profile.ts`.

## Publicar en GitHub Pages

1. Instala [Git](https://git-scm.com/download/win) y crea un repositorio en GitHub.
   - Si lo llamas `tu-usuario.github.io`, la web quedará en `https://tu-usuario.github.io/`.
   - Con cualquier otro nombre quedará en `https://tu-usuario.github.io/nombre-repo/`. Ambos funcionan sin cambiar nada.
2. Sube el código:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/nombre-repo.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` compila y publica el sitio. Cada `git push` a `main` lo actualiza (pestaña **Actions** para ver el progreso).

## Estructura

```
src/
├─ data/        ← tu contenido
├─ i18n/        ← idioma (ES/EN)
├─ theme/       ← modo claro/oscuro
├─ components/  ← piezas reutilizables (Navbar, ProjectCard, Lightbox…)
├─ sections/    ← secciones del inicio (Hero, About, Skills…)
└─ pages/       ← páginas (Inicio, Proyectos, Detalle, 404)
```

Las URLs usan `#` (por ejemplo `/#/projects/gestor-inventario`) porque GitHub Pages solo sirve archivos estáticos; así cualquier enlace funciona al recargar o compartirlo.
