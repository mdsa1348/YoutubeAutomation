const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const inputPath = 'D:\\YoutubeAutomation_Data\\output\\temp\\speed_heist_raw.mp4';
const outputDir = 'D:\\natokes\\final ready to upload';
const outputPath = path.join(outputDir, 'Speed_GTA6_Heist_Viral_Short.mp4');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log('Input:', inputPath);
console.log('Output:', outputPath);

// Speed multiplier: 1.05x
// Speedup duration: 60s / 1.05 = ~57.1s (Under 60s for YouTube Shorts)
// Video filter:
// 1. Split input into bg and fg
// 2. bg: scaled to 1080x1920 (crop fill), heavily blurred, slightly dimmed
// 3. fg: hflip (mirror), color grade, subtle noise, vignette, scale to 1080:-1
// 4. Overlay fg on bg vertically centered
// 5. Apply setpts for 1.05x speed
const filterComplex = [
  '[0:v]split=2[in_bg][in_fg]',
  // Background canvas:
  '[in_bg]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=25:5,eq=brightness=-0.12:contrast=1.05[bg]',
  // Foreground video (anti-copyright styling):
  '[in_fg]hflip,eq=contrast=1.06:brightness=0.02:saturation=1.08,noise=c0s=3:c0f=t+u:allf=t,vignette=PI/5,scale=1080:-1[fg_styled]',
  // Overlay FG onto BG:
  '[bg][fg_styled]overlay=0:(H-h)/2[merged]',
  // Speed up 1.05x:
  '[merged]setpts=PTS/1.05[v_out]',
  // Audio: subtle pitch change + 1.05x speed:
  // asetrate 48000 * 1.02 shifts pitch up 2% and speeds up by 1.02x
  // atempo 1.02941176 speeds up the rest to equal 1.05x total
  '[0:a]asetrate=48000*1.02,aresample=48000,atempo=1.02941176,volume=1.08[a_out]'
].join(';');

const ffmpegArgs = [
  '-y',
  '-i', inputPath,
  '-filter_complex', filterComplex,
  '-map', '[v_out]',
  '-map', '[a_out]',
  '-c:v', 'h264_qsv',
  '-preset', 'veryfast',
  '-b:v', '7000k',
  '-c:a', 'aac',
  '-b:a', '192k',
  '-movflags', '+faststart',
  outputPath
];

const ffmpegPath = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';

console.log('Starting FFmpeg render...');
const proc = spawn(ffmpegPath, ffmpegArgs, { stdio: ['ignore', 'pipe', 'pipe'] });

let lastLog = Date.now();
proc.stderr.on('data', (data) => {
  const str = data.toString();
  // Print progress line periodically
  if (Date.now() - lastLog > 3000 || str.includes('Error')) {
    const timeMatch = str.match(/time=\s*([\d:.]+)/);
    const speedMatch = str.match(/speed=\s*([\d.]+x)/);
    if (timeMatch) {
      console.log(`Rendering progress: time=${timeMatch[1]} speed=${speedMatch ? speedMatch[1] : 'N/A'}`);
      lastLog = Date.now();
    }
  }
});

proc.on('close', (code) => {
  if (code === 0) {
    console.log('SUCCESS! Video rendered to:', outputPath);
  } else {
    console.error('FFmpeg failed with exit code:', code);
    process.exit(code);
  }
});
