const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const javascriptFiles = [];

function collectJavaScript(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) collectJavaScript(target);
    else if (entry.isFile() && entry.name.endsWith('.js')) javascriptFiles.push(target);
  }
}

collectJavaScript(root);
assert.ok(javascriptFiles.length >= 10, 'expected to validate both current and legacy app scripts');
for (const file of javascriptFiles) {
  const source = fs.readFileSync(file, 'utf8');
  assert.doesNotThrow(
    () => new vm.Script(source, { filename: file }),
    `${path.relative(root, file)} has invalid JavaScript syntax`
  );
}

const server = fs.readFileSync(path.join(root, 'backend/server.js'), 'utf8');
const auth = fs.readFileSync(path.join(root, 'backend/routes/auth.js'), 'utf8');
const inventory = fs.readFileSync(path.join(root, 'backend/routes/inventory.js'), 'utf8');
const config = fs.readFileSync(path.join(root, '.env.example'), 'utf8');

assert.match(server, /JWT_SECRET/);
assert.match(auth, /bcrypt\.hash/);
assert.match(auth, /bcrypt\.compare/);
assert.match(auth, /WHERE email = \$1/);
assert.match(inventory, /WHERE user_id = \$1/);
assert.match(config, /^JWT_SECRET=$/m, 'example config must not contain a real signing secret');

for (const page of ['frontend/index.html', 'frontend/signup.html', 'frontend/dashboard.html']) {
  assert.ok(fs.existsSync(path.join(root, page)), `missing frontend page: ${page}`);
}

console.log(`Automobile Inventory checks passed (${javascriptFiles.length} scripts validated).`);
