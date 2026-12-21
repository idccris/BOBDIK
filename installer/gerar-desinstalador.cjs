const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'payload');
const files = [];
const dirs = [];
function walk(dir, relative = '') {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      walk(path.join(dir, entry.name), rel);
      dirs.push(rel);
    } else if (rel !== 'MicrosoftEdgeWebview2Setup.exe') {
      files.push(rel);
    }
  }
}
walk(root);
const lines = files.map((file) => `  Delete "$INSTDIR\\${file}"`)
  .concat(dirs.map((dir) => `  RMDir "$INSTDIR\\${dir}"`));
fs.writeFileSync(path.join(__dirname, 'uninstall-files.nsh'), lines.join('\n') + '\n');
