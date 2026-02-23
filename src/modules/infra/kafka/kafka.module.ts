import { DynamicModule, Module } from '@nestjs/common';
import { IKafkaConfig } from './kafka.interface';
import { DiscoveryModule, DiscoveryService, Reflector } from '@nestjs/core';
import { KafkaService } from './kafka.service';
import { ILogger } from '@infra/logger/interfaces';
import { ContextStorageService } from '@infra/context/context-storage.service';
import { ConfigService } from '@infra/config/config.service';
import { LOGGER_KEY } from '@infra/logger/logger.constants';
import { CONTEXT_STORAGE_KEY } from '@infra/context/context.constant';

@Module({})
export class DynamicKafkaModule {
  static forRootAsync(options?: IKafkaConfig): DynamicModule {
    return {
      global: true,
      module: DynamicKafkaModule,
      imports: [DiscoveryModule],
      providers: [
        {
          provide: KafkaService,
          useFactory: (
            logger: ILogger,
            reflector: Reflector,
            discoveryService: DiscoveryService,
            contextStorageService: ContextStorageService,
            configService: ConfigService,
          ) => {
            const config = configService.get<IKafkaConfig>('kafka');
            const finalConfig = {
              ...config,
              ...options,
            };
            return new KafkaService(logger, reflector, discoveryService, contextStorageService, finalConfig);
          },
          inject: [LOGGER_KEY, Reflector, DiscoveryService, CONTEXT_STORAGE_KEY, ConfigService],
        },
      ],
      exports: [KafkaService],
    };
  }
}
