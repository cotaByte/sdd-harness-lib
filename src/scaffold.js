import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from './logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, '../templates');

const SINGLE_FILE_MAP = [
  ['CLAUDE.md',             'CLAUDE.md'],
  ['AGENTS.md',             'AGENTS.md'],
  ['CHECKPOINTS.md',        'CHECKPOINTS.md'],
  ['feature_list.json',     'feature_list.json'],
  ['agents/leader.md',      '.claude/agents/leader.md'],
  ['agents/implementer.md', '.claude/agents/implementer.md'],
  ['agents/reviewer.md',    '.claude/agents/reviewer.md'],
  ['docs/architecture.md',  'docs/architecture.md'],
  ['docs/conventions.md',   'docs/conventions.md'],
];

const MONOREPO_ROOT_FILE_MAP = [
  ['monorepo/CLAUDE.md',        'CLAUDE.md'],
  ['AGENTS.md',                 'AGENTS.md'],
  ['CHECKPOINTS.md',            'CHECKPOINTS.md'],
  ['monorepo/feature_list.json','feature_list.json'],
  ['agents/leader.md',          '.claude/agents/leader.md'],
  ['agents/implementer.md',     '.claude/agents/implementer.md'],
  ['agents/reviewer.md',        '.claude/agents/reviewer.md'],
];

function substitute(content, vars) {
  return Object.entries(vars).reduce(
    (str, [key, val]) => str.replaceAll(`{{${key}}}`, val),
    content
  );
}

function buildWorkspacesTable(workspaces) {
  const rows = workspaces
    .map((w) => `| \`apps/${w.name}/\` | ${w.stack} |`)
    .join('\n');
  return `| Workspace | Stack |\n|-----------|-------|\n${rows}`;
}

async function writeTemplate(templateRel, dest, vars, overwrite) {
  if (!overwrite && await fs.pathExists(dest)) {
    logger.warn(`Skipped (already exists): ${path.relative(process.cwd(), dest)}`);
    return;
  }
  await fs.ensureDir(path.dirname(dest));
  const raw      = await fs.readFile(path.join(TEMPLATES_DIR, templateRel), 'utf8');
  const rendered = substitute(raw, vars);
  await fs.outputFile(dest, rendered, 'utf8');
  logger.success(`Created: ${path.relative(process.cwd(), dest)}`);
}

export async function scaffold(answers) {
  logger.step(3, 'Scaffolding harness files...');
  logger.blank();

  const cwd  = process.cwd();
  const date = new Date().toISOString().split('T')[0];

  if (answers.is_monorepo) {
    await scaffoldMonorepo(answers, cwd, date);
  } else {
    await scaffoldSingle(answers, cwd, date);
  }

  if (answers.git_hooks) {
    await installGitHooks(cwd);
  }

  logger.blank();
}

async function scaffoldSingle(answers, cwd, date) {
  const vars = {
    project_name:  answers.project_name,
    stack:         answers.stack,
    docs_language: answers.docs_language,
    author:        answers.author || 'Unknown',
    date,
  };

  for (const [templateRel, outputRel] of SINGLE_FILE_MAP) {
    await writeTemplate(templateRel, path.join(cwd, outputRel), vars, answers.overwrite);
  }
}

async function scaffoldMonorepo(answers, cwd, date) {
  const workspacesTable = buildWorkspacesTable(answers.workspaces);
  const workspacesList  = answers.workspaces.map((w) => `- \`apps/${w.name}/\` — ${w.stack}`).join('\n');

  const workspacesJson = JSON.stringify(
    answers.workspaces.map((w) => ({ name: w.name, stack: w.stack })),
    null, 2
  ).replace(/^/gm, '  ').trimStart();

  const rootVars = {
    project_name:     answers.project_name,
    stack:            'Agnostic',
    docs_language:    answers.docs_language,
    author:           answers.author || 'Unknown',
    date,
    workspaces_table: workspacesTable,
    workspaces_list:  workspacesList,
    workspaces_json:  workspacesJson,
  };

  // Root files (agnostic)
  for (const [templateRel, outputRel] of MONOREPO_ROOT_FILE_MAP) {
    await writeTemplate(templateRel, path.join(cwd, outputRel), rootVars, answers.overwrite);
  }

  // Per-workspace docs
  for (const ws of answers.workspaces) {
    logger.blank();
    logger.info(`Workspace: apps/${ws.name}/ (${ws.stack})`);

    const wsVars = {
      project_name:  answers.project_name,
      workspace:     ws.name,
      stack:         ws.stack,
      docs_language: answers.docs_language,
      author:        answers.author || 'Unknown',
      date,
    };

    await writeTemplate(
      'monorepo/workspace-architecture.md',
      path.join(cwd, `apps/${ws.name}/docs/architecture.md`),
      wsVars,
      answers.overwrite
    );
    await writeTemplate(
      'monorepo/workspace-conventions.md',
      path.join(cwd, `apps/${ws.name}/docs/conventions.md`),
      wsVars,
      answers.overwrite
    );
  }
}

async function installGitHooks(cwd) {
  const hookDir  = path.join(cwd, '.git', 'hooks');
  const hookPath = path.join(hookDir, 'pre-commit');

  if (!(await fs.pathExists(hookDir))) return;

  const hookContent = [
    '#!/bin/sh',
    '# harness-sdd: pre-commit hook',
    '# Add your SDD checkpoint validation here',
    'exit 0',
  ].join('\n') + '\n';

  await fs.outputFile(hookPath, hookContent, { encoding: 'utf8', mode: 0o755 });
  logger.success('Created: .git/hooks/pre-commit');
}
