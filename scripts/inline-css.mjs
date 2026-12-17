import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function findFiles(dir, filter, fileList = []) {
  const files = readdirSync(dir);
  for (const file of files) {
    const filePath = join(dir, file);
    if (statSync(filePath).isDirectory()) {
      findFiles(filePath, filter, fileList);
    } else if (filter.test(file)) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const distDir = join(process.cwd(), 'dist');
const assetsDir = join(distDir, 'assets');
const cssFiles = findFiles(assetsDir, /^app-.*\.css$/);

if (cssFiles.length === 0) {
  console.warn('inline-css: No se encontró archivo app-*.css en dist/assets');
  process.exit(0);
}

const cssContent = readFileSync(cssFiles[0], 'utf8');
const inlineStyleTag = `<style id="app-css">${cssContent}</style>`;
const appCssLinkRegex = /<link\s+[^>]*rel="stylesheet"[^>]*href="\/assets\/app-[^"]+\.css"[^>]*>/i;

const htmlFiles = findFiles(distDir, /\.html$/);
let updatedCount = 0;

for (const htmlPath of htmlFiles) {
  let html = readFileSync(htmlPath, 'utf8');
  if (html.includes('id="app-css"')) continue;

  // Reemplaza el <link> externo por <style> inline al inicio del <head> (sin duplicar CSS)
  // para que el primer pintado tenga 100% de estilos desde 0ms (cero FOUC al cargar/recargar).
  html = html.replace(appCssLinkRegex, '');
  if (html.includes('<head>')) {
    html = html.replace('<head>', `<head>${inlineStyleTag}`);
    writeFileSync(htmlPath, html, 'utf8');
    updatedCount += 1;
  }
}

console.log(`inline-css: CSS incrustado sin duplicados en ${updatedCount} páginas HTML`);
