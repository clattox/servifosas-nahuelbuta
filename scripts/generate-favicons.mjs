import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const INPUT = join(root, 'public/images/logo-servifosas.png');
const APP_DIR = join(root, 'app');
const PUBLIC_DIR = join(root, 'public');

// Ensure output directories exist
mkdirSync(APP_DIR, { recursive: true });
mkdirSync(PUBLIC_DIR, { recursive: true });

async function main() {
  // Load the logo and get its metadata
  const metadata = await sharp(INPUT).metadata();
  console.log(`Input: ${metadata.width}x${metadata.height}, format: ${metadata.format}`);

  // The logo is 400x235 (landscape). For a favicon we want a square crop centered.
  // We'll crop to a square from the center, then resize.
  const size = Math.min(metadata.width, metadata.height);
  const left = Math.round((metadata.width - size) / 2);
  const top = Math.round((metadata.height - size) / 2);

  // Helper: crop to square center, then resize
  const squareResize = (width) =>
    sharp(INPUT)
      .extract({ left, top, width: size, height: size })
      .resize(width, width, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png();

  // ── app/favicon.ico (multi-size ICO: 16, 32, 48) ──
  // Sharp can't output .ico directly, so we generate PNGs and use a buffer approach.
  // We'll generate a 48x48 PNG (browsers will scale it down) and also 32x32 and 16x16.
  // For .ico, we'll use the 32x32 as the primary since most browsers use that.
  // Actually, let's generate a proper .ico using a simple approach:
  // We'll create a 32x32 PNG and save as favicon.ico (many browsers accept PNG in .ico).
  // For full compatibility, we'll create a multi-size ICO manually.

  // Generate PNGs at various sizes
  const sizes = [16, 32, 48, 180, 192, 512];
  const buffers = {};

  for (const s of sizes) {
    buffers[s] = await squareResize(s).toBuffer();
    console.log(`Generated ${s}x${s} PNG buffer`);
  }

  // ── favicon.ico (16x16 + 32x32 + 48x48 in one ICO file) ──
  // ICO format: header + directory entries + image data
  // Each image is a BMP-like DIB with PNG fallback not widely supported.
  // Simplest reliable approach: use the 32x32 PNG as favicon.ico
  // Modern browsers (Chrome, Firefox, Edge, Safari) all support PNG favicons.
  // For legacy IE support, we create a proper ICO with 32x32 BMP.
  // Let's create a proper ICO with multiple sizes.

  function createIco(sizes, buffers) {
    const headerSize = 6;
    const dirEntrySize = 16;
    const numImages = sizes.length;
    const header = Buffer.alloc(headerSize);
    header.writeUInt16LE(0, 0);      // Reserved
    header.writeUInt16LE(1, 2);      // ICO type
    header.writeUInt16LE(numImages, 4); // Number of images

    let offset = headerSize + numImages * dirEntrySize;
    const entries = [];
    const imageData = [];

    for (const s of sizes) {
      const buf = buffers[s];
      // Convert PNG to BMP DIB for ICO
      // ICO expects BMP DIB data (BITMAPINFOHEADER + pixels)
      const width = s;
      const height = s * 2; // ICO height is doubled (xor + and masks)
      const bpp = 32;
      const rowSize = Math.floor((width * bpp + 31) / 32) * 4;
      const pixelDataSize = rowSize * s;
      const dibSize = 40;
      const totalSize = dibSize + pixelDataSize + 0; // no color palette for 32bpp

      const dib = Buffer.alloc(dibSize);
      dib.writeUInt32LE(dibSize, 0);     // biSize
      dib.writeInt32LE(width, 4);         // biWidth
      dib.writeInt32LE(height, 8);        // biHeight (doubled)
      dib.writeUInt16LE(1, 12);           // biPlanes
      dib.writeUInt16LE(bpp, 14);         // biBitCount
      dib.writeUInt32LE(0, 16);           // biCompression (BI_RGB)
      dib.writeUInt32LE(pixelDataSize, 20); // biSizeImage

      // Convert PNG RGBA to BGRA with pre-multiplied alpha for BMP
      // Actually, for ICO with 32bpp, we need BGRA format, bottom-up
      const pixels = Buffer.alloc(pixelDataSize);
      // Read the PNG, extract RGBA, convert to BGRA bottom-up
      // For simplicity, use sharp to get raw RGBA pixels
      // We already have the PNG buffer, let's extract raw data
      // This is complex. Simpler approach: use the PNG data directly.
      // Many modern browsers accept PNG data inside ICO.
      // Let's use a simpler method: store PNG data directly.
      // ICO directory entry can point to PNG data - this is supported by
      // Windows Vista+, Chrome, Firefox, etc.
      // For the entry, we set width/height and point to PNG buffer.

      const entry = Buffer.alloc(dirEntrySize);
      entry.writeUInt8(s >= 256 ? 0 : s, 0);  // Width
      entry.writeUInt8(s >= 256 ? 0 : s, 1);  // Height
      entry.writeUInt8(0, 2);                   // Color palette
      entry.writeUInt8(0, 3);                   // Reserved
      entry.writeUInt16LE(1, 4);                // Color planes
      entry.writeUInt16LE(bpp, 6);              // Bits per pixel
      entry.writeUInt32LE(buf.length, 8);       // Size of image data
      entry.writeUInt32LE(offset, 12);          // Offset

      entries.push(entry);
      imageData.push(buf);
      offset += buf.length;
    }

    return Buffer.concat([header, ...entries, ...imageData]);
  }

  const icoBuffer = createIco([16, 32, 48], buffers);
  writeFileSync(join(APP_DIR, 'favicon.ico'), icoBuffer);
  console.log('✅ Created app/favicon.ico (16x16, 32x32, 48x48)');

  // ── app/icon.png (32x32) ──
  writeFileSync(join(APP_DIR, 'icon.png'), buffers[32]);
  console.log('✅ Created app/icon.png (32x32)');

  // ── app/apple-icon.png (180x180) ──
  writeFileSync(join(APP_DIR, 'apple-icon.png'), buffers[180]);
  console.log('✅ Created app/apple-icon.png (180x180)');

  // ── public/icon-192.png (192x192 for PWA) ──
  writeFileSync(join(PUBLIC_DIR, 'icon-192.png'), buffers[192]);
  console.log('✅ Created public/icon-192.png (192x192)');

  // ── public/icon-512.png (512x512 for PWA) ──
  writeFileSync(join(PUBLIC_DIR, 'icon-512.png'), buffers[512]);
  console.log('✅ Created public/icon-512.png (512x512)');

  console.log('\n🎉 All favicon files generated successfully!');
}

main().catch(console.error);
