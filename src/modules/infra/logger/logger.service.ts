import { Inject, Injectable, Scope } from '@nestjs/common';
import { ConfigService } from '@infra/config/config.service';
import { INQUIRER } from '@nestjs/core';
import { CONTEXT_STORAGE_KEY } from '@infra/context/context.constant';
import { IContextStorage } from '@infra/context/interfaces';
import { IProjectConfig } from '@infra/config/interface';
import { Profiler } from 'winston';
import { ILogData, ILogger } from './interfaces';
import { LOGGER_BASE_KEY } from './logger.constants';
import { ELogLevel } from './logger.enum';

@Injectable({ scope: Scope.TRANSIENT })
export class LoggerService implements ILogger {
  private sourceClass: string;

  private organization: string;

  private app: string;

  private context: string;

  constructor(
    @Inject(LOGGER_BASE_KEY) private readonly logger: ILogger,
    configService: ConfigService,
    @Inject(INQUIRER) parentClass: any,
    @Inject(CONTEXT_STORAGE_KEY) private readonly contextStorage: IContextStorage,
  ) {
    this.sourceClass = parentClass?.constructor?.name;
    const config = configService.get<IProjectConfig>('default');
    this.organization = config?.organization;
    this.app = config?.app;
    this.context = config.app;
  }

  log(level: ELogLevel, message: string | Error, data?: ILogData, profile?: string): void {
    this.logger.log(level, message, this.getLogData(data), profile);
  }

  debug(message: string, data?: ILogData, profile?: string): void {
    this.logger.debug(message, this.getLogData(data), profile);
    // this.log(ELogLevel.DEBUG, message, data, profile);
  }

  info(message: string, data?: ILogData, profile?: string): void {
    this.logger.info(message, this.getLogData(data), profile);
    // this.log(ELogLevel.INFO, message, data, profile);
  }

  warn(message: string | Error, data?: ILogData, profile?: string): void {
    this.logger.warn(message, this.getLogData(data), profile);
    // this.log(ELogLevel.WARN, message, data, profile);
  }

  error(message: string | Error, data?: ILogData, profile?: string): void {
    this.logger.error(message, this.getLogData(data), profile);
    // this.log(ELogLevel.ERROR, message, data, profile);
  }

  fatal(message: string | Error, data?: ILogData, profile?: string): void {
    this.logger.fatal(message, this.getLogData(data), profile);
    // this.log(ELogLevel.FATAL, message, data, profile);
  }

  emergency(message: string | Error, data?: ILogData, profile?: string): void {
    this.logger.emergency(message, this.getLogData(data), profile);
    // this.log(ELogLevel.EMERGENCY, message, data, profile);
  }

  startProfile(id: string): void {
    this.logger.startProfile(id);
  }

  startTimer(): Profiler {
    return this.logger.startTimer();
  }

  getLogData(data?: ILogData): any {
    return {
      sourceClass: data?.sourceClass || this.sourceClass,
      organization: data?.organization || this.organization,
      app: data?.app || this.app,
      context: data?.context || this.context,
      correlationId: data?.correlationId || this.contextStorage.getContextId(),
    };
  }
}
