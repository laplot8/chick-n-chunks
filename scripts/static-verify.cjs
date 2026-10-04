const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const extensions = ['.ts', '.tsx'];
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(target);
    else if (extensions.includes(path.extname(entry.name))) files.push(target);
  }
}
walk(path.join(root, 'src'));
const errors = [];
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const result = ts.transpileModule(source, {
    compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
    reportDiagnostics: true,
    fileName: file
  });
  for (const diagnostic of result.diagnostics || []) {
    if (diagnostic.category === ts.DiagnosticCategory.Error) {
      errors.push(`${path.relative(root, file)}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')}`);
    }
  }
  const importPattern = /from\s+['\"](@\/[^'\"]+|\.{1,2}\/[^'\"]+)['\"]/g;
  let match;
  while ((match = importPattern.exec(source))) {
    const base = match[1].startsWith('@/') ? path.join(root, 'src', match[1].slice(2)) : path.resolve(path.dirname(file), match[1]);
    const candidates = [base, ...extensions.map((extension) => base + extension), ...extensions.map((extension) => path.join(base, `index${extension}`))];
    if (!candidates.some((candidate) => fs.existsSync(candidate))) errors.push(`${path.relative(root, file)}: unresolved local import ${match[1]}`);
  }
  if (!source.trim()) errors.push(`${path.relative(root, file)}: empty source file`);
}
const requiredRoutes = [
  'src/app/page.tsx', 'src/app/menu/page.tsx', 'src/app/product/[slug]/page.tsx', 'src/app/cart/page.tsx',
  'src/app/checkout/page.tsx', 'src/app/orders/success/page.tsx', 'src/app/orders/[id]/page.tsx', 'src/app/login/page.tsx',
  'src/app/register/page.tsx', 'src/app/profile/page.tsx', 'src/app/profile/orders/page.tsx', 'src/app/deals/page.tsx',
  'src/app/about/page.tsx', 'src/app/contact/page.tsx', 'src/app/admin/page.tsx', 'src/app/admin/orders/page.tsx',
  'src/app/admin/orders/[id]/page.tsx', 'src/app/not-found.tsx', 'src/app/error.tsx', 'src/app/loading.tsx'
];
for (const route of requiredRoutes) if (!fs.existsSync(path.join(root, route))) errors.push(`missing required route: ${route}`);
const combined = files.map((file) => fs.readFileSync(file, 'utf8')).join('\n');
if (/\balert\s*\(/.test(combined)) errors.push('browser alert() usage found');
if (/\bconfirm\s*\(/.test(combined)) errors.push('browser confirm() usage found');
if (/lorem ipsum/i.test(combined)) errors.push('lorem ipsum found');
if (/Dummy User|Test Product|Product 1/i.test(combined)) errors.push('generic dummy visible content found');
JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const report = { checkedAt: new Date().toISOString(), sourceFiles: files.length, requiredRoutes: requiredRoutes.length, errors };
fs.writeFileSync(path.join(root, 'STATIC_VERIFICATION.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));
process.exit(errors.length ? 1 : 0);
