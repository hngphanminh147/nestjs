import { Injectable, ConsoleLogger, LoggerService } from '@nestjs/common';
import { ILogger } from './interfaces';

@Injectable()
export class LoggerAdapterService extends ConsoleLogger implements LoggerService {
  constructor(private readonly logger: ILogger) {
    super();
  }

  log(message: any, ...meta: any[]) {
    this.logger.info(message, this.getLogData(...meta));
  }

  error(message: any, ...meta: any[]) {
    this.logger.error(message, this.getLogData(meta));
  }

  warn(message: any, ...rest: any[]): void {
    this.logger.warn(message, this.getLogData(rest));
  }

  debug(message: any, ...rest: any[]): void {
    this.logger.debug(message, this.getLogData(rest));
  }

  verbose(message: any, ...rest: any[]): void {
    this.logger.info(message, this.getLogData(rest));
  }

  private getLogData(...meta: any[]): any {
    return {
      sourceClass: meta[0] ? meta[0] : undefined,
    };
  }
}
