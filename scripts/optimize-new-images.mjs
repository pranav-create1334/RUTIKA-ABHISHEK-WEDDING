import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = 'brand-assests/New-images';
const outputDir = 'public/images';

const images = {
  '01_ceremonial_feet_and_rangoli.jpg': 'ceremonial-feet.webp',
  '02_kalash_and_banana_leaf_decor.jpg': 'kalash-decor.webp',
  '03_wedding_reception_stage.jpg': 'reception-stage.webp',
  '04_sunset_wedding_mandap.jpg': 'sunset-mandap.webp',
  '05_rose_petals_and_diyas.jpg': 'rose-petals.webp',
  '06_jasmine_brass_lamp_decor.jpg': 'jasmine-lamp.webp',
};

mkdirSync(outputDir, { recursive: true });

for (const [source, output] of Object.entries(images)) {
  const target = join(outputDir, output);
  await sharp(join(sourceDir, source))
    .resize(1500, 1500, { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6, m1: 0.4, m2: 0.7 })
    .webp({ quality: 82, effort: 5 })
    .toFile(target);
  console.log(`${output} ${Math.round(statSync(target).size / 1024)}KB`);
}
