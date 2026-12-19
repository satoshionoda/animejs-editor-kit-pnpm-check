import { defineConfig } from 'vite';
import editor from '@animatorkit/editor/vite';

export default defineConfig({
  plugins: [editor()],
});
