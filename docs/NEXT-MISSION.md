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

**3. Full-song Wan flow.**
Review branch `feature/wan-full-song`, finish whatever is unfinished there, and reconcile it with the main branch's clip flow (one obvious UX, not two).

**4. Professionalize + ship.**
Expand the roster (more famous people and creatures; every entry complete: voice profile `[timbre, gender, vibratoDepth, presence, rate]`, photo/wiki, hf source, model3d hints, video staging notes, phrase). Polish modal copy; keep the 390 px mobile assertion green. Keep CI green: `python3 tools/native.py`; any `scripts/film/` change ⇒ `npm run build` + commit regenerated workers together. Then open a PR to `main`, and merge when checks pass — the publish pipeline ships everything automatically.

## Rules
Never revert changes you didn't make. No credentials or pod identifiers in commits (they live in env/localStorage). Lyrics stay uncensored — add no filters. Verify every step with real commands and report what you ran. Update `docs/CELEBRITY-CAST.md` as you finish each job.