const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'src', 'swagger.js');
const destDir = path.join(root, 'dist');
const dest = path.join(destDir, 'swagger.js');

async function copy() {
  try {
    await fs.promises.mkdir(destDir, { recursive: true });
    await fs.promises.copyFile(src, dest);
    console.log('Copied src/swagger.js -> dist/swagger.js');
    process.exit(0);
  } catch (err) {
    console.error('Failed to copy swagger.js:', err);
    process.exit(1);
  }
}

copy();
