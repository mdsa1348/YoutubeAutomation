# Stapler video

Install first: Node.js, Python 3, ffmpeg (all free). Then, in this folder:

    npm install
    npm run build
    pip install -r requirements.txt
    playwright install chromium
    python render.py test 1.8 9.7 13.0
    python render.py full

`render.py` prints "Drawing with: ...". If it names your graphics card, the GPU is in use.
If it says SwiftShader, it is using the CPU. If the GPU fails, add `--cpu`.

- main.js: the 3D model, movement, camera and captions. Run `npm run build` after every change.
- sound.py: the sound effects.
- render.py: draws each frame and makes the MP4.

Where to change things in main.js: captions = `CAP`, camera = `K`, colours = `red`, `dark`, `HOT`.
The captions use the free font Inter. Without it installed, another font is used.
If you change the length, change 18.5 in render.py and sound.py too.
