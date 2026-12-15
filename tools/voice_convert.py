"""Private, offline, pitch-conditioned RVC v2 inference for Studio's mono lead."""
from functools import lru_cache
import hashlib
import io
import json
from pathlib import Path
import sys
import wave
import zipfile

HOME = Path(__file__).resolve().parents[1]
BANK = HOME.parent / "Community-Voices"
MODELS = {
    "Donald Trump": "0x3e9--Trump_RVC.zip",
    "Morgan Freeman": "DeputyRipper--Morgan_Freeman_RVCV2.zip",
    "Freddie Mercury": "bowlql--FreddieMercuryInnuendoRVC.zip",
    "Bob Ross": "rayzox57--BobRoss_RVC.zip",
    "Snoop Dogg": "cthl--Snoop_Dogg_Talking_Voice_cthl.zip",
    "Homer Simpson": "Sunwest--Homer_Simpson_300.zip",
    "Shrek": "Loren85--Shrek-1996-voice-Chris-Farley.zip",
}


@lru_cache(maxsize=1)
def encoder():
    import torch
    from transformers import HubertModel
    torch.set_num_threads(min(6, torch.get_num_threads()))
    return HubertModel.from_pretrained(str(HOME / "contentvec"), local_files_only=True,
                                       weights_only=True).eval()


@lru_cache(maxsize=1)
def generator(filename):
    import torch
    sys.path.insert(0, str(HOME / "rvc"))
    try:
        from infer.module.models import SynthesizerTrnMs768NSFsid
    finally:
        sys.path.pop(0)
    record = next(v for v in json.loads((BANK / "sources.json").read_text()) if v["filename"] == filename)
    data = (BANK / filename).read_bytes()
    if hashlib.sha256(data).hexdigest() != record["sha256"]:
        raise ValueError("Voice archive failed verification.")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        entry = next(e for e in archive.infolist() if e.filename.endswith(".pth") and e.file_size < 300_000_000)
        checkpoint = torch.load(io.BytesIO(archive.read(entry)), map_location="cpu", weights_only=True)
    if checkpoint.get("version") != "v2" or checkpoint.get("f0") != 1:
        raise ValueError("This voice requires a different model type.")
    config = list(checkpoint["config"])
    config[-3] = checkpoint["weight"]["emb_g.weight"].shape[0]
    net = SynthesizerTrnMs768NSFsid(*config, is_half=False)
    del net.enc_q
    net.load_state_dict(checkpoint["weight"], strict=True)
    net.remove_weight_norm()
    return net.eval(), int(config[-1])


def convert(character, raw):
    filename = MODELS.get(character)
    if not filename or not (BANK / filename).is_file() or not (HOME / "contentvec").is_dir():
        raise ValueError("No local RVC model installed for this voice.")
    import numpy as np
    import parselmouth
    import torch
    import torchaudio.functional as audio
    with wave.open(io.BytesIO(raw)) as reader:
        hz, length = reader.getframerate(), reader.getnframes()
        if (reader.getnchannels() != 1 or reader.getsampwidth() != 2 or hz not in (24000, 32000, 44100, 48000)
                or not hz//4 <= length <= min(720*hz, 360*48000)):
            raise ValueError("Expected a mono PCM16 lead up to six minutes at 48 kHz or twelve at 24 kHz.")
        x = torch.from_numpy(np.frombuffer(reader.readframes(length), dtype="<i2").astype("float32")) / 32768
    if len(x) != length or x.abs().max() < .0001:
        raise ValueError("The vocal is incomplete or silent.")
    with torch.inference_mode():
        content = encoder()
        net, rate = generator(filename)
        signal = audio.resample(x, hz, 16000)
        # One second of context on both sides. Crossfade overlapping predictions.
        step, overlap, pad = 8*16000, 3200, 16000
        padded = torch.nn.functional.pad(signal, (pad, pad+overlap+320))
        result = torch.zeros(len(padded)*rate//16000)
        for start in range(0, len(signal), step):
            block = padded[start:start+step+overlap+2*pad]
            features = content(block[None]).last_hidden_state.repeat_interleave(2, dim=1)
            frames = features.shape[1]
            pitch = parselmouth.Sound(block.numpy(), sampling_frequency=16000).to_pitch_ac(
                time_step=.01, pitch_floor=50, pitch_ceiling=1100, voicing_threshold=.55)
            f0 = np.interp(np.arange(frames)/100, pitch.xs(), pitch.selected_array["frequency"], left=0, right=0)
            bins = np.interp(np.log1p(f0/700), np.log1p(np.array([50, 1100])/700), [1, 255])
            y = net.infer(features, torch.tensor([frames]), torch.tensor(bins.round(), dtype=torch.long)[None],
                          torch.tensor(f0, dtype=torch.float32)[None], torch.tensor([0]))[0][0, 0]
            y = y[rate:rate+(step+overlap)*rate//16000]
            fade = torch.linspace(0, 1, rate//5)
            if start:
                y[:len(fade)] *= fade
            if start+step < len(signal):
                y[-len(fade):] *= 1-fade
            offset = start*rate//16000
            result[offset:offset+len(y)] += y
        y = audio.resample(result[:round(length*rate/hz)+1], rate, hz)[:length]
        if not y.isfinite().all() or y.abs().max() < .0001:
            raise ValueError("The model returned no usable audio.")
        y *= min(float(x.square().mean().sqrt()/y.square().mean().sqrt()), .97/float(y.abs().max()))
        output = io.BytesIO()
        with wave.open(output, "wb") as writer:
            writer.setparams((1, 2, hz, length, "NONE", ""))
            writer.writeframes((y*32767).short().numpy().tobytes())
        return output.getvalue()
