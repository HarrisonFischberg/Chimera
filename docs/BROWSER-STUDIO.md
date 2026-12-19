# Chimera Studio V3.1

Choose **Chimera**, **Anime**, **Cartoons**, **Stick Figures** or **1960s Cartoons**. Hover or select a style to see a short sample. Select a song, choose 30 seconds, 2 minutes or Full song, then press **Generate video**. A shorter recording ends at its original length. Keep the tab open until Videos appears.

- **Chimera library** synthesizes both vocals and accompaniment. No separation or transcription models are needed.

The default Chimera concert uses the singer’s actual vocal tract motion, instrument parts and drum hits to drive the performance, camera cuts and lighting. The illustrated styles follow a character through scenes selected from the song title, timed lyrics and tempo.

## Hidden recording workflows

The public UI hides **Paste URL** and **Audio file**. The implementation and tests remain in place. The following notes cover those workflows for developers.

- **Paste URL** accepts public YouTube video links and direct HTTPS audio links. YouTube oEmbed supplies the title and channel. Chimera matches them to the library on the device and shows the arrangement before rendering. Check the match, especially for covers. Unavailable videos, private videos and titles outside the catalog may have no match.
- **Import YouTube audio** extracts the recording itself in V3.1 with no helper or backend. A sandboxed null-origin iframe asks the InnerTube player API — its `Origin: null` passes YouTube's cross-origin gate and matches YouTube's own `access-control-allow-origin` response — using the ANDROID client, which serves plain stream URLs; IOS and MWEB are retries. Audio bytes then download through the first transport that works: a direct read of the googlevideo URL, public CORS relays or community Invidious/Piped instances that mirror the stream on their own cross-origin domain. The best audio-only stream your browser can decode is preferred (WebM/Opus where supported, otherwise MP4/AAC), decoded locally and encoded to a 192 kbps stereo MP3 with LAME in this tab. Vocal isolation uses the same on-device Demucs as recorded imports. If every reader is blocked for a particular video, Studio falls back to the optional local helper described below.
- **Audio file** lets you use a recording you have permission to process, with its original backing. Direct links need a supported file extension and a host permitting cross-origin reads without authentication. File decoding depends on the browser. Use MP3 or WAV if in doubt. The limit is 96 MB, with up to six minutes for a full recording.

## Browser vocals

The public page runs without a localhost service, API key or hosted inference. The URL reader sends the video ID to YouTube or fetches the specified audio directly with credentials omitted. Local audio is never uploaded. The browser downloads approximately 260 MB on first use for recorded audio. Model downloads depend on Hugging Face availability and browser caching. Processing can take several minutes on CPU. Try 30 seconds first on devices with limited memory.

1. Decode at 48 kHz, then isolate vocals in overlapping 44.1 kHz windows with [HTDemucs](https://huggingface.co/timcsy/demucs-web-onnx). The worker verifies the model digest, tries WebGPU then falls back to WebAssembly. WebKit uses WebAssembly directly to avoid a native GPU worker teardown crash. Subtract the estimated stereo vocals from the recording to retain the accompaniment.
2. Estimate pitch, loudness, harmony and animation cues locally. Transcribe English words with [Whisper tiny.en](https://huggingface.co/Xenova/whisper-tiny.en). Rebuild the bundled worker with `cd tools/whisper-v3 && npm ci && node build.mjs`.
3. Use **Review lyrics before rendering** to fix misheard words. Repeating the same recording and duration reuses the latest analysis in this tab. Edits invalidate the vocal score. The native singing engine performs the revised notes and the video worker encodes the stereo mix with the animated performance.

Lyrics and harmonies are estimates. Repeated lines, overlapping singers and busy arrangements can cause omissions or vocal bleed. Clearer lead vocals give better results.

## Archived workshop

The material below describes the local development workshop only. The public studio uses the lyric-driven renderer even on older workshop links.

## Advanced studio


Go directly to the local music video workshop at `/chimera/?advanced=1&workshop=1` or open `/chimera/?advanced=1` on localhost. Choose **Import / URL → YouTube link, soundtrack or separated stems**. You can also go through **3D performers → Choose a performer → Create a Wan clip**. Use **Locked 3D** for the tools below. Wan draws scenery and the browser composites one animal or your own rig over every shot.

## Import

Use a single HTTPS YouTube link for a recording you can process, up to six minutes. Click **Import audio**. V3.1 extracts the audio in the visitor's browser without any server; see **Import YouTube audio** above. Live streams, inaccessible tracks, some regional restrictions and sign-in requirements can still prevent extraction, and then Studio retries through the local helper when it is running. Chimera does not read browser cookies. A file upload or a Studio library track also works.

The vocal-isolation option separates the lead voice from the mix with on-device Demucs; the helper path additionally offers six stems (vocals, drums, bass, guitar, piano and other). The intact soundtrack is attached first. Uncheck instruments and press **Mix selected stems** for a different backing. The vocal file controls mouth timing independently of its level in the mix. You can download the mix or use it for the full video. YouTube imports do not convert a recorded singer into a different voice.

## Plan the shots

Describe the locations and visual progression in **Vision**. Pick a style and a director. **Automatic** measures relative audio energy in five-second windows. **Local AI** passes the title, text, timing and energy to Qwen2.5 1.5B on the Mac. First use downloads its weights. **Browser AI** uses the browser LanguageModel API when available. If you entered a provider key in Studio, the session option sends that planning context to the provider and can incur charges. None of the directors upload the recording to a language model.

Press **Plan shots**, review the expandable timeline, edit background descriptions and select camera angles. Invalid responses use automatic cuts with a notice. **Render shot list** starts video generation. After rendering you can edit one row or mark it for a new take and render again. The other clips stay in memory. Changing settings outside the shot list, closing the dialog or reloading discards this project. Download the MP4 before leaving.

## Choose where Wan runs

RunPod runs Wan 2.2 via the private ComfyUI tunnel. GPU uptime is billed. **This device** runs a [Wan 2.1 Self-Forcing model](https://huggingface.co/cgb/wan21-self-forcing-onnx-webgpu) in a dedicated WebGPU worker. It uses ONNX Runtime Web and the TAEHV decoder. The first render downloads about 5 GB. Weights are cached in 32 MiB pieces. If storage is full, the worker uses memory and may need to download files again on the next render. Browser storage holds cached weights until you clear the models, remove site data or the browser evicts them. Start with a short 240p landscape shot in desktop Chrome with hardware acceleration. Leave the tab open. Close the dialog to terminate the local worker. There is no automatic switch to a billed backend. These models differ in quality and hardware requirements.

### Verified browser run

A 416 × 240 landscape prompt produced 33 frames with Wan 2.1 in Chrome on this 32 GB Apple Silicon Mac in about 107 seconds with local weights. Initial downloads are extra. Studio retains the boundary frame for stitching and exports the performing rig at 32 fps. RunPod uses a different model. Use it for longer or higher-resolution work. On-device render time depends on the machine, available memory and scene length. The browser worker reads pinned weights from Hugging Face. This repo ships the runtime, not the multi-gigabyte weights.

## Mac helper

Only local AI and YouTube import use this helper. On an Apple Silicon Mac install Python 3, uv, Node and FFmpeg, then run this from the repo root:

```sh
python3 tools/install_bridge.py
launchctl print "gui/$(id -u)/com.harrisonfischberg.chimera-audio"
```

Allow local network access for the site in the browser. The per-user agent binds only to 127.0.0.1 port 8189, requires the exact website origin plus a custom header and accepts two POST routes. It processes one request at a time and deletes its temporary recordings after the response. Closing a tab can leave an extraction or model call finishing on the helper. Origin checks isolate other websites, and local apps on this computer remain trusted. No ComfyUI port is exposed publicly. The installer copies a snapshot into Library/Application Support/Chimera/Audio. Rerun it to upgrade after helper code changes.

To stop and remove automatic login startup:

```sh
launchctl bootout "gui/$(id -u)/com.harrisonfischberg.chimera-audio"
rm "$HOME/Library/LaunchAgents/com.harrisonfischberg.chimera-audio.plist"
```
