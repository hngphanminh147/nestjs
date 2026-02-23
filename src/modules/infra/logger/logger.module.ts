import * as morgan from 'morgan';
import { DynamicModule, Module, Global, MiddlewareConsumer, NestModule, Inject } from '@nestjs/common';
import { LOGGER_BASE_KEY, LOGGER_CONFIG_KEY, LOGGER_KEY, WINSTON_LOGGER_TRANSPORT_KEY } from './logger.constants';
import { LoggerAdapterService } from './logger.adapter.service';
import { WinstonLoggerService } from './winston/winston.logger.service';
import { IDynamicLoggerModuleOptions, ILogger } from './interfaces';
import { LoggerService } from './logger.service';
import { ConsoleTransportFactory, FileTransportFactory } from './winston/transports';
import { ConfigService } from '@infra/config/config.service';
import { IProjectConfig } from '@infra/config/interface';
import { INQUIRER } from '@nestjs/core';
import { CONTEXT_STORAGE_KEY } from '@infra/context/context.constant';
import { ContextStorageService } from '@infra/context/context-storage.service';
import { IContextStorage } from '@infra/context/interfaces';

@Global()
@Module({})
export class DynamicLoggerModule implements NestModule {
  constructor(@Inject(LOGGER_KEY) private readonly logger: ILogger) {}

  static registerAsync(options: IDynamicLoggerModuleOptions = { isGlobal: true }): DynamicModule {
    const { isGlobal } = options ?? { isGlobal: true };

    return {
      global: isGlobal,
      module: DynamicLoggerModule,
      providers: [
        { provide: LOGGER_CONFIG_KEY, 
          useFactory: (configService: ConfigService) => configService.get<IProjectConfig>('default'), inject: [ConfigService] 
        },
        { provide: LOGGER_BASE_KEY, useClass: WinstonLoggerService },
        { provide: LOGGER_KEY, 
          useClass: LoggerService,
        },
        {
          provide: LoggerAdapterService,
          useFactory: (logger: ILogger) => new LoggerAdapterService(logger),
          inject: [LOGGER_KEY],
        },
        {
          provide: WINSTON_LOGGER_TRANSPORT_KEY,
          useFactory: () => [ConsoleTransportFactory.createColorize(), FileTransportFactory.create()],
        },
      ],
      exports: [LOGGER_KEY, LoggerAdapterService],
    };
  }

  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(
        morgan(
          (tokens, req, res) => {
            return [
              tokens.method(req, res),
              tokens.url(req, res),
              tokens.status(req, res),
              tokens.res(req, res, 'content-length'),
              '-',
              tokens['response-time'](req, res),
              'ms',
              'IP:',
              tokens['remote-addr'](req, res),
            ].join(' ');
          },
          {
            stream: { write: (message: string) => this.logger.debug(message.trim(), { sourceClass: 'RequestLogger' }) },
          },
        ),
      )
      .forRoutes('*');
  }
}
