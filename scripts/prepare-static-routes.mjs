import { copyFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const publicDir = path.resolve('dist/client');

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(absolutePath)));
    } else if (
      entry.name.endsWith('.html') &&
      entry.name !== 'index.html' &&
      entry.name !== '404.html'
    ) {
      files.push(absolutePath);
    }
  }

  return files;
}

for (const htmlFile of await collectHtmlFiles(publicDir)) {
  const routeDirectory = htmlFile.slice(0, -'.html'.length);
  await mkdir(routeDirectory, { recursive: true });
  await copyFile(htmlFile, path.join(routeDirectory, 'index.html'));

  const rscFile = `${htmlFile.slice(0, -'.html'.length)}.rsc`;
  try {
    await copyFile(rscFile, path.join(routeDirectory, 'index.rsc'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
