# Chimera Studio · cast and video

[Browser Wan, YouTube import and AI director](BROWSER-STUDIO.md)

## Generate a song

Choose **Generate song** to synthesize the selected score in the browser and open the mixer without rendering video. Select **Download** for a 192 kbps stereo MP3 or 24-bit WAV of the current mix, vocals or backing. The MP3 encoder loads on demand in a separate worker. The portrait strip selects an impression voice. The stage animal remains visible in the singer status. Choose **Default** to restore its normal voice.

[Import files and mix stems](../skills/youtube-stem-video/README.md) for the locked renderer. File preparation uses a local helper. Browser song synthesis is separate from Wan video diffusion, which still runs on the GPU server.

## Render a clip

Open [Studio](https://harrisonfischberg.com/chimera/), choose a song, select 3D performers and open **Choose a performer → Create a Wan clip**. Pick an animal first to change the default deer. The scene is editable. Original creatures also have their own clip button. For other profiles supply your own reference photo. Studio never sends a catalog portrait to Wan.

Allow local network access when prompted. The workstation must have an active private tunnel. The cloud GPU is billed for uptime even while idle. There is no separate video API key. Visitors without the tunnel can still use the browser renderer.

- Choose 2, 5, 15, 30 or 45 seconds, or Full song, at 480p or 720p. Dimensions are rounded to Wan multiples of 32. The model uses 16 fps and 4n+1 frames. The 720p option needs more memory.
- In generated performer mode, short clips send the image and optional audio to the pod. Longer videos send only reference frames and the prompt to the pod. Audio stays in the browser. If you rendered the same song, the current mix can supply the opening seconds. Wan TI2V animates the prompt and optional first frame. CreateVideo muxes audio. It does not provide phoneme alignment.
- Wikipedia context sends the song title to [Wikipedia](https://en.wikipedia.org/api/rest_v1/). Disable it for private titles. Public sharing via [Litterbox](https://litterbox.catbox.moe/) is separate and optional. URL audio must permit browser CORS. Prefer a local file.
- The pod stores inputs and outputs. Download the MP4 before stopping it. Closing the dialog stops polling but does not cancel GPU work. Recover outputs in ComfyUI history.

## Keeping the same singer through scene changes

**Locked 3D** is the default for animals. Wan generates scenery. One stylized [3D performer](../scripts/film/locked.ts) stays in the browser with the same geometry, colors and lighting for every shot. The camera changes angle every five seconds. Write one background per line, for example a pine forest, a sunset lake and moonlit woods on three separate lines. The sequence repeats in order. With a single line, each new shot continues from the previous background frame.

- Studio songs use the vocal engine’s articulation timeline. The mouth seals for M, P and B, narrows for F and V and changes width for vowels. The renderer samples the 24 Hz track at absolute song time, even through cuts. Each 16 fps background frame gets two performer poses for 32 fps output.
- For recordings, attach the soundtrack and optionally an isolated vocal file under **Separate vocals for timing**. Keep the same start time and leading silence. Only the soundtrack is audible. The browser estimates motion from the recording, so instruments in a full mix can cause false mouth movements. Audio stays local in locked mode.
- A loaded GLB needs a supported jaw or mouth morph. Studio checks before queuing scenery. Use the built-in animal when a downloaded model lacks facial controls. Locked rendering requires WebGL 2 and browser H.264 encoding.
- Choose **Wan · generated performer** for a photo-based shot. Wan can change facial details between frames and makes no guarantee of matching the lyrics.

## 45 seconds and full songs

Choose **Length → Full song** for the exact soundtrack length. Attach audio, use the current mix or let Studio synthesize the selected song. For a fixed-length video, the audio must cover that length. An upload takes precedence over a URL, then the current mix or library. In generated performer mode, fixed-length renders can be silent if you deselect the mix or library option.

For locked performances of any length and generated videos longer than five seconds, [the sequence renderer](../scripts/film/sequence.ts) loads on demand. Each 45-second section contains nine five-second jobs. The spare 81st frame becomes the next reference while frames 1–80 go into the MP4 at 16 fps. With an uploaded photo, choose cuts back to it every 15 or 45 seconds or continue from the previous frame throughout. A shorter final shot is trimmed at the song end. The browser encodes one H.264 track and one continuous AAC soundtrack, avoiding audio restarts. Generated performers have no phoneme alignment.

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

## Guided video and GPU worker

The [guided studio](https://harrisonfischberg.com/chimera/) uses one action for a finished music video. See [the workflow](BROWSER-STUDIO.md) for source limits and recovery. The older controls below are under [Advanced](https://harrisonfischberg.com/chimera/?advanced=1).

The private worker is a ComfyUI extension in `mcp/chimera_jobs.py`. A CUDA pod needs Python 3.12, torch, git, curl, ffmpeg with libx264 and drawtext, a font, and disk space for the Wan weights. Use `bash mcp/setup-pod.sh` on a fresh pod. For an existing installation use `bash mcp/install-movies.sh` then restart ComfyUI when idle. Verify `curl -fsS http://127.0.0.1:8188/chimera/health` through the private SSH tunnel. Keep port 8188 on loopback. After a container replacement, check the new TCP port and host fingerprint through the authenticated console before restoring the tunnel. Stopping an ephemeral pod discards the installation, media and SSH configuration. A persistent volume and startup hook are needed to avoid cold setup on each restart.

The worker accepts a stereo PCM24 WAV, a list of five-second prompts and an optional supplied portrait in one multipart POST to `/chimera/jobs`. Poll `/chimera/jobs/{id}` and fetch the MP4 with `?download=1`. Only one guided render runs at a time. No raw media goes to GitHub. The job folder is removed one hour after completion on the running service. ComfyUI history and interrupted jobs can remain on the pod.

The [Trump voice checkpoint](https://huggingface.co/0x3e9/Trump_RVC/tree/e6b9761e786c37c787078b1821da093fb434f51c) has no declared license at the tested revision. The local preview does not establish commercial rights. Do not distribute the archive with Studio.

## Local voice conversion

Select a voice under **3D performers**, generate sound, then choose **Convert voice**. The new lead plays with the original backing. Download the mix or individual stems as WAV or MP3. **Restore impression** brings back the original vocal. Both results are synthetic. Missing models, decoding failures and silent responses leave the original mix intact.

On Apple Silicon, run `python3 tools/install_bridge.py` and `python3 tools/install_voice_runtime.py` with uv, Node, ffmpeg and git installed. The first command installs or refreshes the login helper. The second installs [RVC inference code](https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI/tree/81eed5e8f68b6bed1789f682fe78cdd324495afc/infer/module) and the [ContentVec encoder](https://huggingface.co/IAHispano/Applio/tree/5cab9acca00deb55a29bc2340acbcfc3568e00b5/Resources/embedders/contentvec). Allow local network access for the website.

Supply only trusted RVC v2 pitch-conditioned archives you have permission to use. Under `~/Library/Application Support/Chimera/Community-Voices/`, place the ZIP files named in [the model registry](../tools/voice_convert.py) and a `sources.json` array containing the `filename`, independently verified `sha256`, `source` and `license` for each. The helper checks the digest and reads the first matching weights file with weights-only loading. It uses the generator without an optional retrieval index. No voice weights ship with this repo. Restart the helper after changing a cached model.

The site posts multipart fields `character` and `audio` (isolated mono PCM16 WAV, up to six minutes) to `http://127.0.0.1:8189/convert` with `X-Chimera: 1`. The helper accepts the exact production origin and returns mono WAV at the same rate and length. It runs one job at a time. Closing the dialog discards the result but an active conversion can finish on the Mac. RunPod remains separate for Wan.

## Video and reference review

A selected voice opens the workshop with the current mix and a separate 3D performer. Wan accepts a user-supplied photo. The voice picker never fetches a portrait for rendering. Standard Chimera rendering still uses the previous path.

In the locked 3D workshop, enable **Review video frames** before importing a permitted YouTube link. The helper samples one thumbnail per five seconds, up to 72, and discards temporary files. The shot planner receives per-shot brightness and color descriptions. Automatic planning uses them directly and AI planners receive them with timing and energy. Review the plan before rendering. Unavailable video falls back to audio. Frames and visual references stay within the current workshop session. Closing it releases the thumbnails.
