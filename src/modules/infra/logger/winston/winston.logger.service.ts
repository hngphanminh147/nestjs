import { Injectable, Inject } from '@nestjs/common';
import * as winston from 'winston';
import { ConfigService } from '@infra/config/config.service';
import { IProjectConfig } from '@infra/config/interface';
import { WINSTON_LOGGER_TRANSPORT_KEY } from '../logger.constants';
import { ILogData, ILogger } from '../interfaces';
import { ELogLevel } from '../logger.enum';

@Injectable()
export class WinstonLoggerService implements ILogger {
  private readonly logger: winston.Logger;

  private readonly config: IProjectConfig;

  constructor(
    @Inject(WINSTON_LOGGER_TRANSPORT_KEY) transport: any[],
    private readonly configService: ConfigService,
  ) {
    this.config = this.configService.get<IProjectConfig>('default');
    this.logger = winston.createLogger(this.getLoggerFormatOptions(transport));
  }

  getLoggerFormatOptions(transport: winston.transport[]): winston.LoggerOptions {
    const levels = Object.values(ELogLevel).reduce(
      (acc, level, idx) => {
        acc[level] = idx;
        return acc;
      },
      {} as Record<string, number>,
    );

    return {
      level: this.config.logLevel || ELogLevel.DEBUG,
      levels,
      transports: transport,
      exceptionHandlers: transport,
      rejectionHandlers: transport,
      format: winston.format.combine(
        winston.format.timestamp({
          format: 'YYYY-MM-DD HH:mm:ss',
        }),
        winston.format.errors({ stack: true }),
        winston.format((info) => {
          const label = `${this.config.organization}.${this.config.context}.${this.config.app}`;
          if (info?.error instanceof Error) {
            return {
              ...info,
              stack: info.error.stack,
              error: undefined,
              label,
            };
          }
          return {
            ...info,
            label,
          };
        })(),
        winston.format.metadata({
          key: 'data',
          fillExcept: ['message', 'level', 'timestamp'],
        }),
        winston.format.json(),
      ),
    };
  }

  log(level: ELogLevel, message: string | Error, data?: ILogData, profiler?: string) {
    const logData = {
      level,
      message: message instanceof Error ? message.message : message,
      error: message instanceof Error ? message : undefined,
      ...data,
    };
    if (profiler) {
      this.logger.profile(profiler, logData);
    } else {
      this.logger.log(logData);
    }
  }

  emergency(message: string | Error, meta?: ILogData, profile?: string): void {
    this.log(ELogLevel.EMERGENCY, message, meta, profile);
  }

  fatal(message: string | Error, meta?: ILogData, profile?: string): void {
    this.log(ELogLevel.FATAL, message, meta, profile);
  }

  error(message: string, data?: ILogData, profiler?: string) {
    this.log(ELogLevel.ERROR, message, data, profiler);
  }

  warn(message: string, data?: ILogData, profiler?: string) {
    this.log(ELogLevel.WARN, message, data, profiler);
  }

  info(message: string | Error, meta?: ILogData, profile?: string): void {
    this.log(ELogLevel.INFO, message, meta, profile);
  }

  debug(message: string, data?: ILogData, profiler?: string) {
    this.log(ELogLevel.DEBUG, message, data, profiler);
  }

  startProfile(id: string) {
    return this.logger.profile(id);
  }

  startTimer(): winston.Profiler {
    return this.logger.startTimer();
  }
}
