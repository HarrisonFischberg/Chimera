# Chimera Studio

Choose **Chimera library** or **Paste URL**, select 30 seconds, 2 minutes or Full song, then press **Generate video**. Keep the tab open until the wireframe video appears in Videos. Short recordings end at their original length.

- The library path synthesizes the score and sings it in the browser.
- For a recording you can process, use an HTTPS YouTube link or a direct public HTTPS MP3 link on port 443. Direct links must end in .mp3 before the query string and serve the file without redirects or sign-in. The limits are six minutes for recordings and 32 MB for direct MP3 files.
- URL mode requires the current Mac helper. Install or update with `python3 tools/install_bridge.py` on Apple Silicon and allow local network access for the site. The first use can download Demucs and Whisper small.en. Later runs use cached weights. A locally cached base.en model is a fallback.

## V2 vocals

The helper separates the song, transcribes English words locally and estimates the lead pitch and loudness every 10 milliseconds. It returns these measurements and five instrumental stems. The original vocal file stays in the helper's temporary directory. The browser fits the syllables to detected attacks, gives the score to Chimera's native singer, and uses its vocal gestures for the wireframe performance. Estimated instrumental notes drive the visuals only. The soundtrack uses the recording's drums, bass, guitar, piano and remaining instruments.

Select **Review lyrics before rendering** to edit the timed transcript. Highlighted words have lower recognition confidence. A slot can take several words or be cleared. Keep edits near the original syllable count. The last recording's analysis, instrument files and vocal score are reused in the same tab for the same URL and duration. Changing a word rebuilds the vocal score. Reload the page to clear the in-memory cache.

Pitch and timing are estimates. When a second sustained pitch is clear enough, the engine sings a quieter additional part with the same syllables. Complex choirs, unrelated backing lyrics, noisy audio and overlapping instruments can lead to missed harmonies, bleed or incorrect words. Instrumental excerpts without detectable pitch play with the backing alone.

## Archived workshop

The material below describes the local development workshop only. The public studio uses the classic renderer even on older workshop links.

## Advanced studio


Go directly to the local music video workshop at `/chimera/?advanced=1&workshop=1` or open `/chimera/?advanced=1` on localhost. Choose **Import / URL → YouTube link, soundtrack or separated stems**. You can also go through **3D performers → Choose a performer → Create a Wan clip**. Use **Locked 3D** for the tools below. Wan draws scenery and the browser composites one animal or your own rig over every shot.

## Import

Use a single HTTPS YouTube link for a recording you can process, up to six minutes. Click **Import audio**. The local helper contacts YouTube. Live streams, inaccessible tracks, some regional restrictions and sign-in requirements can prevent extraction. Chimera does not read browser cookies. A file upload or a Studio library track also works.

The six-stem option separates vocals, drums, bass, guitar, piano and other with Demucs. The intact soundtrack is attached first. Uncheck instruments and press **Mix selected stems** for a different backing. The vocal file controls mouth timing independently of its level in the mix. You can download the mix or use it for the full video. YouTube imports do not convert a recorded singer into a different voice.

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
