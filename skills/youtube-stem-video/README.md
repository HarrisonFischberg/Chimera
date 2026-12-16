# Prepare a song for Chimera

**Already have a Studio song?** Choose **Generate song** and use the mixer’s **Download** menu for MP3 or WAV. This runs in your browser. No music is sent to a separation server.

**Already have separate recordings?** In [Studio](https://harrisonfischberg.com/chimera/) choose **Import file → Use a soundtrack or separated stems for video**. Select the files together. Studio recognizes soundtrack, vocals, drums, bass, guitar, piano and other by filename. Use MP3, WAV, M4A, FLAC or OGG supported by your browser. Keep the same start time for all parts.

- Select `soundtrack.mp3` and `vocals.mp3` to use the original mix with separate vocal timing.
- For a new mix, include `vocals.mp3` and any instrument stems. Check what you want to hear, then choose **Mix selected stems**. You can mute vocals and still use them for timing. Preview or download the result before generating a video. Use stems under 80 MB each and up to six minutes long.
- **Full song** follows the selected audio duration. Generating Wan scenery requires access to the private GPU tunnel. Preparing and downloading the mix works without it.

## Prepare a recording or link

**No setup needed?** In [Studio](https://harrisonfischberg.com/chimera/) open the video form and expand **Import YouTube audio**: paste any public link and Studio extracts and decodes the audio right in your browser — no helper required. The optional Mac helper below is only used when every browser reader is blocked, or for six-track local Demucs separation.

Use audio you have permission to process. The helper runs on your computer. YouTube availability depends on the source, network and yt-dlp setup. The website has no public URL download service.

On a Mac with FFmpeg and uv installed, double-click **Prepare Chimera audio.command** at the root of the [Chimera checkout](https://github.com/HarrisonFischberg/Chimera). Paste a local file path or a YouTube URL. Answer **y** for local six-track Demucs separation. First use downloads the Python dependencies and model. Outputs go into a new folder in Downloads.

From a terminal in the repo root, with FFmpeg and uv installed:

```sh
tool=skills/youtube-stem-video/scripts
uv run --no-project --python 3.12 --with-requirements "$tool/requirements.txt" "$tool/download_mp3.py" --local "/path/to/recording.wav"
```

You can replace the path with an HTTPS YouTube video URL. Omit `--local` for just the MP3. Use `--stems` instead to upload the prepared MP3 to a running [StemDeck](https://github.com/stemdeckapp/stemdeck/blob/main/docs/api.md) instance on 127.0.0.1 port 7860 (override with `--port`). StemDeck may retain that job. The helper uses curl for the multipart upload, polls the job and validates every returned track with FFmpeg. The default output is a unique subdirectory of `library/`. Use `-o` to change the parent directory.
