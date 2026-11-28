# Chinese Pathshala reels

9:16 animated product videos with Bangla subtitles.

- `products.js`: scripts, scene order, timings, photos and colour theme for all 8 videos
- `assets/site/`: photos, book pages and posters from chinesepathshala.com
- `template.html`: the animation; open `template.html?id=hsk` in a browser to preview live
- `render.js`: `node render.js <id>` makes `out/<id>.mp4`, and adds `audio/<id>.*` if present. `node render.js <id> --still` saves one frame per scene.
- `SCRIPTS.md`: lines to record

IDs: hsk, w1000, chars, interp, bnbook, bcourse, icourse, spoken
