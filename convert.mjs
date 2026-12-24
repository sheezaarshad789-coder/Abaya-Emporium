import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Agar aapka folder src/assets/images mein hai to neeche wali line change kar lein
const folder = './public/images'; 

fs.readdirSync(folder).forEach(file => {
  if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg')) {
    const inputPath = path.join(folder, file);
    const cleanName = file.replace(/\s+/g, '-').replace(/\.jpe?g$/i, '.webp');
    const outputPath = path.join(folder, cleanName);

    sharp(inputPath)
      .resize({ width: 1000, withoutEnlargement: true })
      .webp({ quality: 70 })
      .toFile(outputPath)
      .then(() => {
        console.log(`Converted: ${file} -> ${cleanName}`);
        fs.unlinkSync(inputPath);
      })
      .catch(err => console.error(`Error on ${file}:`, err));
  }
});
