import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { places } from './src/content.mjs';
import { home, notFound, privacy, region } from './src/markup.mjs';

const previewUrl = new URL(process.argv[2] ?? 'https://ttwixxbot.github.io/solncetok/');
const basePath = previewUrl.pathname.replace(/\/$/, '');
const destination = join(import.meta.dirname, 'docs');
const config = {
  preview: true,
  siteUrl: '',
  phone: '',
  phoneLabel: '+7 (000) 000-00-00',
  email: '',
  operator: ''
};

const pages = [
  ['index.html', home(config)],
  ['privacy/index.html', privacy(config)],
  ['404.html', notFound(config)],
  ...places.map((place) => [`regions/${place.slug}/index.html`, region(config, place)])
];

await cp(join(import.meta.dirname, 'public'), destination, { recursive: true });
for (const [file, markup] of pages) {
  const path = join(destination, file);
  const scoped = markup
    .replace(/\b(href|src|srcset)="\/(?!\/)/g, `$1="${basePath}/`)
    .replace('property="og:image" content="/assets/', `property="og:image" content="${previewUrl.origin}${basePath}/assets/`)
    .replace(/[\t ]+$/gm, '');
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, scoped);
}
await writeFile(join(destination, '.nojekyll'), '');
console.log(`Демоверсия для ${previewUrl.href} собрана в docs/.`);
