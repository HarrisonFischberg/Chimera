# Recording-derived checks

The December 2026 run compared 1,997 songs with beat references and 90 with melody transcriptions, covering 2,019 distinct songs. Of those, 231 passed the edit gates. The 194 timing changes and 41 melody changes overlap on four songs. The 154 new pitch values replace individual notes. The public index includes only score-specific deltas. The audit does not establish that full audio was heard or that unmodified songs are correct.

## Inputs

Use an empty private working directory outside the hosted tree. Run the preceding phrase review and make a fresh snapshot of that library. Put its scores in cache/ and the LRCLIB fixtures in timed.json. Include mahna.gz in cache/. Install NumPy, mido and rapidfuzz. Use the same source paths and IDs to reproduce the checks.

- MusicBrainz [canonical data](https://data.metabrainz.org/pub/musicbrainz/canonical_data/), dump 20261203-080003, and [AcousticBrainz](https://acousticbrainz.org/) low-level beat positions, CC0. The analysis does not retain audio or submit user data.
- [Harmonix](https://github.com/urinieto/harmonixset) metadata and beat annotations at 64abeb509429e73d74559fb98e621dac866efea1 in hx/. No spectrograms. No final edits from this set.
- [Isophonics](https://isophonics.net/content/reference-annotations-beatles) Beatles annotations in beatles.tar.gz.
- [Rock Corpus](https://rockcorpus.midside.com/) RS 200 list overview/rs200.txt as rs.txt and unpacked melodic_transcriptions/rs200_melody_nlt.zip, CC BY 4.0. See site credits for attribution.
- [BiMMuDa](https://github.com/madelinehamilton/BiMMuDa) at d9b2222f723432ab1b6474cf059d9c9c1e1f73fe in bi/. Only the metadata and full main melody are used for comparisons.

## Run

Set S to the absolute path of this directory and D to the private working directory. Run these steps in D. Cache API responses for repeatability.

```sh
zstdcat mb.tar.zst | tar -xOf - '*/canonical/canonical_musicbrainz_data.csv' | python3 "$S/match.py"
python3 "$S/collect.py"
python3 "$S/refs.py"
python3 "$S/calculate.py"
```

Return to the site checkout. Bundle check.mjs with esbuild for Node like the previous audit and run it with D as the only argument. It expects the pre-release index. Inspect report.json and library.gzdata in D. Copy accepted outputs to this directory and chimera/ respectively. Run a fresh snapshot with VERIFY=1 on all lanes, and the catalog and browser tests. Do not apply the release pass twice.

## Interpretation

The timing pass uses beat errors in seconds, or matched vocal onsets for RS 200. It reserves regular samples to check improvement, and can remove an independent release offset (bias in the report) to correct relative drift. Reported errors are internal selection metrics. They are not independent human accuracy ratings. The melody pass aligns sequences across transpositions and requires matching pitch context and local rhythm around isolated differences. A full arrangement and every vocal phrase must still plan successfully. Slot 6 on the first vocal reference contains a fingerprint, clock adjustments and note replacements. A browser selecting a different arrangement skips the patch.

## Follow-up for the remaining 3,119 songs

Use the v18 library as input with the same private working directory, snapshots, timed.json and source files as above. Also install scipy. Keep all downloads outside git. Run in D with the scripts on PYTHONPATH.

```sh
mkdir -p extra
ln -s ../cache extra/cache
echo 02ee7648d40b4b3c08fddf1479e34ab5533932e7 > extra/rev
curl -fsSL "https://raw.githubusercontent.com/amll-dev/amll-ttml-db/$(cat extra/rev)/metadata/raw-lyrics-index.jsonl" -o extra/index
curl -fsSL 'https://www.dropbox.com/s/2lvny9ves8kns4o/billboard-2.0-salami_chords.tar.gz?dl=1' -o extra/billboard.tgz
python3 "$S/followup.py" screen
python3 "$S/tempo_fetch.py"
python3 "$S/followup.py"
```

Run the same bundled check.mjs from the site with D/extra as its argument. Compare extra/report.json to followup.json before publishing extra/library.gzdata. Recheck every snapshot. The API can change. Never stack another plan into an occupied slot.

The screen found 96 timing candidates using LRCLIB lines. Every third matched line was reserved from fitting this pass. The selected 46 reduced mean per-song absolute error on those lines from 365 to 219 ms. Those cues also informed earlier alignment. [ReccoBeats](https://reccobeats.com/) supplied duration and tempo checks, which cannot verify lyric placement. [AMLL](https://github.com/amll-dev/amll-ttml-db) word times independently supported Celestial. The [McGill Billboard Project](https://ddmal.ca/research/The_McGill_Billboard_Project_%28Chord_Analysis_Dataset%29/) (Burgoyne, Wild and Fujinaga, 2011) yielded no accepted edits. Matching featured credits in BiMMuDa supplied four pitch edits in We Are Young. This pass does not verify original audio.
