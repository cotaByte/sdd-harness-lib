import chalk from 'chalk';

const logger = {
  info:    (msg) => console.log(chalk.cyan('ℹ'), msg),
  success: (msg) => console.log(chalk.green('✔'), chalk.green(msg)),
  warn:    (msg) => console.log(chalk.yellow('⚠'), chalk.yellow(msg)),
  error:   (msg) => console.error(chalk.red('✖'), chalk.red(msg)),
  step:    (n, msg) => console.log(chalk.bold.blue(`[${n}]`), msg),
  blank:   () => console.log(),
};

export default logger;
