# Video prompt library

Prompts for realistic and animated videos on any topic. For the "How a ... works" style we already use, see [PROMPT_REFERENCE.md](PROMPT_REFERENCE.md).

**How to use it:** paste one base prompt, add one type or style, and replace everything in [brackets]. Or tell Claude Code:

```
Read stapler_video_project/PROMPT_LIBRARY.md.
Make a video about [TOPIC] using [Realistic type 2 / Animated style 8].
```

None of the prompts in this file have been rendered yet. Always ask for test pictures first.

## What runs where

| Tool | Runs on | Use it for |
|---|---|---|
| Code: Three.js, SVG, Canvas | This PC. Our 18-25 s stapler and zipper videos took 1-2 minutes each | "How it works" videos, animated styles 2, 3, 6, 8 |
| Blender | A computer with a strong graphics card, or a Colab GPU. This PC has only Intel UHD 620 graphics, so Cycles would run on the CPU and be very slow | Realistic types 1-7, animated styles 1, 4, 5, 7 |
| AI generators: Veo, Kling | Their own websites, usually paid | Realistic type 8, animated style 9 |

## Which one to choose

| Goal | Best choice | Difficulty |
|---|---|---|
| Explain a mechanism | PROMPT_REFERENCE.md, or realistic 1 or 2 | Medium |
| Explain a service | Animated 2 or 3 | Easy |
| Advertise a product | Animated 7 or 8, or realistic 3 | Easy to medium |
| Tell a story | Animated 1, 5 or 9 | Hard |
| Handmade look | Animated 4 or 6 | Medium |

On this PC, start with animated style 2 or 8: they use code only. Characters are the hardest part to get right from code, so use an AI generator or a ready-made Blender character for those.

---

# Part A: realistic videos (Blender)

## Realistic base prompt (paste this first)

```
Write a Blender Python script that builds, animates and renders this video.
Check my Blender version first and use only commands that work in it.

REALISM
- Cycles on GPU, 256 samples, adaptive sampling, OpenImageDenoise.
- AgX colour, real-world sizes in metres.
- Physically based materials: fine scratches, fingerprints, slight
  roughness variation. Nothing perfectly clean or perfectly sharp.
- Bevel every hard edge (0.3-1 mm) so it catches light.
- Studio light: large soft key, weaker fill, thin rim light, HDRI
  reflections. Soft contact shadows.
- Camera: full-frame, 50-85 mm lens, f/4 to f/8, focus on the action.

SMOOTHNESS
- 1920x1080, 60 fps, motion blur shutter 0.5.
- Bezier ease-in and ease-out. No sudden starts, stops or direction changes.
- Camera follows one smooth curve and tracks an empty object.
- Heavy parts start slowly. Springs overshoot slightly, then settle.
- Overlap movements by 3-6 frames. Hold 1 second on each key moment.

WORKFLOW
1. Give me a scene table and wait for my OK.
2. Render one still per scene for approval.
3. Render a fast low-quality preview to check movement.
4. Render the final as PNG frames, then join with FFmpeg (H.264, CRF 16).

AVOID: plastic-looking metal, flicker, floating objects, parts passing
through each other, overexposed whites, shaky camera, unreadable text.
```

### Render settings

| | Test | Final |
|---|---|---|
| Size | 960x540 | 1920x1080 |
| Samples | 32 | 256 |
| Frame rate | 30 | 60 |

A 20-second video at 60 fps is 1,200 frames. At 10 seconds per frame, that takes about 3 hours 20 minutes. At 30 fps it takes half as long and still looks smooth with motion blur.

## Realistic types (add one)

### 1. Realistic mechanism

```
TYPE: 20 s, how a [stapler] works inside.
Hero shot > outer shell turns to clear glass > macro view of [blade and
spring] > slow-motion cut-through of the key action > shell returns.
Brushed steel, painted metal, black rubber. 100 mm macro for close-ups.
```

### 2. Exploded view

```
TYPE: 15 s exploded view of a [product].
Product floats and turns slowly. Parts separate along one axis in order,
0.15 s apart, and hang still. Thin labels appear. Camera moves through
the gaps. Everything returns and locks together with a small click.
```

### 3. Luxury advert

```
TYPE: 15 s premium advert for a [product].
Black background. A thin strip of light slides across the surface and
reveals the shape. 3 macro shots of texture, one slow orbit, then the
full product with logo space. Deep contrast, one accent colour: [gold].
```

### 4. Fabric and bedding

```
TYPE: 20 s video of a [cotton bedsheet set].
Cloth simulation: sheet falls softly onto a bed, wrinkles, then settles.
Macro shot of the weave with tiny loose fibres. Pillows drop with soft
weight. Warm morning window light, curtains moving gently.
Fabric: visible weave, soft sheen, natural folds, stitched hems.
```

### 5. Factory process

```
TYPE: 30 s, how [fabric] is made, from raw material to packed product.
One continuous camera move along the production line. Stations:
[spinning > weaving > dyeing > cutting > stitching > packing].
Repeating machine motion, light dust in the air, short caption per station.
```

### 6. Miniature world

```
TYPE: 15 s isometric miniature of a [shop / factory / city street].
Tilt-shift blur, toy-like scale, soft daylight. Small people and vehicles
move in a loop. Buildings pop up one by one. Last frame matches the first.
```

### 7. Vertical social video

```
TYPE: 12 s vertical, 1080x1920, for Reels and Shorts.
The most surprising action happens in the first 1.5 s. One camera change
every 2-3 s with matched movement. Large captions, kept away from the
top 15% and bottom 25%. Ending loops into the start.
```

### 8. Live-action look (AI generators such as Veo or Kling)

Use this one alone, without the base prompt.

```
Extreme macro shot, 100 mm lens. A steel stapler on a wooden desk presses
slowly down on white paper. Soft window light from the left, shallow
focus, fine dust in the air. Camera slides slowly right. Natural motion,
realistic metal reflections, one continuous 8-second shot.
Sound: quiet room, one crisp metal click. No text, no music.
```

It can look very real, but the inner mechanism may be wrong. Use types 1 or 2 when accuracy matters.

---

# Part B: animated videos

## Animation base prompt (paste this first)

```
Make a [15]-second animated video about [TOPIC], 1920x1080, 30 fps, MP4.

STORY: hook in the first 2 s > problem > action > happy ending.
One clear idea per scene. Maximum 9 words of text on screen.

ANIMATION
- Anticipation: a small move back before every big move.
- Squash and stretch on soft objects, keeping their volume the same.
- Overshoot, then settle. Hair, cloth and tails follow 3-5 frames late.
- Move in curves, not straight lines. Ease-in and ease-out everywhere.
- Characters blink every 2-4 s and breathe while standing still.
- Hold each important pose for at least 0.5 s.

DESIGN
- Original characters only. Maximum 5 main colours: [colours].
- Same character shape, colours and size in every scene.
- Simple background, with the strongest contrast on the main action.

SOUND: an effect for each action, light music, [voice / no voice].

WORKFLOW: scene table > character design > one test picture per scene >
my OK > full render.
AVOID: stiff movement, sliding feet, flicker, changing faces, crowded text.
```

## Animated styles (add one)

### 1. 3D cartoon character (Blender)

```
STYLE: soft 3D family-film look. Big eyes, rounded shapes, warm light,
soft skin and cloth shading.
[A small friendly tailor] finds [a torn blanket], has an idea, sews it
quickly, then proudly shows it. Clear facial expressions. Camera at the
character's eye level, slow push-in on emotional moments.
```

### 2. Flat 2D explainer (code: SVG or Canvas)

```
STYLE: flat vector shapes, no outlines, rounded corners, bold colours.
Explain [how online ordering works] in 4 steps. Each object changes shape
into the next one: phone > box > truck > house. Icons pop in with a small
bounce. No hard cuts.
```

### 3. Whiteboard drawing (code: SVG)

```
STYLE: black marker on a white board, plus one accent colour.
Lines draw themselves in natural hand order, at the speed of the voice.
Colour fills in after each drawing finishes. The camera slides across one
large board and zooms out at the end to show the complete picture.
```

### 4. Clay stop-motion (Blender)

```
STYLE: handmade clay with fingerprints and small dents, on a miniature
cardboard set. Animate at 12 poses per second, each held for 2 frames
in a 24 fps video, not 30. Tiny shape changes between poses.
[A clay stapler] wakes up, stretches, and staples paper with one big jump.
```

### 5. Anime-inspired (Blender toon shading)

```
STYLE: original anime-inspired look. Two-tone shadows, clean dark
outlines, painted sky, glowing evening light.
[A girl flies a kite on a rooftop.] Wind moves her hair, clothes and the
grass. Slow camera rise, drifting clouds, light flare at the end.
```

### 6. Paper cut-out (code or Blender)

```
STYLE: layered coloured paper, visible fibres, real shadows between layers.
A pop-up book opens and [a village market] unfolds. Paper trees sway and
paper people move on hinges. The camera travels through the layers.
```

### 7. Object comes alive (Blender)

```
STYLE: bright, funny 3D cartoon.
[A pillow] has eyes, a mouth and small arms. It is [tired and flat], gets
[fluffed up], then bounces happily onto the bed. Strong squash and stretch.
The expression changes before the body moves. 10 s, one joke, loops.
```

### 8. Motion graphics (code)

```
STYLE: bold text and geometric shapes, [3] colours.
Message: "[your line]". Words slide, scale and rotate exactly on the beat
at 120 BPM (one beat = 0.5 s). Shapes wipe between scenes. Finish on the
logo with 1.5 s of stillness.
```

### 9. AI video generators such as Veo or Kling

Use this one alone, without the base prompt.

```
Soft 3D cartoon animation. A small original character, a round blue bird
with a yellow scarf, tries to lift a huge red stapler, slips, then laughs.
Bright workshop, warm light, expressive face, bouncy movement. Camera
slowly moves closer. One continuous 8-second shot. No text.
```

Paste the same character description into every shot so the character changes less.
