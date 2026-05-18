#!/usr/bin/env node

import chalk from "chalk";
import { validate } from "../src/validate.js";
import { gatherAnswers } from "../src/prompts.js";
import { scaffold } from "../src/scaffold.js";
import logger from "../src/logger.js";

function showBanner() {
  console.log();
  console.log(chalk.bold.magenta("  ╔══════════════════════════════════════╗"));
  console.log(chalk.bold.magenta("  ║        harness-sdd  v1.0.0           ║"));
  console.log(chalk.bold.magenta("  ║  Spec-Driven Development Harness     ║"));
  console.log(chalk.bold.magenta("  ╚══════════════════════════════════════╝"));
  console.log();
}

async function main() {
  showBanner();

  try {
    const { existing } = await validate();
    const answers = await gatherAnswers(existing);
    await scaffold(answers);

    logger.success("Harness scaffolded successfully!");
    logger.info(
      "Next: review CLAUDE.md and customize your agent specs in .claude/agents/",
    );
    console.log();
  } catch (err) {
    if (err.name === "ExitPromptError") {
      logger.warn("Scaffolding cancelled.");
      process.exit(0);
    }
    logger.error(err.message);
    process.exit(1);
  }
}

main();
