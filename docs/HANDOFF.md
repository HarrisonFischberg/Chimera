# Handoff: finish and professionalize the celebrity cast engine

Read this before changing anything. Branch `bionic/celebrity-cast-engine` contains a complete, working foundation for making famous people (and animals, cartoons and creatures) sing songs and appear in photorealistic music videos inside Chimera Studio. Everything here is free-tier and browser-first, matching the project's no-server philosophy.

## What already works (verified headlessly with Playwright)

| Capability | Where | Status |
|---|---|---|
| 19 celebrity/creature voice profiles (Trump, Putin, Jerry Garcia, Attenborough, Samuel L. Jackson, Homer Simpson, Shrek…) | `chimera/casting.js` | ✅ select → "Sing my song in this voice" → full song renders with the profile; player footer shows ★ name |
| Bundled portrait screenshots (16) shown in the picker and performer slot | `chimera/cast/celebrities/*.jpg` | ✅ |
| Bundled REAL recorded voices (Elvis singing Hound Dog live, Sinatra, Aretha on Respect; Trump/Putin/Attenborough/SJ speech) | `chimera/cast/voices/*.m4a` + `realVoiceUrl()` in casting.js | ✅ "Hear their REAL voice" button |
| Live discovery: Sketchfab 3D search, Hugging Face voice models, Wikipedia reference/portraits, Ready Player Me, VRoid Hub | `chimera/cast-api.js`, UI under the performer picker | ✅ all CORS-verified from browser |
| Uncensored lyrics (CMUdict profanity + modern slang supplement, letter-to-sound fallback) | `chimera/slang.js`, loaded by `synth.js` g2pLoad | ✅ nothing filtered anywhere |
| HappyWan video generation with automatic reference context (character likeness + Wikipedia facts about the character AND the song/artist) | "Make a singing video" in the celebrity sheet → `movieWorkshop()` in studio.js → happywan-mcp HTTP bridge at localhost:8000 | ✅ prompt builder done; needs a MuAPI key to run end-to-end |
| Companion MCP server (list_cast, get_celebrity, find_voice_models, search_3d_models, get_character_reference) | `tools/cast_mcp.py` (stdlib only), config example in `mcp/mcp-config.example.json` | ✅ tested via JSON-RPC |

## Run and verify locally

```bash
python3 -m http.server 8743 --bind 127.0.0.1     # repo root
# open http://127.0.0.1:8743/chimera/
cd scripts/film && npm ci
node celebrity-test.mjs    # the celebrity pipeline end-to-end (needs the server above)
npm run test:cast          # full cast/video regression (expects 39 picker buttons)
```

## Constraints you must respect

- **Publishing:** every push to `main` runs `.github/workflows/publish.yml`: `python3 tools/native.py` fingerprint check, then `npm ci && npm run build` in `scripts/film` with `git diff --exit-code -- ../../chimera`. If you change anything under `scripts/film/`, rebuild and commit the regenerated workers (`cast-film.js`, `fast-film.js`, `film.js`) or CI fails.
- **Native fingerprints:** only WASM inputs matter (`tools/native.json`). JS-only changes need no re-record.
- **Voice profile shape** is `[timbre, bodyGender, vibratoDepth, presenceBoost, rate]` — see the header comment in `chimera/performers.js`. Keep scores in key.
- **Keep registries in sync:** a character added to `chimera/casting.js` should also be added to `REGISTRY` in `tools/cast_mcp.py`.

## Your job list (in priority order)

1. **Mass-download voice models via MCP/HF.** Use the Hugging Face API (`https://huggingface.co/api/models?search=<name>+rvc`, and `/api/spaces`) or an HF MCP server to find RVC/XTTS checkpoints for every celebrity lacking one (Garcia, Freeman, Mercury, Elvis-singing-timbre, Sinatra, Prince, Whitney, Bob Ross, Snoop, Homer). Record what you adopt in `casting.js` (`hf`, `hfMore`) and `cast_mcp.py`. Where a checkpoint is good enough, pre-render real singing samples (render a Chimera stem → RVC convert) and bundle trimmed clips under `chimera/cast/voices/` so "Hear their REAL voice" works offline forever.
2. **Make HappyWan flawless.** Install [Anil-matcha/happywan-mcp](https://github.com/Anil-matcha/happywan-mcp), get a free key at https://muapi.ai/access-keys, run `python mcp_server.py`, and verify the full loop: celebrity sheet → Make a singing video → prompt with song context (e.g. "Donald Trump performing System of a Down — Chop Suey!") → poll → downloadable photorealistic clip. Fix response-shape mismatches in `movieWorkshop()`/`happywanResult()` against the real bridge payloads. Consider a direct-to-MuAPI browser mode (POST https://api.muapi.ai/api/v1/happywan-reference-to-video with a user-pasted key) so no local process is needed — check CORS first.
   **Free-forever backends to add after that:** MuAPI bills per second of video, so also support (a) fully local generation via ComfyUI + the Wan nodes in [Anil-matcha/happywan-comfyui](https://github.com/Anil-matcha/happywan-comfyui) on Apple Silicon ($0, slower), and/or (b) Alibaba Cloud Model Studio through [gornear/happywan](https://github.com/gornear/happywan) (free quota for new accounts). Abstract the backend behind a small provider switch in `cast-api.js` so the UI can offer "cloud (fast)" vs "local Mac (free)".
3. **Real 3D models in-app.** The "Find a free 3D model" links open Sketchfab. Upgrade to actually loading GLBs: Poly Pizza (https://poly.pizza, CC0, direct download, no auth) and the Sketchfab Download API (needs each user's free account). Render selected models beside or instead of wireframe rigs; cache downloads in localStorage/IndexedDB.
4. **Professionalize.** Consolidate duplicated registry data (JS + Python), add validation tests that both registries match, expand the celebrity roster with more famous people and creatures (keep every entry five-field complete: voice profile, photo/wiki, hf source, model3d hints, video staging + phrase), polish modal copy, and consider an AGENTS.md summarizing this file.
5. **Merge.** Once CI is green on `main`, the existing publish pipeline ships it to harrisonfischberg.com/chimera automatically — no extra deploy work.

## Key external references

- HappyWan MCP: https://github.com/Anil-matcha/happywan-mcp · MuAPI keys: https://muapi.ai/access-keys
- Sketchfab Data API: https://sketchfab.com/developers/data-api/v3 · Download API: https://sketchfab.com/developers/download-api
- Ready Player Me REST: https://docs.readyplayer.me/ready-player-me/api-reference/rest-api · VRoid Hub: https://developer.vroid.com/en/api
- Voice cloning: RVC (https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI), OpenVoice (https://github.com/myshell-ai/OpenVoice), XTTS (https://huggingface.co/coqui/XTTS-v2)
- Verified exact-voice sources per celebrity: see `docs/CELEBRITY-CAST.md`