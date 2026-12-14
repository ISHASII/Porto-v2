import fs from 'fs';
import path from 'path';
import https from 'https';

const baseUrl = 'https://www.chicoxxx.com/';

const assets = [
  'favicon.png',
  'assets/img/logo_cwhw_2.svg',
  'assets/img/logo_cwhw.svg',
  'assets/img/logo_chico.svg',
  'assets/img/logo_cwhw_white.svg',
  'assets/img/logo_chico_white.svg',
  'assets/img/bg/bg_grd_pc.jpg',
  'assets/img/bg/bg_grd_sp.jpg',
  'assets/img/bg/bg_check.png',
  'assets/img/bg/bg_deco.png',
  'assets/img/kv/img_kv_cwhw_1.jpg',
  'assets/img/kv/img_kv_chico_1.jpg',
  'assets/img/kv/btn_kv_cwhw_1.jpg',
  'assets/img/kv/btn_kv_chico_1.jpg',
  'assets/img/ttl/ttl_info.png',
  'assets/img/ttl/ttl_movie.png',
  'assets/img/ttl/ttl_live.png',
  'assets/img/ttl/ttl_disco.png',
  'assets/img/ttl/ttl_prof.png',
  'assets/img/ttl/ttl_media.png',
  'assets/img/sns_dl.png',
  'assets/img/sns_cd.png',
  'assets/img/sns_music.png',
  'assets/img/sns_toybox.png',
  'assets/img/sns_tw.png',
  'assets/img/sns_line.png',
  'assets/img/sns_ig.png',
  'assets/img/sns_fb.png',
  'assets/img/arrow_link.svg',
  'assets/img/arrow_pager.png',
  'assets/img/btn_play_arrow.png',
  'assets/img/btn_pagetop_txt.png',
  'assets/img/btn_pagetop_img.png',
  'assets/img/btn_pagetop_img2.png',
  'assets/img/arrow_back.png',
  'assets/img/icon_reset.png'
];

async function downloadFile(relative) {
  const fileUrl = baseUrl + relative;
  const destPath = path.join(process.cwd(), 'public', relative);
  const dir = path.dirname(destPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
      'Referer': 'https://www.chicoxxx.com/',
      'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
    }
  };

  return new Promise((resolve) => {
    const req = https.get(fileUrl, options, (res) => {
      if (res.statusCode === 200) {
        const file = fs.createWriteStream(destPath);
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded: ${relative}`);
          resolve(true);
        });
      } else {
        console.warn(`Failed (${res.statusCode}): ${relative}`);
        resolve(false);
      }
    });

    req.on('error', (err) => {
      console.error(`Error downloading ${relative}:`, err.message);
      resolve(false);
    });

    req.setTimeout(10000, () => {
      req.abort();
      console.warn(`Timeout: ${relative}`);
      resolve(false);
    });
  });
}

async function main() {
  console.log('Starting asset download with headers...');
  for (const asset of assets) {
    await downloadFile(asset);
  }
  console.log('Asset download finished.');
}

main();
