# Studio catalog audit

Run at the site repository root with Node 24, Python 3, PyArrow, curl, and the dependencies from scripts/film. The working directory below is outside the deployment. The three ZIP archives are roughly 1.8 GB together. The audit never uses provider keys. Only the final compressed index and aggregate results belong in git.

1. Set CACHE to an absolute scratch directory and create it. Read the pinned repository roots in chimera/catalog.gzdata (created by scripts/music-index.py). Download https://codeload.github.com/OWNER/REPO/zip/REV for each root as 0.zip, 1.zip, and 2.zip in that order.
2. Run `python3 scripts/audit/run.py "$CACHE" scan`. Each readable MIDI goes through Studio's decoder. We require adequate length, pitched content, supported tempo, a working preview arrangement with the bundled Queen score and a non-silent 4,096-sample instrument probe using the production SoundFont. The probe triggers the first pitched cluster on a clean sampler.
3. Download https://huggingface.co/datasets/sicto/lrclib_dali_cleaned/resolve/main/data/train-00000-of-00001.parquet as dali.parquet in CACHE. Run `python3 scripts/audit/lyrics.py "$CACHE"` once to supplement embedded lyrics with exact title and artist matches plus a bounded LRCLIB search. Results from live services may change.
4. Run `python3 scripts/audit/candidates.py "$CACHE"`, then `python3 scripts/audit/run.py "$CACHE" voice`. The vocal pass checks melody shape, English words, lyric alignment, preview and full arrangements, phoneme and gesture planning for each phrase, and a short synthesized vocal probe. Missing evidence excludes a role. A pass does not establish musical accuracy, continued remote availability, or every possible song pairing.
5. Run `python3 scripts/audit/publish.py "$CACHE"`. It collapses matching pitch/onset sequences and normalized title/artist pairs and omits ambiguous unnamed copies. Retain up to three checked alternatives for each role. Preserve the catalog file order because the manifest references file indices. Publish both files together.
6. Bundle the regression test with `scripts/film/node_modules/.bin/esbuild scripts/audit/test.mjs --platform=node --format=esm --bundle --outfile="$CACHE/test.mjs"` and run `node "$CACHE/test.mjs"`. Also run the browser tests in scripts/film.

## Gate the public library

Run this after rebuilding the candidate index or changing the importer, timing or synthesis engine. Keep the three source ZIP archives at the commits in catalog.gzdata in the cache as 0.zip, 1.zip and 2.zip. Collect the lyric rows referenced by the candidate index in timed.json, keyed by LRCLIB ID with numeric id and syncedLyrics fields. Keep these private inputs outside the site. The smoke tests use the browser lookup code with fetch redirected to these pinned fixtures.

```sh
scripts/film/node_modules/.bin/esbuild scripts/audit/library.mjs --bundle --platform=node --format=esm --outfile="$CACHE/library.mjs"
CALIBRATE=1 python3 scripts/audit/library.py "$CACHE" voice
python3 scripts/audit/library.py "$CACHE" band
python3 scripts/audit/library.py "$CACHE" publish
```

Review failures and changes to library-results.json before deploying. The publish step keeps the candidate file intact and writes the filtered library.gzdata used by both pickers. Each vocal must produce a full timed arrangement, a valid synthesis plan for every phrase, a sung sample with animation telemetry and audible accompaniment. Each backing must arrange with the Queen reference and produce an audible sample. A quiet intro triggers sampling at additional points. These checks do not test every mix pairing, live third-party availability, encoding on every device or artistic fidelity. Use FULL=1 with scripts/film/alignment.mjs to exercise complete browser exports.


### Release timing pass

The expanded candidate list uses the March 2025 [LRCLIB snapshot](https://huggingface.co/datasets/ernestchu/lrclib-20250319) with the existing pinned MIDI archives. Match normalized artist and title, exclude live, remix and karaoke releases, and shortlist versions by duration. Screen melody channels for vocal labels or programs, monophony, plausible pitch and note density, and agreement with line onsets. Keep all source lyrics, MIDI and local caches outside the site.

Use refs.json in the cache to supply supplemental release IDs by candidate row number or built-in ID. Include those IDs in timed.json. The audit also checks the selected LRCLIB source when present. These are community lyric timestamps, which can be the same cues used to align the vocal. They do not certify original audio or pitch accuracy.

The first voice reference in verified.gzdata reserves slot 4 for the eventual clock correction. Slot 5 marks new candidates requiring release agreement. Only publish those with a stable line match and at most 0.8 seconds mean absolute onset error. Preserve existing playable songs without a reliable match. A robust tempo and start correction must improve both overall and held-out timing without trimming audible notes. Check the adjusted arrangement again. The published index carries only a score fingerprint, tempo scale, delay and reference ID in slot 4. A different arrangement skips the adjustment.

Bundle timing-test.mjs with the same esbuild options and run it with Node for synthetic regression checks covering drift, offsets, changed lyrics, outliers and missing matches.

### Phrase and pitch review

After the release timing pass, run the second audit on the published index **before** it contains any phrase patches. This review covers the original 5,137 songs. The later eighth built-in has a dedicated generator and export test. Rebuild it with `node scripts/audit/mahna.mjs`. The [1976 performance](https://youtu.be/TbZ_hTEOKZc) provided timing anchors. The score starts at the musical intro and uses original synthesized voices and a programmed band.

Keep fixtures outside the site. Extract the referenced MIDI files from the pinned ZIPs to `$CACHE/scores/I_J` and put the matched lyric records in timed.json as described above. Supply the private snapshot hit files 0.hit through 74.hit, each a stream of JSON arrays with candidate row, lyric ID, duration and synced cues. The seven original built-ins follow the verified rows in the order in references.py.

```sh
mkdir -p "$CACHE/cache"
python3 scripts/audit/references.py "$CACHE" "$HITS"
for step in snapshot review; do
  scripts/film/node_modules/.bin/esbuild scripts/audit/$step.mjs --bundle --platform=node --format=esm --outfile="$CACHE/$step.mjs"
  node "$CACHE/$step.mjs" "$CACHE" 0 1
done
python3 scripts/audit/apply-review.py "$CACHE"
VERIFY=1 node "$CACHE/snapshot.mjs" "$CACHE" 0 1
```

Use a clean report directory for each run. For parallel jobs, replace 0 1 with a zero-based lane and total lane count and wait for all lanes at each step. Slot 5 of the **published** first vocal reference contains a fingerprint, piecewise clock offsets and note edits. A changed performance skips them. The release gate rebuilds the index from scratch, so rerun the second pass after changing it. Held-out errors compare lyric timestamps on edited songs, not measured audio. Melody votes use nearby pitch context from alternate channels and repeated phrases. A single corroboration can only repair a short, isolated octave jump. Revisions failing the synthesis or timing guards are omitted.

### Local recording comparisons

Use a **fresh** snapshot of the deployed catalog. Run snapshot.mjs against the current library with VERIFY unset, then copy chimera/mahna.gzdata to the private cache as cache/mahna.gz. This produces a score for every song including Mahna Mahna. Keep the recordings, manifests and score cache outside the site. Install NumPy and SciPy and make ffmpeg available on PATH.

Use a JSON object keyed by snapshot filename without .gz. Each value needs the exact score title, artist and a file path relative to the manifest. Verify the release and trim unrelated introductions or credits before use. Set isolatedVocal to true only for a verified solo stem that retains the original song clock and rests. A full mix can support timing checks but never pitch replacements.

```json
{
  "mahna": {
    "title": "Mahna Mahna",
    "artist": "The Muppets (The Muppet Show)",
    "file": "music-section.wav"
  }
}
```

```sh
python3 scripts/audit/test_recordings.py
python3 scripts/audit/recordings.py "$CACHE/cache" "$MANIFEST" "$NEW_OUTPUT"
```

Each report.jsonl row records the input status and available evidence. Missing recordings, excessive duration differences and weak matches cannot produce patches. Timing candidates require stronger alignment on held-out notes across the song. The pitch pass uses stable isolated notes with corroborating neighbors and rejects octave or key uncertainty. Only corrected candidates are written to the empty output directory. Review their audio, run production arrangement and export checks, and bind accepted edits to the exact score before publication. The tool does not fetch audio, modify the public catalog or deploy automatically.
