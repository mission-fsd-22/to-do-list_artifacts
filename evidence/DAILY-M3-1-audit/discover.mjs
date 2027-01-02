// Run from any directory: node discover.mjs C:/Workspace/to-do-list > discovery.json
import { readFile, readdir } from 'node:fs/promises';
import { join, relative, extname, resolve } from 'node:path';
import { createRequire } from 'node:module';

const root = resolve(process.argv[2] || '.');
const requireFromProject = createRequire(join(root, 'package.json'));
const espree = requireFromProject('espree');
const extensions = new Set(['.js', '.css', '.html', '.sql']);
const files = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (extensions.has(extname(path))) files.push(path);
  }
}
await walk(join(root, 'src'));
files.sort();

const units = [];
const cloneWindows = new Map();
const colorUses = new Map();
for (const file of files) {
  const path = relative(root, file).replaceAll('\\', '/');
  const source = await readFile(file, 'utf8');
  const extension = extname(file);
  const unit = { path, type: extension.slice(1), imports: [], exports: [], calls: [], routes: [], assets: [], tables: [], foreignKeys: [] };
  if (extension === '.js') {
    const ast = espree.parse(source, { ecmaVersion: 'latest', sourceType: 'module', loc: true });
    const importedNames = new Set();
    function visit(node) {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'ImportDeclaration') {
        unit.imports.push({ source: node.source.value, line: node.loc.start.line });
        for (const specifier of node.specifiers) importedNames.add(specifier.local.name);
      }
      if (node.type === 'ExportNamedDeclaration') {
        if (node.declaration?.id?.name) unit.exports.push({ name: node.declaration.id.name, line: node.loc.start.line });
        if (node.declaration?.declarations) for (const declaration of node.declaration.declarations) {
          if (declaration.id?.name) unit.exports.push({ name: declaration.id.name, line: node.loc.start.line });
        }
        for (const specifier of node.specifiers || []) unit.exports.push({ name: specifier.exported.name, line: node.loc.start.line });
      }
      if (node.type === 'CallExpression') {
        const callee = node.callee;
        if (callee.type === 'Identifier' && importedNames.has(callee.name)) unit.calls.push({ name: callee.name, line: node.loc.start.line });
        if (callee.type === 'MemberExpression' && !callee.computed && callee.object.type === 'Identifier') {
          if (callee.object.name === 'app' && ['get', 'post', 'put', 'patch', 'delete', 'use'].includes(callee.property.name)) {
            unit.routes.push({ method: callee.property.name, path: node.arguments[0]?.value ?? null, line: node.loc.start.line });
          }
        }
      }
      for (const value of Object.values(node)) {
        if (Array.isArray(value)) value.forEach(visit);
        else if (value && typeof value === 'object' && typeof value.type === 'string') visit(value);
      }
    }
    visit(ast);
  }
  if (extension === '.html') {
    for (const match of source.matchAll(/(?:src|href)=["']([^"']+)["']/g)) unit.assets.push(match[1]);
  }
  if (extension === '.css') {
    for (const match of source.matchAll(/(?:#[0-9a-fA-F]{3,8}\b|\brgba?\([^)]*\))/g)) {
      const value = match[0].toLowerCase();
      const line = source.slice(0, match.index).split('\n').length;
      const uses = colorUses.get(value) || [];
      uses.push({ path, line });
      colorUses.set(value, uses);
    }
  }
  if (extension === '.sql') {
    for (const match of source.matchAll(/CREATE TABLE(?: IF NOT EXISTS)?\s+(\w+)/gi)) unit.tables.push(match[1]);
    for (const match of source.matchAll(/FOREIGN KEY\s*\((\w+)\)\s*REFERENCES\s+(\w+)\s*\((\w+)\)/gi)) {
      unit.foreignKeys.push({ column: match[1], table: match[2], target: match[3] });
    }
  }
  const lines = source.split(/\r?\n/);
  for (let i = 0; i <= lines.length - 4; i++) {
    const window = lines.slice(i, i + 4).map((line) => line.trim().replace(/\s+/g, ' '));
    if (window.some((line) => !line || line === '}' || line === ');')) continue;
    const key = window.join('\n');
    const occurrences = cloneWindows.get(key) || [];
    occurrences.push({ path, line: i + 1 });
    cloneWindows.set(key, occurrences);
  }
  units.push(unit);
}
const clones = [...cloneWindows].filter(([, occurrences]) => new Set(occurrences.map((item) => item.path)).size > 1)
  .map(([snippet, occurrences]) => ({ snippet, occurrences }));
const colors = [...colorUses].filter(([, uses]) => uses.length > 1).map(([value, uses]) => ({ value, uses }));
const report = { root, method: { node: process.version, espree: requireFromProject('espree/package.json').version, files: units.length }, units, clones, repeatedColors: colors };
process.stdout.write(JSON.stringify(report, null, 2));
