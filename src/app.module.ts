import { HealthModule } from '@core/health/health.module';
import { MemeModule } from '@core/simple';
import { DynamicConfigModule, defaultProjectConfig } from '@infra/config';
import { DynamicContextModule } from '@infra/context/context.module';
import { DynamicDatabaseModule, databaseConfig } from '@infra/database';
import { kafkaConfig } from '@infra/kafka/kafka.config';
import { DynamicKafkaModule } from '@infra/kafka/kafka.module';
import { DynamicLoggerModule } from '@infra/logger/logger.module';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [
    CqrsModule.forRoot(),
    DynamicConfigModule.registerAsync({
      isGlobal: true,
      load: [defaultProjectConfig, databaseConfig, kafkaConfig],
    }),
    DynamicContextModule.registerAsync(),
    DynamicLoggerModule.registerAsync(),
    DynamicDatabaseModule.registerAsync(),
    DynamicKafkaModule.forRootAsync({
      isGlobal: true,
    }),
    HealthModule,
    MemeModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
