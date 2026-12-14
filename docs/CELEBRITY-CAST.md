# Celebrity cast engine

Make music videos where famous people, animals, cartoon characters and made-up creatures sing — in Chimera's browser vocal engine — and ship them as real video clips through HappyWan.

## What lives where

| File | Purpose |
|---|---|
| [chimera/casting.js](../chimera/casting.js) | Character registry: voice profiles, bundled portraits (cast/celebrities), exact-voice HF sources, likeness hints and video staging notes for Trump, Putin, Jerry Garcia, Attenborough, Samuel L. Jackson and more |
| chimera/cast/celebrities/ | Bundled portrait screenshots (Wikipedia thumbnails) shown in the celebrity picker |
| [chimera/slang.js](../chimera/slang.js) | Uncensored lyrics dictionary supplement (modern slang + profanity pronunciations) |
| [chimera/cast-api.js](../chimera/cast-api.js) | Discovery engine: Sketchfab 3D search, Hugging Face voice-clone search, Wikipedia reference info, Ready Player Me avatars, VRoid Hub characters, HappyWan bridge client |
| [tools/cast_mcp.py](../tools/cast_mcp.py) | Companion MCP server (stdio, no dependencies): `list_cast`, `get_celebrity`, `find_voice_models`, `search_3d_models`, `get_character_reference` |
| [mcp/mcp-config.example.json](../mcp/mcp-config.example.json) | Ready-to-edit MCP client config pairing cast-mcp with happywan-mcp |

In the app, **Choose a performer** now shows two sections — **Animals** (the original 20 rigs) and **Celebrities** with bundled portrait screenshots from `cast/celebrities/`. The 20 original singers were retired. Clicking a celebrity lets you hear their impression voice, open their exact-voice sources, find a free 3D model or generate a HappyWan singing clip. *Find new cast & voices* at the bottom of the picker queries live APIs so you can add any new character without code changes.

## Voices

Chimera's local voices are physical-model impressions (voice profiles in `performers.js` / `casting.js`). For true replica timbre — actual Trump or Garcia singing — run the rendered stem through an open voice-conversion model:

| Source | What it is | URL |
|---|---|---|
| RVC WebUI | Retrieval-based voice conversion; the standard for celebrity singing covers | https://github.com/RVC-Project/Retrieval-based-Voice-Conversion-WebUI · models: https://huggingface.co/spaces/lxyyum/RVC_webui_beta |
| OpenVoice V2 | Instant voice cloning, MIT license | https://github.com/myshell-ai/OpenVoice |
| Coqui XTTS-v2 | 17-language cloning TTS (speech; pair with RVC for singing) | https://huggingface.co/coqui/XTTS-v2 |
| Real-Time-Voice-Cloning | Classic zero-shot clone demo | https://github.com/CorentinJ/Real-Time-Voice-Cloning |
| Hugging Face hub search | Find any new voice model by downloads | https://huggingface.co/models?search=voice+clone (wired into the app) |

Each celebrity in `casting.js` carries an `hf` field pointing at their best verified exact-voice source, and the MCP `find_voice_models` tool searches Hugging Face models **and spaces** for RVC/XTTS checkpoints:

| Celebrity | Verified exact-voice source |
|---|---|
| Donald Trump | [sail-rvc-Donald_Trump space](https://huggingface.co/spaces/iliasamly/sail-rvc-Donald_Trump__RVC_v2_) · [Trump_RVC checkpoint](https://huggingface.co/0x3e9/Trump_RVC) |
| Vladimir Putin | [Zirum/PutinRVC](https://huggingface.co/Zirum/PutinRVC) |
| David Attenborough | [xtts_David_Attenborough_fine_tune](https://huggingface.co/drewThomasson/xtts_David_Attenborough_fine_tune) · [Chris-Reid/Attenborough](https://huggingface.co/Chris-Reid/Attenborough) |
| Whitney Houston | [AIVER-SE/WhitneyHouston](https://huggingface.co/AIVER-SE/WhitneyHouston) |

For celebrities without a community checkpoint, the app links an HF search and supports **ElevenLabs**: paste your key plus the celebrity's Voice Library id in *Their exact voice* to hear them speak instantly (free tier at [elevenlabs.io](https://elevenlabs.io)). To make them *sing*, run the Chimera stem through RVC with the checkpoint, or hand both files to HappyWan's `audios_list`. Licenses vary — check each model card.

## 3D models of likenesses

| Source | What it is | URL / API |
|---|---|---|
| Sketchfab | 1M+ Creative Commons models; Download API serves glTF/GLB/USDZ (needs the end user's free Sketchfab login) | Search: https://sketchfab.com/developers/data-api/v3 (`GET https://api.sketchfab.com/v3/search?type=models&downloadable=true&q=…`, no key for search) · Docs: https://sketchfab.com/developers/download-api |
| Ready Player Me | Stylized humanoid GLB avatars; GET by id needs no key, list/search needs a free API key | https://docs.readyplayer.me/ready-player-me/api-reference/rest-api · `https://models.readyplayer.me/{avatarId}.glb` |
| VRoid Hub | Anime-style characters as .vrm files (Homer Simpson, anime versions of anyone) | https://developer.vroid.com/en/api (OAuth client id) · browse: https://hub.vroid.com |
| Poly Pizza | Free CC0 low-poly GLB downloads, no account needed — great for creatures and props | https://poly.pizza |
| Mixamo | Free rigged + animated human models (Adobe account); perfect for singing rigs | https://www.mixamo.com |
| Wikimedia Commons | Public-domain photographs and scanned busts for reference or print | https://commons.wikimedia.org |

The registry's `model3d.sketchfab` / `vroid` fields feed both the in-app links and the `search_3d_models` MCP tool, so an agent can fetch candidate GLBs for any character automatically.

## Reference information (for video prompts)

- Wikipedia REST summary API — live portraits + bios, no key: https://en.wikipedia.org/api/rest_v1/page/summary/{title} (used by `wikiPortrait`, the MCP `get_character_reference` tool and HappyWan reference images).
- An MCP client can also use any general Wikipedia/web-search MCP server; cast-mcp covers the Chimera-specific needs with zero setup.

## Video generation — happywan-mcp

[Anil-matcha/happywan-mcp](https://github.com/Anil-matcha/happywan-mcp) generates the singing clips via [MuAPI](https://muapi.ai) (free tier key at https://muapi.ai/access-keys). Two ways to run it:

**1. HTTP bridge (what Chimera talks to):**

```bash
git clone https://github.com/Anil-matcha/happywan-mcp.git
cd happywan-mcp && python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
export MUAPI_API_KEY=your_key
python mcp_server.py            # http://localhost:8000 (docs at /docs)
```

Chimera's *Make a singing video* button posts to `POST /mcp/tools/happywan_reference_to_video/call` with the celebrity's likeness image (`images_list`), your rendered song stem (`audios_list`, any public URL) and a prompt built from the registry, then polls `/mcp/predictions/{request_id}`. Clips run 2–45 seconds at 480p/720p/1080p.

**2. Stdio MCP (for agent-driven workflows):** see [mcp/mcp-config.example.json](../mcp/mcp-config.example.json). Ask your MCP client to: `get_celebrity` → render a song in Chimera → upload the stem anywhere public → `happywan_reference_to_video` with the celebrity portrait + audio → poll `happywan_get_result`.

## Uncensored lyrics

Nothing is filtered. Lyrics go through the vocal engine exactly as written:

- CMUdict (bundled, 126k entries) covers classic profanity — fuck, shit, bitch, damn, ass, hell and inflections.
- [chimera/slang.js](../chimera/slang.js) adds correct pronunciations for modern slang (rizz, gyatt, sus, bussin…) loaded alongside CMUdict by `g2pLoad`.
- Unknown or invented words fall back to letter-to-sound rules in the Rust engine (`vocal-synth/crates/chimera/src/phonetics/english.rs`), so even made-up creature names sing.

The only limits are musical: a line may use at most 55 syllables per phrase and text must be English (a-z, apostrophes).

## Adding new characters

1. In-app: *Celebrity cast → Discover more* finds models/voices; save interesting URLs to the registry.
2. In code: add an entry to `celebrityCast` in `casting.js` and `REGISTRY` in `tools/cast_mcp.py` — five fields each (voice profile, wiki title, model hints, video staging).
3. Voice cloning for exact replicas stays outside the repo by design; point `video` prompts at RVC-converted stems via the *Song audio URL* field.