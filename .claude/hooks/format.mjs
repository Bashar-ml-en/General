// PostToolUse formatter: runs Prettier on the file Claude just wrote or edited.
// Never blocks; formatting failures are ignored.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
const file = input.tool_input?.file_path;
if (file && /\.(jsx?|mjs|css|json|md|html)$/.test(file) && !/node_modules|\/dist\//.test(file)) {
  try {
    execFileSync('npx', ['--no-install', 'prettier', '--write', '--log-level', 'warn', file], {
      cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
      stdio: 'ignore',
      timeout: 20000,
    });
  } catch {
    /* ignore */
  }
}
process.exit(0);
