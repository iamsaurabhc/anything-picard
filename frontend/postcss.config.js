import tailwind from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import tailwindConfig from './tailwind.config.js'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default {
  plugins: [tailwind(tailwindConfig), autoprefixer],
};
