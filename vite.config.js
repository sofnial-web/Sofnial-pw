import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;

/**
 * Inclusión de parciales HTML en tiempo de compilación.
 * Uso en cualquier página:  <!-- @include partials/header.html -->
 * Evita duplicar cabecera y pie sin añadir dependencias.
 */
function htmlPartials() {
  const pattern = /<!--\s*@include\s+([\w./-]+)\s*-->/g;
  return {
    name: 'sofnial-html-partials',
    enforce: 'pre',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(pattern, (_, file) =>
          readFileSync(resolve(root, file), 'utf-8')
        );
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

export default defineConfig({
  plugins: [htmlPartials()],
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 aún usa sintaxis que Dart Sass marca como obsoleta.
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        avisoLegal: resolve(root, 'aviso-legal.html'),
        privacidad: resolve(root, 'privacidad.html'),
        cookies: resolve(root, 'cookies.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
});
