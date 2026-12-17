import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const files = {
  es: new URL('../src/pages/index.astro', import.meta.url),
  en: new URL('../src/pages/en/index.astro', import.meta.url),
  css: new URL('../src/styles/global.css', import.meta.url),
};

test('la chispa central de ambas portadas tiene pulso visible y halo', async () => {
  const [es, en, css] = await Promise.all([
    readFile(files.es, 'utf8'),
    readFile(files.en, 'utf8'),
    readFile(files.css, 'utf8'),
  ]);

  assert.match(es, /class="spark-ring"/);
  assert.match(en, /class="spark-ring"/);
  assert.match(css, /\.spark-ring\s*\{[^}]*transform-box:\s*fill-box;[^}]*transform-origin:\s*center;[^}]*filter:\s*drop-shadow/);
  assert.match(css, /@keyframes spark[\s\S]*transform:\s*scale\(1\.45\)/);
});
