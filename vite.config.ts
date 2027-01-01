import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins:[react(),{
    name:'reviewer-production-csp',
    apply:'build',
    transformIndexHtml(){return [{tag:'meta',attrs:{'http-equiv':'Content-Security-Policy',content:"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'"},injectTo:'head-prepend'}]}
  }],
  publicDir:false,build:{outDir:'build'},server:{host:'127.0.0.1',port:3000},preview:{host:'127.0.0.1'}
})
