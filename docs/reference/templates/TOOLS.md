---
title: "TOOLS.md Template"
summary: "Workspace template for TOOLS.md"
read_when:
  - Bootstrapping a workspace manually
---

# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- **App name aliases (macOS)** — when you say "open Word" or "open Office", the system needs the exact app name (e.g. `Microsoft Word`). List shortcuts here so the agent uses the right name for `open -a` or `peekaboo app launch`.
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod

### App name aliases (macOS)

When opening apps via `open -a` or Peekaboo, use the **exact** name as shown in Finder or `ls /Applications`. If the user says a shortcut, resolve it with this table:

- Word / Office → **Microsoft Word** (or the exact name from your Mac)
- Excel → **Microsoft Excel**
- (add others as you find them)

To find the exact name: `ls /Applications | grep -i microsoft` or `peekaboo list apps --json` (if Peekaboo is installed).
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.
