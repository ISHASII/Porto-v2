import fs from 'fs';
import path from 'path';

const cssPath = path.join(process.cwd(), 'src/styles/chico.css');
let content = fs.readFileSync(cssPath, 'utf8');

// Replace url(../img/ with url(/assets/img/
content = content.replace(/url\(\.\.\/img\//g, 'url(/assets/img/');

fs.writeFileSync(cssPath, content, 'utf8');
console.log('Fixed image paths in src/styles/chico.css');
