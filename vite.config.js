import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the built site works at https://<username>.github.io/<repo>/
  // without needing to know the repository name.
  base: './',
});
