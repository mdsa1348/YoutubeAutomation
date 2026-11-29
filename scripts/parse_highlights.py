import json

with open(r'D:\YoutubeAutomation_Data\output\temp\video_info.json', 'r', encoding='utf-16') as f:
    info = json.load(f)

print('Title:', info.get('title'))
print('Duration:', info.get('duration'))
print('\n--- CHAPTERS ---')
chapters = info.get('chapters') or []
for i, c in enumerate(chapters):
    print(f"{i+1}. [{int(c['start_time'])}s - {int(c['end_time'])}s] ({int(c['end_time'] - c['start_time'])}s) {c.get('title')}")

print('\n--- HEATMAP (Top Peaks) ---')
heatmap = info.get('heatmap') or []
sorted_h = sorted(heatmap, key=lambda x: x.get('value', 0), reverse=True)[:15]
for h in sorted_h:
    st = int(h.get('start_time'))
    et = int(h.get('end_time'))
    print(f"Score: {h.get('value', 0):.3f} | {st//60:02d}:{st%60:02d} - {et//60:02d}:{et%60:02d} ({st}s - {et}s)")
