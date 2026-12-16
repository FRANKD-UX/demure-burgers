import { mkdir, cp, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('.', import.meta.url));
const dest = resolve(root, 'dist');
await rm(dest, { recursive: true, force: true });
await mkdir(dest, { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', '.nojekyll', 'assets/photography',
  'assets/fonts/bodoni-moda.woff2', 'assets/fonts/bodoni-moda-italic.woff2', 'assets/fonts/Bodoni-OFL.txt', 'assets/vendor', 'assets/platforms']) {
  const target = resolve(dest, file);
  await mkdir(resolve(target, '..'), { recursive: true });
  await cp(resolve(root, file), target, { recursive: true });
}
console.log('Static build generated in dist/. No install required.');
