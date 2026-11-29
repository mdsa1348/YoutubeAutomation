const { execSync } = require('child_process');
const fs = require('fs');

const files = [
  'Speed_GTA6_Clip1_Store_Heist.mp4',
  'Speed_GTA6_Clip2_Police_Chase.mp4',
  'Speed_GTA6_Clip3_Camp_Shootout.mp4',
  'Speed_GTA6_Clip4_Plane_Escape.mp4'
];

files.forEach(f => {
  const p = 'D:/natokes/final ready to upload/' + f;
  if (!fs.existsSync(p)) {
    console.log(f, 'MISSING!');
    return;
  }
  const probe = JSON.parse(execSync(`"C:/Users/Sabbir/AppData/Local/Microsoft/WinGet/Links/ffprobe.exe" -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,pix_fmt -of json "${p}"`).toString());
  const v = probe.streams.find(s => s.codec_name === 'h264');
  console.log(`${f} | Duration: ${parseFloat(probe.format.duration).toFixed(1)}s | Res: ${v.width}x${v.height} | PixFmt: ${v.pix_fmt} | Size: ${(probe.format.size / (1024 * 1024)).toFixed(1)} MB`);
});
