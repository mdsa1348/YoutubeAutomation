# Korean story videos (episodes 3 onwards)

One shared engine, one folder per episode. Episodes 1 and 2 are in `../korean_story_video` and `../korean_story_video_02_bus`.

| File | What it does |
|---|---|
| `NN_name/story.txt` | Voices, script, Bengali pronunciation and meaning, sound effects, final card |
| `NN_name/scene.js` | Characters, place, camera, faces and hands for each line |
| `engine.js` | Draws people, effects and the page. Change the colours at the top |
| `sound.py` | Makes voices, effects and music. Page name (`brand`) is near the end |

Make one episode:

    python sound.py 03_factory          (needs internet)
    python sheet.py 03_factory          (one test picture per line)
    python render.py 03_factory full    (about 1.5 minutes)

New episode: copy a folder, rewrite `story.txt` and `scene.js`. A story line looks like:

    a .3 .8 | Bengali meaning | pronunciation=Korean=word meaning ; ... | sound s 0

`a` or `b` is the speaker, then the pause before and after in seconds.
