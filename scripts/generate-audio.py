"""Generate the soft instrumental loop used by the invitation.

The bundled track is an original, royalty-free instrumental sketch inspired by
"Kudmayi" (Rocky Aur Rani Kii Prem Kahaani). Replace public/audio/kudmayi.wav
with a licensed recording of the film track if you have one — no code changes
are needed, the player reads wedding.audio.src from src/data/wedding.ts.

Uses only the Python standard library so it runs anywhere.
"""

from array import array
from math import cos, exp, pi, sin
from pathlib import Path
import wave

RATE = 22050
BPM = 68
BEAT = 60 / BPM
BAR = 4 * BEAT
BARS = 8
DURATION = BAR * BARS
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "audio" / "kudmayi.wav"

NOTES = {
    "C": 0, "C#": 1, "D": 2, "D#": 3, "E": 4, "F": 5,
    "F#": 6, "G": 7, "G#": 8, "A": 9, "A#": 10, "B": 11,
}


def freq(note: str) -> float:
    name = note[:-1]
    octave = int(note[-1])
    midi = 12 * (octave + 1) + NOTES[name]
    return 440.0 * 2 ** ((midi - 69) / 12)


def envelope(t: float, duration: float, attack: float, release: float) -> float:
    if t < 0 or t > duration:
        return 0.0
    if t < attack:
        return 0.5 - 0.5 * cos_pi(t / attack)
    if t > duration - release:
        return 0.5 - 0.5 * cos_pi((duration - t) / release)
    return 1.0


def cos_pi(x: float) -> float:
    return -1.0 if x >= 1 else (1.0 if x <= 0 else cos(pi * x))


def add_tone(buf, start, duration, pitch, amplitude, attack, release, harmonics, vibrato=0.0):
    first = int(start * RATE)
    total = int(duration * RATE)
    base = freq(pitch)
    for i in range(total):
        idx = first + i
        if idx >= len(buf):
            break
        t = i / RATE
        env = envelope(t, duration, attack, release)
        if env <= 0:
            continue
        phase = 2 * pi * base * t
        if vibrato:
            phase += vibrato * sin(2 * pi * 4.6 * t)
        value = 0.0
        for harmonic, level in harmonics:
            value += level * sin(phase * harmonic)
        buf[idx] += amplitude * env * value


def add_drum(buf, start, pitch, amplitude, decay):
    first = int(start * RATE)
    total = int(decay * RATE)
    base = freq(pitch)
    for i in range(total):
        idx = first + i
        if idx >= len(buf):
            break
        t = i / RATE
        env = exp(-t * 9 / decay)
        buf[idx] += amplitude * env * (
            sin(2 * pi * base * t) + 0.35 * sin(2 * pi * base * 1.98 * t)
        )


def main():
    n = int(DURATION * RATE)
    dry = array("f", [0.0]) * n

    # Electric-piano style chords: Cmaj7 - Am7 - Fmaj7 - G6, twice.
    chords = [
        ("C4", "E4", "G4", "B4"),
        ("A3", "C4", "E4", "G4"),
        ("F3", "A3", "C4", "E4"),
        ("G3", "B3", "D4", "E4"),
    ]
    for bar in range(BARS):
        at = bar * BAR
        for note in chords[bar % len(chords)]:
            add_tone(
                dry, at, BAR + 0.35, note, 0.052, 0.55, 0.95,
                [(1, 1.0), (2, 0.24), (3, 0.07)],
            )

    # A slow, airy flute-like melody with a little vibrato.
    melody = [
        (0.0, "G4", 1.5), (1.8, "E5", 1.7), (3.8, "D5", 1.3),
        (5.4, "C5", 2.2), (8.0, "E5", 1.5), (9.8, "G5", 1.7),
        (11.8, "A5", 1.4), (13.4, "G5", 2.4), (16.0, "F5", 1.5),
        (17.8, "E5", 1.6), (19.7, "D5", 1.3), (21.3, "C5", 2.0),
        (24.0, "B4", 1.2), (25.4, "C5", 2.8),
    ]
    for offset, note, length in melody:
        add_tone(
            dry, offset, length, note, 0.17, 0.22, 0.5,
            [(1, 1.0), (2, 0.16)], vibrato=0.055,
        )

    # Soft tabla-like pulse, kept low so the melody stays clear.
    for bar in range(BARS):
        at = bar * BAR
        add_drum(dry, at, "A2", 0.11, 0.42)
        add_drum(dry, at + 2 * BEAT, "A2", 0.075, 0.34)
        add_drum(dry, at + 3.5 * BEAT, "D4", 0.035, 0.14)

    # Two gentle delay taps give the sketch a little room.
    out = array("f", dry)
    for delay, gain in ((0.27, 0.17), (0.46, 0.09)):
        shift = int(delay * RATE)
        for i in range(shift, n):
            out[i] += gain * dry[i - shift]

    # Fade the seam and normalise the level.
    fade = int(0.6 * RATE)
    for i in range(fade):
        k = i / fade
        out[i] *= k
        out[n - 1 - i] *= k

    peak = max(abs(v) for v in out) or 1.0
    scale = 0.86 / peak
    pcm = array("h", (int(max(-1.0, min(1.0, v * scale)) * 32767) for v in out))

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(OUTPUT), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        wav.writeframes(pcm.tobytes())

    print(f"Wrote {OUTPUT} ({OUTPUT.stat().st_size / 1024 / 1024:.2f} MB, {DURATION:.1f}s loop)")


if __name__ == "__main__":
    main()
