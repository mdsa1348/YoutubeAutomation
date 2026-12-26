# "How it works" 3D videos

Topics (25): `lock engine brake pump motor gears bearing ratchet pulley hydraulic carjack shock clutch steering jet steam toilet spray speaker doorbell combo umbrella elevator dryer fridge`.

Each has one `.js` file. `common.js` holds the studio, camera, labels and cut-away tools; `kit.js` adds gears, pipes, moving dots and the short `show({...})` form used by the newer 20 topics; `sound.py` makes the sound effects.

    npm ci                                (first time only)
    python render.py lock test 5 11.5     (test pictures)
    python render.py lock full            (finished video)

New topic: write `topic.js` in the same shape and add it to the list `T` in `render.py`.

Test several at once: `bash t.sh "gears 1.6 5 8" "pulley 1.6 5 8"`. Check finished videos: `bash check.sh out.jpg How_x_works.mp4 ...`
