import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true,
    // Sin config de hmr: el cliente usa el origen de la página (wss:443
    // detrás del preview público, ws:3000 en local). Fijar host/clientPort
    // aquí rompe uno de los dos accesos.
    watch: {
      // Nunca vigilar dependencias ni un store de pnpm que caiga aquí: son
      // cientos de miles de archivos y agotan los watchers del kernel, que
      // todas las sesiones del servidor comparten.
      ignored: ['**/node_modules/**', '**/.pnpm-store/**'],
    },
  },
  preview: {
    allowedHosts: true,
  },
})
