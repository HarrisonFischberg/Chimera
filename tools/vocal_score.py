"""Local English vocal analysis. All frame indices are on a 10 ms clock."""
from functools import lru_cache
import subprocess
import numpy as np
from scipy.ndimage import median_filter, uniform_filter1d


@lru_cache(maxsize=1)
def recognizer():
    from faster_whisper import WhisperModel
    options = dict(device="cpu", compute_type="int8", cpu_threads=4)
    try:
        return WhisperModel("small.en", local_files_only=True, **options)
    except (OSError, ValueError):
        try:
            return WhisperModel("small.en", **options)
        except Exception:
            # The offline fallback can use an already cached base model.
            return WhisperModel("base.en", local_files_only=True, **options)


def words(audio):
    # Decode once with ffmpeg. Passing PCM also avoids a second lossy conversion.
    segments, _ = recognizer().transcribe(
        audio, language="en", word_timestamps=True, beam_size=5,
        condition_on_previous_text=False, temperature=0, suppress_blank=True)
    return [[round(w.start, 3), round(w.end, 3), w.word.strip(), round(w.probability, 2)]
            for s in segments for w in s.words if w.word.strip() and w.end > w.start]


def harmony(audio, pitch):
    """Find a sustained second harmonic series, excluding partials of the lead."""
    window = np.hanning(1600)
    padded = np.pad(audio, 800)
    second = np.zeros(len(pitch))
    for i in range(0, len(pitch), 5):
        f = pitch[i]
        if f < 70:
            continue
        mag = abs(np.fft.rfft(window * padded[i*160:i*160+1600], n=4096))
        step = 16000 / 4096
        top = mag.max()
        if top < 1:
            continue
        peaks = np.flatnonzero((mag[1:-1] > mag[:-2]) & (mag[1:-1] >= mag[2:])) + 1
        peaks = peaks[mag[peaks] > top*.055]
        hz = peaks * step
        unique = np.abs(hz - f*np.round(hz/f)) > np.maximum(18, hz*.035)
        hz, strength = hz[unique], mag[peaks[unique]]
        for j in np.argsort(-strength):
            candidate = hz[j]
            if not 95 <= candidate <= 650 or strength[j] < top*.19:
                continue
            interval = abs(12*np.log2(candidate/f))
            if not 2.45 <= interval <= 9.55:
                continue
            if sum(np.any(abs(hz-k*candidate) < max(10, k*candidate*.022)) for k in (2,3,4,5)) >= 2:
                second[i:i+5] = candidate
                break
    second = median_filter(second, size=11)
    # Suppress transients, leakage and isolated tracking errors.
    edges = np.flatnonzero(np.diff(np.r_[False, second > 0, False]))
    for a, b in zip(edges[::2], edges[1::2]):
        if b-a < 28:
            second[a:b] = 0
    return second.round(1).tolist()


def analyze(directory):
    import parselmouth
    pcm = subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", str(directory / "vocals.mp3"),
                                   "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], timeout=60)
    audio = np.frombuffer(pcm, dtype="<f4")
    if len(audio) < 1600:
        raise ValueError("Choose a longer recording.")
    track = parselmouth.Sound(audio, sampling_frequency=16000).to_pitch_ac(
        time_step=.01, pitch_floor=60, pitch_ceiling=1000, voicing_threshold=.5)
    # Nearest frame avoids inventing low pitches between a rest and a note.
    samples = np.arange(0, len(audio), 160)
    indices = np.rint((samples/16000 - track.x1) / track.dx).astype(int)
    pitch = track.selected_array["frequency"][indices.clip(0, track.n_frames-1)]
    level = np.sqrt(np.maximum(0, uniform_filter1d(audio.astype(float)**2, 640)[samples]))
    reference = max(.001, np.percentile(level, 95))
    pitch[(level < max(.0008, reference*.035)) | (indices < 0) | (indices >= track.n_frames)] = 0
    pitch = median_filter(pitch, size=3)
    transcript = words(audio) if np.count_nonzero(pitch) >= 8 else []
    return dict(pitch=pitch.round(2).tolist(), words=transcript,
                level=(level/reference).clip(0, 2).round(3).tolist(),
                harmony=harmony(audio, pitch))
