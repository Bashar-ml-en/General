#!/usr/bin/env bash
# Installs the design skills listed in .claude/design-skills.json.
#   --check  (default) report which skills are installed (~/.claude/skills or plugins)
#   --print  print each skill's official install command
# This script never downloads anything by itself: run the printed commands after reviewing them.
# Third-party skills can contain prompt injection or shell steps, so read a skill's SKILL.md before enabling it.
set -euo pipefail
cd "$(dirname "$0")/.."
mode="${1:---check}"
MODE="$mode" node -e '
const m = require("./.claude/design-skills.json");
const fs = require("fs"), os = require("os"), path = require("path");
const mode = process.env.MODE;
for (const s of m.skills) {
  const local = path.join(os.homedir(), ".claude/skills", s.name, "SKILL.md");
  const proj = path.join(".claude/skills", s.name, "SKILL.md");
  const have = fs.existsSync(local) || fs.existsSync(proj);
  if (mode === "--print") console.log(`# ${s.name} (${s.license}) — ${s.upstream}\n${s.install}\n`);
  else console.log(`${have ? "✓" : "✗"} ${s.name.padEnd(22)} ${s.license.padEnd(11)} ${s.upstream}`);
}
'
