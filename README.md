# Shorts/Reels/TikTok Video Motor

English | [Türkçe](README.tr.md)

[![License: MIT](https://img.shields.io/github/license/armanberkcan/shorts-reels-tiktok-video-motor)](LICENSE)
[![Release](https://img.shields.io/github/v/release/armanberkcan/shorts-reels-tiktok-video-motor)](https://github.com/armanberkcan/shorts-reels-tiktok-video-motor/releases)

<img src="assets/demo.gif" width="270" alt="Demo: 9-second clip from a sample Reels video made with the engine">

An engine for 1080x1920 short videos (Instagram Reels / YouTube Shorts / TikTok): questions → `cfg.js` + voiceover → HTML scenes → MP4.
The Claude Code skill (`/reels-sorulu`) first asks for the topic, goal, audience, platform, tone, hook, CTA and voice; the engine then runs on those choices.

## Setup
1. Requirements: Node.js, Python 3, Google Chrome, Git (Git Bash on Windows), [Claude Code](https://claude.com/claude-code), [gitleaks](https://github.com/gitleaks/gitleaks) (on PATH or via `GITLEAKS=<path>`; used by `kontrol.sh` and the pre-commit hook).
2. `npm ci` (only `playwright-core`; it downloads no browser and uses your installed Chrome).
3. ffmpeg: `ffmpeg` and `ffprobe` must be under `tools/ffmpeg/bin/` or on PATH (Windows: extract the gyan.dev "essentials" archive as `tools/ffmpeg/`); otherwise the scripts stop with a clear message.
   - Font (optional): if [Poppins](https://fonts.google.com/specimen/Poppins) (SIL OFL 1.1) is installed on the system it is used, otherwise Inter / sans-serif. The visual regression references (`tests/golden`) were generated without Poppins; if Poppins is installed, don't treat the difference as a reference failure.
4. Link the skill (a link, not a copy; the engine finds its root from the link's real path):
   - Windows: `mklink /J "%USERPROFILE%\.claude\skills\reels-sorulu" "<repo>\skills\reels-sorulu"`
   - macOS/Linux: `ln -s "<repo>/skills/reels-sorulu" ~/.claude/skills/reels-sorulu`
5. Type `/reels-sorulu` in Claude Code. The skill only runs when invoked manually (`disable-model-invocation`).

## Voice and keys
- The engine reads no API keys. For voiceover, connect **your own** ElevenLabs connector to Claude (credits come from your account), or put your own MP3 in the video directory.
- Keys, voice IDs and brand names never enter the repo (`.gitignore`). Personal settings live only in local files / environment variables:
  `marka.ad` / `REELS_MARKA` (cover badge name), `seriler.local.json` / `REELS_SERILER` (`{"folder": "badge"}`).

## Usage (manual)
```bash
python scripts/brief.py <dizin>/brief.json   # answers -> cfg fields, duration, script budget
bash scripts/reels.sh -k <dizin>              # preview sheet sheet.jpg
bash scripts/reels.sh <dizin>                 # final.mp4
bash scripts/kapak.sh <dizin>                 # kapak.jpg (cover; text from instagram.md "## Kapak metni")
```
- Platform: cfg `platform:'reels'|'shorts'|'tiktok'` → sets the caption position, and the scene layer shrinks to fit above the captions; an element that crosses the safe bottom limit or overlaps captions for 0.3 s or more is an **error** (render stops), while the duration limit is a warning (`assets/platformlar.json`).
  Platform values are based on ad guidelines and industry sources; no official pixel values are published for organic video. Sources: [Meta Reels ads](https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/reels-ads) (bottom 35%), [YouTube Shorts length](https://support.google.com/youtube/answer/15424877?hl=en) (3 min), [Google safe zone template](https://services.google.com/fh/files/misc/universalsafezones-youtube.pdf), [TikTok TopView](https://ads.tiktok.com/help/article/tiktok-reservation-topview?lang=en), [Socialync TikTok](https://www.socialync.io/tools/safe-zones/tiktok) (industry). Uncertain values are marked in the file with a `shortcut:` note.
- Language: cfg `dil:'tr'|'en'` (default `tr`).
- Theme: cfg `tema:'haber'|'neon'|'sade'` (`assets/themes/`). Precedence: engine default < theme < cfg `theme:{...}`.
- 3D scene (optional): videos that use a Three.js-based scene type get three.js embedded automatically, and WebGL renders without a GPU (SwiftShader); videos that don't use it need no extra setup. Contract: `references/sahneler.md` "3B sahne türü".
- Details: `skills/reels-sorulu/references/`. Examples: `examples/`.

## Contributing and checks
- Contribution workflow: [CONTRIBUTING.md](CONTRIBUTING.md); new scene type: [KATKI.md](KATKI.md).
- Security reports: [SECURITY.md](SECURITY.md) (private vulnerability reporting).
- Checks: `bash kontrol.sh` (Windows: `Kontrol.bat`): tests, visual regression, syntax, `.bat` safety line, gitleaks, npm audit.

## License
MIT ([LICENSE](LICENSE)). Adapted theme tokens are Apache-2.0: [NOTICE](NOTICE).
