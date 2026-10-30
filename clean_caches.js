const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

console.log('=== CLEANING & RELOCATING CACHES ===');

// 1. PNPM Store (1.82 GB)
const pnpmSrc = 'C:/Users/Sabbir/AppData/Local/pnpm/store';
const pnpmDst = 'D:/pnpm_store';
if (fs.existsSync(pnpmSrc)) {
  try {
    const lstat = fs.lstatSync(pnpmSrc);
    if (!lstat.isSymbolicLink()) {
      console.log('Moving PNPM Store to D: drive...');
      spawnSync('robocopy', [pnpmSrc, pnpmDst, '/E', '/MOVE', '/R:1', '/W:1', '/MT:8'], { stdio: 'inherit' });
      spawnSync('powershell', ['-Command', `Remove-Item -LiteralPath '${pnpmSrc}' -Recurse -Force -ErrorAction SilentlyContinue`]);
      spawnSync('powershell', ['-Command', `New-Item -ItemType Junction -Path '${pnpmSrc}' -Target '${pnpmDst}'`]);
      console.log('PNPM Store junctioned to D:/pnpm_store');
    } else {
      console.log('PNPM store is already a junction.');
    }
  } catch (e) {
    console.log('PNPM error:', e.message);
  }
}

// 2. Gradle Cache (458 MB)
const gradleSrc = 'C:/Users/Sabbir/.gradle/caches';
const gradleDst = 'D:/gradle_caches';
if (fs.existsSync(gradleSrc)) {
  try {
    const lstat = fs.lstatSync(gradleSrc);
    if (!lstat.isSymbolicLink()) {
      console.log('Moving Gradle caches to D: drive...');
      spawnSync('robocopy', [gradleSrc, gradleDst, '/E', '/MOVE', '/R:1', '/W:1', '/MT:8'], { stdio: 'inherit' });
      spawnSync('powershell', ['-Command', `Remove-Item -LiteralPath '${gradleSrc}' -Recurse -Force -ErrorAction SilentlyContinue`]);
      spawnSync('powershell', ['-Command', `New-Item -ItemType Junction -Path '${gradleSrc}' -Target '${gradleDst}'`]);
      console.log('Gradle caches junctioned to D:/gradle_caches');
    } else {
      console.log('Gradle caches is already a junction.');
    }
  } catch (e) {
    console.log('Gradle error:', e.message);
  }
}

// 3. User Temp files
const tempDir = process.env.TEMP || 'C:/Users/Sabbir/AppData/Local/Temp';
try {
  const files = fs.readdirSync(tempDir);
  for (const f of files) {
    const p = path.join(tempDir, f);
    try {
      const st = fs.statSync(p);
      if (st.isDirectory()) {
        fs.rmSync(p, { recursive: true, force: true });
      } else {
        fs.unlinkSync(p);
      }
    } catch (e) {}
  }
  console.log('Temp files purged.');
} catch (e) {}

// 4. Chrome cache
const chromeCache = 'C:/Users/Sabbir/AppData/Local/Google/Chrome/User Data/Default/Cache';
if (fs.existsSync(chromeCache)) {
  try {
    const entries = fs.readdirSync(chromeCache);
    for (const en of entries) {
      const p = path.join(chromeCache, en);
      try {
        if (fs.statSync(p).isDirectory()) {
          fs.rmSync(p, { recursive: true, force: true });
        } else {
          fs.unlinkSync(p);
        }
      } catch (e) {}
    }
    console.log('Chrome cache purged.');
  } catch (e) {}
}

const c = fs.statfsSync('C:/');
const d = fs.statfsSync('D:/');
console.log(`\n*** FINAL C: FREE SPACE: ${(c.bavail * c.bsize / 1e9).toFixed(2)} GB ***`);
console.log(`*** FINAL D: FREE SPACE: ${(d.bavail * d.bsize / 1e9).toFixed(2)} GB ***`);
