const { spawn } = require('child_process');
const FFMPEG = 'C:\\Users\\Sabbir\\AppData\\Local\\Microsoft\\WinGet\\Links\\ffmpeg.exe';
const input = 'C:\\Users\\Sabbir\\Downloads\\NEW TAMIL BANGLA DUBBING MOVIE 2026 _ তামিল মুভি বাংলা ডাবিং _ Tamil Bangla Movie 2026 _ Mahesh Babu.mp4';
const out = 'D:\\YoutubeAutomation_Data\\output\\temp\\test_ultrashield_15s.mp4';

const vFilter = [
  '[0:v]hflip,crop=iw*0.92:ih*0.92:((iw-iw*0.92)/2)+((iw*0.08/3)*sin(2*PI*t/25)):((ih-ih*0.92)/2)+((ih*0.08/3)*sin(2*PI*t/30)),scale=1280:720,split[bg][fg]',
  '[bg]scale=320:180,boxblur=10:2,scale=1280:720,eq=brightness=-0.12[blurred]',
  '[fg]scale=1088:612,eq=contrast=1.03:brightness=0.01:saturation=1.05[small]',
  '[blurred][small]overlay=(W-w)/2:(H-h)/2,noise=c0s=3:c0f=t+u:allf=t,vignette=PI/5,drawbox=y=ih-5:color=red@0.85:width=iw:height=5:t=fill,select=\'not(between(mod(t,45),43,45))\',setpts=(N/30/TB)/1.05[vout]',
  '[0:a]aselect=\'not(between(mod(t,45),43,45))\',asetpts=N/SR/TB,atempo=1.05,asetrate=45203,aresample=44100,atempo=0.9756,extrastereo=m=1.15[aout]'
].join(';');

const args = [
  '-threads', '8',
  '-y',
  '-ss', '120',
  '-t', '15',
  '-i', input,
  '-filter_complex', vFilter,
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
  out
];

console.log('Testing Ultra-Shield filter graph on 15s clip...');
const p = spawn(FFMPEG, args, { stdio: 'inherit' });
p.on('close', (code) => {
  console.log('Exit code:', code);
  process.exit(code);
});
