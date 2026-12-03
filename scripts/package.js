const { createWriteStream, readFileSync, readdirSync, statSync, existsSync } = require('fs');
const { join, resolve } = require('path');
const archiver = require('archiver');

const distDir = resolve('dist');

function getVersion() {
  const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
  return pkg.version;
}

async function main() {
  const version = getVersion();
  const zipName = `twicaster-v${version}.zip`;
  const zipPath = resolve(zipName);
  
  console.log(`Creating package: ${zipName}`);
  
  if (!existsSync(distDir)) {
    console.error('dist/ directory not found. Run "npm run build" first.');
    process.exit(1);
  }
  
  const archive = archiver('zip', { zlib: { level: 9 } });
  const output = createWriteStream(zipPath);
  
  return new Promise((resolve, reject) => {
    output.on('close', () => {
      console.log(`Package created: ${zipPath} (${archive.pointer()} bytes)`);
      resolve();
    });
    
    archive.on('error', (err) => {
      reject(err);
    });
    
    archive.pipe(output);
    
    function addFiles(dir, prefix = '') {
      const entries = readdirSync(dir);
      for (const entry of entries) {
        const fullPath = join(dir, entry);
        const stat = statSync(fullPath);
        const archivePath = join(prefix, entry);
        
        if (stat.isDirectory()) {
          addFiles(fullPath, archivePath);
        } else {
          archive.file(fullPath, { name: archivePath });
        }
      }
    }
    
    addFiles(distDir);
    archive.finalize();
  });
}

main().catch((err) => {
  console.error('Package failed:', err);
  process.exit(1);
});