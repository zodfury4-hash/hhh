const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const rootDir = path.resolve(__dirname, '..');
const templatePath = path.join(rootDir, 'partials', 'index.template.html');

let cachedHtml = null;

function stampAssetHashes(html) {
  return html.replace(
    /\b(href|src)=["']((?:css|js\/shared)\/[^"'?#]+)(?:\?[^"']*)?["']/g,
    (full, attr, relAsset) => {
      const diskPath = path.join(rootDir, relAsset);
      if (!fs.existsSync(diskPath)) return full;
      const hash = crypto.createHash('sha256').update(fs.readFileSync(diskPath)).digest('hex').slice(0, 8);
      return `${attr}="${relAsset}?v=${hash}"`;
    }
  );
}

function compileTemplate(filePath, seen = new Set()) {
  if (seen.has(filePath)) {
    throw new Error(`Circular include detected: ${filePath}`);
  }
  seen.add(filePath);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Template file not found: ${filePath}`);
  }

  let content = fs.readFileSync(filePath, 'utf8');

  // Replace <!-- @include "..." --> or <!-- @include '...' -->
  const includeRegex = /<!--\s*@include\s+["']([^"']+)["']\s*-->/g;

  content = content.replace(includeRegex, (_, relPath) => {
    const targetFile = path.resolve(rootDir, relPath);
    return compileTemplate(targetFile, new Set(seen));
  });

  return content;
}

function getCompiledHtml() {
  try {
    return stampAssetHashes(compileTemplate(templatePath));
  } catch (err) {
    console.error('[build_html] Error compiling template:', err.message);
    return cachedHtml || `<h1>Error compiling template: ${err.message}</h1>`;
  }
}

// Build root app.html for authenticated dashboard view
function buildRoot() {
  const compiled = getCompiledHtml();
  const rootAppPath = path.join(rootDir, 'app.html');
  fs.writeFileSync(rootAppPath, compiled, 'utf8');
  console.log(`[build_html] Compiled static dashboard HTML to root app.html (${compiled.length} bytes, ${compiled.split('\n').length} lines)`);
  try {
    const buildHelp = require('./build_help');
    buildHelp.buildAll();
  } catch (err) {
    console.warn('[build_html] Note: build_help warning:', err.message);
  }
}

if (require.main === module) {
  buildRoot();
}

module.exports = {
  compileTemplate,
  getCompiledHtml,
  buildRoot
};
