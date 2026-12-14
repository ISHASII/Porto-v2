import fs from 'fs';
import path from 'path';

const srcPath = 'C:/Users/ilham/.gemini/antigravity-ide/brain/ebba9a13-1e75-45c0-96fd-006c1bb0f279/.system_generated/steps/10/content.md';
const destPath = path.join(process.cwd(), 'src/styles/chico.css');

if (fs.existsSync(srcPath)) {
  const lines = fs.readFileSync(srcPath, 'utf8').split('\n');
  // Lines 591 to the end contain the custom CSS (after Swiper base CSS)
  const customCss = lines.slice(590).join('\n');
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, customCss, 'utf8');
  console.log(`Saved src/styles/chico.css (${customCss.length} bytes, ${lines.length - 590} lines)`);
} else {
  console.error('Source file not found!');
}
