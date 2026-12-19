# Chimera Studio

[Chimera V3.1 browser studio and audio import](docs/BROWSER-STUDIO.md)

[Open the studio](https://harrisonfischberg.com/chimera/) · [Publishing runs](https://github.com/HarrisonFischberg/Chimera/actions/workflows/publish.yml) · [Live revision](https://harrisonfischberg.com/chimera/build.json)

Chimera V3.1 synthesizes the music library, extracts YouTube audio directly in the visitor's browser, matches YouTube titles to arrangements and turns local recordings or direct audio URLs into wireframe music videos. Audio processing and video encoding run on the visitor’s device. See [music-video.js](chimera/music-video.js) for the public workflow. Older workshop features are restricted to local development.

[Generate a song, download MP3 or WAV, and prepare separate stems](skills/youtube-stem-video/README.md)

## Duet Director and Virtual Supergroup

Choose a library song and open **Duet Director**. Preview two singers, assign lines individually or in batches, and select players for the parts present in the score. **Both** doubles the melody. **Harmony** adds a lower third based on the estimated scale. Players change note length and dynamics. You can also switch instrument sounds or mute individual sections.

**Generate duet** renders the full song for playback and audio download. **Generate video** uses that mix and the selected video length to export a 720p portrait performance with timed lyrics. **Back to solo** restores the regular renderer. Drafts stay in the current tab until reload. Raw recordings and pasted URLs use the standard studio.

Run `node tools/test-ensemble.mjs` to check arrangement and synthesis. With the repository served on port 8743, run `node duet-test.mjs` from `scripts/film` to test the editor and video export in Chromium.

## Code review guide

Start with [studio.js](chimera/studio.js) and follow **generateVideo** into [render.js](chimera/render.js). The arrangement worker produces separate vocal and band stems. The video worker requests stereo audio a second at a time and exports the selected visual style.

| Area | Read first | What it does |
|---|---|---|
| Singing model | [Human voice](vocal-synth/crates/chimera/src/voice/human_voice.rs) · [Engine](vocal-synth/crates/chimera/src/engine.rs) · [Contract](vocal-synth/docs/rust-engine.md) | Rust physical model of the vocal tract, sound source and articulation |
| Browser bindings | [WebAssembly ABI](vocal-synth/crates/chimera-wasm/src/lib.rs) · [Planner](vocal-synth/crates/chimera-wasm/src/api.rs) | Planner commands, gesture buffers, sample rendering and telemetry |
| Singing and mixing | [Synth](chimera/synth.js) · [Phrase worker](chimera/singer.js) · [Voice profiles](chimera/performers.js) | Syllables, vibrato, tone, timing, jaw and lip motion |
| Band | [Arrangement](chimera/arrange.js) · [C sampler](scripts/synth/band.c) · [TinySoundFont](scripts/synth/tsf.h) | Melody and chord changes, MIDI instrument synthesis |
| Library | [Catalog](chimera/catalog.js) · [Lookup](chimera/discover.js) · [Audit](scripts/audit/README.md) | Song and artist search, checked scores, imports and optional online lookup |
| Original renderer | [Scene](scripts/film/scene.ts) · [Anatomy](scripts/film/chimera/src/ui/render/anatomy3d.ts) | Wireframe singer and animated instruments |
| 3D performers | [Meshes and rigs](scripts/film/portraits.js) · [Full motion](scripts/film/perform.ts) · [Fast mode](scripts/film/fast.ts) · [Cast assets](chimera/cast) | 20 animals and 20 original singers. Full motion uses WebGL 2. Fast mode uses poses rendered from the same rigs. |
| Celebrity cast | [Registry](chimera/casting.js) · [Discovery APIs](chimera/cast-api.js) · [MCP server](tools/cast_mcp.py) · [Docs](docs/CELEBRITY-CAST.md) | Impression voices for famous people and creatures, live Sketchfab / Hugging Face / Wikipedia discovery, uncensored slang dictionary and private ComfyUI / Wan rendering. |
| Video and storage | [Encoder](scripts/film/worker.ts) · [Player](chimera/queue.js) · [Local films](chimera/film-store.js) | MP4 or WebM output, replay and browser-local downloads |
| Release | [GitHub Actions](.github/workflows/publish.yml) · [Site integration](tools/publish.py) | Checks the build, stages a scoped release and publishes through the existing site |

## Run locally

From this repository's root, run `python3 -m http.server 8743 --bind 127.0.0.1` and open [Chimera](http://127.0.0.1:8743/chimera/). No build or provider key is needed for a bundled score. The top-level directory contains private development files, so keep this server on localhost.

Use a current browser with WebCodecs. Try Single song, Mixer, 3D performers and Hear voice. The full example films remain on the website. Their local gallery links require those separate media assets. Saved projects and videos are origin-specific. Localhost cannot read the live site's browser storage.

## Build and verify

- **Video** — Use Node 24 and run `npm ci && npm run build` in [scripts/film](scripts/film/README.md). Commit the rebuilt workers with their sources. When changing meshes, regenerate the fast pose sheets and picker thumbnails as described in the film README.
- **Vocal model** — Install Rust and the wasm32-unknown-unknown target. In vocal-synth run `cargo build --locked --release --target wasm32-unknown-unknown -p chimera-wasm` and copy `target/wasm32-unknown-unknown/release/chimera_wasm.wasm` to `../chimera/voice.wasm`. Run `cargo test --locked -p chimera --test engine`. The vendored upstream React demo is separate from the production interface in [chimera](chimera).
- **Instruments** — With Zig 0.14.1 run `zig cc -Iscripts/synth -target wasm32-wasi -mexec-model=reactor -O3 -DNDEBUG -Wl,--strip-all scripts/synth/band.c -o chimera/band.wasm` from the root.
- **Native changes** — Stage any new source files. After rebuilding and testing the relevant WASM, run `python3 tools/native.py --record` and commit the updated [fingerprints](tools/native.json). CI checks for drift between the recorded inputs and compiled files. It does not compile Rust or Zig on each push.
- **Catalog** — Keep the compressed indexes together. Follow [the audit procedure](scripts/audit/README.md) to rebuild them. The filenames and checked references are bundled. Original external music collections, lookup services, individual recording caches and API credentials are not included.

## Publishing

Every push to main runs verification. A separate job with a deploy key writes a release to [harrison-site](https://github.com/HarrisonFischberg/harrison-site). Cloudflare serves the files at the existing URLs. The release includes the studio, gallery shortcuts and covers, HLS player and related build scripts. The site's asset exclusions keep scripts private. The Rust source stays here. The existing homepage, security headers, DNS, example film media and other apps stay in harrison-site.

Edit the engine here. Direct edits to managed paths on harrison-site cause the next publish to stop for review. The deployment manifest lives in scripts/chimera-release.json on that repo. The deploy key is repository-wide, so restrict who can modify main or the publishing workflow. Only the publish job receives it. No key is embedded in a public asset.

After a successful Cloudflare build, compare the [live revision](https://harrisonfischberg.com/chimera/build.json) to the full commit SHA here. For rollback, revert the relevant changes on Chimera main to trigger a fresh verified release. Retry a failed release from Actions after resolving its cause. A failed check leaves the previous site deployment serving.

## Provenance

The initial [vocal-synth](vocal-synth) snapshot is Jameson Hodge's [Chimera Vocal Synth at f462be2](https://github.com/jamesondh/chimera-vocal-synth/tree/f462be25751c2471ae0e6e8db2f51964cb44d848), preserved with its [MIT license](vocal-synth/LICENSE). The website code and built files came from [harrison-site d643632](https://github.com/HarrisonFischberg/harrison-site/commit/d643632296aaac9866769930add23912cdf49d61). Third-party assets and software retain their own terms. See [credits](chimera/credits.txt) and [licenses](chimera/licenses).
