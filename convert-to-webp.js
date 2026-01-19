// Script to convert PNG/JPG images to WebP format
// Run: node convert-to-webp.js

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, 'public', 'images');
const outputDir = path.join(__dirname, 'public', 'images');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

async function convertToWebP() {
    try {
        const files = fs.readdirSync(inputDir);

        for (const file of files) {
            const ext = path.extname(file).toLowerCase();

            // Only process PNG and JPG files
            if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
                const inputPath = path.join(inputDir, file);
                const outputFileName = path.basename(file, ext) + '.webp';
                const outputPath = path.join(outputDir, outputFileName);

                await sharp(inputPath)
                    .webp({ quality: 80 }) // Adjust quality (60-90 recommended)
                    .toFile(outputPath);

                const inputStats = fs.statSync(inputPath);
                const outputStats = fs.statSync(outputPath);
                const reduction = ((1 - outputStats.size / inputStats.size) * 100).toFixed(2);

                // console.log(`✓ ${file} → ${outputFileName}`);
                // console.log(`  Original: ${(inputStats.size / 1024).toFixed(2)} KB`);
                // console.log(`  WebP: ${(outputStats.size / 1024).toFixed(2)} KB`);
                // console.log(`  Reduced: ${reduction}%\n`);
            }
        }

        // console.log('✅ All images converted to WebP!');
        // console.log('\n📝 Next steps:');
        // console.log('1. Update image paths in your code from .png to .webp');
        // console.log('2. You can delete the old .png files if you want');
        // console.log('3. Run npm run build again');
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

convertToWebP();
