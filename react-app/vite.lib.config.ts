import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Library build: exposes mount()/unmount() as an ES module for the Angular host.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: 'src/remote.tsx',
      formats: ['es'],
      fileName: () => 'react-app.js',
      cssFileName: 'react-app',
    },
  },
})
