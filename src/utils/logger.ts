/** Tiny scoped logger with no dependency. Output appears in the list reporter and CI logs. */
export class Logger {
  constructor(private readonly scope: string) {}

  private write(level: 'INFO' | 'WARN' | 'ERROR', message: string): void {
    const line = `${new Date().toISOString()} [${level}] [${this.scope}] ${message}`;
    if (level === 'ERROR') console.error(line);
    else if (level === 'WARN') console.warn(line);
    else if (process.env.QA_LOG !== 'off') console.log(line);
  }

  info(message: string): void {
    this.write('INFO', message);
  }
  warn(message: string): void {
    this.write('WARN', message);
  }
  error(message: string): void {
    this.write('ERROR', message);
  }
}
