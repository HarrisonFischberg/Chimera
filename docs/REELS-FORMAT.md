# Reels Mode — Instagram grammar applied to music videos

Research summary (Dec 2026) of viral AI drama-skit Reels, translated into build rules for Chimera's music-video pipeline. Source patterns: VidGuy micro-drama guide, CinemaDrop short-drama workflow, starpop elevator-ad teardown, shhots.ai model comparison, JackVsAI continuity playbook.

## The genre grammar (drama skits — what works)
- 9:16 vertical, 60–90 s episodes; hook within the first 3 seconds; one reversal; end mid-beat on an unanswered question.
- No slow starts: the opening frame already contains tension. Skip establishing shots.
- 15–20 shots of 3–8 s. Singles for talking (two faces in one shot breaks lip-sync). Reaction shot after every reveal. Cheap inserts (objects, screens) between beats.

## The consistency engine (non-negotiable)
1. Lock references BEFORE generating any clip — approved character sheets/wardrobe/places; never let the model invent a face.
2. Feed the same reference images into EVERY clip generation.
3. Track state changes across shots (who holds what, what's damaged).
4. One visual look per series, set once and reused.
5. Fixed 5–30 s voice samples so voices never drift between clips.

## Chimera mapping — already built
| Technique | Chimera piece |
|---|---|
| Locked references re-fed to every clip | `casting.js` + bundled portraits + `cast-api.js scanPeople()` (named-person photo resolution) |
| Vertical format | 9:16 option in the Wan clip flow |
| Voice lock plan | RVC checkpoint per celebrity (NEXT-MISSION job 2) |
| Shot-by-shot storyboard | Prompt-director shot-list JSON (job 3) |
| Beats → cuts | StemDeck section detection drives cut points instead of story beats |

## Build rules for Reels Mode (music-video deltas)
1. **Hook-first director rule.** The shot list MUST open with the most absurd/on-brand visual in 0–3 s, then follow song structure. Encode this as a hard constraint in the director prompt and validate the JSON before generation.
2. **Loopable ending.** Final shot teases rather than resolves (character looks at camera, cut) so Reels' auto-replay reads as intentional.
3. **One look per song / series continuity.** Persist each video's style-lock string + resolved cast references alongside its shot-list JSON (localStorage now; a tiny library endpoint later). Regenerating "episode 2" of the same universe reuses identical references and voice checkpoints.
4. **Karaoke caption burn-in.** Use StemDeck synced lyrics to render word-by-word captions onto the finished MP4 via ffmpeg ASS subtitles — Chimera Studio's karaoke mode already owns lyric-sync UI patterns to copy.
5. **Shot-length discipline.** Cap generated shots at 3–8 s in Reels Mode (Wan handles 2–45 s, but short cuts retain attention); prefer singles for any lip-synced close-up; add one reaction/insert shot per musical section change.

## Acceptance test
"Donald Trump sings Bohemian Rhapsody" exported as a 9:16 Reel ≤90 s: hook visual in frame 1, Vance/Rubio/Patel identical across all their shots (scanPeople references), cuts on the ballad/opera/rock sections, word-synced captions during "scaramouche", ends mid-gallop with a look at camera.