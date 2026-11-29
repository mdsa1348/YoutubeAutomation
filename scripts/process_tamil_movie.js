// Ultra-Shield Anti-Copyright Protection & Tail Merging for Tamil Bangla Dubbed Movie
// Input: C:\Users\Sabbir\Downloads\NEW TAMIL BANGLA DUBBING MOVIE 2026 _ তামিল মুভি বাংলা ডাবিং _ Tamil Bangla Movie 2026 _ Mahesh Babu.mp4
// Tail (on last): D:\natokes\Extra video\YouTube_Copy_Paste_Hacks.mp4
// Output: D:\natokes\final ready to upload\Mahesh_Babu_Tamil_Bangla_Dubbed_Movie_UltraShield_<timestamp>.mp4

const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const FFMPEG = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';
const FFPROBE = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffprobe.exe';
const OUTPUT_DIR = 'D:\\YoutubeAutomation_Data\\output';
const TEMP_DIR = path.join(OUTPUT_DIR, 'temp');
const FINAL_DIR = 'D:\\natokes\\final ready to upload';

const MOVIE_INPUT = 'C:\\Users\\Sabbir\\Downloads\\NEW TAMIL BANGLA DUBBING MOVIE 2026 _ তামিল মুভি বাংলা ডাবিং _ Tamil Bangla Movie 2026 _ Mahesh Babu.mp4';
const HACKS_TAIL = 'D:\\natokes\\Extra video\\YouTube_Copy_Paste_Hacks.mp4';

if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(FINAL_DIR)) fs.mkdirSync(FINAL_DIR, { recursive: true });

const timestamp = Date.now();
const movie_protected_out = path.join(TEMP_DIR, `movie_ultrashield_${timestamp}.mp4`);
const tail_norm_out = path.join(TEMP_DIR, `hacks_tail_norm_${timestamp}.mp4`);
const concat_list = path.join(TEMP_DIR, `concat_ultrashield_${timestamp}.txt`);
const final_out = path.join(FINAL_DIR, `Mahesh_Babu_Tamil_Bangla_Dubbed_Movie_UltraShield_${timestamp}.mp4`);

console.log('=== Tamil Bangla Dubbed Movie: Ultra-Shield Anti-Copyright & Tail Merge ===');
console.log('Input Movie:', MOVIE_INPUT);
console.log('Tail Video (on last):', HACKS_TAIL);
console.log('Output Target:', final_out);
console.log('\nStep 1: Checking Tail Video (YouTube_Copy_Paste_Hacks.mp4)...');

// Check if pre-normalized tail exists and is valid
const cached_tail = path.join(TEMP_DIR, 'hacks_tail_norm.mp4');
let tailToUse = tail_norm_out;

if (fs.existsSync(cached_tail) && fs.statSync(cached_tail).size > 20 * 1024 * 1024) {
  console.log('Found verified normalized tail video cache, reusing:', cached_tail);
  tailToUse = cached_tail;
} else {
  console.log('Encoding tail video with h264_qsv @ 1280x720 30fps stereo...');
  try {
    execSync(`"${FFMPEG}" -y -i "${HACKS_TAIL}" -vf "scale=1280:720,fps=30,setsar=1" -c:v h264_qsv -preset fast -b:v 1500k -c:a aac -b:a 128k -ar 44100 -ac 2 -video_track_timescale 15360 "${tail_norm_out}"`, { stdio: 'inherit' });
    tailToUse = tail_norm_out;
  } catch(e) {
    execSync(`"${FFMPEG}" -y -i "${HACKS_TAIL}" -vf "scale=1280:720,fps=30,setsar=1" -c:v libx264 -preset fast -b:v 1500k -c:a aac -b:a 128k -ar 44100 -ac 2 "${tail_norm_out}"`, { stdio: 'inherit' });
    tailToUse = tail_norm_out;
  }
}

console.log('\nStep 2: Processing Movie with Ultra-Shield Anti-Copyright Stack:');
console.log('  • Horizontal Mirroring (hflip)');
console.log('  • Dynamic Wander Ken Burns Pan');
console.log('  • Dual Ambient Blur Canvas (720p HD)');
console.log('  • Moving 35mm Digital Film Grain (noise=c0s=3:c0f=t+u)');
console.log('  • Cinematic Corner Vignette (vignette=PI/5)');
console.log('  • Color Grading (contrast=1.03, saturation=1.05)');
console.log('  • Bottom Broadcast Progress Line (5px)');
console.log('  • Synchronized 1.05x Speed Warp');
console.log('  • 2s Micro-Cuts every 45s');
console.log('  • Acoustic Pitch Shift (+2.5% harmonic alteration)');
console.log('  • Stereo Phase Widening (extrastereo=m=1.15)');
console.log('Hardware accelerated via Intel QSV @ ~2.5x - 3.5x real-time speed.\n');

const movie_filter = [
  '[0:v]hflip,crop=iw*0.92:ih*0.92:((iw-iw*0.92)/2)+((iw*0.08/3)*sin(2*PI*t/25)):((ih-ih*0.92)/2)+((ih*0.08/3)*sin(2*PI*t/30)),scale=1280:720,split[bg][fg]',
  '[bg]scale=320:180,boxblur=10:2,scale=1280:720,eq=brightness=-0.12[blurred]',
  '[fg]scale=1088:612,eq=contrast=1.03:brightness=0.01:saturation=1.05[small]',
  '[blurred][small]overlay=(W-w)/2:(H-h)/2,noise=c0s=3:c0f=t+u:allf=t,vignette=PI/5,drawbox=y=ih-5:color=red@0.85:width=iw:height=5:t=fill,select=\'not(between(mod(t,45),43,45))\',setpts=(N/30/TB)/1.05[vout]',
  '[0:a]aselect=\'not(between(mod(t,45),43,45))\',asetpts=N/SR/TB,atempo=1.05,asetrate=45203,aresample=44100,atempo=0.9756,extrastereo=m=1.15[aout]'
].join(';');

const movie_args = [
  '-threads', '8',
  '-y',
  '-i', MOVIE_INPUT,
  '-filter_complex', movie_filter,
  '-map', '[vout]',
  '-map', '[aout]',
  '-c:v', 'h264_qsv',
  '-preset', 'fast',
  '-b:v', '1500k',
  '-c:a', 'aac',
  '-b:a', '128k',
  '-ar', '44100',
  '-ac', '2',
  '-video_track_timescale', '15360',
  '-movflags', '+faststart',
  movie_protected_out
];

console.log('Starting movie encoding...');
const movie_proc = spawn(FFMPEG, movie_args, { stdio: 'inherit' });

movie_proc.on('close', (code) => {
  if (code !== 0) {
    console.error(`\nERROR: Movie processing failed with code ${code}`);
    process.exit(1);
  }
  console.log('\nMovie processing DONE!');

  // Step 3: Concat [Movie Ultra-Shield] -> [Tail Video on LAST]
  console.log('\nStep 3: Concatenating Movie + Tail Video on last...');
  const concatContent = [
    `file '${movie_protected_out.replace(/\\/g, '/')}'`,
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
    console.log('  [0:00 - End of Movie] Tamil Bangla Dubbed Movie with Ultra-Shield Protection');
    console.log('  [Tail on Last] YouTube_Copy_Paste_Hacks.mp4 (~5.8 min)');
    console.log('\nReady for YouTube upload!');
  } catch(e) {
    console.error('Concat failed:', e.message);
    process.exit(1);
  }
});

movie_proc.on('error', (err) => {
  console.error('Failed to start FFmpeg for movie:', err);
  process.exit(1);
});
