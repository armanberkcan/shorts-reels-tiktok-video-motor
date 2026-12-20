# Contributing

Türkçe: [CONTRIBUTING.tr.md](CONTRIBUTING.tr.md). Security issues: see [SECURITY.md](SECURITY.md), not public issues.

## Issues and pull requests
1. **Open an issue first** for bugs or ideas (what happened, steps, OS, Node/Python/Chrome versions). Small, obvious fixes can go straight to a PR.
2. **Branch:** fork, then `git switch -c <name>/<short-topic>`; no direct commits to `main`.
3. **Change:** the smallest complete change. A new scene type goes in `assets/scenes/<type>.js`; steps and rules in [KATKI.md](KATKI.md). Don't edit other scene types' files.
4. **Test:** `bash kontrol.sh` (Windows: `Kontrol.bat`) must end with `SONUÇ: TAMAM` (unit tests, visual regression `tests/test_golden.py`, syntax, `.bat` safety line, gitleaks, npm audit).
   - Intentional visual change: check `tests/_golden_out/<example>/diff_*.png`, run `python tests/test_golden.py --guncelle` and commit the new references with the reason in the commit message.
   - References depend on Chrome version and fonts. If you get diffs without changing anything, don't update the references; mention it in the PR.
5. **PR:** describe what changed, why, and paste the last line of the check output.

## Changes needing explicit owner approval
`.githooks/`, `.claude/` (hooks, settings), `kontrol.sh`, `Kontrol.bat` and `scripts/` run commands on the user's machine. No network access, file deletion, writes outside the repo or secret reading may be added there without the owner's explicit approval.

## Never commit
API keys, tokens, passwords, personal data, voice choices, video content (scripts, audio, renders), `node_modules/`, `tools/` (see `.gitignore`). The pre-commit hook runs gitleaks; don't bypass it with `--no-verify`.

## Setup
`npm ci` (playwright-core; installed Chrome required), ffmpeg/ffprobe under `tools/ffmpeg/bin/` or on PATH (README Setup step 3), `git config core.hooksPath .githooks`, gitleaks on PATH (or `GITLEAKS=<path>`). Fonts: same step.

## Code style
Follow the surrounding code: plain Node.js / Python 3 / bash, no new dependencies without a reason, short comments only for the "why". Commit messages may be in English or Turkish.
