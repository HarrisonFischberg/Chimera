# Handoff: finish and professionalize the celebrity cast engine

Read this before changing anything. Branch `bionic/celebrity-cast-engine` contains a complete, working foundation for making famous people (and animals, cartoons and creatures) sing songs and appear in photorealistic music videos inside Chimera Studio. Everything here is free-tier and browser-first, matching the project's no-server philosophy.

## What already works (verified headlessly with Playwright)

| Capability | Where | Status |
|---|---|---|
| 20 celebrity/creature voice profiles (Trump, Putin, Jerry Garcia, Attenborough, Samuel L. Jackson, Homer Simpson, Shrek…) | `chimera/casting.js` | ✅ select → "Sing my song in this voice" → full song renders with the profile; player footer shows ★ name |
| Bundled portrait screenshots (16) shown in the picker and performer slot | `chimera/cast/celebrities/*.jpg` | ✅ |
| Bundled REAL recorded voices (Elvis singing Hound Dog live, Sinatra, Aretha on Respect; Trump/Putin/Attenborough/SJ speech) | `chimera/cast/voices/*.m4a` + `realVoiceUrl()` in casting.js | ✅ "Hear their REAL voice" button |
| Live discovery: Sketchfab 3D search, Hugging Face voice models, Wikipedia reference/portraits, Ready Player Me, VRoid Hub | `chimera/cast-api.js`, UI under the performer picker | ✅ all CORS-verified from browser |
| Uncensored lyrics (CMUdict profanity + modern slang supplement, letter-to-sound fallback) | `chimera/slang.js`, loaded by `synth.js` g2pLoad | ✅ nothing filtered anywhere |
| Wan 2.2 on a private GPU tunnel | [Operations](CELEBRITY-CAST.md) | Tested on A100 |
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
- **Keep registries in sync:** a character added to `chimera/casting.js` is automatically loaded by `tools/cast_mcp.py`. Keep the registry literals valid JSON.

## Next: YouTube → stems pipeline (StemDeck)

Deploy StemDeck's Docker server on the RunNode box (`ghcr.io/stemdeckapp/stemdeck:latest`, port 7860, verify `/api/health`) and implement `skills/youtube-stem-video/SKILL.md`: YouTube URL → MP3 via yt-dlp (or StemDeck's own link import) → Demucs stems via `POST /api/jobs` → vocals/backing as audio references for Wan local with the character's reference images. Then add a `stemdeck` provider option in `cast-api.js` so "Make a singing video" accepts YouTube URLs directly.
