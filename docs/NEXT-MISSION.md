# Next mission — copy the block below into your AI

You are continuing work on **Chimera** (HarrisonFischberg/Chimera, branch `bionic/celebrity-cast-engine`). Much is already done; do not redo it.

## Already complete — verify, don't rebuild
- Celebrity cast engine: 20 voice profiles, bundled portraits (`chimera/cast/celebrities/`), bundled REAL recorded voices (`chimera/cast/voices/`, "Hear their REAL voice"), uncensored lyrics (`chimera/slang.js`).
- Shared registry: `tools/cast_mcp.py` loads characters straight from `chimera/casting.js`; keep the literal valid JSON.
- Wan 2.2 video generation on a private RunPod A100 tunnel via ComfyUI, with a Studio "Create Wan clip" flow (reference photo upload, Wikipedia song context, litterbox sharing). Full runbook: `docs/CELEBRITY-CAST.md`.
- Self-contained GLB loading in the film worker; browser renderer works without any backend.

Read first: `docs/HANDOFF.md` (constraints + CI rules), `docs/CELEBRITY-CAST.md` (runbook). Baseline tests before touching anything:
```bash
python3 -m http.server 8743 --bind 127.0.0.1 &   # repo root
cd scripts/film && npm ci
node celebrity-test.mjs && node workshop-test.mjs && npm run test:cast
```

## Your jobs, in order

**1. StemDeck: YouTube → stems (see `skills/youtube-stem-video/SKILL.md`).**
Deploy StemDeck on the RunNode/RunPod box: `docker run -d --name stemdeck -p 7860:7860 -v stemdeck-data:/data --runtime=nvidia ghcr.io/stemdeckapp/stemdeck:latest` (CPU fallback without `--runtime`). Verify `/api/health`. Then wire a `stemdeck` provider into the app so "Make a singing video" / the Wan clip flow accepts a YouTube URL directly: POST `{"url":…,"stems":["vocals","drums","bass"]}` to `/api/jobs`, poll via SSE (`/api/jobs/{id}/events`), and submit the vocals stem (+ backing mix) as the audio reference alongside the character's likeness image. Also install yt-dlp + ffmpeg so the skill's local-MP3 path works, and feed StemDeck's detected key/tempo/synced-lyrics into Chimera's song import when available.

**2. Exact voices for everyone missing one.**
For each celebrity whose `casting.js` entry lacks a strong `hf` source (Garcia, Freeman, Mercury, Elvis-singing-timbre, Sinatra, Prince, Whitney, Bob Ross, Snoop, Homer, the creatures): query `https://huggingface.co/api/models?search=<name>+rvc` and `/api/spaces`; note licenses. Where a checkpoint is good, render a Chimera stem → convert with RVC (local or its HF Space) → trim ~15–20 s → `ffmpeg -ac 1 -b:a 96k out.m4a` → bundle in `chimera/cast/voices/<slug>.m4a` and add it to the registry's real-voice field so "Hear their REAL voice" works offline forever.

**3. Browser-GPU video — offload generation to the visitor's device (the big one).**
Goal: a "Your GPU (free)" provider so visitors generate Wan clips on their own hardware via WebGPU, with quality close enough to the RunPod path that most users won't notice — and zero GPU cost for Harrison.
1. **PoC gate first (do not integrate before this passes):** in a standalone page/worker, run a distilled or quantized Wan model through WebGPU (`navigator.gpu`) and produce a 2–5 s, 480p clip from a prompt + reference image. Candidate models to evaluate: Wan2.2 TI2V-5B, Wan2.1-T2V-1.3B, and lightning/causvid-style 4-step distilled variants; runtimes to evaluate: transformers.js (if its Wan support is mature), onnxruntime-web with exported ONNX, or an MLC/WebGPU diffusion stack — pick whichever actually runs today, not the one that looks best on paper. Hugging Face hosts the weights and serves CORS, so stream them once into Cache Storage; report first-visit download size in your results.
2. **Device tiers + graceful degradation:** read `navigator.gpu` adapter limits (memory, features). ≥8 GB VRAM/unified → 720p short clips; 4–8 GB → 480p, fewer frames; no WebGPU or tiny memory → show the honest fallback message pointing at the server provider. Never block the UI: run diffusion in a module worker, report step progress, allow cancel.
3. **Audio muxing stays client-side** with mediabunny (already a dependency of `scripts/film`) — the browser path must produce the same MP4 shape (H.264/AAC or WebM/Opus) the player already accepts.
4. **Wire it into the existing Wan clip flow as a provider option** ("RunPod cloud" / "Your device") reusing the same prompt builder, reference images and polling/progress UX. Label browser renders clearly ("generated on your device").
5. **Document measured results** in `docs/CELEBRITY-CAST.md`: which model/runtime won, seconds-per-clip per tier, download sizes, and a quality comparison clip set vs the A100 path. If WebGPU Wan truly cannot reach acceptable quality, say so with evidence and propose the best compromise (e.g., smaller frame count + upscale) instead of silently shipping something bad.

**4. Full-song Wan flow.**
Review branch `feature/wan-full-song`, finish whatever is unfinished there, and reconcile it with the main branch's clip flow (one obvious UX, not two).

**5. Professionalize + ship.**
Expand the roster (more famous people and creatures; every entry complete: voice profile `[timbre, gender, vibratoDepth, presence, rate]`, photo/wiki, hf source, model3d hints, video staging notes, phrase). Polish modal copy; keep the 390 px mobile assertion green. Keep CI green: `python3 tools/native.py`; any `scripts/film/` change ⇒ `npm run build` + commit regenerated workers together. Then open a PR to `main`, and merge when checks pass — the publish pipeline ships everything automatically.

## Rules
Never revert changes you didn't make. No credentials or pod identifiers in commits (they live in env/localStorage). Lyrics stay uncensored — add no filters. Verify every step with real commands and report what you ran. Update `docs/CELEBRITY-CAST.md` as you finish each job.