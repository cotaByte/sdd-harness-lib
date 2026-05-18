import { input, select, confirm } from '@inquirer/prompts';
import path from 'path';
import logger from './logger.js';

const STACK_CHOICES = [
  { value: 'Agnostic',    name: 'Agnostic (language-neutral)' },
  // Backend
  { value: 'Node.js',     name: 'Node.js' },
  { value: 'NestJS',      name: 'NestJS' },
  { value: 'Python',      name: 'Python' },
  { value: 'FastAPI',     name: 'FastAPI' },
  { value: 'Go',          name: 'Go' },
  { value: 'Rust',        name: 'Rust' },
  { value: 'C#/.NET',     name: 'C# / .NET' },
  { value: 'Java/Spring', name: 'Java / Spring Boot' },
  // Frontend
  { value: 'React',       name: 'React' },
  { value: 'Next.js',     name: 'Next.js' },
  { value: 'Angular',     name: 'Angular' },
  { value: 'Vue',         name: 'Vue' },
  { value: 'Svelte',      name: 'Svelte' },
];

async function gatherWorkspaces() {
  const workspaces = [];
  let addMore = true;

  while (addMore) {
    const name = await input({
      message: `Workspace name (e.g. backend, frontend):`,
      validate: (v) => {
        if (!v.trim()) return 'Workspace name cannot be empty';
        if (workspaces.some((w) => w.name === v.trim())) return 'Workspace name must be unique';
        return true;
      },
    });

    const stack = await select({
      message: `Stack for "${name.trim()}":`,
      choices: STACK_CHOICES,
    });

    workspaces.push({ name: name.trim(), stack });

    if (workspaces.length >= 2) {
      addMore = await confirm({ message: 'Add another workspace?', default: false });
    }
  }

  return workspaces;
}

export async function gatherAnswers(existing) {
  logger.step(2, 'Gathering project information...');
  logger.blank();

  const defaultName = path.basename(process.cwd());

  const project_name = await input({
    message: 'Project name:',
    default: defaultName,
    validate: (v) => v.trim().length > 0 || 'Project name cannot be empty',
  });

  const is_monorepo = await confirm({
    message: 'Is this a monorepo?',
    default: false,
  });

  let stack = 'Agnostic';
  let workspaces = [];

  if (is_monorepo) {
    logger.blank();
    logger.info('Define your workspaces (minimum 2):');
    logger.blank();
    workspaces = await gatherWorkspaces();
  } else {
    stack = await select({
      message: 'Tech stack:',
      choices: STACK_CHOICES,
    });
  }

  const docs_language = await select({
    message: 'Documentation language:',
    choices: [
      { value: 'English', name: 'English' },
      { value: 'Spanish', name: 'Español' },
    ],
  });

  const git_hooks = await confirm({
    message: 'Install git hooks?',
    default: true,
  });

  const author = await input({
    message: 'Author / team name:',
    default: '',
  });

  let overwrite = false;
  if (existing.length > 0) {
    logger.blank();
    logger.warn(`Found ${existing.length} existing harness file(s):`);
    existing.forEach((f) => logger.warn(`  - ${f}`));
    logger.blank();
    overwrite = await confirm({
      message: 'Overwrite existing files?',
      default: false,
    });
  }

  return { project_name, is_monorepo, stack, workspaces, docs_language, git_hooks, author, overwrite };
}
