const { spawnSync } = require('child_process');
const ffmpeg = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';

// Let's create a test composition image
// Canvas: 1080x1920
// Top (y=0 to 600): Speed Facecam (crop=385:220:0:440, scale=1080:610)
// Center (y=610 to 1220): Gameplay (crop 16:9 or scale 1080:608)
// Bottom (y=1220 to 1920): Live view / bottom view or ambient live stream action
// With subtle divider lines or stylish border

const filter = [
  // 1. Base canvas (live view background with subtle blur)
  '[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=12:3,eq=brightness=-0.08:contrast=1.05[bg]',
  
  // 2. Top: Speed Live Cam
  '[0:v]crop=385:220:0:440,scale=1080:610,eq=contrast=1.05:saturation=1.08[top_cam]',
  
  // 3. Center: Gameplay
  '[0:v]scale=1080:608,eq=contrast=1.06:brightness=0.02:saturation=1.06[center_game]',
  
  // 4. Combine onto background:
  // Overlay top cam at y=20
  '[bg][top_cam]overlay=0:20[layer1]',
  // Overlay center game at y=650
  '[layer1][center_game]overlay=0:650[layer2]',
  // Bottom live view: let's crop the bottom half of the gameplay at high res
  '[0:v]crop=1920:500:0:580,scale=1080:600,boxblur=4:1,eq=brightness=-0.1[bottom_view]',
  '[layer2][bottom_view]overlay=0:1280[outv]'
].join(';');

const args = [
  '-y',
  '-i', 'D:\\YoutubeAutomation_Data\\output\\temp\\speed_sample_frame.jpg',
  '-filter_complex', filter,
  '-map', '[outv]',
  '-frames:v', '1',
  'D:\\YoutubeAutomation_Data\\output\\temp\\test_layout.jpg'
];

const res = spawnSync(ffmpeg, args, { stdio: 'inherit' });
console.log('Result code:', res.status);
