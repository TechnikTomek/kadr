// Switches package.json to the Pro edition before building: node edition.js pro
const fs = require('fs');
const f = __dirname + '/package.json';
const p = JSON.parse(fs.readFileSync(f, 'utf8'));
if (process.argv[2] === 'pro') {
  p.name = 'kadr-pro';
  p.productName = p.build.productName = 'Kadr Pro';
  p.description = 'Kadr Pro – edytor wideo';
  p.build.appId = 'io.github.techniktomek.kadr.pro';
  p.build.mac.artifactName = 'Kadr-Pro-${arch}.${ext}';
  p.build.nsis.artifactName = 'Kadr-Pro-Setup-${arch}.${ext}';
  p.build.nsis.shortcutName = 'Kadr Pro';
  p.build.dmg.title = 'Kadr Pro ${version}';
}
fs.writeFileSync(f, JSON.stringify(p, null, 2) + '\n');
console.log('edition:', p.productName);
