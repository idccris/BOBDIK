'use strict';
// Execute: node installer/definir-versao.cjs 1.2.3
const fs = require('fs');
const path = require('path');
const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('Informe uma versão como 1.2.3');
const root = path.resolve(__dirname, '..');
function edit(file, replace) {
  const name = path.join(root, file);
  const before = fs.readFileSync(name, 'utf8');
  const after = replace(before);
  if (after === before && !before.includes(version)) throw new Error(`Versão não encontrada em ${file}`);
  fs.writeFileSync(name, after);
}
edit('src-tauri/Cargo.toml', s => s.replace(/^(version = ")[^"]+("\s*)$/m, (_, a, b) => a + version + b));
edit('src-tauri/tauri.conf.json', s => s.replace(/("version": ")[^"]+("\s*,)/, (_, a, b) => a + version + b));
edit('installer/bobdik.nsi', s => s.replace(/BOBDIK-Instalador-V\d+\.\d+\.\d+\.exe/g, `BOBDIK-Instalador-V${version}.exe`)
  .replace(/("DisplayVersion" ")[^"]+("\s*)/, (_, a, b) => a + version + b));
console.log(`Versão ${version} configurada. Compile novamente antes de publicar.`);
