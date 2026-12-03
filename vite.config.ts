import { defineConfig } from 'vite';

// base: './' ca build-ul (dist/) să poată fi deschis din orice folder sau de pe GitHub Pages.
export default defineConfig({
  base: './',
  server: { host: true }, // accesibil și de pe tabletă / smart board din aceeași rețea
});
