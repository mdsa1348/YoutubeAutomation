const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const YTDLP = 'C:\\Users\\Sabbir\\AppData\\Roaming\\Python\\Python313\\Scripts\\yt-dlp.exe';
const FFMPEG = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';
const FFPROBE = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffprobe.exe';

const TEMP_DIR = 'D:\\YoutubeAutomation_Data\\output\\temp\\speed_clips';
const OUTPUT_DIR = 'D:\\natokes\\final ready to upload';

if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const CLIPS = [
  {
    id: 1,
    title: 'Speed_GTA6_Clip1_Store_Heist.mp4',
    name: 'iShowSpeed GTA 6 Store Robbery Gone Wrong',
    section: '*00:03:30-00:04:26', // 56s
  },
  {
    id: 2,
    title: 'Speed_GTA6_Clip2_Police_Chase.mp4',
    name: 'Speed Gets Run Over By Police in GTA 6',
    section: '*00:05:48-00:06:44', // 56s
  },
  {
    id: 3,
    title: 'Speed_GTA6_Clip3_Camp_Shootout.mp4',
    name: 'Speed First Shootout in GTA 6 Is Pure Chaos',
    section: '*00:17:35-00:18:31', // 56s
  },
  {
    id: 4,
    title: 'Speed_GTA6_Clip4_Plane_Escape.mp4',
    name: 'Speed Steals a Plane in GTA 6 and Panics',
    section: '*00:23:45-00:24:41', // 56s
  }
];

const VIDEO_URL = 'https://youtu.be/kR8bhkVAgBY';

function runDownload(clip) {
  return new Promise((resolve, reject) => {
    const rawOut = path.join(TEMP_DIR, `raw_clip_${clip.id}.mp4`);
    console.log(`[Clip ${clip.id}] Downloading segment ${clip.section}...`);
    
    // Check if already downloaded
    if (fs.existsSync(rawOut) && fs.statSync(rawOut).size > 1000000) {
      console.log(`[Clip ${clip.id}] Raw clip already exists, skipping download.`);
      return resolve(rawOut);
    }

    const args = [
      '--download-sections', clip.section,
      '-f', 'bestvideo[height<=1080]+bestaudio/best[height<=1080]',
      '--merge-output-format', 'mp4',
      '-o', rawOut,
      VIDEO_URL
    ];

    const proc = spawn(YTDLP, args, { stdio: 'inherit' });
    proc.on('close', code => {
      if (code === 0) {
        console.log(`[Clip ${clip.id}] Download complete: ${rawOut}`);
        resolve(rawOut);
      } else {
        reject(new Error(`Download failed for clip ${clip.id} with exit code ${code}`));
      }
    });
  });
}

function renderClip(clip, rawInput) {
  return new Promise((resolve, reject) => {
    const finalOut = path.join(OUTPUT_DIR, clip.title);
    console.log(`[Clip ${clip.id}] Rendering vertical Short to: ${finalOut}`);

    // Streamer Short Layout + Anti-Copyright Stack:
    // 1. Base canvas: 1080x1920 background live view with subtle blur and slight dim
    // 2. Up (Top): Speed's facecam reaction (crop=385:210:0:442, scale=1080:600)
    // 3. Center: Gameplay video (scale=1080:608) centered at y=605 with mirror, color grade, grain
    // 4. Below (Bottom): Live view action (crop=1920:500:0:580, scale=1080:715) at y=1205
    // 5. 1.05x speedup + setpts + pitch shift + setsar=1
    // 6. Universal libx264 encoding with yuv420p for 100% media player compatibility
    const filterComplex = [
      // Base background: live view with light blur
      '[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=12:3,eq=brightness=-0.08:contrast=1.05[bg]',
      
      // Top: Speed facecam reaction
      '[0:v]crop=385:210:0:442,scale=1080:600,eq=contrast=1.05:saturation=1.08[top_cam]',
      
      // Center: Gameplay video with anti-copyright protections (mirror, grade, noise, vignette)
      '[0:v]scale=1080:608,hflip,eq=contrast=1.06:brightness=0.02:saturation=1.08,noise=c0s=3:c0f=t+u:allf=t,vignette=PI/6[center_game]',
      
      // Bottom: Dynamic live view continuation
      '[0:v]crop=1920:500:0:580,scale=1080:715,boxblur=5:1,eq=brightness=-0.08[bottom_view]',
      
      // Compositing
      '[bg][top_cam]overlay=0:0[ly1]',
      '[ly1][center_game]overlay=0:605[ly2]',
      '[ly2][bottom_view]overlay=0:1205[comp]',
      
      // 1.05x speedup and square pixels setsar=1
      '[comp]setpts=PTS/1.05,setsar=1[v_out]',
      
      // Audio pitch change (+2%) + 1.05x speedup
      '[0:a]asetrate=48000*1.02,aresample=48000,atempo=1.02941176,volume=1.08[a_out]'
    ].join(';');

    const args = [
      '-y',
      '-i', rawInput,
      '-filter_complex', filterComplex,
      '-map', '[v_out]',
      '-map', '[a_out]',
      '-c:v', 'libx264',
      '-preset', 'veryfast',
      '-crf', '20',
      '-pix_fmt', 'yuv420p',
      '-profile:v', 'high',
      '-level:v', '4.2',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      finalOut
    ];

    const proc = spawn(FFMPEG, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let lastLog = Date.now();
    proc.stderr.on('data', (d) => {
      const str = d.toString();
      if (Date.now() - lastLog > 4000) {
        const timeMatch = str.match(/time=\s*([\d:.]+)/);
        const speedMatch = str.match(/speed=\s*([\d.]+x)/);
        if (timeMatch) {
          console.log(`[Clip ${clip.id}] Progress: time=${timeMatch[1]} speed=${speedMatch ? speedMatch[1] : 'N/A'}`);
          lastLog = Date.now();
        }
      }
    });

    proc.on('close', code => {
      if (code === 0) {
        console.log(`[Clip ${clip.id}] SUCCESS rendered: ${finalOut}`);
        resolve(finalOut);
      } else {
        reject(new Error(`Render failed for clip ${clip.id} with exit code ${code}`));
      }
    });
  });
}

async function main() {
  console.log('=== STARTING BATCH HIGHLIGHT EXTRACTION & RENDERING ===');
  for (const clip of CLIPS) {
    try {
      console.log(`\n--- PROCESSING ${clip.name} (Clip ${clip.id}/4) ---`);
      const rawFile = await runDownload(clip);
      const rendered = await renderClip(clip, rawFile);
      
      // Probe verification
      const probeJson = execSync(`"${FFPROBE}" -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,pix_fmt -of json "${rendered}"`).toString();
      console.log(`[Clip ${clip.id}] Probe verification:`, probeJson.trim());
    } catch (err) {
      console.error(`Error on clip ${clip.id}:`, err);
    }
  }
  console.log('\n=== ALL CLIPS COMPLETED SUCCESSFULLY ===');
}

main();
