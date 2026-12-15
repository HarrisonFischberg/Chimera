---
name: youtube-stem-video
description: Turn a YouTube URL into a Chimera music video. Download the MP3 with yt-dlp (adapted from ComposioHQ/awesome-claude-skills video-downloader), separate it into stems with StemDeck's HTTP API, then feed the vocal stem plus celebrity reference images to ComfyUI+Wan (or MuAPI) to generate the singing video. Use when the user pastes a YouTube link and asks for a music video, karaoke track, or isolated vocals.
---

# YouTube → Stems → Music Video

Pipeline: **YouTube URL → MP3 → StemDeck stems → Wan local video** with the character's reference images from `chimera/cast/`.

## Prerequisites (on the RunNode box)

- `yt-dlp` and `ffmpeg` installed (`pip install -U yt-dlp`; ffmpeg via package manager).
- StemDeck running as a web server: easiest is Docker —
  ```bash
  docker run -d --name stemdeck -p 7860:7860 -v stemdeck-data:/data \
    --runtime=nvidia ghcr.io/stemdeckapp/stemdeck:latest   # drop --runtime for CPU
  curl -s http://localhost:7860/api/health
  ```
  (Desktop app also works; see https://github.com/stemdeckapp/stemdeck — docs/api.md lists every endpoint.)
- ComfyUI + Wan running (see `docs/AI-OPS-PROMPT.md` step 2) or a MuAPI key for the cloud path.

## Step 1 — Get the MP3 (video-downloader skill behavior)

Adapted from [ComposioHQ/awesome-claude-skills → video-downloader](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/video-downloader), audio-only mode:

```bash
python scripts/download_mp3.py "https://www.youtube.com/watch?v=VIDEO_ID" -o ./library/
# equivalent one-liner:
yt-dlp -x --audio-format mp3 --audio-quality 0 -o "./library/%(title)s.%(ext)s" "URL"
```

Save the resulting file path — you may also feed Chimera's own importer this MP3 (it accepts isolated vocals up to 6 minutes and adds piano), but for video generation continue with StemDeck.

## Step 2 — Separate stems with StemDeck

**Preferred: let StemDeck fetch the link itself** (enable online sources once in its Settings → Experimental; it uses the same yt-dlp):

```bash
JOB=$(curl -s -X POST http://localhost:7860/api/jobs \
  -H 'Content-Type: application/json' \
  -d '{"url":"https://www.youtube.com/watch?v=VIDEO_ID","stems":["vocals","drums","bass"]}' | python3 -c 'import sys,json;print(json.load(sys.stdin)["job_id"])')
```

**Or upload the MP3 you downloaded:**

```bash
JOB=$(curl -s -X POST http://localhost:7860/api/jobs \
  -F "file=@library/MySong.mp3" -F "stems=vocals" -F "stems=drums" | python3 -c 'import sys,json;print(json.load(sys.stdin)["job_id"])')
```

Poll until done (`state: "done"`), then pull what you need:

```bash
curl -s http://localhost:7860/api/jobs/$JOB | python3 -m json.tool          # watch state/progress
curl -s -o vocals.mp3  "http://localhost:7860/api/jobs/$JOB/stems/vocals.mp3"
curl -s -o backing.zip "http://localhost:7860/api/jobs/$JOB/stems/all.zip?stems=drums,bass,other"
```

Stems available from Demucs `htdemucs_6s`: vocals, drums, bass, guitar, piano, other — plus an optional lead/backing vocal split. For a karaoke-style Wan clip you typically want **vocals** (the singing) and the rest mixed as backing; for a cover video, send the full song and let Wan lip-sync to it.

## Step 3 — Build the music video with Wan local + reference images

1. Pick the character from the Chimera registry (`chimera/casting.js` or the `get_celebrity` MCP tool) — its `video` field is the appearance prompt, and `cast/celebrities/<photo>.jpg` (or a fresh Wikipedia portrait URL) is the likeness reference.
   **Collect every named person's photo:** the app already scans scene descriptions for names via `cast-api.js scanPeople()` (Wikipedia, key-free). For richer or non-Wikipedia subjects run server-side with the [glebis/claude-skills google-image-search](https://github.com/glebis/claude-skills/tree/main/google-image-search) skill (`SERPAPI_API_KEY` required): batch-config one query per named person, `--urls-only`, and attach the selected image URLs alongside the reference list so Wan keeps everyone's appearance consistent.
2. Host any input files at public URLs if using MuAPI (`chimera/cast-api.js hostFile()` does this via litterbox); ComfyUI on the same box can read local paths directly.
3. Submit through whichever backend Chimera is set to (see `cast-api.js` provider switch): reference-to-video with `images_list=[likeness]`, `audios_list=[vocals.mp3 or full song]`, prompt = character appearance + "lip-syncing and singing" + song context from Wikipedia (`get_character_reference`).
4. Poll for the result and save the MP4 next to the stems.

## Notes

- Copyright: StemDeck and yt-dlp download for personal use; you are responsible for rights to the audio (StemDeck's disclaimer applies).
- One job runs at a time on StemDeck — poll `/api/jobs/{id}/events` (SSE) instead of hammering `GET /api/jobs/{id}`.
- Stem names in URLs are exactly: vocals, drums, bass, guitar, piano, other.
- If the user only wants karaoke: use StemDeck's Karaoke mode output or just send the "all minus vocals" mix (`stems/all.zip` without vocals).