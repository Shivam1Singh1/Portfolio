import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Bind on all interfaces so the dev server is reachable from the Windows
    // host when Vite runs inside WSL.
    host: true,
    // 5173 is taken by the triptales frontend (which sets strictPort), so this
    // project gets its own port.
    port: 5174,
    // The project lives on the Windows drive (/mnt/d) while Vite runs inside
    // WSL. inotify does not fire across that boundary, so edits made from
    // Windows are invisible to the default watcher and HMR silently stops
    // working. Polling is the only thing that sees them.
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
