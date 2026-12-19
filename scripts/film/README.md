# Chimera film worker

Run `npm ci && npm run build` here after editing the scene or encoder. Commit the resulting film.js and aac.js in the public chimera directory. Serve the repository root over HTTPS or localhost. No server keys are used.

The arrangement worker samples the vocal engine at 2,000-sample intervals (24 fps). The four illustrated styles use `story.ts` and compact mouth samples. The default Chimera concert uses the production instrument rigs and the MIT Chimera anatomy renderer, vendored from https://github.com/jamesondh/chimera-vocal-synth with the WASM URL changed to the site's voice.wasm. The encoder requests stereo PCM one second at a time. It uses H.264/AAC MP4 or VP9/Opus WebM, depending on browser support. Finished videos are local to the tab. A successful replacement releases the previous download.

## Check

Run `python3 -m http.server 8743 --bind 127.0.0.1` at the repository root. Here, run `npx playwright install chromium webkit` then `npm test`. Set FULL=1 to also render Chop Suey! and check the download and duration. Set SAVE_AS to keep the file, or BASE_URL to check another deployment.

Run `node direction-test.mjs` after installing dependencies to check timing and lyric cues across all eight bundled scores. With the local server running, use `node story-test.mjs` for a 30-second studio export with decoded frame checks, and `node style-test.mjs` for short exports of all five styles. Set STYLE=chimera for the concert in story-test.mjs. Run `node concert-plan-test.mjs` to verify camera and performance coverage across the bundled scores. Set SAVE_AS to keep the story video and SONG to choose a bundled song ID.

## 3D performers

Use /chimera/?performer=Deer to start with 3D performers selected. Adding &song=mahna selects a built-in score.
Chimera is the default. Fast uses a 720p canvas, lyric cues and 14 pre-rendered mesh poses per performer. Full motion uses WebGL 2 in the worker, 1080p, continuous head and mouth movement and a clean frame without captions. All use the same song preparation, audio mixer, encoding and local film storage.

Each performer in chimera/performers.js specifies a Chimera vocal tract, vibrato depth, presence and rate. Vocal synthesis shapes the resonance, records two bytes of lip and jaw movement per video frame, and keeps the written melody. A location or quality change reuses the audio. Switching performers regenerates the audio. The voices are synthetic, and distinct settings can sound similar on some scores.

Run npm ci and npm run build in this directory. Commit film.js, fast-film.js, cast-film.js and aac.js in chimera. build.mjs removes the duplicate embedded AAC worker because the site serves a separate same-origin copy. If the upstream bundle changes layout, review the build guard before updating.

After a rig change, start the local server described above. Run node bake.mjs and node thumbs.mjs to rebuild the WebP assets in chimera/cast. These steps need Chromium with WebGL 2. The order of the thumbnail grid follows the cast registry. Keep the first 20 entries for animals. Update the grid and group boundaries if adding entries.

Run node voices-test.mjs to check all 40 voices and asset dimensions. Run npm run test:cast for an end-to-end test of the picker, audition, 720p export and classic export. FULL=1 includes the 1080p path on a WebGL 2 browser. LONG=1 runs a complete 720p song. SAVE_AS is an optional path prefix for downloads. CHROME_PATH and BASE_URL override the browser executable and site origin.
