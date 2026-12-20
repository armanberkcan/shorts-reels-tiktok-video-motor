# Security Policy

## Supported versions
Only the latest release ([v1.0.0](https://github.com/armanberkcan/shorts-reels-tiktok-video-motor/releases/latest)) receives security fixes.

## Reporting a vulnerability
Please do **not** open a public issue. Report privately through GitHub:
**Security** tab → **Report a vulnerability** ([direct link](https://github.com/armanberkcan/shorts-reels-tiktok-video-motor/security/advisories/new)).

Include the affected file or command, steps to reproduce and the impact. You will get a reply on the advisory; please keep details private until a fix is released.

Of special interest: anything in `.githooks/`, `.claude/`, `kontrol.sh`, `Kontrol.bat` or `scripts/` that could run unexpected commands, delete files, write outside the repository or leak secrets.
