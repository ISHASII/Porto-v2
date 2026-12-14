import fs from 'fs';
import path from 'path';

const mapping = [
  { step: 151, dest: 'public/assets/img/logo_cwhw_2.svg' },
  { step: 155, dest: 'public/assets/img/logo_cwhw.svg' },
  { step: 157, dest: 'public/assets/img/logo_chico.svg' },
  { step: 159, dest: 'public/assets/img/logo_cwhw_white.svg' },
  { step: 161, dest: 'public/assets/img/logo_chico_white.svg' },
  { step: 163, dest: 'public/assets/img/arrow_link.svg' },
];

const brainDir = 'C:/Users/ilham/.gemini/antigravity-ide/brain/ebba9a13-1e75-45c0-96fd-006c1bb0f279/.system_generated/steps';

for (const item of mapping) {
  const srcPath = path.join(brainDir, String(item.step), 'content.md');
  if (fs.existsSync(srcPath)) {
    const raw = fs.readFileSync(srcPath, 'utf8');
    const svgIndex = raw.indexOf('<svg');
    if (svgIndex !== -1) {
      const svgContent = raw.slice(svgIndex);
      const destPath = path.join(process.cwd(), item.dest);
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.writeFileSync(destPath, svgContent, 'utf8');
      console.log(`Saved ${item.dest} (${svgContent.length} bytes)`);
    } else {
      console.warn(`No <svg found in step ${item.step}`);
    }
  } else {
    console.warn(`File not found: ${srcPath}`);
  }
}
