# "How a ... works" video prompts

Use this file to write a prompt for a new 3D explainer video on any topic.

For realistic (Blender), animated and advert styles, see [PROMPT_LIBRARY.md](PROMPT_LIBRARY.md).

## How to use it

**Quick way:** give an AI that can write and run code (such as Claude Code) this message:

```
Read stapler_video_project/PROMPT_REFERENCE.md.
Write a full prompt in the same style as Example 1 for: "How a [TOPIC] works".
Then make the video in a new folder next to stapler_video.
```

**By hand:** copy the template, replace everything in [brackets], and use the two examples to see how much detail to give.

What makes a prompt work well:

1. Explain the real mechanism first. The scenes follow from it.
2. One main action per scene, with one short caption (about 9 to 12 words at most).
3. Give exact times, colours and camera positions.
4. Use orange only for the part the viewer should watch.
5. Say how to see inside: fade the near side, or cut through it.
6. List what must not happen: parts passing through each other, flicker, gaps, overlapping text.
7. Ask for test pictures before the full render.

---

## Template for any product

```
Make a [20]-second 3D explainer video: "How a [PRODUCT] works".
Audience: [customers / students / factory staff]. Language: [English / Bengali].

FIRST, before any code:
- Explain in simple steps how the real [PRODUCT] works.
- List its main parts and which part moves which.
- Give me a scene table: time, action, camera, caption, sound.
- Ask me about anything unclear, then wait for my OK.

OUTPUT: MP4, [1920x1080 / 1080x1920 vertical], 30 fps. Three.js for the
3D, Playwright to draw each frame, FFmpeg to join. Each frame depends
only on time t.

LOOK: [clean studio], [pale grey] background, soft shadows, realistic
[metal / plastic / fabric]. Main colour [#______]. Only the most
important part is [orange].

MODEL: [list the parts]. Correct proportions, but enlarge tiny parts.
Split the body so it can open or turn see-through.

SCENES
1. Whole product, slow orbit, title.
2. See-through view, [3-5] labels.
3. Step 1: [action]. Caption: "[max 9 words]"
4. Step 2: [action], close-up. Caption: "[...]"
5. Step 3: [action], cut-through view. Caption: "[...]"
6. Return to the start position.
7. Final result. Closing line: "[...]"

CAMERA: one continuous shot, 30-degree lens, smooth moves. Go wide,
side, close-up, cut-through, wide. Stay still enough to read captions.

MOTION: physically correct, ease-in and ease-out, one main action at a
time. Parts must never pass through each other.

SOUND: effects matched to each action, quiet background tone,
[no voice / voice-over: calm, about 2 words per second].

CHECK: show me test pictures of every scene first. Fix gaps, flicker,
overlapping text and wrong movement, then render once.
```

---

## Example 1: stapler (full detail)

Project: `stapler_video/`

```
Make an 18.5-second 3D explainer video, "How a stapler works".

OUTPUT
- MP4 (H.264 + AAC), 1920x1080, 30 fps, 555 frames.
- Build the 3D in Three.js. Every frame must depend only on the time t.
- Open the page with Playwright, save each frame as JPEG (quality 92),
  and join frames and sound with FFmpeg.
- Show me test pictures at 1.8, 5, 9.7, 11.8, 13.2, 15.4 and 18 s before
  the full render.

LOOK
- Clean studio, pale blue-grey background and floor (#dfe6ea), light fog.
- One warm main light from upper right with soft shadows, plus soft
  room reflections on metal.
- Arm: glossy red #d8402f. Base: dark grey #2d3640. Magazine, staples and
  anvil: light steel. Blade: blue steel #55697a. Pusher: yellow #f2b632.
  Spring: blue #4f9fd8. Active staple: orange #ff7a1a.

3D MODEL (stapler about 14 units long, front facing +X)
- Rounded base with a steel anvil that has two curved grooves.
- Magazine and arm turn on the same rear hinge.
- Magazine holds 46 separate staples plus the active one, with a pusher
  and coil spring behind them.
- Driver blade fixed under the front of the arm.
- Curved return spring between base and magazine.
- Three sheets of paper with grey text lines.
- Draw staples and paper thicker than real so they are easy to see.
- Split base, anvil and paper at the staple, so the front half can fade
  away and show a clean cut-through.

MECHANISM (must be physically correct)
- At rest the magazine is raised 6 degrees and the arm about 5 more.
- The magazine touches the paper first, then the blade keeps moving.
- The blade pushes only the front staple down.
- The legs go straight through the paper, hit the grooves, curl inward
  and end flat under the paper. Leg length must stay constant.
- The next staple moves forward only after the blade has lifted.

SCENES (one continuous shot, smooth ease-in and ease-out)
1. 0-2.6 s: whole stapler, slow orbit. Paper slides in from the right.
   Title top left: "How a stapler works".
2. 2.6-6.2 s: near side fades to 12% opacity. Labels appear one by one:
   Driver blade, Staples, Spring and pusher, Anvil.
   Caption: "Inside, a spring keeps pushing a strip of staples forward"
3. 6.4-8 s: arm and magazine come down and clamp the paper.
   Caption: "1 Press down: the arm clamps the paper"
4. 8-10 s: close-up. Front staple turns orange, blade pushes it down.
   Caption: "2 The blade cuts one staple off the strip"
5. 10-13.4 s: front half fades out. Legs pierce the paper and curl in.
   Caption: "3 Legs pierce the paper, and the anvil folds them in"
6. 13.7-16 s: arm rises, next staple slides forward and turns orange.
   Caption: "4 Let go: the spring slides the next staple into place"
7. 16-18.5 s: stapler is solid again, stapled paper slides out.
   Caption: "Cut, pierce, fold. Done."

CAMERA (30-degree lens; position -> look-at point)
- 0 s:    (17, 9.5, 21)    -> (1.6, 1.5, -0.2)
- 2.6 s:  (12, 8, 22.5)    -> (1, 1.6, 0)
- 3.6 s:  (3.5, 5.2, 23)   -> (0.3, 1.7, 0)     side view
- 7.1 s:  (9.5, 4.6, 14)   -> (3, 1.6, 0)       three-quarter view
- 8.7 s:  (7.9, 2.9, 6.6)  -> (4.5, 1.55, 0)    close-up
- 11 s:   (10.6, 1.75, 1.5)-> (5, 0.98, 0)      front cut-through
- 14.3 s: (7.8, 4.5, 8)    -> (4.2, 2.2, 0)     release
- 17.1 s: (15.5, 8.6, 12.5)-> (5.4, 1, -0.5)    final view
Drift slowly between moves so the picture never freezes.

TEXT
- Font Inter, semi-bold. Captions 48 px, dark text on a white pill at the
  bottom, with a red number circle. Labels 34 px, white on a dark pill,
  with a thin line to the part. Fade in over 0.3 s. No overlaps.

SOUND (made in Python, no voice)
- 0.4 s paper slide, 7.5 s soft thud, 9.25 s sharp metal click,
  11 s paper piercing, 12.8 s heavy staple crunch, 14.6 s release click,
  15.15 s small feed click, 15.8 s paper slide.
- Very quiet, warm background chord, fading in and out.

CHECK BEFORE FINISHING
- No parts pass through each other, no flicker, no gaps, text readable.
```

### Optional voice-over

The stapler and zipper videos have sound effects only. To add a voice, put a block like this in the prompt:

```
VOICE: calm, friendly narrator, medium speed. Lower other sounds under it.
0.3 s   "Here's how a stapler works."
3.0 s   "Inside, a spring pushes the staples forward."
6.4 s   "Press down."
8.2 s   "The blade cuts one staple free."
10.4 s  "Its legs pierce the paper, and the anvil folds them."
14.0 s  "Then the next one slides in."
16.6 s  "Done!"
```

For a voice on your own computer, try Piper, a free text-to-speech tool. You can also record your own.

---

## Example 2: zipper (same style, new topic)

Project: `zipper_video/`. Output, text and check rules are the same as Example 1.

```
Make a 24.5-second 3D explainer video, "How a zipper works".
Use the same OUTPUT, TEXT and CHECK rules as the stapler prompt.

LOOK
- Same pale studio (#dfe6ea). Slider and pull tab: glossy red #d8402f.
  Tape: blue woven fabric with yellow stitching. Teeth: steel.
  Wedge: yellow #f2b632. The two teeth to watch: orange #ff7a1a and
  teal #18a5b8.

3D MODEL (zipper about 13 units long, lying flat, closing left to right)
- Two fabric tapes with 24 teeth each. One row is offset by half a step.
- Every tooth has a bump on one face and a hollow on the other.
- Slider: top and bottom plate, side flanges, a Y-shaped channel and a
  wedge between the rows. Pull tab hangs on a loop and can swing over.
- The top layer of the teeth can fade, to show the bumps and hollows.

MECHANISM (must be physically correct)
- The tape never stretches: teeth keep their spacing along the curve.
- The bend in the channel fans the teeth apart, which opens the gaps.
- As the rows straighten, each bump settles into the next hollow.
- Moving back, the wedge pushes the rows apart.

SCENES (one continuous shot)
1. 0-2.6 s: whole zipper, slider glides a little. Title top left.
2. 2.9-6.1 s: labels Teeth, Slider, Pull tab, Tape.
   Caption: "Two rows of teeth sit offset, so each tooth faces a gap"
3. 6.5-8.4 s: follow the slider.
   Caption: "1 Pull the tab: the slider squeezes the rows together"
4. 8.7-12.4 s: top plate see-through, slow close-up from above.
   Labels: Bump, Hollow.
   Caption: "2 The bend fans the teeth open, so each one slips into a gap"
5. 13.4-15.7 s: extreme close-up of the orange and teal teeth.
   Caption: "3 Each bump locks into the hollow of the next tooth"
6. 16-17.8 s: white arrows pull the tapes outwards, teeth stay locked.
   Caption: "4 Pull sideways: the bumps hold tight"
7. 18.2-20.8 s: slider goes back, see-through. Label: Wedge.
   Caption: "5 Slide back: the wedge pushes the rows apart"
8. 21.2-24.5 s: slider zips fully closed, wide shot.
   Caption: "Guide, hook, lock. Done."

SOUND (made in Python, no voice)
- One small metal tick each time the slider passes a tooth, so fast moves
  make a real "zzzip". Click at the lock, two soft tugs, end-stop click,
  quiet background chord.
```

---

## Where to use these prompts

- **Good fit:** an AI that can write and run code, such as Claude.
- **Poor fit:** Sora, Veo and similar video generators. They can't follow exact camera numbers or keep a mechanism accurate, so give them one short scene at a time.
- **For Blender:** replace the Three.js, Playwright and FFmpeg lines with "Write a Blender Python script and render with Eevee on my GPU".

Each run will look a little different. To get exactly the same video again, render the saved project folder instead of using the prompt.
