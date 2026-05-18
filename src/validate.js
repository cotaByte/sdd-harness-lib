import fs from 'fs';
import path from 'path';
import logger from './logger.js';

function checkNodeVersion() {
  const [major] = process.versions.node.split('.').map(Number);
  if (major < 18) {
    throw new Error(`Node.js >= 18 required. Current: ${process.versions.node}`);
  }
}

function checkGitRepo() {
  let dir = process.cwd();
  const root = path.parse(dir).root;
  while (dir !== root) {
    if (fs.existsSync(path.join(dir, '.git'))) return;
    dir = path.dirname(dir);
  }
  throw new Error('Not inside a git repository. Run `git init` first.');
}

function existingHarnessFiles() {
  const cwd = process.cwd();
  const targets = [
    'CLAUDE.md',
    'AGENTS.md',
    'CHECKPOINTS.md',
    'feature_list.json',
    '.claude/agents/leader.md',
    '.claude/agents/implementer.md',
    '.claude/agents/reviewer.md',
    'docs/architecture.md',
    'docs/conventions.md',
  ];
  return targets.filter((f) => fs.existsSync(path.join(cwd, f)));
}

export async function validate() {
  logger.step(1, 'Validating environment...');
  checkNodeVersion();
  checkGitRepo();
  const existing = existingHarnessFiles();
  logger.success('Environment OK');
  return { existing };
}
