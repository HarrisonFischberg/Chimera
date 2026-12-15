# Next mission — copy the block below into your AI

You are continuing work on **Chimera** (HarrisonFischberg/Chimera, branch `bionic/celebrity-cast-engine`). Much is already done; do not redo it.

## Canonical UX flow (Harrison's exact words, distilled — build the backend to match)
1. **Music library:** pick a song from the 5,000+ catalog OR paste a YouTube link and press OK — the app captures it (stored as `chimera-youtube` in localStorage; the shipped UI does this already).
2. **Next step is an explicit performer choice: "Chimera or Celebrity?"** The mode toggle + celebrity strip implement this today; make the choice feel like the obvious next step after song capture.
3. **If Celebrity — behind the scenes, automatically:** (a) gather reference images of the character from the web (Google/Wikipedia via `scanPeople()` and the glebis google-image-search skill), (b) find their REAL voice (RVC checkpoint per NEXT-MISSION job 2; bundled clips as instant preview), (c) map that voice onto the song: StemDeck separates the captured/selected track, RVC converts the vocal stem into the celebrity's timbre, and the remix replaces the lead vocals — full band intact.
4. **Then two buttons: Generate sound / Generate video.**
   - *Generate sound* → the celebrity-voiced full mix (downloadable).
   - *Generate video with Chimera selected* → the current renderer/Wan flow unchanged.
   - *Generate video with a Celebrity selected* → if the song came from YouTube, REVIEW the original YouTube video itself (frames/scenes via yt-dlp + vision), build the director storyboard from that review plus the shot-list rules in job 3, and produce the music video featuring the celebrity AND every person associated with them (scanPeople references, continuity-locked).

## The north-star user flow (everything below serves this)

1. The user pastes a **YouTube link** into Chimera.
2. It becomes an **MP3** (yt-dlp), then **StemDeck splits it into tracks**: vocals, drums, bass, guitar, piano, other.
3. The user **selects a celebrity** (Trump, Elvis, Shrek…). Their **exact voice model sings the actual song**: the vocal stem is converted with that celebrity's RVC checkpoint so every lyric comes out in their timbre — full vocals and everything, not lip-sync references.
4. The converted vocal + all other stems are **remixed into one complete song** in the celebrity's voice (ffmpeg/mediabunny on the server; this mix is also downloadable as audio from Chimera).
5. **Wan builds a music video around it**: multiple generated clips with different camera shots/staging (wide stage shot, close-up performance, crazy background per the song's context from Wikipedia), stitched into one MP4 with the celebrity-voiced full mix as its soundtrack.

The end state: link in → finished music video out, in a handful of clicks, at zero ongoing cost to Harrison.

## Already complete — verify, don't rebuild
- Celebrity cast engine: 20 voice profiles, bundled portraits (`chimera/cast/celebrities/`), bundled REAL recorded voices (`chimera/cast/voices/`, "Hear their REAL voice"), uncensored lyrics (`chimera/slang.js`).
- Shared registry: `tools/cast_mcp.py` loads characters straight from `chimera/casting.js`; keep the literal valid JSON.
- Wan 2.2 video generation on a private RunPod A100 tunnel via ComfyUI, with a Studio "Create Wan clip" flow (reference photo upload, Wikipedia song context, litterbox sharing). Full runbook: `docs/CELEBRITY-CAST.md`.
- Self-contained GLB loading in the film worker; browser renderer works without any backend.
- Streamlined performer UI: 3D-performers panel shows a one-tap celebrity portrait strip, an always-visible status line stating exactly who sings (default Chimera voice vs animal rig vs "★ Name sings your song"), descriptive mode tooltips and help copy. Keep this behavior when you touch studio.js/index.html.

Read first: `docs/HANDOFF.md` (constraints + CI rules), `docs/CELEBRITY-CAST.md` (runbook). Baseline tests before touching anything:
```bash
python3 -m http.server 8743 --bind 127.0.0.1 &   # repo root
cd scripts/film && npm ci
node celebrity-test.mjs && node workshop-test.mjs && npm run test:cast
```

## Your jobs, in order (each one moves the north-star flow forward)

**1. YouTube → stems (StemDeck).** See `skills/youtube-stem-video/SKILL.md`. Deploy StemDeck on the RunNode/RunPod box: `docker run -d --name stemdeck -p 7860:7860 -v stemdeck-data:/data --runtime=nvidia ghcr.io/stemdeckapp/stemdeck:latest` (CPU fallback without `--runtime`); verify `/api/health`. Add a Chimera UI path + `cast-api.js` provider that takes a YouTube URL, POSTs `{"url":…,"stems":["vocals","drums","bass","guitar","piano","other"]}` to `/api/jobs`, polls via SSE (`/api/jobs/{id}/events`) and pulls each stem (`/api/jobs/{id}/stems/<name>.mp3`). Install yt-dlp + ffmpeg for the local-MP3 fallback path. Feed StemDeck's detected key/tempo/synced lyrics into Chimera's song import when present.

**2. The celebrity sings the whole song (voice conversion service).** On the RunNode box run an RVC inference service (e.g. the RVC WebUI's inference API or a small FastAPI wrapper around `rvc-python`): input = any vocal stem + a named celebrity checkpoint; output = that stem in their timbre. Then remix: converted vocals + drums/bass/guitar/piano/other stems → one full-mix MP3 (ffmpeg), surfaced in Chimera as both a downloadable audio and the soundtrack for step 3's video. Populate checkpoints per celebrity: query `https://huggingface.co/api/models?search=<name>+rvc` (+ `/api/spaces`) for everyone missing one (Garcia, Freeman, Mercury, Elvis-singing-timbre, Sinatra, Prince, Whitney, Bob Ross, Snoop, Homer, creatures); note licenses; download and register each adopted checkpoint in `casting.js` (`hfVoiceModel` field) so the service can pick it by character name. Where no checkpoint exists yet, fall back to Chimera's impression profile and say so in the UI. Also bundle a trimmed ~15–20 s converted sample per celebrity into `chimera/cast/voices/<slug>.m4a` for instant "Hear their REAL voice" previews.

**3. Multi-shot music video — an AI "prompt director" + Wan montage.**
The video prompt is built by an LLM, not a template, and covers the ENTIRE song length as a mapped shot list. Flow:
1. The user picks a celebrity + pastes a YouTube link, and may add free-form notes ("JD Vance, Rubio and Kash Patel are all part of the Queen band taking harmonies, walking through Washington DC… make it absurd, hilarious and funny"). Store that as the video's *vision* string.
2. Build a director prompt from: the character registry entry (`casting.js` appearance/staging fields), Wikipedia context for celebrity + song/artist (already implemented in `referenceContext()`), StemDeck's detected sections/timing, the user's vision notes, and an absurdity dial. Ask an LLM to return a shot-list JSON covering the whole song: `[{start,end,scene,cameraWork,characters}]` — one entry per Wan-able segment (2–45 s each, 16 fps, 4n+1 frames), aligned so cuts land on musical sections (intro → ballad → opera head → hard rock → coda get different staging energy). Enforce continuity: the LLM must reuse IDENTICAL character-description strings across every shot they appear in (Vance/Rubio/Patel look the same in all of them), and the lead's likeness comes from the reference image, not text.
3. Reuse Chimera's existing `ask(provider,key,prompt)` pattern from `discover.js` for the LLM call (user-supplied key stays in localStorage; ship a deterministic template-based shot-list fallback when no key is set — map song sections to a rotating pool of camera moves and let the vision string color every segment).
4. Generate one Wan clip per shot with its scene prompt + the character reference images, then stitch segments + the celebrity-voiced full mix into a single MP4 (mediabunny/ffmpeg, same container the player accepts). Show per-shot progress; allow regenerating a single shot without redoing the rest.
Reference images: `cast-api.js scanPeople()` already extracts every named person from the scene/vision text and attaches their Wikipedia portraits (shown as thumbnails in the workshop). When wiring the director's shot list, pass those resolved references per character; for people without good Wikipedia photos or for richer sets, use the glebis/claude-skills google-image-search skill server-side (SerpApi key) — see `skills/youtube-stem-video/SKILL.md` step 3.
Golden example to support end-to-end: "Donald Trump sings Bohemian Rhapsody" with Vance/Rubio/Patel as the Queen-band harmonizers wandering Washington DC — absurd, hilarious, full song length. Review branch `feature/wan-full-song`, finish what's unfinished there, and reconcile it with this flow (one obvious UX, not two).

**4. Browser-GPU video — offload generation to the visitor's device.** Goal: a "Your GPU (free)" provider so visitors generate clips on their own hardware via WebGPU, quality close enough that most won't notice, zero cost to Harrison.
1. **PoC gate first:** standalone page/worker producing a 2–5 s 480p clip through WebGPU (`navigator.gpu`) from prompt + reference image. Evaluate Wan2.2 TI2V-5B, Wan2.1-T2V-1.3B and lightning/causvid-style 4-step distills; runtimes: transformers.js (if its Wan support is mature), onnxruntime-web with exported ONNX, or an MLC/WebGPU diffusion stack — pick what actually runs today. HF weights are CORS-served; stream once into Cache Storage; report first-visit download size.
2. **Device tiers:** ≥8 GB VRAM/unified → 720p short clips; 4–8 GB → 480p fewer frames; no WebGPU → honest fallback message pointing at the server provider. Diffusion in a module worker, step progress, cancel support.
3. Client-side audio mux with mediabunny producing the same MP4 shape as the server path.
4. Provider option ("RunPod cloud" / "Your device") reusing prompt builder + reference images; label browser renders clearly.
5. **Document measured results** in `docs/CELEBRITY-CAST.md`: winning model/runtime, seconds-per-clip per tier, download sizes, quality comparison vs the A100 path. If quality can't reach acceptable levels, say so with evidence and propose the best compromise instead of silently shipping something bad.

**5. Reels Mode.** Apply the Instagram-grammar rules in `docs/REELS-FORMAT.md` to the director and export: hook-first shot validation (absurd visual in 0–3 s), 3–8 s shot cap, loopable mid-beat ending, per-song style-lock persistence with the shot-list JSON, and karaoke caption burn-in via ffmpeg ASS subtitles from StemDeck synced lyrics. Default Reels exports to 9:16.

**6. Professionalize + ship.** Expand the roster (every entry complete: voice profile `[timbre, gender, vibratoDepth, presence, rate]`, photo/wiki, `hf` source, `hfVoiceModel` checkpoint, model3d hints, video staging notes, phrase). Polish modal copy; keep the 390 px mobile assertion green. Keep CI green: `python3 tools/native.py`; any `scripts/film/` change ⇒ `npm run build` + commit regenerated workers together. Then open a PR to `main` and merge when checks pass — the publish pipeline ships everything automatically.

## Rules
Never revert changes you didn't make. No credentials or pod identifiers in commits (they live in env/localStorage). Lyrics stay uncensored — add no filters. Verify every step with real commands and report what you ran. Update `docs/CELEBRITY-CAST.md` as you finish each job.