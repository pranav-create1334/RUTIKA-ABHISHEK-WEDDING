import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = 'brand-assests/New-images';
const outputDir = 'public/images';

const images = {
  '01_ceremonial_feet_and_rangoli.jpg': 'ceremonial-feet.jpg',
  '02_kalash_and_banana_leaf_decor.jpg': 'kalash-decor.jpg',
  '03_wedding_reception_stage.jpg': 'reception-stage.jpg',
  '04_sunset_wedding_mandap.jpg': 'sunset-mandap.jpg',
  '05_rose_petals_and_diyas.jpg': 'rose-petals.jpg',
  '06_jasmine_brass_lamp_decor.jpg': 'jasmine-lamp.jpg',
};

mkdirSync(outputDir, { recursive: true });

for (const [source, output] of Object.entries(images)) {
  const target = join(outputDir, output);
  copyFileSync(join(sourceDir, source), target);
  console.log(`${output} ${Math.round(statSync(target).size / 1024)}KB (original, unmodified)`);
}
