#!/usr/bin/env python3
"""Chimera cast MCP server (stdio, standard library only).

Exposes the celebrity/character registry plus live discovery tools so any MCP
client (Claude Desktop, Cursor, LM Studio Bionic...) can help build music videos:

  list_cast             — every bundled animal performer + celebrity voice profile.
  get_celebrity         — full registry entry for one character (voice, exact-voice HF source, model3d hints, video notes).
  find_voice_models     — search Hugging Face models AND spaces for a celebrity's exact RVC/XTTS/TTS voice.
  search_3d_models      — Sketchfab Data API v3 search over Creative Commons downloadable models.
  get_character_reference — Wikipedia summary + portrait URL used to build HappyWan video prompts.

Pair it with Anil-matcha/happywan-mcp (video generation). See mcp/mcp-config.example.json and docs/CELEBRITY-CAST.md.
"""
import json
import sys
import urllib.parse
import urllib.request

HF = "https://huggingface.co/models?search="


def hf_search(q):
    return HF + urllib.parse.quote(q)


# Mirrors chimera/casting.js — keep both in sync when adding characters.
REGISTRY = {
    "Donald Trump": {"voice": ["Braggish baritone", "male", 10, 0.35, 4.8], "wiki": "Donald Trump", "photo": "donald-trump",
                     "hf_voice": "https://huggingface.co/spaces/iliasamly/sail-rvc-Donald_Trump__RVC_v2_",
                     "model3d": {"sketchfab": "donald trump head bust"},
                     "video": "a large businessman in a long red overcoat and extra-long red tie, tiny hands, blond comb-over, podium with gilded microphones",
                     "phrase": "Nobody knows more about singing than me. Believe me."},
    "Vladimir Putin": {"voice": ["Cool measured baritone", "male", 6, -0.25, 4.4], "wiki": "Vladimir Putin", "photo": "vladimir-putin",
                       "hf_voice": "https://huggingface.co/Zirum/PutinRVC",
                       "model3d": {"sketchfab": "vladimir putin"},
                       "video": "a stoic man in a grey suit, shirtless on horseback in the snow, judo dojo, icy throne room",
                       "phrase": "Comrades, the beat drops now."},
    "Jerry Garcia": {"voice": ["Folk-rock tenor", "male", 22, 0.12, 5.6], "wiki": "Jerry Garcia", "photo": "jerry-garcia",
                     "hf_voice": hf_search("jerry garcia rvc"),
                     "model3d": {"sketchfab": "jerry garcia"},
                     "video": "a lanky bearded gray-haired guitarist with sunglasses and tie-dye shirts, surrounded by flowers, lasers and light shows",
                     "phrase": "What a long, strange trip it is to the high note."},
    "David Attenborough": {"voice": ["Gentle narrator baritone", "male", 8, -0.30, 4.7], "wiki": "David Attenborough", "photo": "david-attenborough",
                           "hf_voice": "https://huggingface.co/drewThomasson/xtts_David_Attenborough_fine_tune",
                           "model3d": {"sketchfab": "david attenborough elderly man"},
                           "video": "a kind gray-haired gentleman in a khaki bush jacket whispering in a jungle while exotic animals lip-sync along",
                           "phrase": "Here we see... the wild baritone, in its natural habitat."},
    "Samuel L. Jackson": {"voice": ["Punchy bass", "male", 14, -0.45, 4.9], "wiki": "Samuel L. Jackson", "photo": "samuel-l-jackson",
                          "hf_voice": hf_search("samuel l jackson voice"),
                          "model3d": {"sketchfab": "samuel l jackson"},
                          "video": "a bald goateed man in a purple velour suit pointing dramatically at the camera",
                          "phrase": "Say \"ah-ah\" one more time and see what happens."},
    "Morgan Freeman": {"voice": ["Warm wise bass", "male", 9, -0.38, 4.5], "wiki": "Morgan Freeman", "photo": "morgan-freeman",
                       "hf_voice": hf_search("morgan freeman tts"),
                       "model3d": {"sketchfab": "morgan freeman bust"},
                       "video": "a distinguished bald man in a tuxedo narrating from a golden throne room while doves fly by",
                       "phrase": "In a world of music videos... one singer sings."},
    "Freddie Mercury": {"voice": ["Operatic rock tenor", "male", 26, 0.30, 5.8], "wiki": "Freddie Mercury", "photo": "freddie-mercury",
                        "hf_voice": hf_search("freddie mercury singing"),
                        "model3d": {"sketchfab": "freddie mercury"},
                        "video": "a wild-haired mustachioed rock star in a white tank top holding a half-mic stand, stadium of flashing lights, confetti",
                        "phrase": "Ay-oh! Everybody crowd, get ready to hit the high note."},
    "Elvis Presley": {"voice": ["Smoldering baritone", "male", 18, 0.05, 5.0], "wiki": "Elvis Presley", "photo": "elvis-presley",
                      "hf_voice": hf_search("elvis presley singing"),
                      "model3d": {"sketchfab": "elvis presley"},
                      "video": "a pompadoured hero in a white rhinestone jumpsuit on a Las Vegas stage, hips swaying, spotlights",
                      "phrase": "Thank you... thank you very much. Well, alright."},
    "Aretha Franklin": {"voice": ["Gospel soprano", "female", 24, -0.15, 5.7], "wiki": "Aretha Franklin", "photo": "aretha-franklin",
                        "hf_voice": hf_search("aretha franklin"),
                        "model3d": {"sketchfab": "aretha franklin"},
                        "video": "a soulful woman in a glittering gown at a church piano, choir behind her, golden light",
                        "phrase": "When I sing, you gonna tell me what? Hmm?"},
    "Frank Sinatra": {"voice": ["Velvet crooner baritone", "male", 15, -0.20, 4.9], "wiki": "Frank Sinatra", "photo": "frank-sinatra",
                      "hf_voice": hf_search("frank sinatra voice"),
                      "model3d": {"sketchfab": "frank sinatra"},
                      "video": "a slick suited singer with a cigarette holder at a 1950s microphone, jazz club, spotlight and rose petals",
                      "phrase": "I did it my way. You can too."},
    "Prince": {"voice": ["Funky falsetto tenor", "male", 28, 0.42, 6.0], "wiki": "Prince (musician)", "photo": "prince",
               "hf_voice": hf_search("prince voice singing"),
               "model3d": {"sketchfab": "prince symbol"},
               "video": "a man in an ornate purple robe and curly blond hair playing guitar on a cloud shaped like a love sign",
               "phrase": "The dancefloor tonight is my mirrorball."},
    "Whitney Houston": {"voice": ["Powerful alto", "female", 21, -0.05, 5.6], "wiki": "Whitney Houston", "photo": "whitney-houston",
                        "hf_voice": "https://huggingface.co/AIVER-SE/WhitneyHouston",
                        "model3d": {"sketchfab": "whitney houston"},
                        "video": "an elegant woman in a flowing white gown singing into a stand microphone, cathedral light beams",
                        "phrase": "I will always love this high note."},
    "Bob Ross": {"voice": ["Soft soothing baritone", "male", 7, -0.42, 4.6], "wiki": "Bob Ross", "photo": "bob-ross",
                 "hf_voice": hf_search("bob ross voice"),
                 "model3d": {"sketchfab": "bob ross painter"},
                 "video": "an afro-haired happy painter with a palette singing while happy little trees dance on a canvas",
                 "phrase": "Let's sing a happy little song together. There are no mistakes."},
    "Snoop Dogg": {"voice": ["Laid-back tenor", "male", 12, 0.25, 4.7], "wiki": "Snoop Dogg", "photo": "snoop-dogg",
                   "hf_voice": hf_search("snoop dogg voice"),
                   "model3d": {"sketchfab": "snoop dogg"},
                   "video": "a tall smooth rapper in sunglasses and furs gliding through a haze of green light on a gold couch",
                   "phrase": "Can I tell you somethin? This drop is... fo shizzle."},
    "Homer Simpson": {"voice": ["Nasal baritone", "male", 19, 0.55, 5.2], "wiki": "Homer Simpson", "photo": "homer-simpson",
                      "hf_voice": hf_search("homer simpson voice"),
                      "model3d": {"sketchfab": "homer simpson 3d", "vroid": "homer simpson"},
                      "video": "a yellow cartoon man in a white shirt singing with wide open mouth, donuts floating around him, living-room couch",
                      "phrase": "Woo-hoo! A song! And it contains... D'oh!"},
    "Shrek": {"voice": ["Swampy bass", "male", 16, -0.55, 4.8], "wiki": "Shrek (character)", "photo": "shrek",
              "hf_voice": hf_search("shrek voice"),
              "model3d": {"sketchfab": "shrek ogre 3d"},
              "video": "a large green ogre in a brown medieval vest singing in a swamp while onions and fairytale creatures join in",
              "phrase": "Ogres are like onions. They have... layers. And belts."},
    "Robot Singer": {"voice": ["Metallic tenor", "male", 4, 0.60, 5.5], "wiki": None, "photo": None,
                     "hf_voice": hf_search("robot voice tts"),
                     "model3d": {"sketchfab": "singing robot", "vroid": "robot anime"},
                     "video": "a chrome humanoid robot with glowing LED eyes singing into a plasma microphone, neon stage, holographic dancers",
                     "phrase": "Beep boop. Vocal subsystem online."},
    "Alien Overlord": {"voice": ["Ominous bass", "male", 24, -0.70, 4.3], "wiki": None, "photo": None,
                       "hf_voice": hf_search("deep alien voice"),
                       "model3d": {"sketchfab": "alien creature 3d"},
                       "video": "a tall purple alien with four arms and glowing eyes conducting a galaxy orchestra, nebulae pulsing to the beat",
                       "phrase": "Your planet has been added to the setlist."},
    "Disco Dragon": {"voice": ["Bold baritone", "male", 20, 0.15, 5.3], "wiki": None, "photo": None,
                     "hf_voice": hf_search("dragon roar voice"),
                     "model3d": {"sketchfab": "dragon cartoon 3d"},
                     "video": "a bright green dragon in sunglasses and a sequined jacket dancing on a mirror ball dance floor breathing confetti fire",
                     "phrase": "Groovy, tiny human. Dance with me."},
}


def http_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "chimera-cast-mcp/1.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))


# Bundled real recorded audio (Wikipedia / Wikimedia Commons), mirrors casting.js REAL_VOICES.
REAL_VOICES = {
    "Donald Trump": "donald-trump", "Vladimir Putin": "vladimir-putin",
    "David Attenborough": "david-attenborough", "Samuel L. Jackson": "samuel-l-jackson",
    "Elvis Presley": "elvis-presley", "Frank Sinatra": "frank-sinatra",
    "Aretha Franklin": "aretha-franklin",
}


def tool_list_cast(_args):
    rows = [{"name": n, "voice_profile": v["voice"]} for n, v in REGISTRY.items()]
    return {"characters": rows}


def tool_get_celebrity(args):
    name = args.get("name", "")
    entry = REGISTRY.get(name)
    if not entry:
        matches = [n for n in REGISTRY if name.lower() in n.lower()]
        return {"found": False, "did_you_mean": matches}
    slug = REAL_VOICES.get(name)
    return {"found": True, "name": name, **entry,
            "real_voice_clip": ("chimera/cast/voices/%s.m4a" % slug) if slug else None}


def tool_find_voice_models(args):
    """Search Hugging Face models and spaces for a celebrity's exact voice."""
    name = args.get("name", "").strip()
    if not name:
        raise ValueError("name is required")
    entry = REGISTRY.get(name)
    out = {"name": name, "verified_source": (entry or {}).get("hf_voice"), "models": [], "spaces": []}
    q = urllib.parse.quote(name + (" rvc" if not args.get("kind") else " " + str(args.get("kind"))))
    try:
        for m in http_json("https://huggingface.co/api/models?search=" + q + "&sort=likes&direction=-1&limit=8"):
            out["models"].append({"id": m.get("id"), "url": "https://huggingface.co/" + m.get("id", ""), "likes": m.get("likes")})
    except Exception as exc:
        out["models_error"] = str(exc)
    try:
        for s in http_json("https://huggingface.co/api/spaces?search=" + q + "&limit=8"):
            out["spaces"].append({"id": s.get("id"), "url": "https://huggingface.co/spaces/" + s.get("id", "")})
    except Exception as exc:
        out["spaces_error"] = str(exc)
    if not out["models"] and not out["spaces"]:
        out["note"] = ("No community checkpoint found yet. Train one with RVC (github.com/RVC-Project/"
                       "Retrieval-based-Voice-Conversion-WebUI) from ~10 minutes of the celebrity's audio, "
                       "or use an ElevenLabs library voice id.")
    return out


def tool_search_3d_models(args):
    q = args.get("query", "").strip()
    if not q:
        raise ValueError("query is required")
    url = ("https://api.sketchfab.com/v3/search?type=models&downloadable=true"
           "&q=" + urllib.parse.quote(q) + "&page_size=12")
    data = http_json(url)
    out = []
    for m in data.get("results", [])[:12]:
        out.append({
            "title": m.get("name"),
            "url": "https://sketchfab.com/%s/%s" % ((m.get("user") or {}).get("username", "models"), m.get("slug")),
            "license": (m.get("license") or {}).get("label"),
        })
    return {"results": out,
            "note": "Downloads require the end user's own Sketchfab account via the Download API."}


def tool_get_character_reference(args):
    name = args.get("name", "").strip()
    if not name:
        raise ValueError("name is required")
    entry = REGISTRY.get(name)
    wiki = (entry or {}).get("wiki") or name
    try:
        data = http_json("https://en.wikipedia.org/api/rest_v1/page/summary/" + urllib.parse.quote(wiki))
    except Exception as exc:  # offline or rate limited
        return {"name": name, "error": str(exc)}
    photo = (entry or {}).get("photo")
    return {
        "name": name,
        "wikipedia_title": data.get("title"),
        "extract": (data.get("extract") or "")[:800],
        "portrait_url": (data.get("thumbnail") or {}).get("source"),
        "bundled_portrait": ("chimera/cast/celebrities/%s.jpg" % photo) if photo else None,
        "page_url": ((data.get("content_urls") or {}).get("desktop") or {}).get("page"),
        "video_appearance_notes": (entry or {}).get("video"),
    }


TOOLS = {
    "list_cast": {"description": "List every bundled animal performer and celebrity voice profile.", "handler": tool_list_cast},
    "get_celebrity": {"description": "Get the full registry entry (voice profile, exact-voice HF source, 3D model hints, video notes) for one character.",
                      "inputSchema": {"type": "object", "properties": {"name": {"type": "string"}}, "required": ["name"]},
                      "handler": tool_get_celebrity},
    "find_voice_models": {"description": "Find a celebrity's exact voice: verified Hugging Face source plus live model and space search for RVC/XTTS checkpoints.",
                          "inputSchema": {"type": "object", "properties": {"name": {"type": "string"}, "kind": {"type": "string"}}, "required": ["name"]},
                          "handler": tool_find_voice_models},
    "search_3d_models": {"description": "Search Sketchfab's Creative Commons 3D models (downloadable via each user's own account).",
                         "inputSchema": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]},
                         "handler": tool_search_3d_models},
    "get_character_reference": {"description": "Fetch Wikipedia reference info and a portrait URL for a character, to build video-generation prompts.",
                                "inputSchema": {"type": "object", "properties": {"name": {"type": "string"}}, "required": ["name"]},
                                "handler": tool_get_character_reference},
}


def main():
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        method = msg.get("method")
        params = msg.get("params") or {}
        reply_id = msg.get("id")

        def respond(result):
            sys.stdout.write(json.dumps({"jsonrpc": "2.0", "id": reply_id, "result": result}) + "\n")
            sys.stdout.flush()

        try:
            if method == "initialize":
                respond({"protocolVersion": params.get("protocolVersion", "2024-11-05"),
                         "capabilities": {"tools": {}},
                         "serverInfo": {"name": "chimera-cast", "version": "1.1.0"}})
            elif method == "tools/list":
                respond({"tools": [{"name": n, "description": t["description"],
                                    **({"inputSchema": t["inputSchema"]} if "inputSchema" in t else {})}
                                   for n, t in TOOLS.items()]})
            elif method == "tools/call":
                tool = TOOLS.get(params.get("name"))
                if not tool:
                    raise ValueError("unknown tool: %s" % params.get("name"))
                try:
                    result = tool["handler"](params.get("arguments") or {})
                    respond({"content": [{"type": "text", "text": json.dumps(result, indent=2)}]})
                except Exception as exc:
                    respond({"content": [{"type": "text", "text": "error: %s" % exc}], "isError": True})
            elif method == "notifications/initialized":
                pass
            elif reply_id is not None:
                respond({"content": [{"type": "text", "text": "unsupported method"}], "isError": True})
        except Exception as exc:
            if reply_id is not None:
                respond({"content": [{"type": "text", "text": "error: %s" % exc}], "isError": True})


if __name__ == "__main__":
    main()