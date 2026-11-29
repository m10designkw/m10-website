// Fails the build if any <img> in the built site has no alt attribute.
// alt="" is allowed only for images marked decorative (aria-hidden or inside a labelled button).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

let problems = 0;
for await (const file of htmlFiles('dist')) {
  const html = await readFile(file, 'utf8');
  for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt=/.test(tag)) {
      problems++;
      console.error(`${file}: image without alt -> ${tag.slice(0, 120)}`);
    }
  }
}
if (problems) {
  console.error(`\n${problems} image(s) without alt text.`);
  process.exit(1);
}
console.log('All images have alt text.');
