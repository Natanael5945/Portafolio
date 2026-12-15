import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' = rutas relativas: el build funciona igual en
// https://usuario.github.io/ y en https://usuario.github.io/nombre-repo/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Librerías en archivos separados: el navegador las guarda en caché
        // y no se vuelven a descargar cuando solo cambias tu contenido.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'router', test: /node_modules[\\/]react-router[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'icons', test: /node_modules[\\/](react-icons|lucide-react)[\\/]/ },
          ],
        },
      },
    },
  },
})
