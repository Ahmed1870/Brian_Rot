# EIFFEL-1925 — الرجل الذي باع برج إيفل مرتين

THE MAN WHO SOLD THE EIFFEL TOWER TWICE — a cinematic historical-investigation
documentary, drawn entirely in code (Remotion 4 + React + TypeScript).
No AI video, no music, no generated speech: the only human voice is
`public/voiceover.mp3` (Egyptian Arabic narration, 299.99s, never cut).

## Format
- Composition: `EIFFEL-1925` — 1920×1080, 30fps, 9000 frames (05:00 exactly)
- Output: `out/eiffel-1925.mp4` (H.264)
- Render: GitHub Actions (`.github/workflows/render.yml`) → artifact `eiffel-1925`

## Deploy (Ahmed's method)
```bash
bash deploy.sh        # verifies IDs + audio, force-pushes to Brian_Rot main
DRY_RUN=1 bash deploy.sh   # checks only
LOCAL_CHECK=1 bash deploy.sh  # also runs the local install retry-loop check
```
The workflow renders on push to main or manual dispatch.

## Rules baked in
- Remotion versions are exact (4.0.250) everywhere; no `^`/`~`.
- No `package-lock.json` is ever shipped (deploy.sh deletes it; .gitignore guards it).
- `public/` holds only the voice-over, local Cairo font and generated SFX.
- THE CASE ARCHIVE MARK (2010 · 6417 · 3353) is on screen from frame 0 to 9000.
