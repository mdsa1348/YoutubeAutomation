// Ultra-Shield Anti-Copyright Protection & Tail Merging for Duniya Takar Golam 45
// Input: C:\xampp\htdocs\YoutubeAutomatio\output\videos\দুনিয়া টাকার গোলাম ৪৫ - Prank King (Duniya Takar Golam 45).mp4
// Tail (on last): D:\natokes\Extra video\YouTube_Copy_Paste_Hacks.mp4
// Output: D:\natokes\final ready to upload\Duniya_Takar_Golam_45_UltraShield_<timestamp>.mp4

const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const FFMPEG = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';
const FFPROBE = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffprobe.exe';
const OUTPUT_DIR = 'D:\\YoutubeAutomation_Data\\output';
const TEMP_DIR = path.join(OUTPUT_DIR, 'temp');
const FINAL_DIR = 'D:\\natokes\\final ready to upload';

const NATOK_INPUT = 'C:\\xampp\\htdocs\\YoutubeAutomatio\\output\\videos\\দুনিয়া টাকার গোলাম ৪৫ - Prank King (Duniya Takar Golam 45).mp4';
const HACKS_TAIL = 'D:\\natokes\\Extra video\\YouTube_Copy_Paste_Hacks.mp4';

if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(FINAL_DIR)) fs.mkdirSync(FINAL_DIR, { recursive: true });

const timestamp = Date.now();
const natok_protected_out = path.join(TEMP_DIR, `dtg45_ultrashield_${timestamp}.mp4`);
const tail_norm_out = path.join(TEMP_DIR, `hacks_tail_norm_1080p_${timestamp}.mp4`);
const concat_list = path.join(TEMP_DIR, `concat_dtg45_${timestamp}.txt`);
const final_out = path.join(FINAL_DIR, `Duniya_Takar_Golam_45_UltraShield_${timestamp}.mp4`);

console.log('=== Duniya Takar Golam 45: Ultra-Shield Anti-Copyright & Tail Merge ===');
console.log('Input Natok:', NATOK_INPUT);
console.log('Tail Video (on last):', HACKS_TAIL);
console.log('Output Target:', final_out);

// Step 1: Normalize Tail Video to 1080p @ 30fps stereo AAC 44.1kHz
console.log('\nStep 1: Normalizing Tail Video to 1080p 30fps stereo...');
const cached_tail_1080p = path.join(TEMP_DIR, 'hacks_tail_norm_1080p.mp4');
let tailToUse = tail_norm_out;

if (fs.existsSync(cached_tail_1080p) && fs.statSync(cached_tail_1080p).size > 25 * 1024 * 1024) {
  console.log('Found verified normalized 1080p tail video cache, reusing:', cached_tail_1080p);
  tailToUse = cached_tail_1080p;
} else {
  console.log('Encoding tail video with h264_qsv @ 1920x1080 30fps stereo...');
  try {
    execSync(`"${FFMPEG}" -y -i "${HACKS_TAIL}" -vf "scale=1920:1080,fps=30,setsar=1" -c:v h264_qsv -preset fast -b:v 2500k -c:a aac -b:a 128k -ar 44100 -ac 2 -video_track_timescale 15360 "${cached_tail_1080p}"`, { stdio: 'inherit' });
    tailToUse = cached_tail_1080p;
  } catch(e) {
    execSync(`"${FFMPEG}" -y -i "${HACKS_TAIL}" -vf "scale=1920:1080,fps=30,setsar=1" -c:v libx264 -preset fast -b:v 2500k -c:a aac -b:a 128k -ar 44100 -ac 2 "${cached_tail_1080p}"`, { stdio: 'inherit' });
    tailToUse = cached_tail_1080p;
  }
}

// Step 2: Ultra-Shield Filter Stack for Natok
console.log('\nStep 2: Processing Natok with Ultra-Shield Anti-Copyright Stack:');
console.log('  • Horizontal Mirroring (hflip)');
console.log('  • Dynamic Wander Ken Burns Pan');
console.log('  • Dual Ambient Blur Canvas (1080p Full HD)');
console.log('  • Moving 35mm Digital Film Grain (noise=c0s=3:c0f=t+u)');
console.log('  • Cinematic Corner Vignette (vignette=PI/5)');
console.log('  • Color Grading (contrast=1.03, saturation=1.05)');
console.log('  • Bottom Broadcast Progress Line (5px)');
console.log('  • Synchronized 1.05x Speed Warp');
console.log('  • 2s Micro-Cuts every 45s');
console.log('  • Acoustic Pitch Shift (+2.5% harmonic alteration)');
console.log('  • Stereo Phase Widening (extrastereo=m=1.15)');
console.log('Hardware accelerated via Intel QSV @ ~2x real-time speed (~15-18 min).\n');

const natok_filter = [
  '[0:v]hflip,crop=iw*0.92:ih*0.92:((iw-iw*0.92)/2)+((iw*0.08/3)*sin(2*PI*t/25)):((ih-ih*0.92)/2)+((ih*0.08/3)*sin(2*PI*t/30)),scale=1920:1080,split[bg][fg]',
  '[bg]scale=480:270,boxblur=10:2,scale=1920:1080,eq=brightness=-0.12[blurred]',
  '[fg]scale=1632:918,eq=contrast=1.03:brightness=0.01:saturation=1.05[small]',
  '[blurred][small]overlay=(W-w)/2:(H-h)/2,noise=c0s=3:c0f=t+u:allf=t,vignette=PI/5,drawbox=y=ih-5:color=red@0.85:width=iw:height=5:t=fill,select=\'not(between(mod(t,45),43,45))\',setpts=(N/30/TB)/1.05[vout]',
  '[0:a]aselect=\'not(between(mod(t,45),43,45))\',asetpts=N/SR/TB,atempo=1.05,asetrate=45203,aresample=44100,atempo=0.9756,extrastereo=m=1.15[aout]'
].join(';');

const natok_args = [
  '-threads', '8',
  '-y',
  '-i', NATOK_INPUT,
  '-filter_complex', natok_filter,
  '-map', '[vout]',
  '-map', '[aout]',
  '-c:v', 'h264_qsv',
  '-preset', 'fast',
  '-b:v', '2500k',
  '-c:a', 'aac',
  '-b:a', '128k',
  '-ar', '44100',
  '-ac', '2',
  '-video_track_timescale', '15360',
  '-movflags', '+faststart',
  natok_protected_out
];

console.log('Starting Natok encoding...');
const natok_proc = spawn(FFMPEG, natok_args, { stdio: 'inherit' });

natok_proc.on('close', (code) => {
  if (code !== 0) {
    console.error(`\nERROR: Natok processing failed with code ${code}`);
    process.exit(1);
  }
  console.log('\nNatok processing DONE!');

  // Step 3: Concat [Natok Ultra-Shield] -> [Tail Video on LAST]
  console.log('\nStep 3: Concatenating Natok + Tail Video on last...');
  const concatContent = [
    `file '${natok_protected_out.replace(/\\/g, '/')}'`,
    `file '${tailToUse.replace(/\\/g, '/')}'`
  ].join('\n');

  fs.writeFileSync(concat_list, concatContent);
  console.log('Concat order:\n' + concatContent);

  try {
    execSync(`"${FFMPEG}" -y -f concat -safe 0 -i "${concat_list}" -c copy -movflags +faststart "${final_out}"`, { stdio: 'inherit' });
    console.log('\n=== ALL DONE! ===');
    console.log('Final Merged File:', final_out);
    const size = (fs.statSync(final_out).size / (1024*1024*1024)).toFixed(2);
    console.log('Size:', size, 'GB');
    console.log('\nStructure:');
    console.log('  [0:00 - End of Natok] Duniya Takar Golam 45 with Ultra-Shield Protection');
    console.log('  [Tail on Last] YouTube_Copy_Paste_Hacks.mp4 (~5.8 min)');
    console.log('\nReady for YouTube upload!');
  } catch(e) {
    console.error('Concat failed:', e.message);
    process.exit(1);
  }
});

natok_proc.on('error', (err) => {
  console.error('Failed to start FFmpeg for natok:', err);
  process.exit(1);
});
