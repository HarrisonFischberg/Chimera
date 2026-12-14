# Chimera Studio · cast and video

## Render a clip

Open [Studio](https://harrisonfischberg.com/chimera/), choose a song, select 3D performers and open **Choose a performer → Create a Wan clip**. Pick an animal first to change the default deer. The scene is editable. Original creatures also have their own clip button. For other profiles supply your own reference photo. Studio never sends a catalog portrait to Wan.

Allow local network access when prompted. The workstation must have an active private tunnel. The cloud GPU is billed for uptime even while idle. There is no separate video API key. Visitors without the tunnel can still use the browser renderer.

- Choose 2, 5, 15, 30 or 45 seconds, or Full song, at 480p or 720p. Dimensions are rounded to Wan multiples of 32. The model uses 16 fps and 4n+1 frames. The 720p option needs more memory.
- Short clips send the image and optional audio to the pod. Longer videos send only reference frames and the prompt to the pod. Audio stays in the browser. If you rendered the same song, the current mix can supply the opening seconds. Wan TI2V animates the prompt and optional first frame. CreateVideo muxes audio. It does not provide phoneme alignment.
- Wikipedia context sends the song title to [Wikipedia](https://en.wikipedia.org/api/rest_v1/). Disable it for private titles. Public sharing via [Litterbox](https://litterbox.catbox.moe/) is separate and optional. URL audio must permit browser CORS. Prefer a local file.
- The pod stores inputs and outputs. Download the MP4 before stopping it. Closing the dialog stops polling but does not cancel GPU work. Recover outputs in ComfyUI history.

## 45 seconds and full songs

Choose **Length → Full song** for the exact soundtrack length. Attach audio, use the current mix or let Studio synthesize the selected song. For a fixed-length video, the audio must cover that length. An upload takes precedence over a URL, then the current mix or library. Fixed-length renders can be silent if you deselect the mix or library option.

For videos longer than five seconds, [the sequence renderer](../scripts/film/sequence.ts) loads on demand. Each 45-second section contains nine five-second jobs. The spare 81st frame becomes the next reference while frames 1–80 go into the MP4 at 16 fps. With an uploaded photo, choose cuts back to it every 15 or 45 seconds or continue from the previous frame throughout. A shorter final shot is trimmed at the song end. The browser encodes one H.264 track and one continuous AAC soundtrack, avoiding audio restarts. This is not phoneme-level lip sync.

Keep the tab, dialog and GPU tunnel open until download. On a connection error, **Resume video** reuses the shots and active job ID in memory. Editing fields, refreshing or closing discards this state. The pod may still finish an outstanding shot. RunPod charges for uptime, and long songs require more time and browser memory. The individual MP4s stay on the pod. Download the assembled file before closing the dialog.

## Private RunPod service

The tested Linux A100 container has CUDA PyTorch 2.8.0+cu129, 80 GB VRAM and no systemd. Use a PyTorch image with at least 25 GB free disk. The [stock Wan 2.2 workflow](https://docs.comfy.org/tutorials/video/wan/wan2_2) uses [Comfy-Org weights](https://huggingface.co/Comfy-Org/Wan-2.2) pinned by revision and SHA-256. The Manager package is installed but disabled. No hosted custom node is needed.

From the checkout on the pod run `bash mcp/setup-pod.sh` for initial installation. Supervisor starts ComfyUI and restarts it on process exit. Logs are in `/workspace/chimera/wan.log`. For a new container with a preserved installation run `/workspace/chimera/env/bin/supervisord -c /absolute/path/to/mcp/supervisord.conf` once from the pod startup script. The observed /workspace is container storage. **Pod stop or migration can discard the installation and SSH configuration.** Use a persistent volume and startup hook for redeployment. See [RunPod storage](https://docs.runpod.io/pods/storage/types).

Bind ComfyUI to 127.0.0.1:8188 only. There is no application password. Use pinned SSH host keys, a dedicated restricted key and a localhost forward. Do not publish port 8188. The Mac login agent com.harrisonfischberg.chimera reconnects to the current pod. Reconfigure after a host or SSH port change. The CORS origin is https://harrisonfischberg.com. The public Studio CSP permits this loopback port. For development use the mock tests or configure a dedicated development server with the exact local origin.

```sh
curl -fsS http://127.0.0.1:8188/system_stats
python3 mcp/smoke.py /tmp/chimera-smoke.mp4
```

The smoke test needs FFmpeg and FFprobe. It posts [the graph](../mcp/comfyui-workflow.json) to /prompt, polls /history/{id}, fetches /view and decodes every frame. The film build copies that graph to the site. [cast-api.js](../chimera/cast-api.js) adjusts prompt, seed, dimensions, frame count and optional inputs. A100 verification on December 14 produced 33 H.264 frames at 640×352 in 23.76 s of server execution. A browser test with photo and WAV produced 832×480 H.264 plus AAC in 14.90 s on a warm model. These are individual runs.

## 3D models

**Choose a performer → 3D models & voices** loads the bundled [Deer by Quaternius, CC0](https://poly.pizza/m/T6Cs7tmMHJ), a self-contained local GLB up to 32 MiB, or a [Sketchfab](https://sketchfab.com/developers/download-api) search result with the user's token. The token stays in the dialog and goes only to the Download API. Some models provide only zipped glTF or require downloads outside the browser. Check each license and credit creators. Remote GLBs cache in IndexedDB. The worker centers the model, plays Idle when present and drives supported mouth morphs. The deer has a head joint and no jaw. Choosing a stock performer restores the built-in rig.

## Voices and discovery

[casting.js](../chimera/casting.js) holds 20 additional profiles alongside the 20 animal rigs. Luna Moth appears as a guest below the 39 original picker buttons. The [stdio MCP server](../tools/cast_mcp.py) reads the JSON literals directly and retains the hf_voice alias. [Example configuration](../mcp/mcp-config.example.json). Run `node voices-test.mjs` from scripts/film to check registry parity, voice uniqueness, recordings and poses. See [handoff](HANDOFF.md) for CI.

The seven existing offline recordings are separate from synthetic impressions. [Hub search audit](VOICE-SOURCES.md) covers the 16 named people and characters. A repository license tag and title alone do not establish training provenance or vocal quality. No synthetic conversion is presented as a recording. Review checkpoint files and terms before using a community model.

## Uncensored lyrics

Nothing is filtered. Lyrics go through the vocal engine exactly as written:

- CMUdict (bundled, 126k entries) covers classic profanity — fuck, shit, bitch, damn, ass, hell and inflections.
- [chimera/slang.js](../chimera/slang.js) adds correct pronunciations for modern slang (rizz, gyatt, sus, bussin…) loaded alongside CMUdict by `g2pLoad`.
- Unknown or invented words fall back to letter-to-sound rules in the Rust engine (`vocal-synth/crates/chimera/src/phonetics/english.rs`), so even made-up creature names sing.

The only limits are musical: a line may use at most 55 syllables per phrase and text must be English (a-z, apostrophes).
