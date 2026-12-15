// PreToolUse guard. This repository is PUBLIC: block anything that would write
// identity documents or the private source folder into it.
// Exit code 2 blocks the tool call and shows stderr to Claude.
import fs from 'node:fs';

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const ti = input.tool_input || {};
// For Bash, only commands that copy, move or stage files are checked, so
// read-only privacy scans (grep for "passport") stay allowed.
const copiesFiles = /\b(cp|mv|rsync|ditto|tee|ln|git\s+add|curl\s+-o|wget)\b|>\s*\S/.test(ti.command || '');
const target = [ti.file_path, copiesFiles ? ti.command : ''].filter(Boolean).join(' ');
const content = [ti.content, ti.new_string, ...(ti.edits || []).map((e) => e.new_string)].filter(Boolean).join('\n');

const blockedPaths = [
  /private_unredacted/i,
  /PORTFOLIO_AUDIT\.md/,
  /passport/i,
  /Intern\s*Compelation\s*letter/i,
  /Internship_Completion_Letter/i,
  /\.env(\.|$|\s)/,
];
// Passport-style numbers (e.g. P0xxxxxxx) or Malaysian IC numbers in written content.
const blockedContent = [/\bP0\d{7}\b/, /\b\d{6}-\d{2}-\d{4}\b/];

const hitPath = blockedPaths.find((re) => re.test(target));
const hitContent = blockedContent.find((re) => re.test(content));

if (hitPath || hitContent) {
  console.error(
    `Blocked by privacy guard (public repo): ${hitPath ? `path/command matches ${hitPath}` : `content matches ID pattern ${hitContent}`}. ` +
      'Identity documents and ID numbers must never enter this repository. Redact the source first, or ask the user.',
  );
  process.exit(2);
}
process.exit(0);
