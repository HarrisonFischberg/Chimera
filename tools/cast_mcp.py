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

from pathlib import Path

source = (Path(__file__).resolve().parents[1] / 'chimera/casting.js').read_text(encoding='utf8')


def registry_literal(name):
    return json.JSONDecoder().raw_decode(source.split('export const '+name+'=', 1)[1])[0]


REGISTRY = {name: dict(row, hf_voice=row['hf'])
            for name, row in registry_literal('celebrityCast').items()}
REAL_VOICES = registry_literal('REAL_VOICES')


def http_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "chimera-cast-mcp/1.0"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode("utf-8"))


# Bundled real recorded audio (Wikipedia / Wikimedia Commons), mirrors casting.js REAL_VOICES.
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
            "url": "https://sketchfab.com/3d-models/" + m["uid"],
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