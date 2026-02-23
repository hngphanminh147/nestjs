import { ELogLevel } from '@infra/logger/logger.enum';
import * as wiston from 'winston';

enum ELogColor {
  pink = '\x1b[38;5;206m', // Emergency level
  magenta = '\x1b[35m', // Fatal level
  red = '\x1b[31m', // Error level
  yellow = '\x1b[33m', // Warn level
  green = '\x1b[32m', // Info level
  blue = '\x1b[34m', // Debug level
  cyan = '\x1b[36m',
  reset = '\x1b[0m',
}

export class ConsoleTransportFactory {
  static createColorize() {
    return new wiston.transports.Console({
      format: wiston.format.combine(
        wiston.format.printf((log: any) => {
          const { timestamp, level, message, data } = log;
          const color = ConsoleTransportFactory.getColorForLevel(level as ELogLevel);
          const prefix = this.colorize(color, data?.label ? `[${data.label}]` : '');
          const correlationId = this.colorize(ELogColor.cyan, data.correlationId ? `[${data.correlationId}]` : '');
          const sourceClass = this.colorize(ELogColor.cyan, data.sourceClass ? `[${data.sourceClass}]` : '');
          const logMessage = this.colorize(color, `${message} - ${data.error ?? ''}`);
          const duration = this.colorize(color, data.durationMs !== undefined ? ` (${data.durationMs}ms) - ` : '');
          const stack = this.colorize(color, data.stack ?? '');
          const props = data.props ? `\nProps: ${JSON.stringify(data.props, null, 4)}` : '';
          return `${prefix} - ${timestamp} - ${correlationId} ${sourceClass} ${logMessage} ${duration} ${stack} ${props}`.trim();
        }),
      ),
    });
  }

  static getColorForLevel(level: ELogLevel): ELogColor {
    switch (level) {
      case ELogLevel.EMERGENCY:
        return ELogColor.pink;
      case ELogLevel.FATAL:
        return ELogColor.magenta;
      case ELogLevel.ERROR:
        return ELogColor.red;
      case ELogLevel.WARN:
        return ELogColor.yellow;
      case ELogLevel.INFO:
        return ELogColor.green;
      case ELogLevel.DEBUG:
        return ELogColor.blue;
      default:
        return ELogColor.reset;
    }
  }

  static colorize(color: ELogColor, message: string): string {
    return `${color}${message}${ELogColor.reset}`; // Reset color after the message
  }
}
