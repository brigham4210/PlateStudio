// Copies the web app into www/, which Capacitor bundles into the Android app.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of ['index.html', 'app.js', 'styles.css', 'fonts.css']) fs.copyFileSync(path.join(root, f), path.join(out, f));
// Stamp the Android versionName / versionCode into the copied app.js so Settings shows the real version.
const gradle = fs.readFileSync(path.join(root, 'android', 'app', 'build.gradle'), 'utf8');
const vName = (gradle.match(/versionName\s+"([^"]+)"/) || [])[1], vCode = (gradle.match(/versionCode\s+(\d+)/) || [])[1];
if (vName && vCode) {
  const js = path.join(out, 'app.js');
  fs.writeFileSync(js, fs.readFileSync(js, 'utf8').replace(/var APP_VERSION = '[^']*', APP_BUILD = '[^']*';/, `var APP_VERSION = '${vName}', APP_BUILD = '${vCode}';`));
}
fs.cpSync(path.join(root, 'fonts'), path.join(out, 'fonts'), { recursive: true });
console.log('Built www/');
