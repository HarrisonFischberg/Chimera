"""Synthetic signals for local tests. Run with the installed Mac helper's Python."""
import unittest
import numpy as np
from vocal_score import harmony


class VocalScoreTest(unittest.TestCase):
    def test_harmonic_series(self):
        t = np.arange(32000) / 16000

        def tone(frequency):
            return sum(.2 * np.sin(2 * np.pi * k * frequency * t) / k for k in range(1, 6))

        first = tone(220)
        pitch = np.full(200, 220.)
        self.assertFalse(any(harmony(first, pitch)))
        self.assertFalse(any(harmony(first + tone(277) * (t < .1), pitch)))
        for second in [277, 330]:
            self.assertAlmostEqual(np.median(harmony(first + tone(second), pitch)), second, delta=3)


if __name__ == "__main__":
    unittest.main()
